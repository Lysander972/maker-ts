import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { test } from 'node:test'
import ts from 'typescript'
import { CheckService } from '../src/inspection/CheckService.ts'
import { TypeScriptProject } from '../src/infrastructure/TypeScriptProject.ts'
import { Option } from 'effect'
import { CloneScanner } from '../src/infrastructure/CloneScanner.ts'
import { StructuralRules, UnionTypeRules } from '../src/inspection/rules/StructuralRules.ts'
import samples from './fixtures/quillkit.json' with { type: 'json' }

const service = new CheckService(new TypeScriptProject(), new CloneScanner())

function project(t, files) {
  mkdirSync('.tmp', { recursive: true })
  const root = mkdtempSync(resolve('.tmp/check-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  writeFileSync(
    join(root, 'tsconfig.json'),
    JSON.stringify({
      compilerOptions: {
        strict: true,
        noEmit: true,
        module: 'NodeNext',
        target: 'ES2024',
        allowImportingTsExtensions: true,
        skipLibCheck: true,
        types: ['node'],
      },
      include: ['src'],
    }),
  )
  for (const [file, text] of Object.entries(files)) {
    const target = join(root, 'src', file)
    mkdirSync(join(target, '..'), { recursive: true })
    writeFileSync(target, text)
  }
  return root
}

test('QuillKit baseline matches rule IDs and multiplicities for all source examples', () => {
  assert.equal(samples.length, 107)
  for (const [text, expected] of samples) {
    const source = ts.createSourceFile('src/sample.ts', text, ts.ScriptTarget.Latest, true)
    const results = [
      ...StructuralRules.check(source),
      ...UnionTypeRules.checkUnions(source, ''),
      ...UnionTypeRules.checkBoundaries(source, ''),
    ]
    assert.deepEqual(results.map((item) => item.split(': ')[1].slice(0, 5)).sort(), expected, text)
  }
})

test('type-only edges do not create cycles or pull CLI native dependencies into the game', async (t) => {
  const root = project(t, {
    'game.ts':
      "import type { Config } from './cli/run.ts'\nexport interface Game extends Config {\n  readonly id: number\n}\n",
    'cli/run.ts':
      "import 'node:fs'\nimport '../game.ts'\nexport interface Config {\n  readonly name: string\n}\n",
    'inspection/model.ts':
      "import { type Config } from '../cli/run.ts'\nexport interface Model extends Config {\n  readonly active: boolean\n}\n",
    'inspection/index.ts':
      "import type { Config } from '../cli/run.ts'\nexport interface Index {\n  readonly config: Config\n}\n",
  })
  assert.deepEqual(await service.check(root, Option.some('src/game.ts')), {
    files: 4,
    diagnostics: [],
  })
})

test('Maker project cases keep game-runtime checks separate from the QuillKit baseline', async () => {
  const root = resolve('test/fixtures/maker-projects/node-module-reachable')
  const report = await service.check(root, Option.some('src/main.ts'))
  assert.deepEqual(
    report.diagnostics
      .filter((diagnostic) => diagnostic.rule === 'MK003')
      .map((diagnostic) => [
        diagnostic.file,
        diagnostic.line,
        diagnostic.column,
        diagnostic.message,
      ]),
    [['src/main.ts', 1, 30, '游戏运行时依赖 Node 内置模块，移到工具侧。src/main.ts → node:fs']],
  )
})

test('transitive layer violations, cycles, re-exports and Node imports retain the complete path', async (t) => {
  const root = project(t, {
    'inspection/main.ts': "import '../shared.ts'",
    'shared.ts': "export * from './cli/run.ts'",
    'cli/run.ts': "import '../shared.ts'\nimport 'node:fs'",
  })
  const report = await service.check(root, Option.some('src/inspection/main.ts'))
  const diagnostics = report.diagnostics.filter((d) => d.rule.startsWith('MK'))
  assert.deepEqual(
    diagnostics.map((d) => [d.file, d.rule, d.line, d.column]),
    [
      ['src/cli/run.ts', 'MK002', 1, 8],
      ['src/cli/run.ts', 'MK003', 2, 8],
      ['src/inspection/main.ts', 'MK001', 1, 8],
      ['src/shared.ts', 'MK002', 1, 15],
    ],
  )
  assert.ok(
    diagnostics[1].message.endsWith(
      'src/inspection/main.ts → src/shared.ts → src/cli/run.ts → node:fs',
    ),
  )
  assert.ok(
    diagnostics[2].message.endsWith('src/inspection/main.ts → src/shared.ts → src/cli/run.ts'),
  )
})

// @need verification: verification-check-diagnostics
test('CLI and service agree on file, rule, line, column, remediation and exit status', async (t) => {
  const root = project(t, {
    'sample.ts':
      'const count: number = "bad"\nclass A {\n  public send(x: number) { return Math.abs(x) }\n}',
  })
  const report = await service.check(root)
  assert.deepEqual(
    report.diagnostics
      .filter((d) => d.rule.startsWith('TK') || d.rule.startsWith('TS'))
      .map((d) => [d.rule, d.line, d.column]),
    [
      ['TS2322', 1, 7],
      ['TK027', 2, 1],
      ['TK030', 3, 3],
    ],
  )
  const cli = spawnSync(
    process.execPath,
    ['bin/maker-tool.mjs', 'check', '--project', root, '--json'],
    { encoding: 'utf8', windowsHide: true },
  )
  assert.equal(cli.status, 1, cli.stderr)
  assert.deepEqual(JSON.parse(cli.stdout), report)
})

test('missing entry and missing config surface diagnostics', async (t) => {
  const root = project(t, { 'main.ts': 'export const value = 1' })
  assert.equal(
    (await service.check(root, Option.some('src/missing.ts'))).diagnostics.find(
      (d) => d.rule === 'MK004',
    ).rule,
    'MK004',
  )
  assert.equal((await service.check(join(root, 'missing'))).diagnostics[0].rule, 'TS5083')
})

test('all generic style gates run together on TypeScript and JavaScript sources', async (t) => {
  const root = project(t, {
    'bad.ts': `import { spawn } from 'node:child_process'
var value = 1
export const exposed = value
function standalone(input: string) { return input }
class Runner {
  private constructor() {}
  public run(input?: string): string { return input as string }
  public start(): void { spawn('node', [], { windowsHide: false }) }
}
const pattern = /foo/
enum First { Open = 'open', Closed = 'closed' }
class Complex {
  private constructor() {}
  public run(value: number): number {
    if (value === 0) return 0
    if (value === 1) return 1
    if (value === 2) return 2
    if (value === 3) return 3
    if (value === 4) return 4
    if (value === 5) return 5
    if (value === 6) return 6
    if (value === 7) return 7
    if (value === 8) return 8
    if (value === 9) return 9
    if (value === 10) return 10
    if (value === 11) return 11
    if (value === 12) return 12
    if (value === 13) return 13
    if (value === 14) return 14
    if (value === 15) return 15
    return value
  }
}
class StaticOnly {
  public static run(): void {}
}
class ServiceConsumer {
  private constructor() {}
  public create(): void {
    const service: StaticOnly = new StaticOnly()
  }
}
class ExceptionProbe {
  private constructor() {}
  public run(): void {
    throw new TypeError('failure')
  }
}
`,
    'other.ts': `enum Second { Closed = 'closed', Open = 'open' }
class Other {
  private constructor() {}
}
`,
    'bad.test.ts': `import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const text = readFileSync('bad.ts', 'utf8')
assert.equal(text, text)
`,
  })
  const report = await service.check(root)
  const rules = new Set(report.diagnostics.map((diagnostic) => diagnostic.rule))
  for (const rule of [
    'no-var',
    '@typescript-eslint/typedef',
    '@typescript-eslint/no-unsafe-type-assertion',
    'toolkit-construction/factory',
    'TK051',
    'toolkit-process/background',
    'toolkit/test-evidence',
    'sonarjs/cognitive-complexity',
    'TK035',
    'duplicate-knowledge',
    'jscpd',
    'prettier',
  ])
    assert.ok(rules.has(rule), rule + ' ' + JSON.stringify(report.diagnostics))
})
