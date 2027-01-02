import { MakerWorkflow } from '../src/application/maker/MakerWorkflow.ts'
import { ProjectCommand } from '../src/bootstrap/ProjectCommand.ts'
import { ValidationResources } from '../src/infrastructure/maker-web.ts'
import { staticOop } from 'static-oop-for-aot'
import { ESLint, Linter } from 'eslint'
import { createJiti } from 'jiti'
import { runJscpd } from 'jscpd'
import { createRequire, findPackageJSON } from 'node:module'
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'
import { MakerServices } from '../src/cli/maker/services.ts'
const { services: serviceTable, serviceInput, serviceMessage } = MakerServices
import { MakerOptions } from '../src/cli/maker/options.ts'
import { MakerReceipt } from '../src/cli/maker/receipts.ts'
import { CloudWorkspace } from '../src/application/cloud.ts'
import { GitWorkspaceAdapter } from '../src/infrastructure/GitWorkspaceAdapter.ts'
const { commitWorkspace } = GitWorkspaceAdapter
const { cloudWorkspace, previewArguments } = CloudWorkspace
import { RuntimeCheck } from '../src/cli/runtime-options.ts'
import { RuntimeReport } from '../src/application/RuntimeReport.ts'
const { assessReport, reportSchema } = RuntimeReport
const { runtimeOptions } = RuntimeCheck
import { WebRuntimeInstall } from '../src/infrastructure/web-install.ts'
import { MakerMetadata } from '../src/infrastructure/maker-meta.ts'
const { resourceUuid } = MakerMetadata
import { MakerCommand } from '../src/cli/maker/maker.ts'
import Ajv from 'ajv'
import { AssetConfig } from '../src/compiler/AssetConfig.ts'
import { MakerConfiguration } from '../src/compiler/MakerConfiguration.ts'
import { UiTsxCompiler } from '../src/compiler/UiTsxCompiler.ts'
import { MakerProject } from '../src/application/maker/project.ts'
import { MakerAdapter, type MakerLibraryExports } from '../src/infrastructure/maker/library.ts'
const makerLibrary = MakerAdapter.load
import initialization from '../docs/requirements/sources/initialization.json' with { type: 'json' }
import { AuthorWorkspace } from './author-workspace.ts'
import { MakerEnvironment } from '../src/infrastructure/environment.ts'
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import {
  chmodSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
  mkdirSync,
} from 'node:fs'
import { basename, dirname, join, posix, resolve } from 'node:path'
import { test } from 'node:test'
import prettier from 'prettier'
import ts from 'typescript'
import luaparse from 'luaparse'
import { ProjectScaffolder } from '../src/workspace/ProjectScaffolder.ts'

import { SdkSource } from './sdk-architecture.ts'
const files = new ProjectScaffolder().create()

/**
 * @need verification: verification-scaffold-complete
 */
test('脚手架和内置 Maker 服务禁止向游戏根目录写入 .maker、config 或 examples', () => {
  const embedded = SdkSource.read('src/infrastructure/maker/maker.bundle')
  for (const path of ['".maker"', '".maker/', '"examples/', '".maker\\\\']) {
    assert.equal(embedded.includes(path), false, path)
  }
  for (const path of files.keys()) {
    assert.ok(!['.maker', 'config', 'examples'].includes(path.split('/')[0]!.toLowerCase()), path)
  }
})

/**
 * @need verification: verification-tsx-duplicate-exclusion
 * @need verification: verification-scaffold-complete
 * @need verification: test-audit-not-commit-gate
 */
test('提交钩子直接使用当前工作区的检查入口', () => {
  assert.deepEqual(
    [...files.keys()].filter((path) => path.startsWith('.maker/') || path.startsWith('bin/')),
    [],
  )
  assert.equal(
    readFileSync('.githooks/pre-commit', 'utf8').replaceAll('\r\n', '\n'),
    '#!/bin/sh\nset -eu\nexec node src/bootstrap/main.ts check --stages all\n',
  )
  assert.equal(files.get('.githooks/pre-commit'), '#!/bin/sh\nset -eu\nexec node --run check\n')
})

/**
 * @need verification: verification-pnpm
 * @need verification: ver-lua-types
 * @need verification: test-governance-trace
 * @need verification: verification-game-jscpd
 * @need verification: verification-scaffold-complete
 */
test('virtual project contains exactly the allowed SDK sources, config and formatted declarations', async () => {
  assert.ok(!files.has('docs/maker-api.md'))
  assert.equal(existsSync('templates/game/.maker'), false)
  assert.equal(existsSync('test/fixtures/store'), false)
  assert.equal(
    [...files.keys()].some((file) => file.startsWith('examples/')),
    false,
  )
  const templates = AuthorWorkspace.templates
  AuthorWorkspace.assertDelivery(files)
  assert.deepEqual(JSON.parse(files.get('.project/assets.json')!), {
    $schema: '../node_modules/maker-ts/src/compiler/schemas/assets.schema.json',
    prune: { enabled: false, keep: [] },
    images: { enabled: false, format: 'auto', quality: 80, exclude: [], files: [] },
  })
  const nodeConfig = JSON.parse(files.get('tsconfig.node.json')!)
  assert.deepEqual(nodeConfig.compilerOptions.types, ['node', 'maker-ts', 'lua-types/5.4'])
  assert.equal(nodeConfig.compilerOptions.rootDirs, undefined)
  assert.deepEqual(nodeConfig.include, [
    'test/**/*.ts',
    '.githooks/**/*.ts',
    '_build/types/**/*.d.ts',
    'eslint.config.ts',
  ])
  assert.deepEqual(JSON.parse(files.get('.githooks/tsconfig.json')!), {
    extends: '../tsconfig.node.json',
  })
  assert.equal(
    JSON.parse(files.get('tsconfig.json')!).compilerOptions.types.includes('node'),
    false,
  )
  assert.ok(!files.has('package-lock.json'))
  assert.equal(files.get('GLOSSARY.toml')!, SdkSource.read('GLOSSARY.toml'))
  const guide = files.get('AGENTS.md')!
  assert.notEqual(guide, SdkSource.read('AGENTS.md'))
  const begin = guide.indexOf('<!-- maker-ts:begin -->')
  const end = guide.indexOf('<!-- maker-ts:end -->')
  assert.ok(begin >= 0 && end > begin)
  const managed = guide.slice(begin, end)
  for (const rule of ['硬性禁止 NIH', '成熟外部依赖', '必须直接复用其公开接口'])
    assert.ok(managed.includes(rule), rule)
  const upstream = 'node_modules/@taptap/maker-mcp/'
  assert.equal(SdkSource.read('docs/maker-cli-license.txt'), SdkSource.read(upstream + 'LICENSE'))
  assert.equal(files.get('.agents/skills/LICENSE'), SdkSource.read(upstream + 'LICENSE'))
  const { version } = JSON.parse(SdkSource.read(upstream + 'package.json'))
  for (const doc of [guide, files.get('.agents/skills/README.md')!])
    assert.ok(doc.includes('https://www.npmjs.com/package/@taptap/maker-mcp/v/' + version))
  for (const term of ['maker-ts 工作区', 'TS 游戏工作区', 'Maker Lua 工作区']) {
    assert.ok(guide.includes(term))
    assert.ok(files.get('GLOSSARY.toml')!.includes('zh = "' + term + '"'))
  }
  for (const step of [
    '无需进入',
    'npm run maker -- image generate',
    'project.json',
    'settings.json',
    'resources.json',
    'i18n.json',
    'docs/requirements/index.rst',
    'npm ci --include=dev',
    'npm ls --include=dev maker-ts --depth=0',
    'maker-ts 自动识别并适配远端和本地开发环境',
    'npm run maker -- feedback',
    'dist/latest.json',
    'assets.screenshot_urls[i]',
    'availableParallelism',
    'cpu.max',
    '有效并行度',
    '只提交当前仓库，无需执行 `git push`',
    '要把改动同步到远端，需要提交并推送',
    'npm run check:types',
    'npm run check',
    'npm run check:duplicates',
    'npm run build',
    'npm test',
    'npm run requirements:build',
    'npm run requirements:audit',
    '_build/requirements/local/graph/output/index.html',
    'built-assets/',
    'scripts/',
    'npm run init',
    'npm run test:runtime',
    'npm run test:visual --',
    '_build/verification/<运行 ID>/',
    'maker-evidence.json',
    'screenshots',
    'screenshotFrame',
    'runtime.log',
    'typescript.log',
    '自动映射 Lua 堆栈',
    'npm run build -- --reinit',
    'Time.instance.GetTimeStep()',
    'UI.SetRoot',
  ])
    assert.ok(guide.includes(step), step)
  for (const path of templates)
    assert.equal(files.get(path)!, SdkSource.read('templates/game/' + path), path)
  for (const path of templates.filter((p) => p.endsWith('/SKILL.md'))) {
    const [start, front, body] = files.get(path)!.split('---')
    assert.equal(start, '')
    assert.ok(front!.includes('name: ' + path.split('/')[2] + '\n'))
    assert.ok(front!.includes('description: '))
    assert.ok(body!.trim().length > 0, path)
    assert.ok(
      files
        .get('.agents/skills/README.md')!
        .includes('(' + path.slice('.agents/skills/'.length) + ')'),
      path,
    )
  }
  const manifest = JSON.parse(files.get('package.json')!)
  const tool = JSON.parse(SdkSource.read('package.json'))
  assert.deepEqual(tool.devEngines.packageManager, {
    name: 'pnpm',
    version: '11.1.2',
    onFail: 'error',
  })
  assert.equal(manifest.devEngines, undefined)
  assert.deepEqual(manifest.engines, tool.engines)
  assert.deepEqual(manifest.prettier, tool.prettier)
  assert.ok(!guide.includes('pnpm'))
  const config = JSON.parse(files.get('tsconfig.json')!)
  assert.equal(config.compilerOptions.strict, true)
  assert.equal(config.compilerOptions.rootDir, './src')
  assert.equal(config.compilerOptions.noUncheckedIndexedAccess, true)
  assert.deepEqual(config.compilerOptions.types, ['maker-ts', 'lua-types/5.4'])
  assert.deepEqual(config.include, ['src/**/*.ts', 'src/**/*.tsx', '_build/types/**/*.d.ts'])
  assert.equal(manifest.maker, undefined)
  assert.equal(manifest.scripts['check:eslint'], 'eslint .')
  assert.equal(existsSync('templates/game/eslint.config.ts'), false)
  const expectedDependencies = new Map([['maker-ts', tool.version]])
  for (const name of [
    'eslint',
    'tsx',
    'static-oop-for-aot',
    '@lilysandros/requirements-trace',
    'prettier',
  ])
    expectedDependencies.set(name, tool.dependencies[name])
  for (const name of [
    'typescript',
    'typescript-eslint',
    'jiti',
    'jscpd',
    'lua-types',
    '@typescript-to-lua/language-extensions',
    '@types/node',
    '@lilysandros/eslint-plugin-native-methods',
  ])
    expectedDependencies.set(name, tool.devDependencies[name])
  assert.deepEqual(manifest.devDependencies, Object.fromEntries(expectedDependencies))
  assert.equal(tool.scripts.jscpd, 'jscpd --config templates/game/.jscpd.json src')
  assert.equal(manifest.scripts['check:duplicates'], 'jscpd --config .jscpd.json src')
  assert.equal(manifest.scripts.test, 'node --import=tsx --test test/*.test.ts')
  assert.equal(manifest.scripts.check, 'maker-ts check')
  assert.equal(manifest.scripts['requirements:build'], 'requirements-trace build local')
  assert.equal(manifest.scripts['requirements:audit'], 'requirements-trace check')
  const workflow = files.get('docs/requirements/ubproject.toml')!
  assert.ok(!files.has('requirements-trace.toml'))
  assert.ok(files.get('docs/architecture/model.c4')!.includes("'docs/architecture/**/*.c4'"))
  assert.ok(
    ![...files.keys()].some(
      (file) => file.startsWith('tools/') || file.startsWith('requirements/'),
    ),
  )
  assert.ok(workflow.includes('[workflow]\naudit = "off"\nbdd = false\nrequire_anchors = true'))
  assert.equal(manifest.devDependencies['typescript-to-lua'], undefined)
  for (const [filepath, text] of files) {
    if (['tsconfig.json', 'tsconfig.node.json'].includes(filepath)) {
      const project = JSON.parse(text)
      assert.equal(text, JSON.stringify(project, null, 2) + '\n')
      assert.equal(project.compilerOptions.noUnusedLocals, undefined, filepath)
      assert.equal(project.compilerOptions.noUnusedParameters, undefined, filepath)
      continue
    }
    if (!['.ts', '.json'].some((ext) => filepath.endsWith(ext))) continue
    assert.equal(await prettier.check(text, { filepath, ...manifest.prettier }), true, filepath)
    if (!filepath.endsWith('.json'))
      assert.deepEqual(
        (
          ts.createSourceFile(filepath, text, ts.ScriptTarget.Latest, true) as ts.SourceFile & {
            parseDiagnostics: readonly ts.Diagnostic[]
          }
        ).parseDiagnostics,
        [],
      )
  }
})

/**
 * @need verification: verification-asset-build
 * @need verification: verification-scaffold-complete
 */
test('模板配置引用随包交付的 Schema，资源选项与 Zod 输入一致', () => {
  const ajv = new Ajv()
  for (const name of ['project', 'settings', 'resources', 'i18n', 'assets']) {
    const config = JSON.parse(files.get('.project/' + name + '.json')!)
    const path = 'src/compiler/schemas/' + name + '.schema.json'
    assert.equal(config.$schema, '../node_modules/maker-ts/' + path)
    const schema = JSON.parse(SdkSource.read(path))
    const validate = ajv.compile(schema)
    assert.ok(validate(config), ajv.errorsText(validate.errors))
    if (name === 'assets') {
      assert.deepEqual(schema, AssetConfig.jsonSchema())
      for (const images of [{ quality: 101 }, { format: 'jpg' }, { files: [{}] }, { quailty: 80 }])
        assert.equal(validate({ images }), false, JSON.stringify(images))
    }
  }
  const options = AssetConfig.load(resolve('templates/game'), '{"images":{"quality":45}}').options
  assert.deepEqual(Object.keys(options).sort(), ['images', 'prune'])
  assert.equal(options.images.quality, 45)
  assert.equal(options.prune.enabled, false)
})

