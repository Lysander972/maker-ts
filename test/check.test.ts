import { MakerPackage } from '../src/workspace/MakerPackage.ts'
import { GameConfiguration } from '../src/workspace/GameConfiguration.ts'
import { staticOop, Option } from 'static-oop-for-aot'
import { AuthorWorkspace } from './author-workspace.ts'
import { tstlCases } from './tstl-cases.ts'
import { MakerEnvironment } from '../templates/game/.maker/environment.ts'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { test } from 'node:test'
import ts from 'typescript'
import { ESLint, Linter } from 'eslint'
import { CheckService } from '../src/inspection/CheckService.ts'
import { TypeScriptProject } from '../src/infrastructure/TypeScriptProject.ts'
import { BackgroundProcess } from '../src/inspection/rules/BackgroundProcess.ts'
import { DuplicateKnowledge } from '../src/inspection/rules/DuplicateKnowledge.ts'
import { TextOverflow } from '../src/inspection/rules/TextOverflow.ts'
import samples from './fixtures/structural-rules.json' with { type: 'json' }

const service = new CheckService(new TypeScriptProject())

class CheckProject {
  private constructor() {}
  public static create(
    t: import('node:test').TestContext,
    files: Record<string, string>,
    compilerOptions = {},
  ) {
    mkdirSync('.tmp', { recursive: true })
    const root = mkdtempSync(resolve('.tmp/check-'))
    t.after(() => AuthorWorkspace.close(root))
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
          ...compilerOptions,
        },
        include: ['src'],
      }),
    )
    writeFileSync(
      join(root, '.prettierrc.json'),
      JSON.stringify({ semi: false, singleQuote: true }),
    )
    writeFileSync(
      join(root, 'eslint.config.ts'),
      "import { CodebaseConfiguration } from '" +
        pathToFileURL(resolve('src/inspection/rules/CodebaseConfiguration.ts')).href +
        "'\nconst implementation = " +
        JSON.stringify(
          Object.keys(files)
            .filter((file) => file.endsWith('.ts') && !file.endsWith('.test.ts'))
            .map((file) => 'src/' + file),
        ) +
        '\nconst pages = ' +
        JSON.stringify(
          Object.keys(files)
            .filter((file) => file.endsWith('.tsx'))
            .map((file) => 'src/' + file),
        ) +
        "\nexport default CodebaseConfiguration.create([...implementation, 'config/assets.ts', ...pages], ['src/**/*.test.ts'], { project: './tsconfig.json', tsconfigRootDir: import.meta.dirname }, {} )\n",
    )
    for (const [file, text] of Object.entries(files)) {
      const target = join(root, 'src', file)
      mkdirSync(join(target, '..'), { recursive: true })
      writeFileSync(target, text)
    }
    return root
  }
}

/**
 * @need verification: verification-check-diagnostics
 */
test('Maker MCP 自有适配代码使用与工具实现相同的完整规则', async () => {
  const eslint = new ESLint({ cwd: resolve('.') })
  const adapter = await eslint.calculateConfigForFile(
    resolve('src/infrastructure/maker/library.ts'),
  )
  const implementation = await eslint.calculateConfigForFile(
    resolve('src/inspection/StyleInspection.ts'),
  )
  assert.ok(adapter)
  assert.ok(implementation)
  assert.deepEqual(adapter.rules, implementation.rules)
  const packaging = await eslint.calculateConfigForFile(resolve('src/maintenance/npm-package.ts'))
  assert.deepEqual(packaging.rules, implementation.rules)
  const entry = await eslint.calculateConfigForFile(resolve('src/maintenance/package-npm.ts'))
  assert.equal(entry.rules['static-oop/closed-world'][0], 0)
  for (const rule of [
    'static-oop/read-convergence',
    '@typescript-eslint/no-unsafe-assignment',
    'maker-process/background',
  ])
    assert.equal(entry.rules[rule][0], 2, rule)
  assert.equal(adapter.rules['static-oop/declarations'][0], 2)
  assert.equal(adapter.rules['@typescript-eslint/no-extraneous-class'][0], 0)
  const template = new ESLint({ cwd: resolve('templates/game') })
  for (const file of ['src/main.ts', 'src/page.tsx']) {
    const config = await template.calculateConfigForFile(resolve('templates/game', file))
    assert.ok(config, file)
    assert.equal(config.rules['@typescript-eslint/no-extraneous-class'][0], 0, file)
    assert.equal(config.rules['static-oop/checked-exceptions'][0], 2, file)
    assert.equal(config.rules['static-oop/closed-world'][0], 0, file)
    assert.equal(config.rules['static-oop/no-reflection'][0], 0, file)
  }
})

/**
 * @need verification: verification-check-diagnostics
 */
test('工具白名单按声明来源识别重导出成员并拒绝未登记成员', async () => {
  const source = [
    "import { Option, Dict, Result } from 'static-oop-for-aot'",
    "const entry=Option.Some('value')",
    "const result=Result.Error('error')",
    'const values=Dict.fromEntries(Dict.entries({one: entry.isSome()?entry.value:""}))',
    'if(result.isError()) Dict.keys({reason: result.error})',
    'Object.keys(values)',
    'Dict.fromOptional({one: entry})',
  ].join('\n')
  // lintText 的输入与磁盘源码不同，CI 单次运行模式会复用磁盘上的 TypeScript Program。
  const eslint = new ESLint({
    overrideConfig: {
      languageOptions: { parserOptions: { disallowAutomaticSingleRunInference: true } },
    },
  })
  const reports = await eslint.lintText(source, { filePath: 'src/compiler/ReceiverFlow.ts' })
  assert.deepEqual(
    reports
      .flatMap((report) => report.messages)
      .filter((m) => m.fatal || m.ruleId === 'static-oop/closed-world')
      .map((m) => [m.line, m.column, m.ruleId]),
    [[7, 1, 'static-oop/closed-world']],
  )
})

/**
 * @need verification: test-governance-trace
 */