async function checkThrowsReferences(eslint: ESLint, filePath: string): Promise<void> {
  const source = [
    "import type { CheckedException, UncheckedException } from 'static-oop-for-aot'",
    'export interface Worker {',
    '  /** @throws {CheckedException} */',
    '  run(): void',
    '  /** @throws {MissingError} */',
    '  missing(): void',
    '}',
  ].join('\n')
  const [result] = await eslint.lintText(source, { filePath })
  assert.ok(result)
  assert.equal(result.fatalErrorCount, 0, JSON.stringify(result.messages))
  const unused = result.messages.filter((m) => m.ruleId === '@typescript-eslint/no-unused-vars')
  assert.deepEqual(
    unused.map((m) => source.slice(m.column - 1, m.endColumn! - 1)),
    ['UncheckedException'],
  )
  assert.deepEqual(
    result.messages.filter((m) => m.ruleId === 'jsdoc/no-undefined-types').map((m) => m.line),
    [5],
  )
}

/**
 * @need verification: verification-check-diagnostics
 * @need verification: verification-scaffold-complete
 */
test('生成的 ESLint 配置在 TS、TSX 和本地化源码默认全开静态规则并检查 JSDoc 引用', async () => {
  const filename = resolve('eslint.config.ts')
  const source = files.get('eslint.config.ts')!
  const inherited = [
    '@typescript-eslint/no-unused-vars',
    'jsdoc/no-undefined-types',
    'jsdoc/require-throws-type',
  ]
  for (const rule of inherited) assert.equal(source.includes(rule), false, rule)
  const generated = await createJiti(filename, { fsCache: false }).evalModule(source, { filename })
  assert.ok(generated && typeof generated === 'object' && 'default' in generated)
  assert.ok(Array.isArray(generated.default))
  const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: generated.default })
  const preset = new ESLint({
    overrideConfigFile: true,
    overrideConfig: staticOop({ rules: 'all' }),
  })
  const all: Linter.Config = await preset.calculateConfigForFile('src/main.ts')
  assert.ok(all.rules)
  for (const file of ['src/main.ts', 'src/panel.tsx', 'src/i18n.ts', 'src/i18n/en.ts']) {
    const config: Linter.Config = await eslint.calculateConfigForFile(file)
    assert.ok(config.rules)
    for (const rule of [
      ...inherited,
      'native-methods/no-native-methods',
      'static-oop/checked-exceptions',
      'static-oop/closed-world',
      'static-oop/no-reflection',
      'static-oop/require-fallback-reason',
    ]) {
      const setting: unknown = config.rules[rule]
      assert.ok(Array.isArray(setting), rule)
      assert.equal(setting[0], 2, file + ' ' + rule)
    }
    assert.equal(Object.hasOwn(config.rules, '@typescript-eslint/no-extraneous-class'), false, file)
    for (const [rule, expected] of Object.entries(all.rules)) {
      if (!rule.startsWith('static-oop/')) continue
      const setting: unknown = config.rules[rule]
      assert.ok(Array.isArray(expected) && Array.isArray(setting), rule)
      assert.equal(setting[0], expected[0], file + ' ' + rule)
    }
  }
  await checkThrowsReferences(eslint, 'src/workspace/GameConfiguration.ts')
  const [report] = await eslint.lintText(
    [
      'export class Price {',
      '  private constructor() {}',
      '  public static read(items: number[]): number {',
      '    Object.keys(items)',
      '    return items[0] ?? 0',
      '  }',
      '}',
    ].join('\n'),
    { filePath: 'src/workspace/GameConfiguration.ts' },
  )
  assert.ok(report)
  assert.equal(report.fatalErrorCount, 0)
  for (const [rule, line] of [
    ['static-oop/closed-world', 4],
    ['static-oop/no-reflection', 4],
    ['static-oop/require-fallback-reason', 5],
  ] as const)
    assert.ok(
      report.messages.some((m) => m.ruleId === rule && m.line === line && m.severity === 2),
      rule,
    )
})

/**
 * @need verification: verification-game-jscpd
 */
test('game jscpd skips short clones and support files but reports long TypeScript clones', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'maker-jscpd-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  const src = join(cwd, 'src')
  mkdirSync(join(src, 'sdk', 'facts'), { recursive: true })
  const scan = (...args: string[]) => {
    const result = runJscpd(['src', '--reporters=json', '--output=.', ...args], {
      cwd,
      encoding: 'utf8',
      windowsHide: true,
    })
    assert.equal(result.status, 0, result.stderr)
    return JSON.parse(readFileSync(join(cwd, 'jscpd-report.json'), 'utf8')).duplicates
  }
  const short = Array.from({ length: 7 }, (_, i) => `score += bonus[${i}] * factor${i}`).join('\n')
  const long = Array.from({ length: 14 }, (_, i) => `player.move(x${i}, y${i}, speed${i})`).join(
    '\n',
  )
  for (const name of ['a', 'b']) {
    writeFileSync(join(src, name + '.ts'), short)
    writeFileSync(join(src, name + '-move.ts'), long)
  }
  assert.equal(scan().length, 2)
  for (const file of ['view.tsx', 'types.d.ts', 'sdk/facts/data.ts'])
    writeFileSync(join(src, file), long)
  const config = '.jscpd.json'
  writeFileSync(join(cwd, config), files.get(config)!)
  const clones = scan('--config', config)
  assert.equal(clones.length, 1)
  assert.deepEqual(
    [basename(clones[0].firstFile.name), basename(clones[0].secondFile.name)].sort(),
    ['a-move.ts', 'b-move.ts'],
  )
})

/**
 * @need verification: verification-game-jscpd
 */
test('initialize does not restore removed jscpd scripts or config', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-no-jscpd-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  mkdirSync(join(root, '.maker-mcp'), { recursive: true })
  mkdirSync(join(root, '.project'), { recursive: true })
  writeFileSync(join(root, 'maker.json'), JSON.stringify({ appId: 'sample' }))
  writeFileSync(join(root, '.maker-mcp/config.json'), JSON.stringify({ project_id: 'sample' }))
  for (const name of ['project', 'settings', 'i18n', 'resources']) {
    writeFileSync(
      join(root, '.project/' + name + '.json'),
      SdkSource.read('templates/game/.project/' + name + '.json'),
    )
  }
  writeFileSync(join(root, 'AGENTS.md'), '# custom\n')
  writeFileSync(
    join(root, 'package.json'),
    JSON.stringify(
      {
        name: 'game',
        type: 'module',
        scripts: { check: 'maker-ts check' },
        devDependencies: {},
      },
      null,
      2,
    ) + '\n',
  )
  MakerProject.initialize(root)
  const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  assert.equal(manifest.scripts['check:duplicates'], undefined)
  assert.equal('jscpd' in manifest.devDependencies, false)
  assert.equal(existsSync(join(root, '.jscpd.json')), false)
})

/**
 * @need verification: verification-scaffold-complete
 */
test('game skills resolve their references and use the TS workspace for each workflow', () => {
  const tasks = {
    'maker-game-change': 'docs/requirements/index.rst',
    'maker-i18n-workflow': 'Language_en<typeof source>',
    'maker-sdk-lookup': 'node_modules/maker-ts/src/sdk/public/',
    'taptap-maker-local': 'maker.json',
    'taptap-maker-dev-kit-guide': 'node_modules/maker-ts/src/sdk/public/',
    'taptap-maker-plugin-lifecycle': 'npm run maker -- doctor',
    'update-taptap-mcp': 'npm run maker -- doctor',
    'maker-project-check': '_build/asset-report.json',
    'maker-ui-workflow': 'UI.LoadJSON',
    'maker-ui-bbox-workflow': 'TSX',
    'seedream-ui-workflow': 'design-pixels',
    'ui-split': 'bindings.json',
    'lua-ui-to-json': '源码映射',
    'maker-hd2d-scene-workflow': '透视相机',
    'maker-scene-furniture-workflow': 'scene.json',
    'maker-sprite-stack-workflow': 'maker/assets',
  }
  for (const [name, term] of Object.entries(tasks)) {
    const skill = files.get('.agents/skills/' + name + '/SKILL.md')!
    assert.ok(skill.includes(term), name)
  }
  for (const [path, text] of files) {
    if (!path.startsWith('.agents/skills/') || !path.endsWith('.md')) continue
    for (const reference of text.split('](').slice(1)) {
      const link = reference.split(')')[0]!
      if (!link.startsWith('https://'))
        assert.ok(files.has(posix.join(posix.dirname(path), link)), path + ' -> ' + link)
    }
    for (const legacy of [
      'pnpm ',
      'npm install -g',
      'npm install maker-ts',
      'npx --yes=false maker-ts',
      'npm run import -- ',
      'maker.json.cli',
      'examples/store/',
      'maker_status_lite',
      'git -C build-artifacts',
      '--target-dir',
      '<CLI>',
      'taptap-maker init',
      'maker_build_current_directory',
      '.maker/sdk/',
      'npm run sync-sdk',
      'src/sdk/api/',
      'taptap-maker agents update',
      'scripts/LuaTween.lua',
      'scripts/assemble-ui.mjs',
    ])
      assert.ok(!text.includes(legacy), path + ' -> ' + legacy)
  }
})

/**
 * @need verification: verification-scaffold-complete
 */
test('初始化指南连接多语言与 UI 技能，关卡示例保留节点和点击绑定', () => {
  const i18n = 'maker-i18n-workflow/SKILL.md'
  const ui = 'maker-ui-workflow/SKILL.md'
  for (const [path, related] of [
    [i18n, ui],
    [ui, i18n],
  ] as const) {
    assert.ok(files.get('AGENTS.md')!.includes('](.agents/skills/' + path + ')'), path)
    const skill = files.get('.agents/skills/' + path)!
    assert.ok(skill.includes('](../' + related + ')'), path)
    const examples = skill.split('```ts\n').slice(1)
    assert.ok(examples.length > 0, path)
    for (const block of examples) {
      const code = block.split('```')[0]!
      assert.deepEqual(ts.transpileModule(code, { reportDiagnostics: true }).diagnostics, [], path)
    }
  }
  const page = files
    .get('.agents/skills/' + ui)!
    .split('```tsx\n')[1]!
    .split('```')[0]!
  const layout = JSON.parse(new UiTsxCompiler().toJson(page, 'LevelPanel.tsx'))
  assert.equal(layout.children[0].id, 'level')
  assert.equal(layout.children[1].onClick, '$advance')
})

/**
 * @need verification: verification-maker-workspace-commands
 */
test('Maker MCP 产物直接导出操作，无需整包工厂与运行时注入', () => {
  const upstream: MakerLibraryExports = createRequire(import.meta.url)(
    '../src/infrastructure/maker/maker.bundle',
  )
  assert.equal(upstream.version, '1.0.1')
  assert.deepEqual(upstream.parseArgs(['apps']).command, ['apps'])
})

/**
 * @need verification: verification-maker-workspace-commands
 * @need verification: verification-maker-command-selection
 */
test('Maker command declarations cover the embedded operations and help never dispatches them', async (t) => {
  const command = new MakerCommand(
    new MakerWorkflow(
      {
        sourceMaps: ProjectCommand.sourceMaps,
        commit: ProjectCommand.commit,
        async check() {
          assert.fail('unexpected check')
        },
        async build() {
          assert.fail('help invoked project')
        },
      },
      MakerAdapter.load,
    ),
  )
  const output: string[] = []
  t.mock.method(console, 'log', (text: string) => output.push(text))
  const help = async (...args: string[]) => {
    assert.equal(await command.run(args), 0, args.join(' '))
    return output.pop()!
  }
  const top = await help('help')
  assert.ok(top.includes('doctor') && top.includes('runtime refresh'))
  const specification = SdkSource.read('docs/requirements/sources/maker-commands.rst')
  const namesIn = (text: string) =>
    text
      .split('\n')
      .filter((line) => line.startsWith('* ``'))
      .map((line) => line.split('``')[1]!)
  const [shown, hidden] = specification.split('\n隐藏清单\n')
  const allowed = namesIn(shown!)
  const actual = top
    .split('\n')
    .slice(2)
    .map((line) => line.split('  ')[0]!)
    .filter(Boolean)
  assert.deepEqual(actual.sort(), allowed.sort())
  for (const name of allowed)
    assert.ok((await help(...name.split(' '), '--help')).includes('npm run maker -- ' + name))
  const video = await help('video', 'create', '--help')
  for (const phrase of ['明确要求', '1000 积分', '168 积分', '--confirmed', '120 秒'])
    assert.ok(video.includes(phrase), phrase)
  assert.ok((await help('voice', 'confirm', '--help')).includes('明确接受推荐'))
  assert.ok((await help('model', '--help')).includes('展示全部预览'))
  t.mock.method(console, 'error', () => {})
  for (const name of namesIn(hidden!)) {
    assert.equal(await command.run(name.split(' ')), 2, name)
    assert.equal(await command.run(['help', ...name.split(' ')]), 2, name)
  }
  assert.equal(await command.run(['canvas', 'future-action']), 2)
  assert.equal(await help('runtime', '--help'), await help('help', 'runtime'))
  const services = [
    'submit',
    'image generate',
    'image edit',
    'model',
    'music',
    'video create',
    'video query',
    'sound generate',
    'dialogue',
    'voice audition',
    'voice confirm',
    'qrcode',
    'whitelist',
    'ads',
    'feedback',
  ]
  for (const name of services) {
    const usage = await help(...name.split(' '), '--help')
    assert.ok(usage.startsWith('npm run maker -- ' + name))
    assert.ok(usage.includes('操作指引') && usage.includes('避免重复请求'), name)
    const service = serviceTable.find((entry) => entry.name === name)!
    assert.ok(service.guide.length && service.guide.every((line) => usage.includes(line)), name)
    assert.ok(!usage.includes(service.tool), name)
    assert.ok(!usage.includes('--input') && !usage.includes('properties:'))
    for (const field of [
      'target_dir',
      'app_id',
      'build_trigger',
      'files',
      'scriptsPath',
      'confirm_remote_build_without_submit',
    ])
      assert.ok(!usage.includes('--' + field.replaceAll('_', '-') + ' '), field)
  }
})