test('模板默认允许新增 SDK 模块，显式开启封闭世界规则时按白名单检查', async (t) => {
  const source = [
    "import { AddedSdk } from 'maker-ts/added-sdk'",
    "import { AddedSdk as NestedSdk } from 'maker-ts/nested/added-sdk'",
    "import { Dict, Option } from 'static-oop-for-aot'",
    'const optional = Option.fromUndefined(AddedSdk.value)',
    'if (optional.isSome()) Option.Some(optional.value)',
    'export const values: number[] = Dict.values({ first: AddedSdk.value, second: NestedSdk.value })',
  ].join('\n')
  const root = CheckProject.create(t, { 'main.ts': source })
  const sdk = join(root, 'node_modules/maker-ts')
  mkdirSync(join(sdk, 'nested'), { recursive: true })
  writeFileSync(join(root, 'package.json'), MakerPackage.gameManifest())
  writeFileSync(
    join(sdk, 'package.json'),
    JSON.stringify({
      name: 'maker-ts',
      type: 'module',
      exports: {
        './added-sdk': './added-sdk.d.ts',
        './nested/added-sdk': './nested/added-sdk.d.ts',
      },
    }),
  )
  for (const file of ['added-sdk.d.ts', 'nested/added-sdk.d.ts'])
    writeFileSync(
      join(sdk, file),
      'export declare class AddedSdk { static readonly value: number }',
    )
  const project = new TypeScriptProject().read(root)
  assert.deepEqual(project.errors, [])
  assert.ok(project.program.isSome())
  const program = project.program.value
  writeFileSync(join(root, 'eslint.config.ts'), GameConfiguration.eslint())
  const eslint = new ESLint({ cwd: root })
  const reports = await eslint.lintText(source, { filePath: join(root, 'src/main.ts') })
  const forbidden = reports
    .flatMap(({ messages }) => messages)
    .filter(({ ruleId, fatal }) => fatal || ruleId === 'static-oop/closed-world')
  assert.deepEqual(forbidden, [])
  const restricted = new Linter({ cwd: root }).verify(
    source,
    staticOop({
      rules: 'all',
      files: ['src/main.ts'],
      parserOptions: { programs: [program], tsconfigRootDir: root },
    }),
    { filename: join(root, 'src/main.ts') },
  )
  assert.ok(restricted.some(({ ruleId }) => ruleId === 'static-oop/closed-world'))
})

/**
 * @need verification: verification-tool-cache
 */
test('TypeScript 复用默认构建信息并更新依赖方的诊断', (t) => {
  const root = CheckProject.create(t, {
    'data.ts': 'export const value: number = 1\n',
    'main.ts': "import { value } from './data.ts'\nexport const result: number = value\n",
  })
  const reader = new TypeScriptProject()
  const info = join(root, 'tsconfig.tsbuildinfo')
  assert.deepEqual(reader.read(root).errors, [])
  const first = statSync(info, { bigint: true }).mtimeNs
  assert.deepEqual(reader.read(root).errors, [])
  assert.equal(statSync(info, { bigint: true }).mtimeNs, first)

  writeFileSync(join(root, 'src/data.ts'), 'export const value: string = "changed"\n')
  const { errors } = reader.read(root)
  assert.deepEqual(
    errors.map((error) => [error.code, basename(error.file!.fileName)]),
    [[2322, 'main.ts']],
  )
  assert.deepEqual(
    reader.read(root).errors.map((error) => error.code),
    [2322],
  )
})

/**
 * @need verification: verification-tool-cache
 */
test('测试入口使用 Node 默认编译缓存并在禁写进程中继续加载 TS', () => {
  const args = [
    '--import=./templates/game/.maker/test.ts',
    '--input-type=module',
    '--eval',
    "import { getCompileCacheDir } from 'node:module'; await import('./src/inspection/Diagnostic.ts'); console.log(getCompileCacheDir() === undefined ? 'false' : 'true')",
  ]
  const ordinary = spawnSync(process.execPath, [...args], { windowsHide: true, encoding: 'utf8' })
  assert.equal(ordinary.status, 0, ordinary.stderr)
  assert.equal(ordinary.stdout.trim(), 'true')
  const restricted = spawnSync(
    process.execPath,
    ['--permission', '--allow-fs-read=*', '--allow-worker', '--allow-addons', ...args],
    { windowsHide: true, encoding: 'utf8' },
  )
  assert.equal(restricted.status, 0, restricted.stderr)
  assert.equal(restricted.stdout.trim(), 'false')
})

/**
 * @need verification: verification-check-diagnostics
 */
test('生成方法写入反例，检查和直接编译逐行一致且不写入产物', async (t) => {
  const names = ['read', 'move', 'tick']
  const methods = names.map((name) => `${name}() { return 1 } static ${name}() { return 2 }`)
  const lines = [
    `class Base { ${methods.join(' ')} callback = () => 3; set value(n: number) {} }`,
    'class Child extends Base { override read() { return super.read() + 1 } }',
    'const item = new Child(), alias: Base = item, target = Child',
    'const patch = Object.assign, fn = () => 4',
    'item.callback = fn; item.value = 8; patch(item, { callback: fn });',
    'export class Game { static start() { return item.read() } }',
  ]
  const expected: number[] = []
  for (const receiver of ['item', 'alias', 'Base', 'Child', 'target']) {
    for (const name of names) {
      const member = receiver + '.' + name
      for (const write of [
        `${member} = fn`,
        `(${member}) ||= fn`,
        `${member} ??= fn`,
        `[${member}] = [fn]`,
        `({run: ${member}} = {run: fn})`,
        `for (${member} of [fn]) {}`,
        `patch(${receiver}, {}, {${name}: fn})`,
      ])
        expected.push(lines.push(write + ';'))
    }
  }
  const root = CheckProject.create(
    t,
    { 'main.ts': lines.join('\n') },
    {
      rootDir: 'src',
      allowImportingTsExtensions: false,
    },
  )
  AuthorWorkspace.configuration(root)
  const { diagnostics } = await service.check(root, Option.None(), {
    eslint: true,
    prettier: false,
  })
  assert.deepEqual(
    diagnostics.filter((d) => d.rule === 'static-oop/no-reflection').map((d) => d.line),
    expected,
  )
})

/**
 * @need verification: verification-check-diagnostics
 */
test('方法转换为可写字段的生成反例在检查和编译时均被拒绝', async (t) => {
  const cases = [...tstlCases()].filter((sample) => sample.writableView)
  assert.equal(cases.length, 54)
  const files: Record<string, string> = { 'main.ts': 'export class Game { static start() {} }' }
  for (const { id, source, dependency } of cases) {
    files[id + '.ts'] = source
    if (dependency) files['types_' + id + '.ts'] = dependency
  }
  const root = CheckProject.create(t, files, { rootDir: 'src', allowImportingTsExtensions: false })
  AuthorWorkspace.configuration(root)
  const { diagnostics } = await service.check(root, Option.None(), {
    eslint: true,
    prettier: false,
  })
  assert.deepEqual(
    diagnostics
      .filter((d) => d.rule === 'static-oop/no-reflection')
      .map((d) => basename(d.file))
      .sort(),
    cases.map((sample) => sample.id + '.ts').sort(),
  )
})

/**
 * @need verification: verification-tsx-duplicate-exclusion
 */
test('support files are excluded from vocabulary checks while SDK tooling remains in scope', (t) => {
  const text = [
    "export enum Action { Open = 'open', Close = 'close' }",
    'export class Generator {',
    '  public render(n: number): number {',
    ...Array.from({ length: 20 }, (_, n) => '    if (n === ' + n + ') return n + ' + n),
    '    return n',
    '  }',
    '}',
  ].join('\n')
  const support = [
    'src/sdk/facts/Timer.ts',
    'src/sdk/maker-facts.ts',
    'src/sdk/MakerApiFacts.ts',
    'src/sdk/api/Timer.ts',
    'reference/input.ts',
    'import/ui.ts',
    '_build/types/ui/Label.ts',
    '_build/types/maker-resources.d.ts',
    '.maker/sdk/src/sdk/facts/Timer.ts',
    '.maker/sdk/src/sdk/maker-facts.ts',
    '_build/ui-references/form.ts',
    'templates/game/_build/types/ui/Label.ts',
    'src/model.d.ts',
    'src/model.d.mts',
    'src/model.d.cts',
    'src/layout.tsx',
  ]
  const tools = ['src/sdk/ApiReference.ts', 'src/sdk/TypeScriptDeclarationSerializer.ts']
  const root = CheckProject.create(t, {})
  const sources = new Map<string, string>()
  for (const file of [...support, ...tools]) {
    const target = join(root, file)
    mkdirSync(join(target, '..'), { recursive: true })
    writeFileSync(target, text)
    sources.set(file, text)
  }
  const vocabularies = [...DuplicateKnowledge.scan(sources.entries()).values()]
  assert.equal(vocabularies.length, 1)
  for (const file of tools) assert.ok(vocabularies[0]!.includes(file))
})

/**
 * @need verification: verification-game-jscpd
 */
test('check accepts a project without jscpd configuration, script or dependency', async (t) => {
  const duplicate =
    'export class Calculation { public static run(value: number): number { return value * 2 + 3 } }\n'
  const root = CheckProject.create(t, {
    'first.ts': duplicate,
    'second.ts': duplicate,
    'invalid.ts': 'export const value: number = "wrong"\n',
  })
  writeFileSync(
    join(root, 'package.json'),
    JSON.stringify({
      name: 'check-without-jscpd',
      type: 'module',
      scripts: {},
      devDependencies: {},
    }),
  )
  const { diagnostics } = await service.check(root, Option.None(), {
    eslint: false,
    prettier: false,
  })
  assert.equal(
    diagnostics.some((issue) => issue.rule === 'jscpd'),
    false,
  )
  assert.ok(diagnostics.some((issue) => issue.file === 'src/invalid.ts'))
})

/**
 * @need verification: verification-check-diagnostics
 */
test('nominal-class and no-reflection boundaries match static-oop-for-aot', async (t) => {
  const text: string = [
    'class Stored { constructor(private readonly value: number) {} }',
    'class Public { constructor(public readonly value: number) {} }',
    'class Local { constructor(value: number) {} }',
    'const missing = value === undefined',
    'const present = undefined !== row.value',
    'const capability = typeof row.load === "function"',
    'const exists = "value" in row',
    'const computed = row[key] !== undefined',
    'const absent = typeof row.value === "undefined"',
    'const methods = Stored.prototype',
    'const { prototype: alias } = Stored',
    'const hook = Symbol.hasInstance',
    'const valid = row instanceof Stored',
    'const iterator = items[Symbol.iterator]()',
  ].join('\n')
  const { diagnostics } = await service.check(CheckProject.create(t, { 'model.ts': text }))
  const sugar = '构造器参数属性不受支持；实例状态必须写成成员。'
  const barrier = '类必须以私有构造器或私有实例成员维持名义屏障；同构类禁止结构兼容。'
  assert.deepEqual(
    diagnostics
      .filter(({ rule }) => ['static-oop/nominal-class', 'static-oop/no-reflection'].includes(rule))
      .map(({ line, rule, message }) => [
        line,
        rule,
        rule === 'static-oop/nominal-class' ? message : '',
      ]),
    [
      [1, 'static-oop/nominal-class', sugar],
      [1, 'static-oop/nominal-class', barrier],
      [2, 'static-oop/nominal-class', sugar],
      [2, 'static-oop/nominal-class', barrier],
      [3, 'static-oop/nominal-class', barrier],
      [4, 'static-oop/no-reflection', ''],
      [5, 'static-oop/no-reflection', ''],
      [6, 'static-oop/no-reflection', ''],
      [7, 'static-oop/no-reflection', ''],
      [8, 'static-oop/no-reflection', ''],
      [8, 'static-oop/no-reflection', ''],
      [9, 'static-oop/no-reflection', ''],
      [10, 'static-oop/no-reflection', ''],
      [11, 'static-oop/no-reflection', ''],
      [12, 'static-oop/no-reflection', ''],
    ],
  )
})

/**
 * @need verification: verification-check-diagnostics
 */
test('implicit constructors and super calls to implicit bases keep checking', async (t) => {
  const text: string = [
    'class Base { public read(): number { return 1 } }',
    'class Child extends Base { public constructor() { super() } }',
    'class Held { private readonly id: number = 0 }',
    'new Child()',
    'new Held()',
  ].join('\n')
  const { diagnostics } = await service.check(CheckProject.create(t, { 'inherit.ts': text }))
  assert.equal(
    diagnostics.some(({ message }) => message.includes('Cannot read properties of undefined')),
    false,
  )
  assert.deepEqual(
    diagnostics.filter(({ rule }) => rule === 'static-oop/nominal-class').map(({ line }) => line),
    [1, 2],
  )
})