test('Maker routes every public operation from the game root without calling the network', async (t) => {
  const previous = process.cwd()
  const root = mkdtempSync(resolve('.tmp/dispatch-'))
  const target = root
  t.after(() => {
    process.chdir(previous)
    AuthorWorkspace.close(root)
  })
  process.chdir(root)
  mkdirSync(join(target, '.maker-mcp'), { recursive: true })
  writeFileSync(join(root, 'maker.json'), JSON.stringify({ appId: 'sample' }))
  writeFileSync(join(target, '.maker-mcp/config.json'), JSON.stringify({ project_id: 'sample' }))
  MakerProject.initialize(root)
  const lib = { ...makerLibrary() }
  lib.previewInstallation = () => ({ install_state: 'ready', executable: 'runtime' })
  const calls: string[] = []
  const command = new MakerCommand(
    new MakerWorkflow(
      {
        sourceMaps: ProjectCommand.sourceMaps,
        commit: ProjectCommand.commit,
        async check(directory) {
          assert.equal(directory, root)
          calls.push('check')
          return 0
        },
        async build(directory) {
          assert.equal(directory, root)
          calls.push('build')
          return 0
        },
      },
      () => lib,
    ),
  )
  t.mock.method(console, 'log', () => {})
  t.mock.method(console, 'error', () => {})
  t.mock.method(lib, 'runPatSet', async () => {
    calls.push('login')
  })
  t.mock.method(
    lib,
    'invokeLocal',
    async (request: { command: string[]; options: Record<string, unknown> }) => {
      const name = request.command.join(' ')
      assert.equal(request.options.target_dir, name === 'apps' ? undefined : target)
      calls.push(name)
    },
  )
  t.mock.method(lib, 'workspaceTool', async (name: string, input: Record<string, unknown>) => {
    assert.equal(input.target_dir, target)
    assert.ok(!('commit_cloud' in input))
    calls.push(name)
    return { content: [] }
  })
  t.mock.method(
    lib,
    'executePreviewOperation',
    async (action: string, options: Record<string, unknown>) => {
      assert.equal(options.target_dir, target)
      calls.push(options.update ? 'update' : action)
      return { ok: true }
    },
  )
  assert.equal(
    await command.run(['submit', '--input', '{"confirm_remote_build_without_submit":true}']),
    2,
  )
  assert.equal(calls.length, 0)
  const operations = new Map([
    ['login --pat-stdin', 'login'],
    ['apps', 'apps'],
    ['canvas audio-characters', 'canvas audio-characters'],
    ['logs watch', 'logs watch'],
    ['submit', 'maker_build_current_directory'],
    ['image generate --prompt 图标 --size 64x64 --name coin', 'generate_image'],
    ['image edit --image assets/a.png --prompt 图标 --size 64x64 --name coin', 'edit_image'],
    ['model --action query --asset-id a', 'create_3d_asset'],
    ['music --prompt 轻快', 'text_to_music'],
    ['video create --prompt 旋转', 'create_video_task'],
    ['video query --task-id t', 'query_video_task'],
    ['sound generate --prompt 金币', 'text_to_sound_effect'],
    ['dialogue --line 店主:你好', 'text_to_dialogue'],
    [
      'voice audition --character 店主 --description 温和 --line ' + '台词'.repeat(50),
      'audition_voices_for_character',
    ],
    ['voice confirm --character 店主', 'confirm_character_voice'],
    ['qrcode', 'generate_test_qrcode'],
    ['whitelist --user-id 123', 'add_test_whitelist'],
    ['ads', 'get_ad_config'],
    ['feedback', 'get_debug_feedbacks'],
  ])
  for (const action of ['status', 'install', 'update', 'start', 'refresh', 'stop', 'logs'])
    operations.set('runtime ' + action, action)
  assert.equal(await command.run(['doctor']), 0)
  for (const [name, operation] of operations) {
    assert.equal(await command.run(name.split(' ')), 0, name)
    const build = ['submit', 'qrcode', 'runtime start', 'runtime refresh'].includes(name)
    assert.deepEqual(calls.splice(0), build ? ['build', operation] : [operation], name)
  }
  const cloudPath = '.project/project.json'
  t.mock.method(lib, 'getCloudGitStatus', async (appId: string) => {
    assert.equal(appId, 'sample')
    calls.push('status')
    return {
      head: 'before',
      branch: 'main',
      files: [
        { path: cloudPath, indexStatus: ' ', worktreeStatus: 'M' },
        { path: 'other', indexStatus: '?', worktreeStatus: '?' },
      ],
    }
  })
  t.mock.method(lib, 'getCloudGitDiff', async (appId: string, options: unknown) => {
    assert.equal(appId, 'sample')
    assert.deepEqual(options, { path: cloudPath, staged: false })
    calls.push('diff')
    return { patch: '+ changed' }
  })
  const commit = t.mock.method(lib, 'commitCloudGit', async (appId: string, input: unknown) => {
    assert.equal(appId, 'sample')
    assert.deepEqual(input, {
      message: 'chore: commit cloud changes',
      paths: [cloudPath],
      expectedHead: 'before',
    })
    calls.push('commit')
    return { commitSha: 'after' }
  })
  assert.equal(await command.run(['doctor', '--cloud-diff', cloudPath]), 0)
  assert.deepEqual(calls.splice(0), ['status', 'diff'])
  const deliver = ['submit', '--commit-cloud', cloudPath]
  assert.equal(await command.run(deliver), 0)
  assert.deepEqual(calls.splice(0), ['build', 'status', 'commit', 'maker_build_current_directory'])
  commit.mock.mockImplementationOnce(async () => {
    throw new Error('HEAD changed')
  })
  assert.equal(await command.run(deliver), 1)
  assert.deepEqual(calls.splice(0), ['build', 'status'])
  assert.equal(await command.run(['qrcode', '--orientation', 'portrait']), 0)
  assert.equal(
    JSON.parse(SdkSource.read(join(root, '.project/project.json'))).taptap_publish
      .screen_orientation,
    'portrait',
  )
  MakerProject.initialize(root)
  assert.equal(
    JSON.parse(SdkSource.read(join(root, '.project/project.json'))).taptap_publish
      .screen_orientation,
    'portrait',
  )
})

/**
 * @need verification: verification-maker-workspace-commands
 */
test('Maker MCP 1.0.1 UUID v1 matches fixed identity, random and timestamp vectors', () => {
  assert.equal(resourceUuid('作者', 'sample', 0x2345678, 1800000000123), 'EaKzwYbBWv80SC3-TV4lneXR')
  assert.equal(resourceUuid('author', 'game', 0, 1700000000000), 'AAAAAWO3sBsahaAeqJ4X0DRG')
})

test('Maker extracts a model archive in process', async (t) => {
  const cwd = mkdtempSync(resolve('.tmp/model-'))
  t.after(() => AuthorWorkspace.close(cwd))
  // 只含一个 piece.mdl 的小型 ZIP，使用 data URL 走正式下载与解压路径。
  const model = {
    assetId: 'piece',
    format: 'mdl',
    materialization: 'extract',
    targetDirectory: 'assets/model/piece',
    suggestedFileName: 'model.zip',
    modelUrl:
      'data:application/zip;base64,UEsDBAoAAAAAAPYOl12Q+sqyBAAAAAQAAAAJAAkAcGllY2UubWRsVVQFAAGguSprMzANClBLAQIAAAoAAAAAAPYOl12Q+sqyBAAAAAQAAAAJAAkAAAAAAAEAAAAAAAAAAABwaWVjZS5tZGxVVAUAAaC5KmtQSwUGAAAAAAEAAQBAAAAANAAAAAAA',
  }
  const saved = await makerLibrary().saveWorkspaceResult({
    toolName: 'create_3d_asset',
    targetDir: cwd,
    destination: 'assets/props/scene',
    result: { content: [{ type: 'text', text: JSON.stringify({ model_files: [model] }) }] },
  })
  assert.ok(saved.content[0]!.text.includes('assets/props/scene/piece.mdl'), saved.content[0]!.text)
  assert.equal(SdkSource.read(join(cwd, 'assets/props/scene/piece.mdl')).trim(), '30')
})

test('every service maps flat options to declared Maker fields and shows a task-specific receipt', async () => {
  const declared = (await makerLibrary().listMakerTools()).tools
  const cases: Record<string, [string, Record<string, unknown>, string]> = {
    submit: [
      '--multiplayer --max-players 4 --match free_match --match-players 2',
      { mode: 'remote_build', submitResult: { commitHash: 'abcd' } },
      'abcd',
    ],
    'image generate': [
      '--prompt 图 --size 64x64 --reference a --reference b --output assets/new/icon.png',
      { localPath: 'assets/new/icon.png', previewUrl: 'https://unused' },
      'assets/new/icon.png',
    ],
    'image edit': [
      '--image a.png --prompt 图 --size 32x32 --name b',
      { localPath: 'assets/b.png' },
      'assets/b.png',
    ],
    model: [
      '--action start --front a.png --strategy direct --option pbr=true',
      { asset_id: 'a1', preview_assets: { front: { localPath: 'assets/front.png' } } },
      'assets/front.png',
    ],
    music: [
      '--prompt 音乐 --title 歌 --style 流行',
      { music: { title: '歌', localPath: 'assets/a.mp3' } },
      'assets/a.mp3',
    ],
    'video create': [
      '--first a --last b --duration 4',
      { task_id: 't1', status: 'running' },
      'video query --task-id t1',
    ],
    'video query': [
      '--task-id t1',
      { task_id: 't1', status: 'succeeded', localPath: 'assets/a.mp4' },
      'assets/a.mp4',
    ],
    'sound generate': [
      '--prompt 风声 --duration 2 --loop',
      { audio_files: [{ localPath: 'assets/wind.wav' }] },
      'assets/wind.wav',
    ],
    dialogue: [
      '--line 店主:你好:朋友 --line 玩家:你好',
      { audio_files: [{ localPath: 'assets/shop.mp3' }] },
      '店主、玩家',
    ],
    'voice audition': [
      '--character A --description 明亮 --line ' + '字'.repeat(100),
      { candidates: [{ name: '清脆', audioUrl: 'https://audio' }] },
      '清脆',
    ],
    'voice confirm': [
      '--character A --index 1',
      { mapping: { characterName: 'A', voiceId: 'v7' } },
      'v7',
    ],
    qrcode: ['--orientation portrait', { qrcode_url: 'https://qr' }, 'https://qr'],
    whitelist: ['--user-id 42', { success: true }, '42'],
    ads: ['', { config: { reward: 'ad1' } }, 'ad1'],
    feedback: [
      '--user-id 1234567890123456789 --status unread',
      {
        summary: { feedbacks: [{ feedback_id: 45, content: '黑屏', local_log_paths: ['logs/a'] }] },
      },
      '黑屏',
    ],
  }
  const requests = new Map<string, Record<string, unknown>>()
  for (const service of serviceTable) {
    const [args, value, expected] = cases[service.name]!
    const request = serviceInput(
      service,
      process.cwd(),
      MakerOptions.parse(args ? args.split(' ') : [], service.fields),
    )
    const schema = declared.find((item) => item.name === service.tool)!.inputSchema
    for (const key of Object.keys(request.payload))
      assert.ok(key in schema.properties, service.name + ' ' + key)
    for (const key of schema.required || [])
      if (key !== 'target_dir') assert.ok(key in request.payload, service.name + ' ' + key)
    requests.set(service.name, request.payload)
    const response = MakerReceipt.serviceReceipt(
      { structuredContent: { ...value, request_id: 'noise', debug: 'noise' } },
      request.payload,
      service.render,
    )
    assert.ok(
      response.ok &&
        response.summary.includes(expected) &&
        !response.summary.includes('noise') &&
        !response.summary.includes('unused'),
      service.name + ' ' + response.summary,
    )
  }
  assert.equal(requests.size, Object.keys(cases).length)
  assert.deepEqual(requests.get('image generate'), {
    prompt: '图',
    target_size: '64x64',
    name: 'icon',
    reference_images: ['a', 'b'],
  })
  assert.deepEqual(requests.get('submit'), {
    multiplayer: {
      enabled: true,
      max_players: 4,
      match_info: { desc_name: 'free_match', player_number: 2 },
    },
  })
  assert.deepEqual(requests.get('model'), {
    action: 'start',
    payload: { images: { front: 'a.png' }, generation_strategy: 'direct', options: { pbr: true } },
  })
  assert.deepEqual(requests.get('video create'), {
    mode: 'first_last_frame',
    images: [
      { url: 'a', role: 'first_frame' },
      { url: 'b', role: 'last_frame' },
    ],
    duration: 4,
  })
  assert.deepEqual(requests.get('dialogue'), {
    inputs: [
      { character_name: '店主', text: '你好:朋友' },
      { character_name: '玩家', text: '你好' },
    ],
  })
  assert.deepEqual(requests.get('feedback'), {
    user_id: '1234567890123456789',
    status: 1,
    fetch_and_mark_processed: false,
  })
})