/**
 * @need verification: verification-check-diagnostics
 */
test('external input tags allow unknown parameters and keep reflection checks active', async (t) => {
  const text = [
    'class Input {',
    '  /** @external-input-exempt SDK JSON response */',
    '  static load(raw: unknown, user: object) {',
    '    if (typeof raw !== "object" || raw === null) return',
    '    const pairs = Object.entries(raw)',
    '    Object.entries(user)',
    '    Object.keys(raw)',
    '    raw[key]',
    '    const nested = () => Object.entries(raw)',
    '    { const raw = user; Object.entries(raw) }',
    '    return pairs',
    '  }',
    '  static other(raw: unknown) { return Object.entries(raw) }',
    '}',
  ].join('\n')
  const { diagnostics } = await service.check(CheckProject.create(t, { 'input.ts': text }))
  assert.deepEqual(
    diagnostics.filter(({ rule }) => rule === 'static-oop/no-reflection').map(({ line }) => line),
    [5, 6, 7, 8, 9, 10, 13],
  )
  assert.deepEqual(
    diagnostics
      .filter(({ rule }) => rule === 'static-oop/no-internal-unknown')
      .map(({ line }) => line),
    [13],
  )
})

/**
 * @need verification: verification-maker-naming
 */
test('structural checks match expected rule IDs and counts for all source examples', async (t) => {
  const cases = samples as [string, string[]][]
  assert.equal(cases.length, 107)
  const files = Object.fromEntries(cases.map(([text], index) => [`case${index}.ts`, text]))
  const { diagnostics } = await service.check(
    CheckProject.create(t, files, { moduleDetection: 'force' }),
    Option.None(),
    { eslint: true, prettier: false },
  )
  for (const [index, [text, expected]] of cases.entries()) {
    const actual = diagnostics
      .filter(
        ({ file, rule }) =>
          file === `src/case${index}.ts` &&
          (rule.startsWith('static-oop/') || rule.startsWith('MK') || rule === 'eslint'),
      )
      .map(({ rule }) => rule)
    assert.deepEqual(actual.sort(), [...expected].sort(), text)
  }
})

test('type-only edges do not create cycles or pull CLI native dependencies into the game', async (t) => {
  const root = CheckProject.create(t, {
    'game.ts':
      "import type { Config } from './cli/run.ts'\nexport interface Game extends Config {\n  readonly id: number\n}\n",
    'cli/run.ts':
      "import 'node:fs'\nimport '../game.ts'\nexport interface Config {\n  readonly name: string\n}\n",
    'inspection/model.ts':
      "import { type Config } from '../cli/run.ts'\nexport interface Model extends Config {\n  readonly active: boolean\n}\n",
    'inspection/index.ts':
      "import type { Config } from '../cli/run.ts'\nexport interface Index {\n  readonly config: Config\n}\n",
  })
  assert.deepEqual(await service.check(root, Option.Some('src/game.ts')), {
    files: 4,
    diagnostics: [],
  })
})

test('game entry checks report dependencies reachable from Maker projects', async () => {
  const root = resolve('test/fixtures/maker-projects/node-module-reachable')
  AuthorWorkspace.assertWorkspace(root)
  const report = await service.check(root, Option.Some('src/main.ts'))
  assert.deepEqual(
    report.diagnostics.filter((diagnostic) => diagnostic.rule === 'MK003'),
    [],
  )
})

test('cycles, re-exports and Node imports retain the complete path', async (t) => {
  const root = CheckProject.create(t, {
    'inspection/main.ts': "import '../shared.ts'",
    'shared.ts': "export * from './cli/run.ts'",
    'cli/run.ts': "import '../shared.ts'\nimport 'node:fs'",
  })
  const report = await service.check(root, Option.Some('src/inspection/main.ts'))
  const diagnostics = report.diagnostics.filter((d) => d.rule.startsWith('MK'))
  assert.deepEqual(
    diagnostics.map((d) => [d.file, d.rule, d.line, d.column]),
    [
      ['src/cli/run.ts', 'MK002', 1, 8],
      ['src/shared.ts', 'MK002', 1, 15],
    ],
  )
})

/**
 * @need verification: verification-check-diagnostics
 * @need verification: ver-sdk-option-boundary
 */
test('MK030 识别 SDK 原生无返回调用并保留普通转发诊断', async (t) => {
  const root = CheckProject.create(t, {
    'raw.d.ts':
      "declare module 'maker/internal' { interface SDK { ShowAchievements():void; Count():number } const sdk: SDK }",
    'platform.ts': [
      "import {sdk as service} from 'maker/internal'",
      'const local={ShowAchievements():void{}}',
      'export class Platform {',
      '  public static show():void{service.ShowAchievements()}',
      '  public static duplicate():void{local.ShowAchievements()}',
      '  public static count():number{return service.Count()}',
      '}',
    ].join('\n'),
  })
  const result = await service.check(root)
  assert.deepEqual(
    result.diagnostics
      .filter((d) => d.rule === 'MK030' || d.rule.startsWith('TS'))
      .map((d) => [d.rule, d.line]),
    [
      ['MK030', 5],
      ['MK030', 6],
    ],
  )
})

/**
 * @need verification: verification-check-diagnostics
 */
test('CLI and service agree on file, rule, line, column, remediation and exit status', async (t) => {
  const root = CheckProject.create(t, {
    'sample.ts':
      'const count: number = "bad"\nclass A {\n  public send(x: number) { return Math.abs(x) }\n}',
  })
  const report = await service.check(root, Option.None(), { eslint: true, prettier: false })
  assert.deepEqual(
    report.diagnostics
      .filter(
        (d) =>
          d.rule.startsWith('MK') || d.rule.startsWith('TS') || d.rule.startsWith('static-oop/'),
      )
      .map((d) => [d.rule, d.line, d.column]),
    [
      ['static-oop/declarations', 1, 1],
      ['TS2322', 1, 7],
      ['static-oop/nominal-class', 2, 1],
      ['MK030', 3, 3],
    ],
  )
  const cli = spawnSync(
    process.execPath,
    ['src/bootstrap/main.ts', 'check', '--project', root, '--stages', 'eslint', '--json'],
    { encoding: 'utf8', windowsHide: true },
  )
  assert.equal(cli.status, 1, cli.stderr)
  assert.deepEqual(JSON.parse(cli.stdout), report)
})

/**
 * @need verification: verification-cli-error-stack
 */
test('check preserves unexpected exception stacks and causes with JSON output', (t) => {
  const root = CheckProject.create(t, { 'main.ts': 'export class Game {}\n' })
  writeFileSync(
    join(root, 'eslint.config.ts'),
    "throw new Error('配置加载失败', { cause: new TypeError('原始异常') })\n",
  )
  const cli = spawnSync(
    process.execPath,
    ['src/bootstrap/main.ts', 'check', '--project', root, '--stages', 'eslint', '--json'],
    { encoding: 'utf8', windowsHide: true },
  )
  assert.equal(cli.status, 1, cli.stderr)
  const report: { diagnostics: { message: string }[] } = JSON.parse(cli.stdout)
  const detail: string = report.diagnostics.map((item) => item.message).join('\n')
  assert.equal(detail.includes('配置加载失败'), true)
  assert.ok(detail.includes('eslint.config.ts:1:'), detail)
  assert.equal(detail.includes('TypeError: 原始异常'), true)
})

/**
 * @need verification: verification-regex-scripts
 */
test('MK035 and MK036 cover implementation scripts with declaration-scoped format exemptions', async (t) => {
  const root = CheckProject.create(t, { 'main.ts': 'export const value = 1\n' })
  writeFileSync(
    join(root, 'config.cjs'),
    `const pattern = /foo/
const direct = RegExp('foo')
const constructed = new RegExp('foo')
/** @format-exempt 外部协议要求验证固定单行格式。 */
function requiredMatcher() {
  return /bar/.test(value)
}
const text = 'RegExp(/foo/)'
`,
  )
  const cli = spawnSync(
    process.execPath,
    ['src/bootstrap/main.ts', 'check', '--project', root, '--stages', 'eslint', '--json'],
    { encoding: 'utf8', windowsHide: true },
  )
  assert.equal(cli.status, 1, cli.stderr)
  assert.deepEqual(
    (JSON.parse(cli.stdout) as import('../src/inspection/CheckService.ts').CheckResult).diagnostics
      .filter((d) => d.rule === 'MK035' || d.rule === 'MK036')
      .map((d) => [d.rule, d.file, d.line]),
    [
      ['MK035', 'config.cjs', 1],
      ['MK036', 'config.cjs', 2],
      ['MK036', 'config.cjs', 3],
    ],
  )
})

/**
 * @need verification: verification-field-presence
 * @need verification: test-governance-trace
 * @need verification: verification-check-diagnostics
 */
test('check reports redundant types and typeof comparisons after narrowing', async (t) => {
  const root = CheckProject.create(
    t,
    {
      'model.ts': `import { Option as O } from 'static-oop-for-aot'
export class Fixed {
  public value: O<number>
  public constructor(flag: boolean) {
    const one: O<number> = O.Some(1)
    this.value = flag ? one : O.fromNullable(2)
  }
}
export class Changing {
  public value: O<number> = O.Some(1)
  public clear(): void { this.value = O.None() }
}
export interface Row { readonly key: O<string> }
export const row: Row = { key: O.Some('a') }
export const input: O<string> = O.fromUndefined(new Map<string, string>().get('x'))
export let selection: O<number> = O.Some(1)
selection = O.Some(2)
export let count: number | undefined = 1
count = 2
export let cleared: number | null = 1
cleared = null
export const twice: (n: number) => number = (n: number): number => n * 2
export const triple = (n: number): number => n * 3
export function isText(value: string | number): boolean {
  if (typeof value === 'number') return false
  return typeof value === 'string'
}
`,
      'writer.ts': `import { Option as O } from 'static-oop-for-aot'
import { Fixed } from './model.ts'
export function update(instance: Fixed): void { instance.value = O.Some(3) }
`,
    },
    { strictPropertyInitialization: false },
  )
  const cli = spawnSync(
    process.execPath,
    ['src/bootstrap/main.ts', 'check', '--project', root, '--stages', 'eslint', '--json'],
    { encoding: 'utf8', windowsHide: true },
  )
  assert.equal(cli.status, 1, cli.stderr)
  const { diagnostics } = JSON.parse(
    cli.stdout,
  ) as import('../src/inspection/CheckService.ts').CheckResult
  const locations = (rule: string) =>
    diagnostics.filter((d) => d.rule === rule).map((d) => [d.file, d.line, d.column])
  assert.deepEqual(locations('static-oop/no-redundant-option'), [
    ['src/model.ts', 3, 3],
    ['src/model.ts', 5, 11],
    ['src/model.ts', 13, 24],
    ['src/model.ts', 16, 12],
  ])
  assert.deepEqual(locations('static-oop/no-redundant-nullable'), [['src/model.ts', 18, 12]])
  assert.deepEqual(locations('static-oop/no-redundant-arrow-type'), [['src/model.ts', 22, 21]])
  assert.deepEqual(locations('static-oop/no-redundant-null-check'), [['src/model.ts', 26, 10]])
})