test('Maker receipts keep actionable errors, QR links and useful local state', () => {
  const qr = serviceTable.find((s) => s.name === 'qrcode')!
  const render = (value: string) =>
    MakerReceipt.serviceReceipt(
      { content: [{ type: 'text', text: value }] },
      {},
      qr.render,
      qr.renderText,
    ).summary
  assert.equal(
    render('![测试](https://example.invalid/qr.png)'),
    '测试二维码  https://example.invalid/qr.png',
  )
  assert.ok(
    render('Maker QR orientation is not configured yet.\n- next_action: ask').includes(
      '--orientation',
    ),
  )
  assert.equal(
    render('请用手机扫码。\n![测试](https://example.invalid/qr.png)\n十分钟内有效。'),
    '请用手机扫码。\n测试二维码  https://example.invalid/qr.png\n十分钟内有效。',
  )
  const image = serviceTable.find((s) => s.name === 'image generate')!
  const hint = '请检查透明边缘。'
  const saved = {
    localPath: 'assets/generate_image.png',
    message: '请核对尺寸。',
    next_action: hint,
  }
  const result = MakerReceipt.serviceReceipt(
    {
      content: [{ text: JSON.stringify(saved) }, { text: hint }],
      structuredContent: {
        results: [saved],
        message: '请预览成品。',
        next_step: hint,
        hint: '背景应透明。',
      },
    },
    {},
    image.render,
    (s) => serviceMessage(image, s),
  )
  assert.equal(
    result.summary,
    'assets/generate_image.png\n请核对尺寸。\n请检查透明边缘。\n请预览成品。\n背景应透明。',
  )
  const interrupted = MakerReceipt.serviceReceipt(
    {
      isError: true,
      recoveryHint: '请检查原任务。',
      structuredContent: { execution_state: 'unknown', error: '连接中断' },
    },
    {},
    image.render,
  )
  assert.ok(
    !interrupted.ok &&
      interrupted.summary.includes('请检查原任务。') &&
      interrupted.summary.includes('用量'),
  )
  const voice = serviceTable.find((s) => s.name === 'voice confirm')!
  const confirmed = MakerReceipt.serviceReceipt(
    {
      structuredContent: {
        mapping: { characterName: '店主', voiceId: '1' },
        next_step_hint:
          'Call text_to_dialogue with character_name and text. The confirmed voice mapping is reused automatically.',
      },
    },
    {},
    voice.render,
  )
  assert.ok(
    confirmed.summary.includes('店主') &&
      confirmed.summary.includes('npm run maker -- dialogue --line') &&
      !confirmed.summary.includes('text_to_dialogue'),
  )
  const model = serviceTable.find((s) => s.name === 'model')!
  const review = MakerReceipt.serviceReceipt(
    {
      structuredContent: {
        asset_id: 'a',
        step_id: 'review',
        preview: { front: 'https://front', left: 'https://left' },
        preview_assets: { front: { localPath: 'assets/front.png' } },
      },
    },
    {},
    model.render,
  )
  for (const part of ['assets/front.png', 'https://left', '明确同意', '--step-id review'])
    assert.ok(review.summary.includes(part))
  assert.ok(!review.summary.includes('https://front'))
  const failed = MakerReceipt.serviceReceipt(
    { structuredContent: { success: true, download: { success: false, error: 'HTTP 404' } } },
    {},
    image.render,
  )
  assert.equal(failed.ok, false)
  assert.equal(failed.summary, 'HTTP 404')
  for (const path of [
    '../assets/a.png',
    'built-assets/a.png',
    'assets/../built-assets/a.png',
    'assets/bad.meta',
  ])
    assert.throws(() =>
      serviceInput(image, process.cwd(), { prompt: 'x', target_size: '32x32', output: path }),
    )
  const submit = serviceTable.find((s) => s.name === 'submit')!
  const blocked = MakerReceipt.serviceReceipt(
    { isError: true, structuredContent: { settingsStatus: { issues: ['bad entry'] } } },
    {},
    submit.render,
  )
  assert.equal(blocked.summary, '.project/settings.json  bad entry')
  const rejected = MakerReceipt.serviceReceipt(
    {
      isError: true,
      structuredContent: {
        mode: 'submit_failed_before_build',
        submitResult: {
          status: 'failed_after_commit',
          failure: { stderr: '拒绝推送', nextAction: '稍后重试 maker_build_current_directory。' },
        },
      },
    },
    {},
    submit.render,
    (s) => serviceMessage(submit, s),
  )
  assert.ok(
    rejected.summary.includes('本地提交已保留') &&
      rejected.summary.includes('稍后重试 npm run maker -- submit。'),
  )
  const ads = serviceTable.find((s) => s.name === 'ads')!
  const inactive = MakerReceipt.serviceReceipt(
    {
      structuredContent: {
        data: {
          ad: { status: 0, url: 'https://ads' },
          warning: '请先开通。',
          next_action: '完成后重试 get_ad_config。',
        },
      },
    },
    {},
    ads.render,
    (s) => serviceMessage(ads, s),
  )
  assert.ok(
    inactive.summary.includes('https://ads') &&
      inactive.summary.includes('请先开通。') &&
      inactive.summary.includes('完成后重试 npm run maker -- ads。'),
  )
})

test('selected audio and video outputs stay in the game workspace', async (t) => {
  const root = mkdtempSync(resolve('.tmp/selected-art-'))
  t.after(() => AuthorWorkspace.close(root))
  const targetDir = root
  for (const [toolName, destination, payload] of [
    [
      'text_to_sound_effect',
      'assets/sounds/bell.wav',
      {
        audio_files: [
          {
            audioUrl: 'https://example.invalid/bell.wav',
            format: 'wav',
            mimeType: 'audio/wav',
            kind: 'sound_effect',
            targetDirectory: 'assets/audio/sfx',
            suggestedFileName: 'bell.wav',
          },
        ],
      },
    ],
    [
      'text_to_music',
      'assets/songs/a.mp3',
      { success: true, music: { title: 'song', audioUrl: 'https://example.invalid/music.mp3' } },
    ],
    [
      'query_video_task',
      'assets/movies/a.mp4',
      { task_id: '123', status: 'succeeded', cdn_url: 'https://example.invalid/a.mp4' },
    ],
  ] as const) {
    const result = await makerLibrary().saveWorkspaceResult({
      targetDir,
      toolName,
      destination,
      fetchImpl: async () => new Response('sample'),
      result: { content: [{ type: 'text', text: JSON.stringify(payload) }] },
    })
    assert.ok(result.content[0]!.text.includes(destination), result.content[0]!.text)
    assert.equal(SdkSource.read(join(root, destination)), 'sample')
  }
  assert.ok(!existsSync(join(targetDir, 'build-artifacts')))
  assert.ok(!existsSync(join(root, 'assets/audio')))
  assert.ok(!existsSync(join(root, 'assets/video')))
})

test('Maker CLI renders nested MCP text, paths and errors without serializing the envelope', async (t) => {
  const lib = { ...makerLibrary() }
  const command = new MakerCommand(
    new MakerWorkflow(
      {
        sourceMaps: ProjectCommand.sourceMaps,
        commit: ProjectCommand.commit,
        async check() {
          assert.fail('unexpected check')
        },
        async build() {
          return 0
        },
      },
      () => lib,
    ),
  )
  t.mock.method(MakerProject, 'boundApp', () => 'game')
  const stdout: string[] = []
  const stderr: string[] = []
  t.mock.method(console, 'log', (line: string) => stdout.push(line))
  t.mock.method(console, 'error', (line: string) => stderr.push(line))
  const file = 'C:\\new\\test\\图片.png'
  const success = {
    content: [
      { type: 'text', text: '任务完成' },
      {
        type: 'text',
        text: JSON.stringify(
          JSON.stringify({
            task_id: '00045',
            files: [file],
            output: JSON.stringify({ message: '第一行\n第二行' }),
          }),
        ),
      },
      { type: 'text', text: '[info] ' + file },
    ],
  }
  const service = t.mock.method(lib, 'workspaceTool', async () => success)
  const query = () => command.run(['video', 'query', '--task-id', '00045'])
  assert.equal(await query(), 0)
  const report = stdout.pop()!
  for (const part of ['任务完成', '任务  00045', file, '第一行\n第二行', '[info] ' + file])
    assert.ok(report.includes(part), report)
  assert.ok(!report.includes('content') && !report.includes('task_id'))
  service.mock.mockImplementationOnce(async () => ({
    isError: true,
    content: [
      { type: 'text', text: 'MCP error: ' + JSON.stringify({ error: '提交失败\n请检查' }) },
    ],
  }))
  assert.equal(await command.run(['feedback']), 1)
  assert.equal(stderr.pop(), '提交失败\n请检查')
  assert.equal(stdout.length, 0)
  service.mock.mockImplementationOnce(async () => ({
    content: [],
    structuredContent: { task_id: '007' },
  }))
  assert.equal(await query(), 0)
  assert.equal(
    stdout.pop(),
    '任务  007\n至少等待 120 秒再查询  npm run maker -- video query --task-id 007',
  )
  service.mock.mockImplementationOnce(async () => ({
    content: [
      { type: 'text', text: '已生成' },
      { type: 'text', text: '{"task_id":"009"}' },
    ],
    structuredContent: { results: [{ task_id: '009' }, { localPath: file }] },
  }))
  assert.equal(await query(), 0)
  const mixed = stdout.pop()!
  assert.ok(mixed.includes(file) && mixed.split('任务  009').length === 2, mixed)
  service.mock.mockImplementationOnce(async () => {
    throw new Error(JSON.stringify({ message: '输入有误' }))
  })
  assert.equal(
    await command.run([
      'image',
      'generate',
      '--prompt',
      '金币',
      '--name',
      'coin',
      '--size',
      '64x64',
    ]),
    1,
  )
  // eslint-disable-next-line maker-test-regex/usage -- 校验错误消息后紧跟带缩进的首个堆栈帧。
  assert.match(stderr.pop()!, /^Error: message: 输入有误\n\s+at /)
})

/**
 * @need verification: verification-maker-workspace-commands
 * @need verification: verification-case-run
 */
test('Web 安装只校验目标字体的下载字段，拒绝缺少大小的目标', async (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-font-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const font = { fs_path: 'Fonts/MiSans-Regular.ttf', uuid: 'a', hash: 'b', ext: '.ttf' }
  const files = [{ fs_path: 'Shaders/BLGL/varying_cs.def.sc' }, font]
  t.mock.method(globalThis, 'fetch', async (url: URL) =>
    Response.json(
      url.pathname.endsWith('/stable.json') ? { version: '1', client: 'c' } : { files },
    ),
  )
  const install = () =>
    ValidationResources.installValidationResources(
      root,
      new AbortController().signal,
      'https://example.org/engine',
      async (url, path, options) => {
        assert.equal(url, 'https://example.org/engine-res/assets/a-b.ttf')
        assert.equal(options.expectedSize, 3)
        writeFileSync(path, 'abc')
      },
      (file) => file.uuid + '-' + file.hash + file.ext,
      async (dir) => {
        mkdirSync(join(dir, 'Autoload'))
        for (const name of ['CoreData.pak', 'Data.pak', 'Res.pak'])
          writeFileSync(join(dir, 'Autoload', name), '')
      },
    )
  await assert.rejects(install(), (error: Error) => error.message.includes('size'))
  Object.assign(font, { size: 3 })
  await install()
  assert.deepEqual(ValidationResources.missingValidationResources(join(root, 'validation')), [])
})

/**
 * @need verification: verification-maker-workspace-commands
 * @need verification: verification-case-run
 */
test('Linux 仅复用当前项目可执行的 .cli/UrhoXRuntime 和完整验收资源', (t) => {
  const lib = makerLibrary()
  const project = mkdtempSync(join(tmpdir(), 'maker-runtime-'))
  t.after(() => rmSync(project, { recursive: true, force: true }))
  const directory = join(project, '.cli')
  const executable = join(directory, 'UrhoXRuntime')
  const web = join(project, 'web')
  mkdirSync(directory)
  writeFileSync(executable, '', { mode: 0o700 })
  if (process.platform !== 'linux') {
    assert.notEqual(lib.previewInstallation(project).executable, executable)
    return
  }
  chmodSync(executable, 0o600)
  assert.equal(lib.previewInstallation(project).install_state, 'missing')
  chmodSync(executable, 0o700)
  assert.equal(lib.previewInstallation(project).executable, executable)
  assert.equal(lib.validationResources(project, web), '')
  for (const name of [
    'Autoload/CoreData.pak',
    'Autoload/Data.pak',
    'Autoload/Res.pak',
    'Res/Fonts/MiSans-Regular.ttf',
  ]) {
    const file = join(directory, name)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, '')
  }
  assert.equal(lib.validationResources(project, web), directory)
  rmSync(executable)
  assert.equal(lib.previewInstallation(project).install_state, 'missing')
})

/**
 * @need verification: verification-maker-workspace-commands
 * @need verification: verification-case-run
 */
test('启动和刷新按目标补装引擎，运行后才警告，安装失败保留原错误', async (t) => {
  const project = resolve('test/games/merge')
  const lib = { ...makerLibrary() }
  const owner = new lib.PreviewOwner()
  t.after(() => owner.close())
  const events: string[] = []
  const ready = new Set<string>()
  lib.previewInstallation = () =>
    ready.has('desktop')
      ? { install_state: 'ready', executable: 'runtime' }
      : { install_state: 'missing' }
  lib.webRuntimeInstallation = () =>
    ready.has('web')
      ? { install_state: 'ready', directory: 'web', version: '1', client_hash: 'hash' }
      : { install_state: 'missing' }
  lib.previewSession = () => ({ target: 'web' })
  lib.executePreviewOperation = async (action, options) => {
    assert.equal(options.target_dir, project)
    events.push(action)
    if (action === 'install') ready.add(String(options.target))
    return { ok: true }
  }
  const command = new MakerCommand(
    new MakerWorkflow(
      {
        sourceMaps: ProjectCommand.sourceMaps,
        commit: ProjectCommand.commit,
        async check() {
          assert.fail('unexpected check')
        },
        async build() {
          return 0
        },
      },
      () => lib,
    ),
  )
  const invoke = (action: string) =>
    command.workbench({ project, action, onOutput: (line) => events.push(line) }, owner)
  assert.ok((await invoke('preview.start')).ok)
  assert.ok((await invoke('preview.refresh')).ok)
  assert.ok((await invoke('preview.start')).ok)
  assert.deepEqual(events, [
    'install',
    'start',
    '警告：本次运行前已自动执行 npm run maker -- runtime install --target desktop',
    'install',
    'refresh',
    '警告：本次运行前已自动执行 npm run maker -- runtime install --target web',
    'start',
  ])
  ready.clear()
  lib.executePreviewOperation = async (action) => {
    assert.equal(action, 'install')
    return { ok: false, error: '安装失败' }
  }
  const failure = await invoke('preview.start')
  assert.equal(failure.ok, false)
  assert.ok(failure.error)
  // eslint-disable-next-line maker-test-regex/usage -- 匹配可变缩进，确认安装失败的首个堆栈帧来自 MakerRuntime.prepare。
  assert.match(failure.error, /^Error: 安装失败\n\s+at MakerRuntime\.prepare/)
})