test('require-fallback-reason checks scripts and TypeScript once and scopes each reason to its declaration', async (t) => {
  const root = CheckProject.create(
    t,
    {
      'main.ts': 'export const name = process.env.NAME ?? "guest"\n',
      'sample.js': 'value ??= initial\n',
    },
    { allowJs: true },
  )
  mkdirSync(join(root, 'test'))
  writeFileSync(
    join(root, 'test/sample.test.mjs'),
    `/** @fallback 首次读取时初始化缓存。 */
function read() {
  cache ??= initial
  return cache ?? empty
}
/** @fallback 外层缺少名称时使用公开名称。 */
function outer() {
  const nested = () => label ?? name
  return label ?? nested()
}
`,
  )
  writeFileSync(join(root, 'config.cjs'), 'const text = "a ?? b"\nmodule.exports = a ?? b\n')
  const cli = spawnSync(
    process.execPath,
    ['src/bootstrap/main.ts', 'check', '--project', root, '--stages', 'eslint', '--json'],
    { encoding: 'utf8', windowsHide: true },
  )
  const report: import('../src/inspection/CheckService.ts').CheckResult = JSON.parse(cli.stdout)
  assert.deepEqual(
    report.diagnostics
      .filter((d) => d.rule === 'static-oop/require-fallback-reason')
      .map((d) => [d.file, d.line, d.column]),
    [
      ['config.cjs', 2, 20],
      ['src/main.ts', 1, 38],
      ['src/sample.js', 1, 7],
      ['test/sample.test.mjs', 4, 16],
      ['test/sample.test.mjs', 8, 30],
    ],
  )
  assert.deepEqual(
    report.diagnostics.filter((d) => d.rule === 'MK058').map((d) => d.file),
    ['config.cjs', 'src/sample.js', 'test/sample.test.mjs'],
  )
  assert.equal(report.files, 4)
  assert.equal(cli.status, 1, cli.stderr)
})

/**
 * @need verification: verification-fallback
 */
test('nested scripts trigger the language gate and the preset only checks nullish operators', async (t) => {
  const root = CheckProject.create(t, {
    'option.ts': 'function readOption(){return Option.getOrElse(value,()=>0)}\n',
    'main.ts': '/** @fallback 缺失时使用默认名称。 */\nfunction read(){return "name"}\n',
  })
  mkdirSync(join(root, 'src/deep'), { recursive: true })
  writeFileSync(join(root, 'src/deep/part.mjs'), 'export const part = 1\n')
  const { diagnostics } = await service.check(root, Option.None(), {
    eslint: true,
    prettier: false,
  })
  assert.deepEqual(
    diagnostics
      .filter((d) => ['static-oop/require-fallback-reason', 'MK058'].includes(d.rule))
      .map((d) => [d.rule, d.file]),
    [['MK058', 'src/deep/part.mjs']],
  )
})

test('missing entry and missing config surface diagnostics', async (t) => {
  const root = CheckProject.create(t, { 'main.ts': 'export const value = 1' })
  assert.equal(
    (await service.check(root, Option.Some('src/missing.ts'))).diagnostics.find(
      (d) => d.rule === 'MK004',
    )?.rule,
    'MK004',
  )
  assert.equal((await service.check(join(root, 'missing'))).diagnostics[0]!.rule, 'TS5083')
})

/**
 * @need verification: verification-check-diagnostics
 */
test('all generic style gates run together on TypeScript and JavaScript sources', async (t) => {
  const root = CheckProject.create(t, {
    'bad.ts': `import { CheckedException } from 'static-oop-for-aot'
export class CheckException extends Error {}
class DomainError extends CheckedException {}
import { spawn } from 'node:child_process'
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
  public fail(): void { throw new DomainError('failure') }
  /**
   * @throws {DomainError}
   */
  public declared(): void { throw new DomainError('declared') }
  /**
   * @throws {DomainError}
   */
  public redundant(): void {}
  public run(): void {
    throw new TypeError('failure')
  }
}
`,
    'other.ts': `enum Second { Closed = 'closed', Open = 'open' }
class Other {
  private constructor() {}
  public run(value: number): number {
    ${Array.from({ length: 16 }, (_, n) => 'if (value === ' + n + ') return ' + n).join('\n    ')}
    return value
  }
}
`,
    'bad.test.ts': `import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const text = readFileSync('bad.ts', 'utf8')
assert.equal(text, text)
`,
  })
  const report = await service.check(root, Option.None(), { eslint: true, prettier: true })
  const rules = new Set(report.diagnostics.map((diagnostic) => diagnostic.rule))
  assert.deepEqual(
    report.diagnostics
      .filter(
        (d) =>
          d.rule === 'static-oop/checked-exceptions' || d.rule === 'static-oop/no-redundant-throws',
      )
      .map((d) => d.message),
    ['缺少覆盖 DomainError 的 @throws 声明。', '多余的 @throws 声明 DomainError。'],
  )
  for (const rule of [
    'static-oop/named-errors',
    'static-oop/no-type-assertion',
    'no-var',
    '@typescript-eslint/typedef',
    '@typescript-eslint/no-unsafe-type-assertion',
    'maker-construction/factory',
    'maker-process/background',
    'maker/test-evidence',
    'sonarjs/cognitive-complexity',
    'MK035',
    'prettier',
  ])
    assert.ok(rules.has(rule), rule + ' ' + JSON.stringify(report.diagnostics))
})

/**
 * @need verification: verification-author-types
 * @need verification: verification-check-diagnostics
 */
test('a TSX page keeps the declaration checks on its members and other functions', async (t) => {
  const root = CheckProject.create(
    t,
    {
      'screen.tsx': [
        'export default function Page() { const unused = 1; return <Panel /> }',
        'export interface Props { value?: number }',
        'function extra(): void {}',
      ].join('\n'),
    },
    { jsx: 'preserve' },
  )
  const { diagnostics } = await service.check(root, Option.None(), {
    eslint: true,
    prettier: false,
  })
  const lines = diagnostics.filter((d) => d.rule === 'static-oop/declarations').map((d) => d.line)
  assert.deepEqual([...new Set(lines)], [2, 3])
  for (const rule of ['explicit-function-return-type', 'typedef', 'no-unused-vars'])
    assert.ok(
      diagnostics.some((d) => d.line === 1 && d.rule === '@typescript-eslint/' + rule),
      rule,
    )
})

/**
 * @need verification: verification-check-stages
 */