test('Maker workbench uses the selected TS root, gates side effects on build, and preserves task parameters', async (t) => {
  const lib = { ...makerLibrary() }
  lib.previewInstallation = () => ({ install_state: 'ready', executable: 'runtime' })
  const owner = new lib.PreviewOwner()
  t.after(() => owner.close())
  const cwd = process.cwd()
  const root = mkdtempSync(resolve('.tmp/selected-game-'))
  t.after(() => AuthorWorkspace.close(root))
  MakerProject.initialize(root)
  const project = root
  const calls: string[] = []
  let failed = true
  const command = new MakerCommand(
    new MakerWorkflow(
      {
        sourceMaps: ProjectCommand.sourceMaps,
        commit: ProjectCommand.commit,
        async check(directory) {
          assert.equal(directory, root)
          calls.push('check')
          return Number(failed)
        },
        async build(directory) {
          assert.equal(directory, root)
          calls.push('build')
          return Number(failed)
        },
      },
      () => lib,
    ),
  )
  const invoke = lib.createConsoleExecutor({
    previewOwner: owner,
    dispatch: (task, session) => command.workbench(task, session),
  })
  const task = (action: string) => invoke({ project, action })
  const preview = t.mock.method(
    lib,
    'executePreviewOperation',
    async (
      action: string,
      options: Record<string, unknown>,
      _signal: unknown,
      session: unknown,
    ) => {
      assert.equal(options.target_dir, project)
      assert.equal(session, owner)
      calls.push(action)
      return { ok: true }
    },
  )
  t.mock.method(lib, 'workspaceTool', async (tool: string, input: Record<string, unknown>) => {
    assert.equal(input.target_dir, project)
    assert.equal(input.build_trigger, 'explicit_remote_build')
    assert.equal(input.scriptsPath, 'scripts')
    assert.equal(input.entry, 'main.lua')
    calls.push(tool)
    return { content: [{ text: 'receipt' }] }
  })
  t.mock.method(
    lib,
    'executeQrcodeCommand',
    async (
      target: string,
      orientation: string,
      _injected: unknown,
      choices: { confirmedBuild: boolean },
    ) => {
      assert.equal(target, project)
      assert.equal(orientation, 'portrait')
      assert.equal(choices.confirmedBuild, true)
      calls.push('qrcode')
      return { ok: true }
    },
  )
  // 项目绑定的真实读写由生成工程测试覆盖，此处只验证选中的根目录。
  t.mock.method(MakerProject, 'boundApp', (directory: string) => {
    assert.equal(directory, root)
    return 'sample'
  })
  for (const action of ['build', 'qrcode', 'preview.start', 'preview.refresh']) {
    const response = await task(action)
    assert.equal(response.ok, false)
    assert.ok(response.error?.includes('TS 构建失败'))
  }
  assert.deepEqual(calls.splice(0), ['build', 'build', 'build', 'build'])
  failed = false
  assert.equal((await task('build')).summary, 'receipt')
  assert.ok(
    (
      await invoke({
        project,
        action: 'qrcode',
        confirmedOrientation: 'portrait',
        confirmedBuild: true,
      })
    ).ok,
  )
  for (const action of [
    'preview.start',
    'preview.refresh',
    'preview.status',
    'preview.logs',
    'preview.stop',
    'preview.install',
    'preview.update',
    'lua-lsp.check',
  ])
    assert.ok((await task(action)).ok)
  assert.deepEqual(calls.splice(0), [
    'build',
    'maker_build_current_directory',
    'build',
    'qrcode',
    'build',
    'start',
    'build',
    'refresh',
    'status',
    'logs',
    'stop',
    'install',
    'install',
    'check',
  ])
  assert.equal(preview.mock.calls.at(-1)!.arguments[1].update, true)
  assert.equal((await invoke({ project: join(root, 'scripts'), action: 'build' })).ok, false)
  assert.equal(
    (await invoke({ project, action: 'preview.start', signal: AbortSignal.abort() })).ok,
    false,
  )
  assert.deepEqual(calls, [])
  assert.equal(process.cwd(), cwd)
})

/**
 * @need verification: verification-maker-workspace-commands
 */
test('TypeScript discovers every workspace source and resolves its imports', async (t) => {
  const cwd = AuthorWorkspace.create(t, 'editor-game-')
  AuthorWorkspace.scaffold(cwd)
  const repository = execFileSync(
    'git',
    ['ls-files', '--cached', '--others', '--exclude-standard', '-z', '*.ts', '*.tsx'],
    {
      encoding: 'utf8',
      windowsHide: true,
    },
  )
    .split('\0')
    .filter((file) => file.length > 0 && existsSync(file))
  const generated = [...files.keys()].filter(
    (path) => path.endsWith('.ts') || path.endsWith('.tsx'),
  )
  const sources = [
    ...repository.map((path) => resolve(path)),
    ...generated.map((path) => join(cwd, path)),
  ]
  const projects = new Set(
    sources.map((file) => {
      const config = ts.findConfigFile(dirname(file), ts.sys.fileExists)
      assert.ok(config, file)
      return config
    }),
  )
  const errors: string[] = []
  const covered = new Set<string>()
  for (const path of projects) {
    const configs = [path]
    const nodeProject = join(dirname(path), 'tsconfig.node.json')
    if (existsSync(nodeProject)) configs.push(nodeProject)
    for (const configPath of configs) {
      const config = ts.getParsedCommandLineOfConfigFile(
        configPath,
        {},
        {
          ...ts.sys,
          onUnRecoverableConfigFileDiagnostic: (issue) =>
            assert.fail(ts.flattenDiagnosticMessageText(issue.messageText, ' ')),
        },
      )
      assert.ok(config)
      const program = ts.createProgram(config.fileNames, config.options)
      for (const issue of [...config.errors, ...ts.getPreEmitDiagnostics(program)])
        errors.push(
          ts.formatDiagnostic(issue, {
            getCanonicalFileName: (name) => name,
            getCurrentDirectory: ts.sys.getCurrentDirectory,
            getNewLine: () => '\n',
          }),
        )
      for (const source of program.getSourceFiles()) covered.add(resolve(source.fileName))
    }
  }
  for (const file of sources)
    if (!covered.has(file)) errors.push(file + ' outside TypeScript projects')
  assert.deepEqual(errors, [])
})

/**
 * @need verification: verification-maker-workspace-commands
 * @need verification: verification-lua-source-map
 * @need verification: verification-check-diagnostics
 * @need verification: test-governance-trace
 * @need verification: verification-build-artifact-agents
 * @need verification: verification-game-install
 */
test('generated workspace uses the local CLI and selected Maker services', async (t) => {
  mkdirSync('.tmp', { recursive: true })
  const cwd = mkdtempSync(resolve('.tmp/service-game-'))
  t.after(() => AuthorWorkspace.close(cwd))
  writeFileSync(join(cwd, 'package.json'), AuthorWorkspace.localManifest())
  assert.equal(existsSync(join(cwd, 'eslint.config.ts')), false)
  execFileSync(process.execPath, [resolve('src/bootstrap/main.ts'), 'init'], {
    cwd,
    windowsHide: true,
  })
  assert.equal(readFileSync(join(cwd, 'eslint.config.ts'), 'utf8'), files.get('eslint.config.ts'))
  const npm = (script: string, ...args: string[]) =>
    execFileSync(process.execPath, [resolve('node_modules/npm/bin/' + script), ...args], {
      cwd,
      env: MakerEnvironment.independentTests(),
      encoding: 'utf8',
      windowsHide: true,
    })
  AuthorWorkspace.assertInitialization(cwd)
  const diagnostics = JSON.parse(
    npm('npm-cli.js', 'run', '--silent', 'check', '--', '--stages', 'all', '--json'),
  )
  assert.deepEqual(diagnostics, { files: 4, diagnostics: [] })
  const resolved = JSON.parse(readFileSync(join(cwd, 'package-lock.json'), 'utf8')).packages
  const project = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'))
  assert.deepEqual(resolved[''].devDependencies, project.devDependencies)
  assert.ok(resolved['node_modules/maker-ts'].integrity.startsWith('sha512-'))
  assert.equal(resolved['node_modules/maker-ts'].bin['maker-ts'], 'npm-cli.mjs')
  assert.equal(
    resolved['node_modules/maker-ts'].version,
    JSON.parse(SdkSource.read('package.json')).version,
  )
  assert.equal(resolved['node_modules/maker-ts/node_modules/static-oop-for-aot'], undefined)
  const git = (...args: string[]) =>
    execFileSync('git', ['-C', cwd, ...args], { windowsHide: true, encoding: 'utf8' }).trim()
  git('add', '--all')
  assert.equal(git('ls-files', 'tools', 'requirements'), '')
  npm('npm-cli.js', 'run', 'check:architecture')
  npm('npm-cli.js', 'run', 'requirements:audit')
  assert.equal(
    npm('npm-cli.js', 'run', '--silent', 'check', '--', '--help').includes('maker-ts check'),
    true,
  )
  assert.equal(
    execFileSync(process.execPath, [join(cwd, 'node_modules/maker-ts/npm-cli.mjs'), '--version'], {
      cwd,
      windowsHide: true,
      encoding: 'utf8',
    }).trim(),
    JSON.parse(SdkSource.read('package.json')).version,
  )
  const game = pathToFileURL(join(cwd, 'package.json'))
  const cli = pathToFileURL(join(cwd, 'node_modules/maker-ts/package.json'))
  const rulesPath = findPackageJSON('static-oop-for-aot', game)
  assert.equal(rulesPath, join(cwd, 'node_modules/static-oop-for-aot/package.json'))
  assert.equal(findPackageJSON('static-oop-for-aot', cli), rulesPath)
  const eslint = new ESLint({ cwd })
  const config: Linter.Config = await eslint.calculateConfigForFile('src/main.ts')
  assert.ok(config.rules)
  for (const entry of staticOop({ rules: 'all' })) {
    if (!entry.rules) continue
    for (const [rule, expected] of Object.entries(entry.rules)) {
      const setting: unknown = config.rules[rule]
      assert.ok(Array.isArray(setting), rule)
      if (expected === 'off') assert.equal(setting[0], 0, rule)
      if (expected === 'error') assert.equal(setting[0], 2, rule)
    }
  }
  const nativeSetting: unknown = config.rules['native-methods/no-native-methods']
  assert.ok(Array.isArray(nativeSetting))
  assert.equal(nativeSetting[0], 2)
  npm('npm-cli.js', 'run', 'check:eslint')
  assert.ok(npm('npm-cli.js', 'test').includes('GAME_ENTRY_TEST'))
  const lockPath = join(cwd, 'package-lock.json')
  const originalLock = readFileSync(lockPath, 'utf8')
  const lock = JSON.parse(originalLock)
  const startup = (directory: string, command: string, expected: string[]) => {
    const outcome = spawnSync(
      process.execPath,
      [join(cwd, 'node_modules/maker-ts/npm-cli.mjs'), command],
      {
        cwd: directory,
        windowsHide: true,
        encoding: 'utf8',
      },
    )
    assert.equal(outcome.status, 1, outcome.stdout + outcome.stderr)
    for (const message of [...expected, 'npm ci --include=dev'])
      assert.ok(outcome.stderr.includes(message), outcome.stderr)
  }
  const rulePath = 'node_modules/static-oop-for-aot'
  const ruleFile = join(cwd, rulePath, 'package.json')
  const original = readFileSync(ruleFile, 'utf8')
  const ruleVersion = lock.packages[rulePath].version
  try {
    writeFileSync(ruleFile, JSON.stringify({ ...JSON.parse(original), version: '0.0.1' }))
    startup(cwd, 'check', [rulePath, '0.0.1', ruleVersion])
    rmSync(ruleFile)
    startup(cwd, 'check:types', [rulePath, 'package.json'])
  } finally {
    writeFileSync(ruleFile, original)
  }
  const nested = 'node_modules/maker-ts/' + rulePath
  mkdirSync(join(cwd, nested), { recursive: true })
  try {
    writeFileSync(join(cwd, nested, 'package.json'), original)
    startup(cwd, 'build', [nested, 'package-lock.json'])
  } finally {
    rmSync(join(cwd, nested), { recursive: true })
  }
  try {
    rmSync(lockPath)
    startup(cwd, 'check', ['package-lock.json'])
    const outdated = JSON.parse(originalLock)
    outdated.packages[rulePath].version = '99.0.0'
    writeFileSync(lockPath, JSON.stringify(outdated))
    startup(cwd, 'check', [rulePath, ruleVersion, '99.0.0'])
  } finally {
    writeFileSync(lockPath, originalLock)
  }
  const installed = lock.packages['node_modules/maker-ts'].version
  lock.packages['node_modules/maker-ts'].version = '99.0.0'
  writeFileSync(lockPath, JSON.stringify(lock))
  try {
    for (const args of [['build'], ['test:runtime', '--', '--built']]) {
      const stale = spawnSync(
        process.execPath,
        [resolve('node_modules/npm/bin/npm-cli.js'), 'run', ...args],
        {
          cwd,
          windowsHide: true,
          encoding: 'utf8',
        },
      )
      assert.equal(stale.status, 1, stale.stdout + stale.stderr)
      for (const message of [installed, '99.0.0', 'npm ci --include=dev'])
        assert.ok(stale.stderr.includes(message), stale.stderr)
    }
  } finally {
    writeFileSync(lockPath, originalLock)
  }
  npm('npm-cli.js', 'run', 'build')
  AuthorWorkspace.assertCompiled(cwd)
  const mainSource = join(cwd, 'src/main.ts')
  const originalSource = readFileSync(mainSource)
  const entry = join(cwd, 'scripts/main.lua')
  const compiled = readFileSync(entry)
  writeFileSync(mainSource, 'invalid TypeScript!')
  try {
    const output = npm('npm-cli.js', 'run', 'test:runtime', '--', '--built')
    assert.ok(output.includes('PASS main.lua'), output)
    assert.deepEqual(readFileSync(entry), compiled)
    rmSync(entry)
    assert.throws(
      () => npm('npm-cli.js', 'run', 'test:runtime', '--', '--built'),
      (error: Error) => error.message.includes('缺少已编译入口 scripts/main.lua'),
    )
    assert.equal(existsSync(entry), false)
    assert.equal(existsSync(join(cwd, 'build-artifacts')), false)
  } finally {
    writeFileSync(mainSource, originalSource)
    writeFileSync(entry, compiled)
  }

  const target = cwd
  const put = (name: string, text: string) => {
    const file = join(cwd, name)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, text)
  }
  const manifest = JSON.parse(SdkSource.read(join(cwd, 'package.json')))
  assert.equal(manifest.scripts.maker, 'maker-ts maker')
  assert.equal(manifest.devDependencies['@taptap/maker-mcp'], undefined)
  assert.equal(manifest.devDependencies['@modelcontextprotocol/sdk'], undefined)
  for (const name of ['project', 'settings', 'resources', 'i18n', 'assets']) {
    assert.ok(
      existsSync(join(cwd, 'node_modules/maker-ts/src/compiler/schemas', name + '.schema.json')),
    )
    assert.ok(existsSync(join(cwd, '.project', name + '.json')))
  }
  put(
    '.project/project.json',
    JSON.stringify({
      version: '1.0.0',
      project_id: 'sample',
      author: { id: 'author' },
      entry: 'main.lua',
      assets: {
        cover_vertical: './_uploads/cover.jpg',
        promotional_image_url: 'https://example.org/banner.jpg',
      },
    }),
  )
  const invoke = (args: string[], expected = 0) => {
    const result = spawnSync(
      process.execPath,
      [resolve('src/bootstrap/main.ts'), 'maker', ...args],
      {
        cwd,
        encoding: 'utf8',
        windowsHide: true,
      },
    )
    assert.equal(result.status, expected, result.stdout + result.stderr)
    return result.stdout + result.stderr
  }
  assert.ok(invoke(['help']).includes('image generate'))
  const diagnosis = invoke(['doctor'])
  const version = JSON.parse(SdkSource.read('package.json')).dependencies['@taptap/maker-mcp']
  for (const item of ['Maker ' + version, '未绑定', cwd, '构建可用'])
    assert.ok(diagnosis.includes(item), diagnosis)
  assert.ok(invoke(['runtime', 'status']).includes('Web 引擎'))
  assert.ok(!existsSync(join(cwd, '.maker-mcp/config.json')))
  assert.ok(!existsSync(join(cwd, '.github/workflows/check.yml')))
  assert.equal(existsSync(join(cwd, '.maker')), false)
  assert.equal(existsSync(join(cwd, 'examples')), false)
  assert.ok(invoke(['ui', 'capabilities'], 2).includes('未知命令'))
  assert.ok(invoke(['init'], 2).includes('未知命令'))
  const embedded = SdkSource.read('src/infrastructure/maker/maker.bundle')
  for (const removed of [
    'python setup',
    'python/setup',
    'import sysconfig',
    'import zipfile',
    'maker-resource-meta-',
    'from meta_generator import',
    'project_builder.py',
    '"push","--force"',
    '__maker-proxy',
    'taptap-maker-tool-call-forwarder',
    'taptap-maker-build-forwarder',
    'taptap-maker-runtime-log-forwarder',
  ])
    assert.ok(!embedded.includes(removed), removed)
  const usage = invoke(['image', 'generate', '--help'])
  assert.ok(usage.includes('--prompt <描述>') && usage.includes('--output'))
  assert.ok(!usage.includes('target_dir'))
  put('maker.json', JSON.stringify({ appId: 'sample' }))
  put('.maker-mcp/config.json', JSON.stringify({ project_id: 'sample' }))
  put('assets/data/name.txt', 'coin')
  put('assets/data/name.json', '{}')
  assert.ok(invoke(['meta', 'assets/data/name.txt'], 2).includes('未知命令'))
  put('assets/data/pair.txt', 'paired')
  put('assets/data/pair.xml', '<root/>')
  put('assets/data/pair.json', '{}')
  put('assets/data/readme.md', 'documentation')
  assert.ok(
    invoke(
      ['image', 'generate', '--prompt', 'x', '--size', '32x32', '--output', 'built-assets/x.png'],
      1,
    ).includes('assets/'),
  )
  const library = makerLibrary()
  put('assets/ui/source.png', 'source')
  put('built-assets/ui/source.png', 'stale')
  const data = 'data:image/png;base64,' + Buffer.from('source').toString('base64')
  for (const toolName of ['generate_image', 'edit_image', 'text_to_sound_effect']) {
    const field = toolName === 'edit_image' ? 'image' : 'reference_image'
    const request = await library.prepareWorkspaceArgs({
      toolName,
      targetDir: cwd,
      args: { [field]: 'assets/ui/source.png' },
    })
    assert.equal(request[field], data, toolName)
  }
  const saved = await library.saveWorkspaceResult({
    targetDir: cwd,
    toolName: 'generate_image',
    destination: 'assets/ui/generated/coin.png',
    result: {
      content: [
        { type: 'text', text: JSON.stringify({ success: true, name: 'coin', previewUrl: data }) },
      ],
    },
  })
  const image = JSON.parse(saved.content[0]!.text)
  assert.equal(image.localPath, 'assets/ui/generated/coin.png')
  assert.equal(image.absolutePath, join(cwd, image.localPath))
  assert.equal(existsSync(image.absolutePath + '.meta'), false)
  const reuse = await library.prepareWorkspaceArgs({
    toolName: 'edit_image',
    targetDir: cwd,
    args: { image: image.localPath },
  })
  assert.equal(reuse.image, data)
  assert.equal(SdkSource.read(image.absolutePath), 'source')
  assert.ok(existsSync(join(cwd, '_build/assets/generated-assets.json')))
  assert.equal(existsSync(join(cwd, '.maker')), false)
  assert.equal(
    existsSync(join(target, 'built-assets', image.localPath.slice('assets/'.length))),
    false,
  )
  const payload = await library.prepareWorkspaceArgs({
    toolName: 'create_3d_asset',
    targetDir: cwd,
    args: { payload: { images: { front: 'assets/ui/source.png' } } },
  })
  assert.equal((payload.payload as { images: { front: string } }).images.front, data)
  const video = await library.prepareWorkspaceArgs({
    toolName: 'create_video_task',
    targetDir: cwd,
    args: { images: [{ url: 'assets/ui/source.png' }] },
  })
  assert.deepEqual(video.images, [{ url: data }])
  const feedback = await library.saveWorkspaceResult({
    toolName: 'get_debug_feedbacks',
    targetDir: cwd,
    result: {
      content: [
        { type: 'text', text: JSON.stringify({ success: true, save_dir: 'logs/feed_back' }) },
      ],
    },
  })
  assert.equal(JSON.parse(feedback.content[0]!.text).local_path_hint.local_project_dir, cwd)
  const build = (action: string) =>
    spawnSync(process.execPath, [resolve('src/bootstrap/main.ts'), action], {
      cwd,
      encoding: 'utf8',
      windowsHide: true,
    })
  const settings = SdkSource.read(join(cwd, '.project/settings.json'))
  put('.project/settings.json', settings.replace('stable', 'broken'))
  for (const action of ['check:types', 'build', 'check']) {
    const result = build(action)
    assert.equal(result.status, 1)
    assert.ok(
      result.stderr.includes('settings.json') && result.stderr.includes('tag'),
      result.stderr,
    )
  }
  put(
    '.project/settings.json',
    settings.replace('"asset_ignores": []', '"asset_ignores": ["test"]'),
  )
  put(
    '.project/resources.json',
    JSON.stringify({
      groups: { default: ['**'], extra: ['data/name.txt'] },
      preload_groups: ['default', 'extra'],
    }),
  )
  put(
    'src/panel.tsx',
    'export default function PanelPage(): JSX.Element {\n  return <Panel />\n}\n',
  )
  await checkThrowsReferences(eslint, 'src/panel.tsx')
  const projected = build('build')
  assert.equal(projected.status, 0, projected.stderr)
  assert.deepEqual(JSON.parse(SdkSource.read(join(cwd, '.project/project.json'))).assets, {
    cover_vertical: './_uploads/cover.jpg',
    promotional_image_url: 'https://example.org/banner.jpg',
  })
  AuthorWorkspace.assertCompiled(cwd)
  assert.deepEqual(
    JSON.parse(SdkSource.read(join(cwd, '.project/settings.json'))).build.asset_ignores,
    ['test'],
  )
  assert.deepEqual(JSON.parse(SdkSource.read(join(cwd, '.project/resources.json'))).groups.extra, [
    'data/name.txt',
  ])
  const metadata = (file: string) => JSON.parse(SdkSource.read(join(target, file + '.meta')))
  const asset = metadata('built-assets/data/name.txt')
  assert.equal(asset.uuid.length, 24)
  assert.equal(asset.config, metadata('built-assets/data/name.json').uuid)
  assert.equal(
    metadata('built-assets/data/pair.txt').config,
    metadata('built-assets/data/pair.xml').uuid,
  )
  assert.equal(metadata('built-assets/ui/panel.ui.json').path_refs, true)
  assert.equal(metadata('scripts/main.lua').path_refs, true)
  assert.equal(existsSync(join(target, 'built-assets/data/readme.md.meta')), false)
  assert.equal(existsSync(join(target, 'scripts/main.lua.map.meta')), false)
  assert.ok(
    !readdirSync(join(cwd, 'assets'), { recursive: true, encoding: 'utf8' }).some((p) =>
      p.endsWith('.meta'),
    ),
  )
  put('built-assets/data/name.txt.meta', JSON.stringify({ uuid: asset.uuid, config: 'stale' }))
  put('built-assets/data/pair.xml.meta', '{')
  put('built-assets/ui/source.png.meta', '{"group":"ui"}')
  const legacy = [
    'scripts/main.lua.map',
    'scripts/old/removed.lua.map',
    'scripts/old/removed.lua.map.meta',
  ]
  for (const file of legacy) put(file, '{}')
  git('add', '--all')
  git('-c', 'user.name=Maker', '-c', 'user.email=maker@example.com', 'commit', '-m', 'legacy maps')
  const corrected = build('build')
  assert.equal(corrected.status, 0, corrected.stderr)
  for (const file of legacy) assert.equal(existsSync(join(cwd, file)), false)
  assert.deepEqual(metadata('built-assets/data/name.txt'), asset)
  assert.equal(metadata('built-assets/data/pair.xml').uuid.length, 24)
  assert.equal(
    metadata('built-assets/data/pair.txt').config,
    metadata('built-assets/data/pair.xml').uuid,
  )
  assert.equal(metadata('built-assets/ui/source.png').group, 'ui')
  assert.ok(!SdkSource.read(join(cwd, '_build/types/maker-resources.d.ts')).includes('$meta'))
  // 使用本次构建的真实产物以及本地裸仓库验证分叉和拒推。
  const remote = join(cwd, '.tmp/remote.git')
  const head = () => git('rev-parse', 'HEAD')
  const base = head()
  git('init', '--quiet', '--bare', '--initial-branch=main', remote)
  git('remote', 'add', 'origin', remote)
  const cloud = git(
    '-c',
    'user.name=Maker',
    '-c',
    'user.email=maker@example.com',
    'commit-tree',
    'HEAD^{tree}',
    '-p',
    base,
    '-m',
    'cloud',
  )
  git('push', '--quiet', 'origin', cloud + ':refs/heads/main')
  const remoteMaps = () =>
    git('-C', remote, 'ls-tree', '-r', '--name-only', 'main')
      .split('\n')
      .filter((path) => path.includes('.lua.map'))
  assert.deepEqual(remoteMaps(), legacy)
  const submit = () => library.submitWorkspace(cwd, { message: 'deliver' })
  const delivered = await submit()
  assert.ok(delivered.pushed, delivered.failure?.message)
  assert.equal(git('show', '-s', '--format=%P', 'HEAD'), cloud)
  assert.equal(git('-C', remote, 'rev-parse', 'main'), head())
  assert.deepEqual(remoteMaps(), [])
  const committed = head()
  assert.equal((await submit()).pushed, false)
  assert.equal(head(), committed)
  for (const file of [
    'src/main.ts',
    'test/main.test.ts',
    'assets/data/name.txt',
    '.project/project.json',
    'AGENTS.md',
    'scripts/main.lua',
  ])
    assert.ok(git('-C', remote, 'show', 'main:' + file))
  const script = JSON.parse(git('show', 'HEAD:scripts/main.lua.meta'))
  assert.equal(script.path_refs, true)
  assert.equal(JSON.parse(git('show', 'HEAD:built-assets/ui/panel.ui.json.meta')).path_refs, true)
  assert.equal(script.uuid.length, 24)
  assert.equal(JSON.parse(git('show', 'HEAD:built-assets/data/name.txt.meta')).uuid, asset.uuid)
  assert.equal(JSON.parse(git('show', 'HEAD:built-assets/ui/source.png.meta')).uuid.length, 24)
  put('built-assets/data/name.txt.meta', JSON.stringify({ uuid: script.uuid }))
  const invalid = build('build')
  assert.equal(invalid.status, 1)
  assert.ok(invalid.stderr.includes('重复的资源 UUID'), invalid.stderr)
  assert.equal(head(), committed)
  assert.equal(git('diff', '--cached', '--name-only'), '')
  put('built-assets/data/name.txt.meta', JSON.stringify(asset, null, 2))
  const hook = join(remote, 'hooks/pre-receive')
  writeFileSync(hook, '#!/bin/sh\necho "Authentication failed" >&2\nexit 1\n', {
    mode: 0o755,
  })
  put('built-assets/data/name.txt', 'new')
  const rejected = await submit()
  assert.equal(rejected.failure?.classification, 'auth', rejected.failure?.message)
  assert.ok(rejected.committed && !rejected.pushed)
  assert.notEqual(head(), committed)
  assert.equal(git('-C', remote, 'rev-parse', 'main'), committed)
  assert.equal(git('show', 'HEAD:built-assets/data/name.txt'), 'new')
  assert.equal(JSON.parse(git('show', 'HEAD:scripts/main.lua.meta')).uuid, script.uuid)
  assert.ok(rejected.failure!.nextAction.includes('login'))
  writeFileSync(hook, '#!/bin/sh\nexit 0\n')
  const local = head()
  const file = 'built-assets/data/name.txt'
  put(file, 'remote')
  git('add', file)
  const competing = git(
    '-c',
    'user.name=Maker',
    '-c',
    'user.email=maker@example.com',
    'commit-tree',
    git('write-tree'),
    '-p',
    committed,
    '-m',
    'cloud edit',
  )
  put(file, 'new')
  git('add', file)
  git('push', 'origin', competing + ':refs/heads/main')
  const conflict = await submit()
  assert.equal(conflict.failure?.classification, 'merge_conflict')
  assert.equal(conflict.pushed, false)
  assert.equal(head(), local)
  assert.equal(git('-C', remote, 'rev-parse', 'main'), competing)
  put('src/main.ts', 'export const failure: number = "bad"')
  assert.ok(invoke(['submit'], 1).includes('main.ts'))
  assert.ok(invoke(['qrcode'], 1).includes('main.ts'))
  assert.ok(invoke(['runtime', 'refresh'], 1).includes('main.ts'))
  put('maker.json', JSON.stringify({ appId: 'different' }))
  assert.ok(invoke(['ads'], 1).includes('不一致'))
})

/**
 * @need verification: verification-author-types
 */
test('Maker UI declarations type-check nested static TSX authoring and recursive widget release', () => {
  const jsxPath = resolve('.tmp/maker-ui-typecheck.tsx')
  const jsx = ts.createSourceFile(
    jsxPath,
    'export const release = (widget: MakerRuntimeWidget): void => widget.Destroy()\nexport default <Panel id="shop" width={320} backgroundFit="sliced" backgroundSlice={[8, 12, 16, 20]}><Label id="title" text="金币" /><Button id="buy" disabled /></Panel>',
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  )
  const host = ts.createCompilerHost({ jsx: ts.JsxEmit.Preserve, strict: true, noEmit: true })
  const fileExists = host.fileExists.bind(host)
  const readFile = host.readFile.bind(host)
  const getSourceFile = host.getSourceFile.bind(host)
  host.fileExists = (file) => resolve(file) === jsxPath || fileExists(file)
  host.readFile = (file) => (resolve(file) === jsxPath ? jsx.text : readFile(file))
  host.getSourceFile = (file, languageVersion, onError, shouldCreateNewSourceFile) =>
    resolve(file) === jsxPath
      ? jsx
      : getSourceFile(file, languageVersion, onError, shouldCreateNewSourceFile)
  const program = ts.createProgram(
    [jsxPath, resolve('src/sdk/maker-ui.d.ts')],
    { jsx: ts.JsxEmit.Preserve, strict: true, noEmit: true },
    host,
  )
  assert.deepEqual(ts.getPreEmitDiagnostics(program), [])
})