test('ESLint and Prettier run only when their check stages are selected', async (t) => {
  const root = CheckProject.create(t, {
    'sample.ts': 'const unused=1\n',
    'second.ts': 'const extra=2\n',
    'script.js': 'debugger\n',
  })
  const normal = await service.check(root, Option.None(), { eslint: false, prettier: false })
  assert.ok(!normal.diagnostics.some((diagnostic) => diagnostic.rule === 'prettier'))
  assert.ok(!normal.diagnostics.some((diagnostic) => diagnostic.rule === 'no-unused-vars'))

  const eslint = await service.check(root, Option.None(), { eslint: true, prettier: false })
  assert.ok(eslint.diagnostics.some((diagnostic) => diagnostic.rule.endsWith('unused-vars')))

  const prettier = await service.check(root, Option.None(), { eslint: false, prettier: true })
  assert.ok(prettier.diagnostics.some((diagnostic) => diagnostic.rule === 'prettier'))

  const oneFilePerChunk = await service.check(
    root,
    Option.None(),
    { eslint: true, prettier: true },
    1,
  )
  const twoFilesPerChunk = await service.check(
    root,
    Option.None(),
    { eslint: true, prettier: true },
    2,
  )
  assert.deepEqual(oneFilePerChunk.diagnostics, twoFilesPerChunk.diagnostics)

  const config = join(root, 'eslint.config.ts')
  const original = readFileSync(config, 'utf8')
  writeFileSync(
    config,
    original.replace(
      'export default CodebaseConfiguration.create',
      'const defaults = CodebaseConfiguration.create',
    ) + "export default [...defaults, { rules: { '@typescript-eslint/no-unused-vars': 'off' } }]\n",
  )
  const disabled = await service.check(root, Option.None(), { eslint: true, prettier: false })
  assert.ok(!disabled.diagnostics.some((diagnostic) => diagnostic.rule.endsWith('unused-vars')))

  unlinkSync(config)
  const moduleConfig = join(root, 'eslint.config.mjs')
  writeFileSync(moduleConfig, "export default [{ rules: { 'no-debugger': 'error' } }]\n")
  writeFileSync(join(root, 'src/eslint.config.mjs'), 'export default []\n')
  const moduleStyle = await service.check(root, Option.None(), { eslint: true, prettier: false })
  assert.ok(moduleStyle.diagnostics.some((diagnostic) => diagnostic.rule === 'no-debugger'))
  unlinkSync(moduleConfig)
  unlinkSync(join(root, 'src/eslint.config.mjs'))
  writeFileSync(join(root, 'src/sample.ts'), "const value: number = 'wrong'\n")
  const removed = await service.check(root, Option.None(), { eslint: true, prettier: false })
  assert.ok(removed.diagnostics.some((diagnostic) => diagnostic.rule === 'TS2322'))
  assert.ok(
    !removed.diagnostics.some(
      (diagnostic) =>
        diagnostic.rule.startsWith('static-oop/') || diagnostic.rule.endsWith('unused-vars'),
    ),
  )
})

/**
 * @need verification: verification-asset-build
 */
test('defaults are accepted and the editable resource configuration still rejects named exports', async (t) => {
  const text = 'export default {}\n'
  const root = CheckProject.create(t, {
    'assets.ts': text,
    'variable.ts': 'export const assetConfig: number = 1\n',
    'main.ts': "import '../config/assets.ts'\n",
  })
  mkdirSync(join(root, 'config'))
  const config = join(root, 'config/assets.ts')
  writeFileSync(config, text)
  const { diagnostics } = await service.check(root)
  assert.deepEqual(
    diagnostics.filter((d) => d.file === 'config/assets.ts' || d.file === 'src/assets.ts'),
    [],
  )
  assert.deepEqual(
    diagnostics.filter((d) => d.rule === 'static-oop/declarations').map((d) => d.file),
    ['src/variable.ts'],
  )
  const invalidRoot = CheckProject.create(t, { 'main.ts': "import '../config/assets.ts'\n" })
  mkdirSync(join(invalidRoot, 'config'))
  writeFileSync(
    join(invalidRoot, 'config/assets.ts'),
    'export interface AssetConfig {\n  readonly name: string\n}\n',
  )
  const invalid = await service.check(invalidRoot)
  assert.deepEqual(
    invalid.diagnostics.filter((d) => d.file === 'config/assets.ts').map((d) => d.rule),
    ['no-restricted-syntax'],
  )
  assert.deepEqual(
    diagnostics.filter((d) => d.rule === 'static-oop/named-exports').map((d) => d.file),
    ['src/variable.ts'],
  )
})

/**
 * @need verification: verification-environment-registry
 */
test('environment access is restricted to the registry across author and tool files', async (t) => {
  const root = CheckProject.create(
    t,
    {
      'external.ts': "export const value = globalThis['process'].env.VALUE\n",
      'local.ts': 'function execute(process: () => void) { process() }\n',
      'direct.ts': 'export const testValue = process.env.VALUE\n',
      'alias.ts': 'const alias = process\nexport const value = alias.env.VALUE\n',
      'page.tsx': "export default <Panel text={process['env'].VALUE} />\n",
      'regular.ts': "export const text = 'process.env.VALUE'\n",
      'child.ts':
        "import { spawnSync } from 'node:child_process'\nspawnSync('node', [], { windowsHide: true, env: { VALUE: 'yes' } })\n",
      'registered-child.ts':
        "import { spawnSync } from 'node:child_process'\nimport { MakerEnvironment } from '../.maker/environment.ts'\nspawnSync('node', [], { windowsHide: true, env: MakerEnvironment.independentTests() })\n",
    },
    { jsx: 'preserve' },
  )
  mkdirSync(join(root, '.maker'))
  writeFileSync(
    join(root, '.maker/environment.ts'),
    'export class MakerEnvironment { static independentTests() { return process.env } }\n',
  )
  writeFileSync(join(root, '.maker/other.mjs'), 'const { env } = process\n')
  writeFileSync(join(root, 'entry.mjs'), "import { env as values } from 'node:process'\n")
  const { diagnostics } = await service.check(root)
  assert.deepEqual(
    diagnostics
      .filter((d) => d.rule === 'maker-process/environment' || d.message.startsWith('子进程环境'))
      .map((d) => d.file)
      .sort(),
    [
      '.maker/other.mjs',
      'entry.mjs',
      'src/alias.ts',
      'src/child.ts',
      'src/direct.ts',
      'src/external.ts',
      'src/page.tsx',
    ],
  )
  const filename = join(root, 'src/page.tsx')
  const page = new Linter({ cwd: root }).verify(
    readFileSync(filename, 'utf8'),
    {
      files: ['src/**/*.tsx'],
      languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
      plugins: { 'maker-process': { rules: { environment: BackgroundProcess.environment } } },
      rules: { 'maker-process/environment': 'error' },
    },
    { filename },
  )
  assert.deepEqual(
    page.map((item) => item.ruleId),
    ['maker-process/environment'],
  )
})