/**
 * @need verification: ver-maker-takeover
 */
test('迁移保留用户脚本和未知配置，补齐 Node 文件范围且重复执行不改写', async (t) => {
  const root = AuthorWorkspace.create(t, 'sdk-migrate-')
  const file = join(root, 'package.json')
  const template = files.get('package.json')!
  const old = '@taptap/maker-mcp'
  const custom = { nested: [false, null, 0] }
  writeFileSync(
    file,
    JSON.stringify({
      scripts: { build: 'custom', 'sync-sdk': 'mine' },
      dependencies: { [old]: '1', keep: '2' },
      devDependencies: { [old]: '1', typescript: 'local' },
      custom,
    }),
  )
  ProjectScaffolder.migratePackage(file, template, false)
  const updated = JSON.parse(readFileSync(file, 'utf8'))
  assert.equal(updated.type, 'module')
  assert.equal(updated.scripts.build, 'custom')
  assert.equal(updated.scripts['sync-sdk'], 'mine')
  assert.equal(updated.scripts.check, 'maker-ts check')
  assert.deepEqual(updated.dependencies, { keep: '2' })
  assert.equal(updated.devDependencies.typescript, 'local')
  assert.ok(!(old in updated.devDependencies))
  assert.deepEqual(updated.custom, custom)
  const existing = JSON.stringify({ name: 'game', custom })
  writeFileSync(file, existing)
  ProjectScaffolder.migratePackage(file, template, true)
  assert.equal(readFileSync(file, 'utf8'), existing)
  writeFileSync(file, JSON.stringify({ scripts: { 'sync-sdk': 'maker-ts sync-sdk' }, custom }))
  ProjectScaffolder.migratePackage(file, template, true)
  assert.deepEqual(JSON.parse(readFileSync(file, 'utf8')), { scripts: {}, custom })
  const game = join(root, 'tsconfig.json')
  const node = join(root, 'tsconfig.node.json')
  writeFileSync(
    game,
    '{ // user config\n "compilerOptions":{"types":["node"],"strict":true},"include":["src",".maker/sdk/**/*.ts",".maker/types/**/*.d.ts"],"extends":"./base.json"}',
  )
  writeFileSync(node, '{"exclude":["out"]}')
  mkdirSync(join(root, '.githooks'))
  const hook = join(root, '.githooks/pre-commit')
  writeFileSync(hook, '// custom hook')
  const original = process.cwd()
  const init = ProjectCommand.initializer(
    MakerAdapter.load,
    () => {},
    () => false,
  )
  process.chdir(root)
  try {
    assert.equal(await init.run([]), 0)
    assert.equal(await init.run([]), 0)
  } finally {
    process.chdir(original)
  }
  assert.equal(existsSync(join(root, '.maker')), false)
  assert.equal(readFileSync(hook, 'utf8'), '// custom hook')
  assert.equal(
    readFileSync(join(root, '.githooks/tsconfig.json'), 'utf8'),
    files.get('.githooks/tsconfig.json'),
  )
  assert.ok(existsSync(join(root, 'src/main.ts')))
  assert.deepEqual(JSON.parse(readFileSync(game, 'utf8')), {
    compilerOptions: { types: ['node', 'maker-ts', 'lua-types/5.4'], strict: true },
    include: ['src', '_build/types/**/*.d.ts'],
    extends: './base.json',
  })
  assert.deepEqual(JSON.parse(readFileSync(node, 'utf8')), {
    compilerOptions: { types: ['node', 'maker-ts', 'lua-types/5.4'] },
    exclude: ['out'],
  })
  const unchanged = '// keep formatting\n' + readFileSync(game, 'utf8')
  writeFileSync(game, unchanged)
  const currentNode = JSON.parse(readFileSync(node, 'utf8'))
  writeFileSync(node, JSON.stringify({ ...currentNode, include: ['test/**/*.ts', 'custom.ts'] }))
  ProjectScaffolder.migrateSdk(root)
  const refreshed = readFileSync(node, 'utf8')
  assert.deepEqual(JSON.parse(refreshed), {
    ...currentNode,
    include: ['test/**/*.ts', 'custom.ts', '.githooks/**/*.ts'],
  })
  ProjectScaffolder.migrateSdk(root)
  assert.equal(readFileSync(node, 'utf8'), refreshed)
  assert.equal(readFileSync(game, 'utf8'), unchanged)
})

/**
 * @need verification: ver-maker-takeover
 */
test('init reuses original bindings and cleans local and hosted workspaces', async (t) => {
  const original = process.cwd()
  for (const cloud of [false, true]) {
    const root = AuthorWorkspace.create(t, 'original-maker-')
    const binding = '{"project_id":"existing"}'
    mkdirSync(join(root, '.project'))
    const project = JSON.stringify({
      version: '1.0.0',
      entry: 'main.lua',
      author: { id: 'owner' },
      project_id: 'm_existing',
    })
    writeFileSync(join(root, '.project/project.json'), project)
    mkdirSync(join(root, '.maker-mcp'))
    writeFileSync(join(root, '.maker-mcp/config.json'), binding)
    mkdirSync(join(root, 'engine-docs'))
    mkdirSync(join(root, 'tools'))
    writeFileSync(join(root, 'tools/user.txt'), 'preserved')
    mkdirSync(join(root, '.agents/skills/old-maker'), { recursive: true })
    writeFileSync(
      join(root, '.agents/skills/old-maker/SKILL.md'),
      'Use maker_build_current_directory',
    )
    writeFileSync(join(root, '.gitignore'), '.maker-mcp/\n/user-cache/\n')
    writeFileSync(
      join(root, 'AGENTS.md'),
      'User guide\n<!-- >>> TapTap Maker managed AGENTS policy version=1 >>> -->\nOld guide\n<!-- <<< TapTap Maker managed AGENTS policy <<< -->\n',
    )
    writeFileSync(
      join(root, 'package.json'),
      JSON.stringify({
        name: 'original',
        scripts: { custom: 'custom', 'sync-sdk': 'maker-ts sync-sdk' },
        devDependencies: { '@taptap/maker-mcp': '1.0.1' },
      }),
    )
    mkdirSync(join(root, 'assets'))
    writeFileSync(join(root, 'assets/keep.txt'), 'original')
    const previous = new Set(AuthorWorkspace.inventory(root, ['.git', 'node_modules']))
    const installed: string[] = []
    const init = ProjectCommand.initializer(
      () => ({
        ...MakerAdapter.load(),
        runInit: async () => assert.fail('已有绑定不发起远端请求'),
      }),
      (dir: string) => {
        installed.push(dir)
        if (installed.length === 1)
          symlinkSync(join(dirname(dir), 'node_modules'), join(dir, 'node_modules'), 'junction')
      },
      () => cloud,
    )
    process.chdir(root)
    try {
      assert.ok(ProjectScaffolder.residue(root).includes('engine-docs'))
      const remove = fs.promises.rm
      let code = cloud ? 'EIO' : 'EPERM'
      const deletion = t.mock.method(
        fs.promises,
        'rm',
        async (path: fs.PathLike, options: fs.RmOptions) => {
          if (path === join(root, 'engine-docs')) throw Object.assign(new Error(code), { code })
          await remove(path, options)
        },
      )
      try {
        await assert.rejects(init.run([]), { code })
        if (cloud) {
          code = 'EPERM'
          assert.equal(await init.run([]), 0)
          assert.deepEqual(ProjectScaffolder.residue(root), ['engine-docs'])
          for (code of ['EACCES', 'EROFS']) {
            mkdirSync(join(root, 'urhox-libs'))
            await ProjectScaffolder.cleanOriginal(root, cloud)
            assert.equal(existsSync(join(root, 'urhox-libs')), false)
          }
        }
      } finally {
        deletion.mock.restore()
      }
      if (!cloud) assert.equal(await init.run([]), 0)
      const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
      assert.equal(readFileSync(join(root, '.project/project.json'), 'utf8'), project)
      assert.equal(pkg.scripts.custom, 'custom')
      assert.equal(pkg.scripts.build, 'maker-ts build')
      assert.equal(pkg.scripts['sync-sdk'], undefined)
      assert.equal(pkg.devDependencies['@taptap/maker-mcp'], undefined)
      assert.equal(readFileSync(join(root, 'assets/keep.txt'), 'utf8'), 'original')
      assert.deepEqual(ProjectScaffolder.residue(root), cloud ? ['engine-docs'] : [])
      const allowed = [...AuthorWorkspace.initialized, ...(!cloud ? ['maker.json'] : [])]
      const added = () =>
        AuthorWorkspace.inventory(root, ['.git', 'node_modules']).filter(
          (path) => !previous.has(path),
        )
      const initial = added()
      AuthorWorkspace.assertTree(initial, allowed, initialization.directories, previous)
      rmSync(join(root, 'eslint.config.ts'))
      rmSync(join(root, '.jscpd.json'))
      writeFileSync(join(root, '.agents/skills/maker-sdk-lookup/SKILL.md'), 'stale')
      const guide = readFileSync(join(root, 'AGENTS.md'), 'utf8')
      assert.ok(guide.includes('User guide') && guide.includes('maker-ts:begin'))
      assert.ok(!guide.includes('Old guide'))
      assert.equal(existsSync(join(root, '.maker')), false)
      assert.equal(await init.run([], true), 0)
      assert.deepEqual(
        added(),
        initial.filter((path) => path !== 'eslint.config.ts' && path !== '.jscpd.json'),
      )
      assert.deepEqual(installed, [root, root])
      assert.equal(existsSync(join(root, 'eslint.config.ts')), false)
      assert.equal(
        readFileSync(join(root, '.agents/skills/maker-sdk-lookup/SKILL.md'), 'utf8'),
        files.get('.agents/skills/maker-sdk-lookup/SKILL.md'),
      )
      assert.equal(readFileSync(join(root, 'AGENTS.md'), 'utf8'), guide)
      assert.equal(readFileSync(join(root, '.maker-mcp/config.json'), 'utf8'), binding)
      assert.equal(existsSync(join(root, 'engine-docs')), false)
      assert.equal(existsSync(join(root, '.agents/skills/old-maker')), false)
      assert.equal(existsSync(join(root, 'tools/user.txt')), true)
      assert.ok(readFileSync(join(root, '.gitignore'), 'utf8').includes('!/.maker-mcp/config.json'))
      assert.equal(existsSync(join(root, 'src/main.ts')), true)
      const command = new MakerCommand(
        new MakerWorkflow(
          {
            sourceMaps: ProjectCommand.sourceMaps,
            commit: ProjectCommand.commit,
            async check() {
              assert.fail('unexpected check')
            },
            async build() {
              assert.fail()
            },
          },
          makerLibrary,
          () => cloud,
        ),
      )
      const status: string[] = []
      const log = t.mock.method(console, 'log', (message: string) => status.push(message))
      mkdirSync(join(root, 'engine-docs'))
      assert.equal(await command.run(['doctor']), 0)
      assert.ok(status.at(-1)!.includes('仍有残留') && status.at(-1)!.includes('engine-docs'))
      assert.equal(await init.run([]), 0)
      assert.equal(await command.run(['doctor']), 0)
      assert.ok(status.at(-1)!.includes('已接管'))
      log.mock.restore()
      assert.deepEqual(installed, [root, root, root])
      const result = spawnSync(
        process.execPath,
        [resolve(original, 'src/bootstrap/main.ts'), 'build'],
        {
          cwd: root,
          windowsHide: true,
          encoding: 'utf8',
        },
      )
      assert.equal(result.status, 0, result.stderr)
      AuthorWorkspace.assertCompiled(root)
      if (!cloud)
        assert.equal(JSON.parse(readFileSync(join(root, 'maker.json'), 'utf8')).appId, 'existing')
    } finally {
      process.chdir(original)
    }
  }
})

test('init and sync-sdk reject extra input before writing a project', (t) => {
  mkdirSync('.tmp', { recursive: true })
  const cwd = mkdtempSync(resolve('.tmp/invalid-cli-'))
  t.after(() => AuthorWorkspace.close(cwd))
  for (const command of ['init', 'sync-sdk']) {
    const result = spawnSync(
      process.execPath,
      [resolve('src/bootstrap/main.ts'), command, 'extra'],
      {
        cwd,
        windowsHide: true,
        encoding: 'utf8',
      },
    )
    assert.equal(result.status, 2, result.stderr)
    assert.ok(
      result.stderr.includes(command === 'init' ? '用法 maker-ts init' : '未知命令 sync-sdk'),
      result.stderr,
    )
    assert.deepEqual(readdirSync(cwd), [])
  }
})

/**
 * @need verification: verification-maker-naming
 * @need verification: verification-scaffold-complete
 */