/**
 * @need verification: verification-text-overflow-lint
 */
test('MK059 warns when static text height exceeds the box inner height', () => {
  const source = ts.createSourceFile(
    'src/page.tsx',
    [
      'export default function Page() {',
      '  return (',
      '    <Panel>',
      '      <Label height={20} fontSize={32} text="标题" />',
      '      <Label height={40} fontSize={32} lineHeight={1} text="标题" />',
      '      <Label height={40} fontSize={32} lineHeight={1.5} text="标题" />',
      '      <Label height={40} fontSize={32} padding={12} text="标题" />',
      '      <Label height={40} fontSize={16} text={"a\\nb\\nc"} />',
      '      <Label height={20} fontSize={32} minFontSize={8} text="标题" />',
      '      <Label height="100%" fontSize={32} text="标题" />',
      '      <Button height={20} fontSize={32} text="开始" />',
      '      <RichText height={20} fontSize={16} text="说明" />',
      '    </Panel>',
      '  )',
      '}',
    ].join('\n'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  )
  assert.deepEqual(
    TextOverflow.check(source).map((finding) => {
      const { line }: ts.LineAndCharacter = source.getLineAndCharacterOfPosition(
        finding.site.getStart(source),
      )
      return [line + 1, finding.message]
    }),
    [
      [4, '警告：文字高度 32 超过文本框内高 20。字号 32、行高 1、1 行。'],
      [6, '警告：文字高度 48 超过文本框内高 40。字号 32、行高 1.5、1 行。'],
      [7, '警告：文字高度 32 超过文本框内高 16。字号 32、行高 1、1 行。'],
      [8, '警告：文字高度 48 超过文本框内高 40。字号 16、行高 1、3 行。'],
      [11, '警告：文字高度 32 超过文本框内高 20。字号 32、行高 1、1 行。'],
      [12, '警告：文字高度 22.4 超过文本框内高 20。字号 16、行高 1.4、1 行。'],
    ],
  )
})

/**
 * @need verification: verification-text-overflow-lint
 */
test('MK059 is reported by check with source position and failure status', async (t) => {
  const root = CheckProject.create(
    t,
    {
      'page.tsx': 'export default <Label height={18} fontSize={28} text="关卡" />\n',
    },
    { jsx: 'preserve' },
  )
  const cli = spawnSync(
    process.execPath,
    ['src/bootstrap/main.ts', 'check', '--project', root, '--json'],
    { encoding: 'utf8', windowsHide: true },
  )
  assert.equal(cli.status, 1, cli.stderr)
  const report: import('../src/inspection/CheckService.ts').CheckResult = JSON.parse(cli.stdout)
  assert.deepEqual(
    report.diagnostics
      .filter((d) => d.rule === 'MK059')
      .map((d) => [d.file, d.line, d.column, d.message]),
    [['src/page.tsx', 1, 23, '警告：文字高度 28 超过文本框内高 18。字号 28、行高 1、1 行。']],
  )
})

/**
 * @need verification: verification-text-overflow-lint
 */
test('游戏 TSX 检查内框、折行、裁切和可静态确定的约束', () => {
  const view = ts.createSourceFile(
    'game.tsx',
    `<Panel width={200} height={80} overflow="hidden">
 <Label width="50%" height={24} fontSize={24} text="超过四个字" />
 <Label width={100} height={50} fontSize={20} paddingHorizontal={6} text="五个中文字" whiteSpace="nowrap" />
 <Label width={100} height="25%" fontSize={24} text="字" />
 <Label position="absolute" left={150} width={60} height={30} fontSize={16} text="字" />
 <Label width={100} height={30} fontSize={20} text="字" minFontSize={22} />
 <Label width={100} height={40} fontSize={20} text="正好五个字" />
 <Label width={100} height={20} fontSize={20} text="正好五个字" borderWidth={1} maxLines={2}/>
 <Panel opacity={1.1} minWidth={70} maxWidth={50} />
 <Panel backgroundFit="sliced" />
 <Sprite src={atlas} sheet={sheet} />
 <Label width={80} height={30} fontSize={20} text="正好五个字" minFontSize={16} />
 <Label width={80} fontSize={20} maxLines={1} text={"a\\nb"} />
 <Button onClick={play} pointerEvents="none" />
 <Label width={39} fontSize={20} height={40} text="三行字" />
 <TextField width={48} height={20} fontSize={20} placeholder="手机号" />
 <RichText content="多行内容" height={20} width={28} />
 <Panel height={5} borderWidth={5} />
 <Label width={12} height={42} fontSize={20} text="ab" />
 </Panel>`,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  )
  assert.deepEqual(
    TextOverflow.check(view).map((f) => [
      view.getLineAndCharacterOfPosition(f.site.getStart()).line + 1,
      f.rule,
    ]),
    [
      [2, 'MK059'],
      [3, 'MK059'],
      [4, 'MK059'],
      [5, 'MK059'],
      [6, 'MK060'],
      [8, 'MK059'],
      [9, 'MK060'],
      [9, 'MK060'],
      [10, 'MK060'],
      [11, 'MK060'],
      [13, 'MK059'],
      [14, 'MK060'],
      [15, 'MK059'],
      [16, 'MK059'],
      [17, 'MK059'],
    ],
  )
})
/**
 * @need verification: verification-environment-registry
 */
test('registered child environments are independent snapshots', () => {
  const independent = MakerEnvironment.independentTests()
  const child = spawnSync(
    process.execPath,
    ['-p', 'Object.hasOwn(process.env, "NODE_TEST_CONTEXT")'],
    { windowsHide: true, encoding: 'utf8', env: MakerEnvironment.independentTests() },
  )
  assert.equal(child.status, 0, child.stderr)
  assert.equal(child.stdout.trim(), 'false')
  assert.equal(Object.hasOwn(MakerEnvironment.linuxScreenshot(), 'NODE_TEST_CONTEXT'), true)
  const next = MakerEnvironment.independentTests()
  assert.notStrictEqual(next, independent)
  assert.deepEqual(next, independent)
})