test('零参数初始化原样通过全阶段诊断，构建和检查复用已安装的 SDK', (t) => {
  const cwd = AuthorWorkspace.create(t, 'sdk-game-')
  const run = (program: string, ...args: string[]) =>
    execFileSync(program, [...args], { windowsHide: true, cwd, encoding: 'utf8' }).trim()
  AuthorWorkspace.scaffold(cwd)
  for (const [path, content] of files) assert.equal(SdkSource.read(join(cwd, path)), content, path)
  assert.equal(existsSync(join(cwd, '.maker')), false)
  assert.equal(run('git', 'config', 'core.hooksPath'), '.githooks')
  assert.equal(existsSync(join(cwd, 'build-artifacts')), false)
  AuthorWorkspace.assertInitialization(cwd)
  const report = JSON.parse(
    run(process.execPath, resolve('src/bootstrap/main.ts'), 'check', '--stages', 'all', '--json'),
  )
  assert.deepEqual(report.diagnostics, [])
  assert.equal(
    report.files,
    [...files.keys()].filter((path) => path.endsWith('.ts') && !path.endsWith('.d.ts')).length,
  )
  const graphOutput = join(cwd, '_build/requirements/local/graph/output')
  mkdirSync(graphOutput, { recursive: true })
  writeFileSync(join(graphOutput, 'needs.json'), '{}')
  mkdirSync(join(cwd, '.cache'), { recursive: true })
  writeFileSync(join(cwd, '.cache/tmp'), '')
  const paths = run('git', 'ls-files', '--cached', '--others', '--exclude-standard')
    .split('\n')
    .map((p) => p.replaceAll('\r', ''))
  assert.deepEqual(paths.sort(), [...files.keys()].sort())
  mkdirSync(join(cwd, '.maker-mcp'))
  writeFileSync(join(cwd, '.maker-mcp/config.json'), JSON.stringify({ project_id: 'example' }))
  assert.equal(
    run('git', 'ls-files', '--others', '--exclude-standard', '--', '.maker-mcp'),
    '.maker-mcp/config.json',
  )
  const gameTests = execFileSync(
    process.execPath,
    ['--import=tsx', '--test', '--test-reporter=tap', 'test/main.test.ts'],
    {
      cwd,
      encoding: 'utf8',
      windowsHide: true,
      env: MakerEnvironment.independentTests(),
    },
  )
  assert.ok(gameTests.includes('ok 1 - GAME_ENTRY_TEST'), gameTests)
  assert.equal(existsSync(join(cwd, '_build/types/maker-resources.d.ts')), false)
  assert.equal(existsSync(join(cwd, '_build/types/maker-registry.json')), false)
  AuthorWorkspace.assertWorkspace(cwd)
  run(process.execPath, resolve('src/bootstrap/main.ts'), 'build')
  AuthorWorkspace.assertCompiled(cwd)
  assert.equal(existsSync(join(cwd, 'config')), false)
  luaparse.parse(SdkSource.read(join(cwd, 'scripts/main.lua')), {
    luaVersion: '5.3',
  })
  mkdirSync(join(cwd, 'src/nested'), { recursive: true })
  writeFileSync(join(cwd, 'src/nested/part.mjs'), 'export const part = 1\n')
  writeFileSync(join(cwd, 'test/bad.test.ts'), "export const count: number = 'wrong'\n")
  const rejected = spawnSync(process.execPath, [resolve('src/bootstrap/main.ts'), 'check'], {
    cwd,
    encoding: 'utf8',
    windowsHide: true,
  })
  assert.notEqual(rejected.status, 0)
  assert.equal(existsSync(join(cwd, '.maker')), false)
  assert.ok(
    existsSync(
      join(dirname(cwd), 'node_modules/@lilysandros/eslint-plugin-native-methods/package.json'),
    ),
  )
  assert.ok(rejected.stderr.includes('src/nested/part.mjs:1:1 MK058'), rejected.stderr)
  assert.ok(rejected.stderr.includes('test/bad.test.ts:1:14 TS2322'), rejected.stderr)
  assert.ok(rejected.stderr.includes('TS2322'), rejected.stderr)
  assert.ok(!rejected.stderr.includes('static-oop/nominal-class'), rejected.stderr)

  writeFileSync(
    join(cwd, 'src/main.ts'),
    "import {Vector3, type Node} from 'maker'\nexport function move(n:Node){n.SetPosition(Vector3.create(1,2,3))}\nexport function camera(n:Node):import('maker').Camera{return n.GetComponent('Camera')}\n// @ts-expect-error Vector3 arguments are numbers\nVector3.create('x',2,3)\n",
  )
  run(process.execPath, resolve('node_modules/typescript/bin/tsc'))
  assert.equal(existsSync(join(cwd, '_build/types/maker-sdk.d.ts')), false)
  assert.equal(existsSync(join(cwd, '.maker')), false)
})

/**
 * @need verification: verification-cloud-workflow
 */
test('容器帮助与调用共用宿主工具名，切回本地仍校验 CLI 参数', async (t) => {
  let container = false
  const output: string[] = []
  t.mock.method(console, 'log', (message: string) => output.push(message))
  t.mock.method(console, 'error', (message: string) => output.push(message))
  const command = new MakerCommand(
    new MakerWorkflow(
      {
        sourceMaps: ProjectCommand.sourceMaps,
        commit: ProjectCommand.commit,
        async check() {
          assert.fail('unexpected check')
        },
        async build() {
          assert.fail('云服务不应执行本地构建')
        },
      },
      () => assert.fail('容器服务不应加载本地 Maker 或访问账号'),
      () => container,
    ),
  )
  assert.equal(await command.run(['image', 'generate']), 2)
  assert.ok(output.pop()!.includes('--help'))
  container = true
  const calls: string[] = []
  const remoteLibrary = {
    ...makerLibrary(),
    workspaceTool: async (tool: string) => {
      calls.push(tool)
      return { content: [], structuredContent: { success: true } }
    },
  }
  const routed = new MakerCommand(
    new MakerWorkflow(
      {
        sourceMaps: ProjectCommand.sourceMaps,
        commit: ProjectCommand.commit,
        async check() {
          assert.fail('unexpected check')
        },
        async build() {
          assert.fail('云服务不应回到项目命令')
        },
      },
      () => remoteLibrary,
      () => container,
    ),
  )
  assert.equal(
    await routed.run([
      'image',
      'generate',
      '--prompt',
      'coin',
      '--size',
      '64x64',
      '--name',
      'coin',
    ]),
    0,
    output.join('\n'),
  )
  assert.deepEqual(calls, ['generate_image'])
  assert.equal(await command.run(['help']), 0)
  const menu = output.pop()!
  assert.ok(menu.includes('npm run maker -- submit'))
  assert.ok(!menu.includes('login') && !menu.includes('maker_build_current_directory'))
  for (const [args, message, expected] of [
    [['login'], '宿主', 1],
    [['apps'], 'doctor', 1],
    [['doctor', '--cloud-diff', 'src/main.ts'], 'git diff', 1],
  ] as const) {
    assert.equal(await command.run([...args]), expected, args.join(' '))
    assert.ok(output.pop()!.includes(message), args.join(' '))
  }
  const status = new MakerCommand(
    new MakerWorkflow(
      {
        sourceMaps: ProjectCommand.sourceMaps,
        commit: ProjectCommand.commit,
        async check() {
          assert.fail('unexpected check')
        },
        async build() {
          assert.fail()
        },
      },
      () => ({
        ...makerLibrary(),
        inspectMakerProjectHealth: () => ({
          status: 'ready',
          issues: [],
          canBuild: true,
          canGenerateTestQrcode: true,
        }),
        inspectMakerProjectInitialization: () => ({ status: 'ready' }),
      }),
      () => container,
    ),
  )
  assert.equal(await status.run(['doctor']), 0)
  const report = output.pop()!
  assert.ok(report.includes('云端容器') && report.includes('.cli/UrhoXRuntime'))
  assert.ok(!report.includes('恢复绑定'))
})

/**
 * @need verification: verification-cloud-workflow
 */
test('宿主构建参数保留单端和双端脚本相对路径', async () => {
  assert.deepEqual(await previewArguments({ entry: 'main.lua' }), {
    scriptsPath: 'scripts',
    entry: 'main.lua',
  })
  assert.deepEqual(
    await previewArguments({
      'entry@client': 'ui/start.lua',
      'entry@server': 'net/main.lua',
    }),
    {
      scriptsPath: 'scripts',
      entry_client: 'ui/start.lua',
      entry_server: 'net/main.lua',
    },
  )
})

/**
 * @need verification: verification-cloud-workflow
 */
test('云端构建与提交分离，回写入口保持可用，提交不需要远端', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-cloud-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  AuthorWorkspace.configuration(root)
  const git = (...args: string[]) =>
    execFileSync('git', ['-C', root, ...args], { windowsHide: true, encoding: 'utf8' }).trim()
  assert.equal(cloudWorkspace(root, 'linux'), false)
  mkdirSync(join(root, '.cli'))
  writeFileSync(join(root, '.cli/UrhoXRuntime'), '')
  assert.equal(cloudWorkspace(root, 'linux'), true)
  assert.equal(cloudWorkspace(root, 'win32'), false)
  const file = join(root, '.project/project.json')
  const project = JSON.parse(readFileSync(file, 'utf8'))
  const entry = 'main.lua'
  const urls = ['https://cdn.example.org/home.png']
  const publication = {
    taptap_publish: { description: '本地修改', gameplay_demo_video_id: 12 },
    assets: { screenshots: [''], screenshot_urls: urls },
    dc_publish_sync: {
      baseFields: { description: '同步基线', screenshot_urls: urls },
      baseGameplayDemoVideoId: 10,
    },
  }
  writeFileSync(file, JSON.stringify({ ...project, ...publication, entry: 'main.lua' }))
  assert.equal(MakerConfiguration.load(root).entries.get('entry'), 'main.ts')
  assert.deepEqual(JSON.parse(readFileSync(file, 'utf8')), { ...project, ...publication, entry })
  git('init', '--quiet')
  git('config', 'user.name', 'Maker')
  git('config', 'user.email', 'maker@example.com')
  writeFileSync(join(root, '.gitignore'), 'dist/\n')
  const result = commitWorkspace(root, '云端提交')
  assert.equal(result.committed, true)
  assert.equal(result.pushed, false)
  // eslint-disable-next-line maker-test-regex/usage -- 核对忽略清单含 .cli 整行。
  assert.match(readFileSync(join(root, '.gitignore'), 'utf8'), /(^|\n)\/\.cli(\n|$)/)
  assert.equal(git('ls-files', '.cli'), '')
  assert.equal(git('log', '-1', '--format=%s'), '云端提交')
  assert.equal(git('log', '-1', '--format=%an <%ae>'), 'Maker <maker@example.com>')
  assert.equal(commitWorkspace(root, '没有变化').committed, false)
  assert.equal(git('rev-list', '--count', 'HEAD'), '1')
})

/**
 * @need verification: verification-cloud-workflow
 */
test('云端提交把 .cli 写入忽略清单，符号链接不入库，未配置作者时仍可提交', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-cloud-link-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const git = (...args: string[]) =>
    execFileSync('git', ['-C', root, ...args], { windowsHide: true, encoding: 'utf8' }).trim()
  mkdirSync(join(root, 'resources/runtime/cli'), { recursive: true })
  writeFileSync(join(root, 'resources/runtime/cli/UrhoXRuntime'), '')
  const cli = join(root, '.cli')
  const target = join(root, 'resources/runtime/cli')
  if (process.platform === 'win32') symlinkSync(target, cli, 'junction')
  else symlinkSync(target, cli, 'dir')
  assert.equal(cloudWorkspace(root, 'linux'), true)
  git('init', '--quiet')
  writeFileSync(join(root, '.gitignore'), '/.cli/\n')
  writeFileSync(join(root, 'game.ts'), 'export {}\n')
  const result = commitWorkspace(root, '符号链接运行时')
  assert.equal(result.committed, true)
  assert.equal(readFileSync(join(root, '.gitignore'), 'utf8'), '/.cli\n')
  assert.equal(git('ls-files', '.cli'), '')
  assert.equal(git('log', '-1', '--format=%an <%ae>'), 'Maker <maker@example.com>')
  assert.throws(() => git('config', '--local', '--get', 'user.email'))
})

test('软渲染仅有慢帧时通过，断言、资源、混合错误和超时仍失败', () => {
  const report = reportSchema.parse({
    result: 'FAIL',
    frames_completed: 120,
    phases: {
      run: {
        result: 'FAIL',
        errors: [
          {
            category: 'engine',
            frame: 11,
            message: 'Frame time spike: 139.971ms (threshold: 100ms)',
          },
        ],
      },
    },
    summary: { engine_errors: 1, resource_errors: 0, lua_errors: 0, js_errors: 0, total_errors: 1 },
    missing_resources: [],
  })
  const judgment = assessReport(report, 120, true)
  assert.equal(judgment.passed, true)
  assert.equal(judgment.warnings.length, 1)
  assert.equal(report.result, 'FAIL')
  assert.equal(assessReport(report, 120, false).passed, false)
  for (const extra of [
    { result: 'TIMEOUT' },
    { test_result: 'FAILED' },
    { frames_completed: 105 },
    { missing_resources: ['a.png'] },
    { summary: { ...report.summary, lua_errors: 1, total_errors: 2 } },
    { summary: { ...report.summary, engine_errors: 2, total_errors: 2 } },
  ])
    assert.equal(assessReport({ ...report, ...extra }, 120, true).passed, false)
})

test('Web 安装锁仅回收已退出进程，失败后释放锁', async (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-install-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const lock = join(root, 'installation.lock')
  let releases = 0
  const claim = async () => async () => {
    releases++
  }
  writeFileSync(lock, '{"pid":123}')
  await assert.rejects(
    WebRuntimeInstall.run(
      lock,
      async () => assert.fail(),
      claim,
      () => 'alive',
    ),
    { message: 'Web 引擎安装正在进行，锁文件 ' + lock },
  )
  assert.equal(readFileSync(lock, 'utf8'), '{"pid":123}')
  await assert.rejects(
    WebRuntimeInstall.run(
      lock,
      async () => {
        assert.equal(JSON.parse(readFileSync(lock, 'utf8')).pid, process.pid)
        throw new Error('中断')
      },
      claim,
      () => 'missing',
    ),
    { message: '中断' },
  )
  assert.equal(existsSync(lock), false)
  assert.equal(releases, 2)
})

test('CLI 帮助和版本正常退出，非法验收参数返回 2', () => {
  const invoke = (...args: string[]) =>
    spawnSync(process.execPath, [resolve('src/bootstrap/main.ts'), ...args], {
      windowsHide: true,
      encoding: 'utf8',
      timeout: 15000,
    })
  const help = invoke('maker', 'submit', '--help')
  assert.equal(help.status, 0, help.stderr)
  assert.ok(help.stdout.includes('--message'))
  const version = invoke('--version')
  assert.equal(version.status, 0)
  assert.equal(version.stdout.trim(), JSON.parse(readFileSync('package.json', 'utf8')).version)
  for (const args of [
    ['test:visual', '--mode', 'validate'],
    ['test:runtime', '--screenshot-frame', '40'],
    ['test:visual', '--built'],
    ['test:runtime', '--runtime', resolve('package.json')],
    ['test:visual', '--bad-option'],
  ]) {
    const response = invoke(...args, '--json')
    assert.equal(response.status, 2, response.stderr)
    assert.equal(JSON.parse(response.stdout).ok, false)
    if (args.includes('--runtime')) assert.ok(response.stderr.includes('MiSans-Regular.ttf'))
  }
  assert.equal(
    runtimeOptions('test:visual', ['--case=sdk.test', '--screenshot-frame', '40']).mode,
    'both',
  )
  assert.equal(runtimeOptions('test:visual', ['--case', 'sdk.test']).mode, 'both')
})
