import { MakerCommand } from '../templates/game/.maker/maker.ts'
import { MakerProject } from '../templates/game/.maker/initialize.ts'
import { makerLibrary } from '../templates/game/.maker/library.ts'
import { AuthorWorkspace } from './author-workspace.ts'
import { environment } from '../templates/game/.maker/environment.ts'
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  writeFileSync,
  mkdirSync,
} from 'node:fs'
import { dirname, join, posix, resolve } from 'node:path'
import { test } from 'node:test'
import prettier from 'prettier'
import ts from 'typescript'
import luaparse from 'luaparse'
import { LuaDeclarationAnalyzer } from '../src/sdk/LuaDeclarationAnalyzer.ts'
import { TypeScriptDeclarationSerializer } from '../src/sdk/TypeScriptDeclarationSerializer.ts'
import { ProjectScaffolder } from '../src/workspace/ProjectScaffolder.ts'

// @need verification: verification-sdk-init-maker
class SdkSource {
  private constructor() {}
  public static read(path: string) {
    return readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
  }
  public static literal(node: ts.Expression): unknown {
    if (ts.isStringLiteral(node)) return node.text
    if (ts.isNumericLiteral(node)) return Number(node.text)
    if (ts.isArrayLiteralExpression(node)) return node.elements.map(SdkSource.literal)
    assert.ok(ts.isObjectLiteralExpression(node))
    return Object.fromEntries(
      node.properties.map((prop) => {
        assert.ok(ts.isPropertyAssignment(prop) && ts.isIdentifier(prop.name))
        return [prop.name.text, SdkSource.literal(prop.initializer)]
      }),
    )
  }
}

const root = 'workspaces/maker-empty-sdk'
const sources = readdirSync(join(root, '.emmylua'), { recursive: true, encoding: 'utf8' })
  .filter((p) => p.endsWith('.d.lua'))
  .map((p) => '.emmylua/' + p.replaceAll('\\', '/'))
  .sort()

const moduleSource = ts.createSourceFile(
  'maker-facts.ts',
  SdkSource.read('src/sdk/maker-facts.ts'),
  ts.ScriptTarget.Latest,
  true,
)
const chunks = sources.map((source) => 'src/sdk/facts/' + source.slice(9, -6) + '.ts')
const facts = (await import('../src/sdk/maker-facts.ts')).MakerFacts.data
const declaration = await new TypeScriptDeclarationSerializer().serialize(facts)
const dts = '.maker/types/maker-sdk.d.ts'
const files = await new ProjectScaffolder().create(facts)

test('facts are a typed static literal matching the complete SDK and lock', () => {
  assert.deepEqual(
    (moduleSource as ts.SourceFile & { parseDiagnostics: readonly ts.Diagnostic[] })
      .parseDiagnostics,
    [],
  )
  assert.equal(moduleSource.statements.length, chunks.length + 2)
  const entries = []
  for (const [index, path] of chunks.entries()) {
    const text = SdkSource.read(path)
    const ast = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true)
    assert.deepEqual(
      (ast as ts.SourceFile & { parseDiagnostics: readonly ts.Diagnostic[] }).parseDiagnostics,
      [],
    )
    const group = ast.statements[1]
    assert.ok(group && ts.isClassDeclaration(group))
    const field = group.members[1]
    assert.ok(
      field &&
        ts.isPropertyDeclaration(field) &&
        field.initializer &&
        ts.isArrayLiteralExpression(field.initializer),
    )
    entries.push(...field.initializer.elements.map(SdkSource.literal))
    for (const line of SdkSource.read(join(root, sources[index]!))
      .split('\n')
      .filter((l) => l.includes('--')))
      assert.ok(text.includes('// ' + line.trimEnd()), path + ' ' + line)
  }
  assert.deepEqual(entries, facts.entries)
  assert.deepEqual(facts, new LuaDeclarationAnalyzer().analyze())
  for (const [path, text] of declaration)
    assert.equal(text, SdkSource.read('src/sdk/' + path), path)
  assert.deepEqual(JSON.parse(SdkSource.read('src/sdk/maker-sdk.lock.json')), {
    sourceVersion: facts.sourceVersion,
    declarationHash: facts.declarationHash,
    generatorVersion: JSON.parse(SdkSource.read('package.json')).version,
  })
})

// @need verification: verification-tsx-duplicate-exclusion
test('games use global checks without copying implementation files', () => {
  assert.deepEqual(
    [...files.keys()].filter((path) => path.startsWith('.maker/tool/') || path.startsWith('bin/')),
    [],
  )
  assert.ok(files.get('.githooks/pre-commit')!.includes('check-index.ts maker-ts'))
})

// @need verification: verification-sdk-init-maker
test('the epoch millisecond clock on the global Time receiver uses the SDK signature', () => {
  const timer = declaration.get('api/Timer.d.ts')!
  assert.ok(timer.includes("const Time: Pick<Time, 'GetTimeSinceEpochMs'>"))
  assert.ok(timer.includes('GetTimeSinceEpochMs(): number'))
  assert.ok(timer.includes('const time: Time'))
})

test('source locations and every declaration, receiver and overload agree with the SDK', () => {
  const locations = []
  const expected = []
  const globals = new Set()
  const classes = new Set()
  const methods = []
  for (const source of sources) {
    const text = SdkSource.read(join(root, source))
    let owner = ''
    let overloads = 0
    for (const [i, raw] of text.split('\n').entries()) {
      const line = raw.trim()
      if (line.startsWith('---@overload ')) overloads++
      const parts = line.split(' ').filter(Boolean)
      const tag = parts[0]
      const name = parts[1]
      if (!tag || !name) continue
      if (
        !['---@class', '---@alias', '---@field', '---@operator', 'function'].includes(tag) &&
        name !== '='
      )
        continue
      locations.push(source + ':' + (i + 1))
      if (tag === '---@class') {
        owner = name
        classes.add(owner)
        expected.push('class ' + name)
      } else if (tag === '---@alias') expected.push('alias ' + name.split('<')[0])
      else if (tag === '---@field') expected.push(owner + ':' + name.replace('?', ''))
      else if (tag === '---@operator') expected.push(owner + ' operator ' + line.slice(13))
      else if (tag === 'function') {
        const path = name.split('(')[0]!
        for (let count = 0; count <= overloads; count++) methods.push(path)
        overloads = 0
      } else {
        if (tag.includes('.')) expected.push(tag)
        else globals.add(tag)
        for (let count = 0; count < overloads; count++) expected.push(tag + '()')
        overloads = 0
      }
    }
  }
  assert.equal(sources.length, 292)
  assert.equal(locations.length, 14261)
  assert.deepEqual(
    facts.entries.map((e) => e.source + ':' + e.line),
    locations,
  )
  for (const path of methods) {
    const [receiver, member] = path.split(':')
    if (path.includes('.')) globals.add(path.split('.')[0])
    expected.push(member && !classes.has(receiver) ? receiver + '.' + member : path)
  }
  expected.push(...globals)
  const blocks = []
  for (const path of declaration.keys()) {
    if (!path.startsWith('api/')) continue
    const mod = ts.createSourceFile(
      path,
      files.get('.maker/types/' + path)!,
      ts.ScriptTarget.Latest,
      true,
    )
    assert.deepEqual(
      (mod as ts.SourceFile & { parseDiagnostics: readonly ts.Diagnostic[] }).parseDiagnostics,
      [],
    )
    const namespace = mod.statements[0]
    assert.ok(
      namespace &&
        ts.isModuleDeclaration(namespace) &&
        namespace.body &&
        ts.isModuleBlock(namespace.body),
    )
    assert.equal(namespace.name.text, 'maker')
    blocks.push(...namespace.body.statements.map((x) => x.getFullText()))
  }
  const ast = ts.createSourceFile(dts, blocks.join('\n'), ts.ScriptTarget.Latest, true)
  assert.deepEqual(
    (ast as ts.SourceFile & { parseDiagnostics: readonly ts.Diagnostic[] }).parseDiagnostics,
    [],
  )
  function memberName(member: ts.TypeElement): string {
    const name = member.name
    assert.ok(name && (ts.isIdentifier(name) || ts.isStringLiteral(name)))
    return name.text
  }
  const actual = []
  for (const statement of ast.statements) {
    if (ts.isInterfaceDeclaration(statement)) {
      const owner = statement.name!.text
      actual.push('class ' + owner)
      for (const line of statement.getText().split('\n'))
        if (line.trim().startsWith('// @operator '))
          actual.push(owner + ' operator ' + line.trim().slice(13))
      for (const member of statement.members)
        actual.push(
          owner + ':' + (ts.isIndexSignatureDeclaration(member) ? '[string]' : memberName(member)),
        )
    } else if (ts.isTypeAliasDeclaration(statement)) actual.push('alias ' + statement.name!.text)
    else if (ts.isFunctionDeclaration(statement)) actual.push(statement.name!.text)
    else {
      assert.ok(ts.isVariableStatement(statement))
      for (const variable of statement.declarationList.declarations) {
        const name = variable.name.getText()
        actual.push(name)
        const type = ts.isIntersectionTypeNode(variable.type!)
          ? variable.type!.types.at(-1)!
          : variable.type!
        if (ts.isTypeLiteralNode(type))
          for (const member of type.members)
            actual.push(
              ts.isCallSignatureDeclaration(member) ? name + '()' : name + '.' + memberName(member),
            )
      }
    }
  }
  assert.deepEqual(actual.sort(), expected.sort())
})

// @need verification: verification-scaffold-complete
test('API reference indexes every entry and operator types preserve all operand signatures', () => {
  const manual = files.get('docs/maker-api.md')!
  assert.ok(manual.includes('控制宿主原生成就解锁提示。'))
  const locations = []
  let source = ''
  for (const line of manual.split('\n')) {
    if (line.startsWith('## ')) source = line.slice(3)
    if (line.startsWith('### ')) locations.push(source + ':' + line.split(' · L').at(-1))
  }
  assert.deepEqual(
    locations,
    facts.entries.map((e) => e.source + ':' + e.line),
  )
  const types = files.get('.maker/types/maker-operators.d.ts')!
  assert.equal(types, SdkSource.read('src/sdk/maker-operators.d.ts'))
  const ast = ts.createSourceFile('maker-operators.d.ts', types, ts.ScriptTarget.Latest, true)
  const operators = ast.statements[1]
  assert.ok(operators && ts.isInterfaceDeclaration(operators))
  const actual = operators.members.map((m) => {
    assert.ok(ts.isMethodSignature(m))
    return [m.name.getText(), ...m.parameters.map((p) => p.type!.getText()), m.type!.getText()]
      .map((t) => t.replaceAll('SDK.', '').replaceAll(' ', ''))
      .join(':')
  })
  const expected = facts.entries
    .filter((e) => e.kind === 'operator')
    .map((e) =>
      [
        e.name.split('(')[0]!,
        e.owner,
        ...(e.name.includes('(') ? [e.name.split('(')[1]!.slice(0, -1)] : []),
        e.declaration.split(': ')[1],
      ]
        .join(':')
        .replaceAll('integer', 'number'),
    )
  assert.deepEqual(actual, expected)
})

test('virtual project contains exactly the allowed SDK sources, config and formatted declarations', async () => {
  const allowed = [
    'src/sdk/MakerApiFacts.ts',
    'src/sdk/maker-facts.ts',
    ...chunks,
    'src/sdk/maker-sdk.lock.json',
  ]
  const templates = [
    'config/MakerOptions.d.ts',
    'config/project.ts',
    'config/settings.ts',
    'config/i18n.ts',
    'config/resources.ts',
    'config/assets.ts',
    'config/tsconfig.json',
    'package.json',
    'pnpm-lock.yaml', // verification-pnpm
    'pnpm-workspace.yaml',
    'src/main.ts',
    'test/main.test.ts',
    'requirements/index.rst',
    'AGENTS.md',
    '.agents/skills/LICENSE',
    '.agents/skills/README.md',
    '.agents/skills/lua-ui-to-json/LICENSE',
    '.agents/skills/lua-ui-to-json/SKILL.md',
    '.agents/skills/lua-ui-to-json/references/conversion.md',
    '.agents/skills/lua-ui-to-json/references/diagnostics.md',
    '.agents/skills/lua-ui-to-json/references/nanovg.md',
    '.agents/skills/maker-game-change/SKILL.md',
    '.agents/skills/maker-hd2d-scene-workflow/SKILL.md',
    '.agents/skills/maker-project-check/SKILL.md',
    '.agents/skills/maker-scene-furniture-workflow/SKILL.md',
    '.agents/skills/maker-scene-furniture-workflow/assets/royal-room-recipe.json',
    '.agents/skills/maker-scene-furniture-workflow/references/game-integration.md',
    '.agents/skills/maker-scene-furniture-workflow/references/recipe.md',
    '.agents/skills/maker-sdk-lookup/SKILL.md',
    '.agents/skills/maker-sprite-stack-workflow/SKILL.md',
    '.agents/skills/maker-ui-bbox-workflow/SKILL.md',
    '.agents/skills/maker-ui-workflow/SKILL.md',
    '.agents/skills/maker-ui-workflow/references/recognition.md',
    '.agents/skills/maker-ui-workflow/references/layout.md',
    '.agents/skills/maker-ui-workflow/references/responsive.md',
    '.agents/skills/maker-ui-workflow/references/workflow.md',
    '.agents/skills/seedream-ui-workflow/SKILL.md',
    '.agents/skills/taptap-maker-dev-kit-guide/SKILL.md',
    '.agents/skills/taptap-maker-local/SKILL.md',
    '.agents/skills/taptap-maker-local/references/assets.md',
    '.agents/skills/taptap-maker-local/references/dev-kit.md',
    '.agents/skills/taptap-maker-local/references/diagnostics.md',
    '.agents/skills/taptap-maker-local/references/git.md',
    '.agents/skills/taptap-maker-local/references/initialize.md',
    '.agents/skills/taptap-maker-local/references/preview-windows.md',
    '.agents/skills/taptap-maker-local/references/preview.md',
    '.agents/skills/taptap-maker-local/references/project.md',
    '.agents/skills/taptap-maker-local/references/ui-motion.md',
    '.agents/skills/taptap-maker-local/references/validation.md',
    '.agents/skills/taptap-maker-plugin-lifecycle/SKILL.md',
    '.agents/skills/taptap-maker-plugin-lifecycle/agents/openai.yaml',
    '.agents/skills/ui-split/SKILL.md',
    '.agents/skills/ui-split/scripts/prompts.json',
    '.agents/skills/update-taptap-mcp/SKILL.md',
    '.gitignore',
    '.gitattributes',
    '.github/workflows/check.yml',
    '.githooks/pre-commit',
    '.gitmodules',
    'tsconfig.json',
    '.maker/tsconfig.json',
    '.githooks/tsconfig.json',
    'test/tsconfig.json',
    '.maker/vendor/LICENSE',
    '.maker/vendor/THIRD_PARTY_NOTICES.md',
    'examples/store/README.md',
    'examples/store/tsconfig.json',
    'examples/store/maker-resources.d.ts',
    'examples/store/src/components/Caption.tsx',
    'examples/store/src/main.ts',
    'examples/store/src/shop.tsx',
    'examples/store/src/store-state.ts',
    'examples/store/assets/data/price.txt',
    'examples/store/assets/data/balance.txt',
    ...SdkSource.read('templates/game/.maker/types/maker-ui.d.ts')
      .split('\n')
      .filter((line) => line.startsWith('/// <reference'))
      .map((line) => '.maker/types/' + line.split('"')[1]!.slice(2)),
  ]
  const expected = [
    'config/AssetOptions.d.ts',
    'tsconfig.node.json',
    '.githooks/check-index.ts',
    'GLOSSARY.toml',
    dts,
    ...[
      ...new Set(facts.entries.map((e) => '.maker/types/api/' + e.source.slice(9, -6) + '.d.ts')),
    ],
    '.maker/types/api/globals.d.ts',
    '.maker/types/maker-operators.d.ts',
    '.maker/types/maker-ui.d.ts',
    'docs/maker-api.md',
    ...templates,
    ...allowed.map((p) => '.maker/sdk/' + p),
  ]
  assert.deepEqual([...files.keys()].sort(), expected.sort())
  assert.equal(
    files.get('tsconfig.node.json'),
    SdkSource.read('templates/game/tsconfig.node.base.json'),
  )
  assert.equal(
    files.get('config/AssetOptions.d.ts'),
    SdkSource.read('src/compiler/AssetOptions.d.ts'),
  )
  assert.equal(files.get('GLOSSARY.toml')!, SdkSource.read('GLOSSARY.toml'))
  const guide = files.get('AGENTS.md')!
  assert.notEqual(guide, SdkSource.read('AGENTS.md'))
  const upstream = 'node_modules/@taptap/maker/'
  for (const name of ['LICENSE', 'THIRD_PARTY_NOTICES.md'])
    assert.equal(files.get('.maker/vendor/' + name), SdkSource.read(upstream + name))
  assert.equal(files.get('.agents/skills/LICENSE'), SdkSource.read(upstream + 'LICENSE'))
  const { version } = JSON.parse(SdkSource.read(upstream + 'package.json'))
  for (const doc of [guide, files.get('.agents/skills/README.md')!])
    assert.ok(doc.includes('https://www.npmjs.com/package/@taptap/maker/v/' + version))
  for (const term of ['maker-ts 工作区', 'TS 游戏工作区', 'Maker Lua 工作区']) {
    assert.ok(guide.includes(term))
    assert.ok(files.get('GLOSSARY.toml')!.includes('zh = "' + term + '"'))
  }
  for (const step of [
    '无需进入',
    'maker-ts maker image generate',
    'project.ts',
    'settings.ts',
    'resources.ts',
    'i18n.ts',
    'requirements/index.rst',
    'build-artifacts/',
    'maker-ts init',
    'maker-ts verify',
    'maker-ts preview --mode both',
    '.maker/verification/<运行 ID>/',
    'maker-evidence.json',
    'screenshots',
    'screenshotFrame',
    'runtime.log',
    'typescript.log',
    '自动映射 Lua 堆栈',
    'maker-ts build --reinit',
    'time.GetTimeStep()',
    'UI.SetRoot',
  ])
    assert.ok(guide.includes(step))
  assert.equal(
    files.get('.maker/types/maker-ui.d.ts')!,
    SdkSource.read('templates/game/.maker/types/maker-ui.d.ts'),
  )
  for (const path of templates)
    assert.equal(files.get(path)!, SdkSource.read('templates/game/' + path), path)
  for (const path of allowed)
    assert.equal(files.get('.maker/sdk/' + path)!, SdkSource.read(path), path)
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
  for (const project of [JSON.parse(SdkSource.read('package.json')), manifest]) {
    assert.deepEqual(project.devEngines.packageManager, {
      name: 'pnpm',
      version: '11.1.2',
      onFail: 'error',
    })
  }
  const config = JSON.parse(files.get('tsconfig.json')!)
  assert.equal(config.compilerOptions.strict, true)
  assert.equal(config.compilerOptions.rootDir, './src')
  assert.equal(config.compilerOptions.noUncheckedIndexedAccess, true)
  assert.deepEqual(config.compilerOptions.types, [])
  assert.deepEqual(config.include, ['src/**/*.ts', 'src/**/*.tsx', '.maker/types/**/*.d.ts'])
  assert.deepEqual(Object.keys(manifest.scripts).sort(), ['hooks:install', 'test'])
  assert.equal(manifest.devDependencies['typescript-to-lua'], undefined)
  assert.equal(manifest.devDependencies.typescript, '6.0.2')
  for (const [filepath, text] of files) {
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

// @need verification: verification-scaffold-complete
test('game skills resolve their references and use the TS workspace for each workflow', () => {
  const tasks = {
    'maker-game-change': 'requirements/index.rst',
    'maker-sdk-lookup': 'docs/maker-api.md',
    'taptap-maker-local': 'maker.json',
    'taptap-maker-dev-kit-guide': '.maker/types/',
    'taptap-maker-plugin-lifecycle': 'maker-ts maker doctor',
    'update-taptap-mcp': 'maker-ts maker doctor',
    'maker-project-check': '.maker/asset-report.json',
    'maker-ui-workflow': 'UI.LoadJSON',
    'maker-ui-bbox-workflow': 'TSX',
    'seedream-ui-workflow': 'design-pixels',
    'ui-split': 'bindings.json',
    'lua-ui-to-json': '.lua.map',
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
      'pnpm run maker',
      'pnpm run build -- --reinit',
      'pnpm run import -- ',
      'maker.json.cli',
      'maker_status_lite',
      'build-artifacts/',
      'git -C build-artifacts',
      '--target-dir',
      '<CLI>',
      'taptap-maker init',
      'taptap-maker agents update',
      'scripts/LuaTween.lua',
      'scripts/assemble-ui.mjs',
    ])
      assert.ok(!text.includes(legacy), path + ' -> ' + legacy)
  }
})

// @need verification: verification-maker-workspace-commands
// @need verification: verification-maker-command-selection
test('Maker command declarations cover the embedded operations and help never dispatches them', async (t) => {
  const command = new MakerCommand({
    async run() {
      assert.fail('help invoked project')
    },
  })
  const output: string[] = []
  t.mock.method(console, 'log', (text: string) => output.push(text))
  const help = async (...args: string[]) => {
    assert.equal(await command.run(args), 0, args.join(' '))
    return output.pop()!
  }
  const examples = new Set<string>()
  for (const [file, text] of files) {
    if (file !== 'AGENTS.md' && !(file.startsWith('.agents/skills/') && file.endsWith('.md')))
      continue
    // eslint-disable-next-line maker-test-regex/usage -- 提取 Markdown 里的命令名，排除选项和文件路径。
    const names = text.matchAll(/maker-ts maker ([a-z][a-z-]*(?: [a-z][a-z-]*(?![a-z./]))*)/g)
    for (const match of names) examples.add(match[1]!)
  }
  for (const example of examples) {
    if (example === 'help') continue
    await help(...example.split(' '), '--help')
  }
  const top = await help('help')
  assert.ok(top.includes('doctor') && top.includes('runtime refresh'))
  const specification = SdkSource.read('requirements/maker-commands.rst')
  const namesIn = (text: string) =>
    text
      .split('\n')
      .filter((line) => line.startsWith('   * - ``'))
      .map((line) => line.slice(9, -2))
  const [shown, hidden] = specification.split('\n隐藏清单\n')
  const allowed = namesIn(shown!)
  const actual = top
    .split('\n')
    .slice(2)
    .flatMap((line) => line.split(' | '))
    .filter(Boolean)
  assert.deepEqual(actual.sort(), allowed.sort())
  for (const name of allowed)
    assert.ok((await help(...name.split(' '), '--help')).includes('maker-ts maker ' + name))
  t.mock.method(console, 'error', () => {})
  for (const name of namesIn(hidden!)) {
    assert.equal(await command.run(name.split(' ')), 2, name)
    assert.equal(await command.run(['help', ...name.split(' ')]), 2, name)
  }
  assert.equal(await command.run(['canvas', 'future-action']), 2)
  assert.equal(await help('runtime', '--help'), await help('help', 'runtime'))
  const services = [
    'submit',
    'meta',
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
    const schema = JSON.parse(await help(...name.split(' '), '--help'))
    assert.ok(schema.usage.startsWith('maker-ts maker ' + name + ' '))
    assert.ok(schema.description.includes('TS 游戏工作区根目录'))
    for (const field of ['target_dir', 'app_id', 'build_trigger', 'files', 'scriptsPath']) {
      assert.equal(schema.properties[field], undefined)
      assert.ok(!schema.required?.includes(field))
    }
  }
})

test('Maker routes every public operation from the game root without calling the network', async (t) => {
  const previous = process.cwd()
  const root = mkdtempSync(resolve('.tmp/dispatch-'))
  const target = join(root, 'build-artifacts')
  t.after(() => {
    process.chdir(previous)
    AuthorWorkspace.close(root)
  })
  process.chdir(root)
  mkdirSync(join(target, '.maker-mcp'), { recursive: true })
  writeFileSync(join(root, 'maker.json'), JSON.stringify({ appId: 'sample' }))
  writeFileSync(join(target, '.maker-mcp/config.json'), JSON.stringify({ project_id: 'sample' }))
  await MakerProject.initialize(root, false)
  const lib = { ...makerLibrary() }
  const calls: string[] = []
  const command = new MakerCommand(
    {
      async run(args, directory) {
        assert.equal(directory, root)
        calls.push(args[0]!)
        return 0
      },
    },
    () => lib,
  )
  t.mock.method(console, 'log', () => {})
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
    calls.push(name)
    return { content: [] }
  })
  t.mock.method(lib, 'generateResourceMeta', async (input: { target_dir: string }) => {
    assert.equal(input.target_dir, root)
    calls.push('meta')
    return { success: true }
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
  const operations = new Map([
    ['login --pat-stdin', 'login'],
    ['apps', 'apps'],
    ['canvas audio-characters', 'canvas audio-characters'],
    ['logs watch', 'logs watch'],
    ['submit', 'maker_build_current_directory'],
    ['meta assets/image', 'meta'],
    ['image generate', 'generate_image'],
    ['image edit', 'edit_image'],
    ['model', 'create_3d_asset'],
    ['music', 'text_to_music'],
    ['video create', 'create_video_task'],
    ['video query', 'query_video_task'],
    ['sound generate', 'text_to_sound_effect'],
    ['dialogue', 'text_to_dialogue'],
    ['voice audition', 'audition_voices_for_character'],
    ['voice confirm', 'confirm_character_voice'],
    ['qrcode', 'generate_test_qrcode'],
    ['whitelist', 'add_test_whitelist'],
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
  assert.equal(
    await command.run(['qrcode', '--input', '{"confirmed_screen_orientation":"portrait"}']),
    0,
  )
  assert.equal(
    JSON.parse(SdkSource.read(join(target, '.project/project.json'))).taptap_publish
      .screen_orientation,
    'portrait',
  )
  await MakerProject.initialize(root, false)
  assert.equal(
    JSON.parse(SdkSource.read(join(target, '.project/project.json'))).taptap_publish
      .screen_orientation,
    'portrait',
  )
})

test('Maker workbench uses the selected TS root, gates side effects on build, and preserves task parameters', async (t) => {
  const lib = { ...makerLibrary() }
  const owner = new lib.PreviewOwner()
  t.after(() => owner.close())
  const cwd = process.cwd()
  const root = mkdtempSync(resolve('.tmp/selected-game-'))
  t.after(() => AuthorWorkspace.close(root))
  await MakerProject.initialize(root, false)
  const project = join(root, 'build-artifacts')
  const calls: string[] = []
  let failed = true
  const command = new MakerCommand(
    {
      async run(args, directory) {
        assert.equal(directory, root)
        calls.push(args[0]!)
        return Number(failed)
      },
    },
    () => lib,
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
  assert.equal((await invoke({ project: root, action: 'build' })).ok, false)
  assert.equal(
    (await invoke({ project, action: 'preview.start', signal: AbortSignal.abort() })).ok,
    false,
  )
  assert.deepEqual(calls, [])
  assert.equal(process.cwd(), cwd)
})

// @need verification: verification-maker-workspace-commands
test('TypeScript discovers every workspace source and resolves its imports', async (t) => {
  mkdirSync('.tmp', { recursive: true })
  const cwd = mkdtempSync(resolve('.tmp/editor-game-'))
  t.after(() => AuthorWorkspace.close(cwd))
  execFileSync(process.execPath, [resolve('bin/maker-ts.ts'), 'init'], { cwd, windowsHide: true })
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
  const projects = Map.groupBy(sources, (file) => {
    const config = ts.findConfigFile(dirname(file), ts.sys.fileExists)
    assert.ok(config, file)
    return config
  })
  const errors: string[] = []
  for (const [path, inputs] of projects) {
    const config = ts.getParsedCommandLineOfConfigFile(
      path,
      {},
      {
        ...ts.sys,
        onUnRecoverableConfigFileDiagnostic: (issue) =>
          assert.fail(ts.flattenDiagnosticMessageText(issue.messageText, ' ')),
      },
    )
    assert.ok(config)
    const program = ts.createProgram(config.fileNames, config.options)
    for (const file of inputs)
      if (!program.getSourceFile(file)) errors.push(file + ' outside ' + path)
    for (const issue of [...config.errors, ...ts.getPreEmitDiagnostics(program)])
      errors.push(
        ts.formatDiagnostic(issue, {
          getCanonicalFileName: (name) => name,
          getCurrentDirectory: ts.sys.getCurrentDirectory,
          getNewLine: () => '\n',
        }),
      )
  }
  assert.deepEqual(errors, [])
})

// @need verification: verification-maker-workspace-commands
test('generated workspace uses the global CLI and selected Maker services', async (t) => {
  mkdirSync('.tmp', { recursive: true })
  const cwd = mkdtempSync(resolve('.tmp/service-game-'))
  t.after(() => AuthorWorkspace.close(cwd))
  execFileSync(process.execPath, [resolve('bin/maker-ts.ts'), 'init'], { cwd, windowsHide: true })

  const target = join(cwd, 'build-artifacts')
  const put = (name: string, text: string) => {
    const file = join(cwd, name)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, text)
  }
  const manifest = JSON.parse(SdkSource.read(join(cwd, 'package.json')))
  assert.equal(manifest.scripts.maker, undefined)
  assert.equal(manifest.devDependencies['@taptap/maker'], undefined)
  assert.equal(manifest.devDependencies['@modelcontextprotocol/sdk'], undefined)
  for (const name of ['project', 'settings', 'resources', 'i18n']) {
    assert.ok(existsSync(join(cwd, 'config', name + '.ts')))
    assert.ok(existsSync(join(target, '.project', name + '.json')))
  }
  put(
    'config/project.ts',
    await MakerProject.source('project', {
      version: '1.0.0',
      project_id: 'sample',
      author: { id: 'author' },
      entry: 'main.lua',
    }),
  )
  const invoke = (args: string[], expected = 0) => {
    const result = spawnSync(process.execPath, [resolve('bin/maker-ts.ts'), 'maker', ...args], {
      cwd,
      encoding: 'utf8',
      windowsHide: true,
    })
    assert.equal(result.status, expected, result.stdout + result.stderr)
    return result.stdout + result.stderr
  }
  assert.ok(invoke(['help']).includes('image generate'))
  const diagnosis = JSON.parse(invoke(['doctor']))
  assert.equal(
    diagnosis.version,
    JSON.parse(SdkSource.read('package.json')).dependencies['@taptap/maker'],
  )
  assert.equal(diagnosis.bound, false)
  assert.equal(diagnosis.workspace, cwd)
  assert.equal(diagnosis.health.canBuild, true)
  assert.ok(invoke(['ui', 'capabilities'], 2).includes('未知命令'))
  assert.ok(invoke(['init'], 2).includes('未知命令'))
  const embedded = SdkSource.read('templates/game/.maker/vendor/maker.bundle')
  for (const removed of [
    '__maker-proxy',
    'taptap-maker-tool-call-forwarder',
    'taptap-maker-build-forwarder',
    'taptap-maker-runtime-log-forwarder',
  ])
    assert.ok(!embedded.includes(removed), removed)
  const schema = JSON.parse(invoke(['image', 'generate', '--help']))
  assert.ok(schema.required.includes('prompt'))
  assert.equal(schema.properties.target_dir, undefined)
  put('maker.json', JSON.stringify({ appId: 'sample' }))
  put('build-artifacts/.maker-mcp/config.json', JSON.stringify({ project_id: 'sample' }))
  put('assets/data/name.txt', 'coin')
  put('assets/data/name.json', '{}')
  const generated = JSON.parse(invoke(['meta', 'assets/data/name.txt']))
  assert.equal(generated.results.length, 2)
  const asset = JSON.parse(SdkSource.read(join(cwd, 'assets/data/name.txt.meta')))
  const config = JSON.parse(SdkSource.read(join(cwd, 'assets/data/name.json.meta')))
  assert.equal(asset.config, config.uuid)
  assert.equal(asset.uuid.length, 24)
  put('request.json', JSON.stringify({ paths: ['assets/data/name.txt'] }))
  const preserved = JSON.parse(invoke(['meta', '--input-file', 'request.json']))
  assert.equal(preserved.results[0].status, 'preserved')
  assert.equal(preserved.results[0].uuid, asset.uuid)
  assert.ok(invoke(['meta', '../outside'], 1).includes('资源路径'))
  assert.ok(invoke(['meta', 'assets/data/name.txt', '--target-dir=..'], 1).includes('工作区指定'))
  assert.ok(invoke(['image', 'generate', '--input', '{"target_dir":".."}'], 1).includes('绑定指定'))
  const library = makerLibrary()
  put('assets/ui/source.png', 'source')
  put('build-artifacts/assets/ui/source.png', 'stale')
  const data = 'data:image/png;base64,' + Buffer.from('source').toString('base64')
  for (const toolName of ['generate_image', 'edit_image', 'text_to_sound_effect']) {
    const field = toolName === 'edit_image' ? 'image' : 'reference_image'
    const request = await library.prepareWorkspaceArgs({
      toolName,
      targetDir: target,
      args: { [field]: 'assets/ui/source.png' },
    })
    assert.equal(request[field], data, toolName)
  }
  const saved = await library.saveWorkspaceResult({
    targetDir: target,
    toolName: 'generate_image',
    result: {
      content: [
        { type: 'text', text: JSON.stringify({ success: true, name: 'coin', previewUrl: data }) },
      ],
    },
  })
  const image = JSON.parse(saved.content[0]!.text)
  assert.equal(image.absolutePath, join(cwd, image.localPath))
  assert.equal(SdkSource.read(image.absolutePath), 'source')
  assert.ok(existsSync(join(cwd, '.maker/assets/generated-assets.json')))
  assert.equal(existsSync(join(target, image.localPath)), false)
  const payload = await library.prepareWorkspaceArgs({
    toolName: 'create_3d_asset',
    targetDir: target,
    args: { payload: { images: { front: 'assets/ui/source.png' } } },
  })
  assert.equal((payload.payload as { images: { front: string } }).images.front, data)
  const video = await library.prepareWorkspaceArgs({
    toolName: 'create_video_task',
    targetDir: target,
    args: { images: [{ url: 'assets/ui/source.png' }] },
  })
  assert.deepEqual(video.images, [{ url: data }])
  const feedback = await library.saveWorkspaceResult({
    toolName: 'get_debug_feedbacks',
    targetDir: target,
    result: {
      content: [
        { type: 'text', text: JSON.stringify({ success: true, save_dir: 'logs/feed_back' }) },
      ],
    },
  })
  assert.equal(JSON.parse(feedback.content[0]!.text).local_path_hint.local_project_dir, cwd)
  const build = (action: string) =>
    spawnSync(process.execPath, [resolve('bin/maker-ts.ts'), action], {
      cwd,
      encoding: 'utf8',
      windowsHide: true,
    })
  const settings = SdkSource.read(join(cwd, 'config/settings.ts'))
  put('config/settings.ts', settings.replace("tag: 'stable'", "tag: 'broken'"))
  for (const action of ['typecheck', 'build', 'check']) {
    const result = build(action)
    assert.equal(result.status, 1)
    assert.ok(
      result.stderr.includes('settings.ts') && result.stderr.includes('broken'),
      result.stderr,
    )
  }
  put('config/settings.ts', settings.replace('asset_ignores: []', "asset_ignores: ['test']"))
  put(
    'config/resources.ts',
    await MakerProject.source('resources', {
      groups: { extra: ['data/name.txt'] },
      preload_groups: ['default', 'extra'],
    }),
  )
  put('build-artifacts/.project/settings.json', '{}')
  const projected = build('build')
  assert.equal(projected.status, 0, projected.stderr)
  AuthorWorkspace.assertCompiled(cwd)
  assert.deepEqual(
    JSON.parse(SdkSource.read(join(target, '.project/settings.json'))).build.asset_ignores,
    ['test'],
  )
  assert.deepEqual(
    JSON.parse(SdkSource.read(join(target, '.project/resources.json'))).groups.extra,
    ['data/name.txt'],
  )
  assert.deepEqual(JSON.parse(SdkSource.read(join(target, 'assets/data/name.txt.meta'))), asset)
  assert.ok(!SdkSource.read(join(cwd, '.maker/types/maker-resources.d.ts')).includes('$meta'))
  put('src/main.ts', 'export const failure: number = "bad"')
  assert.ok(invoke(['submit'], 1).includes('main.ts'))
  assert.ok(invoke(['qrcode'], 1).includes('main.ts'))
  assert.ok(invoke(['runtime', 'refresh'], 1).includes('main.ts'))
  put('maker.json', JSON.stringify({ appId: 'different' }))
  assert.ok(invoke(['meta', 'assets/data/name.txt'], 1).includes('不一致'))
})

test('Maker UI declarations type-check nested static TSX authoring', () => {
  const jsxPath = resolve('.tmp/maker-ui-typecheck.tsx')
  const jsx = ts.createSourceFile(
    jsxPath,
    'export default <Panel id="shop" width={320} backgroundFit="sliced" backgroundSlice={[8, 12, 16, 20]}><Label id="title" text="金币" /><Button id="buy" disabled /></Panel>',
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
    [jsxPath, resolve('templates/game/.maker/types/maker-ui.d.ts')],
    { jsx: ts.JsxEmit.Preserve, strict: true, noEmit: true },
    host,
  )
  assert.deepEqual(ts.getPreEmitDiagnostics(program), [])
})

test('init and sync-sdk reject extra input before writing a project', (t) => {
  mkdirSync('.tmp', { recursive: true })
  const cwd = mkdtempSync(resolve('.tmp/invalid-cli-'))
  t.after(() => AuthorWorkspace.close(cwd))
  for (const command of ['init', 'sync-sdk']) {
    const result = spawnSync(process.execPath, [resolve('bin/maker-ts.ts'), command, 'extra'], {
      cwd,
      windowsHide: true,
      encoding: 'utf8',
    })
    assert.equal(result.status, 2, result.stderr)
    assert.equal(result.stderr.trim(), '用法 maker-ts ' + command)
    assert.deepEqual(readdirSync(cwd), [])
  }
})

// @need verification: verification-maker-naming
test('zero argument init creates a gitlink, checks game sources and regenerates from the migrated SDK', (t) => {
  mkdirSync('.tmp', { recursive: true })
  const cwd = mkdtempSync(resolve('.tmp/sdk-game-'))
  t.after(() => AuthorWorkspace.close(cwd))
  const run = (program: string, ...args: string[]) =>
    execFileSync(program, [...args], { windowsHide: true, cwd, encoding: 'utf8' }).trim()
  run(process.execPath, resolve('bin/maker-ts.ts'), 'init')
  for (const [path, content] of files) assert.equal(SdkSource.read(join(cwd, path)), content, path)
  assert.deepEqual(
    readdirSync(join(cwd, '.maker/sdk'), { recursive: true, withFileTypes: true })
      .filter((e) => e.isFile())
      .map((e) => join(e.parentPath, e.name))
      .sort(),
    [...files.keys()]
      .filter((path) => path.startsWith('.maker/sdk/'))
      .map((p) => join(cwd, p))
      .sort(),
  )
  assert.equal(run('git', 'config', 'core.hooksPath'), '.githooks')
  const sha = run('git', '-C', 'build-artifacts', 'rev-parse', 'HEAD')
  assert.equal(
    run('git', 'ls-files', '--stage', 'build-artifacts'),
    '160000 ' + sha + ' 0\tbuild-artifacts',
  )
  assert.equal(
    run('git', 'config', '-f', '.gitmodules', 'submodule.build-artifacts.url'),
    '.maker/build-artifacts.bundle',
  )
  const paths = run('git', 'ls-files', '--cached', '--others', '--exclude-standard')
    .split('\n')
    .map((p) => p.replaceAll('\r', ''))
  assert.deepEqual(
    paths.sort(),
    [...files.keys(), '.maker/build-artifacts.bundle', 'build-artifacts'].sort(),
  )
  const gameTests = execFileSync(
    process.execPath,
    ['--import=tsx', '--test', '--test-reporter=tap', 'test/main.test.ts'],
    {
      cwd,
      encoding: 'utf8',
      windowsHide: true,
      env: environment.independentTests(),
    },
  )
  assert.ok(gameTests.includes('ok 1 - GAME_ENTRY_TEST'), gameTests)
  run(process.execPath, resolve('bin/maker-ts.ts'), 'check')
  AuthorWorkspace.assertWorkspace(cwd)
  run(process.execPath, resolve('bin/maker-ts.ts'), 'build')
  AuthorWorkspace.assertCompiled(cwd)
  luaparse.parse(SdkSource.read(join(cwd, 'build-artifacts/scripts/main.lua')), {
    luaVersion: '5.3',
  })
  run('git', 'add', '.')
  const main = join(cwd, 'src/main.ts')
  const good = SdkSource.read(main)
  writeFileSync(
    main,
    "import 'node:fs'\nprocess.env.NAME\nexport class Bad {}\nexport const bad: number = 'oops'\n",
  )
  run('git', 'hook', 'run', 'pre-commit')
  mkdirSync(join(cwd, '.tools/nested'), { recursive: true })
  writeFileSync(join(cwd, '.tools/nested/part.mjs'), 'export const part = 1\n')
  writeFileSync(join(cwd, 'test/bad.test.ts'), "export const count: number = 'wrong'\n")
  run('git', 'add', 'src/main.ts', '.tools/nested/part.mjs', 'test/bad.test.ts')
  writeFileSync(main, good)
  const rejected = spawnSync('git', ['hook', 'run', 'pre-commit'], {
    cwd,
    encoding: 'utf8',
    windowsHide: true,
  })
  assert.notEqual(rejected.status, 0)
  assert.ok(rejected.stderr.includes('maker-process/environment'), rejected.stderr)
  assert.ok(rejected.stderr.includes('.tools/nested/part.mjs:1:1 MK058'), rejected.stderr)
  assert.ok(rejected.stderr.includes('test/bad.test.ts:1:14 TS2322'), rejected.stderr)
  assert.ok(rejected.stderr.includes('MK003'), rejected.stderr)
  assert.ok(rejected.stderr.includes('TS2322'), rejected.stderr)
  assert.ok(rejected.stderr.includes('MK027'), rejected.stderr)
  run('git', 'add', 'src/main.ts')

  writeFileSync(
    join(cwd, 'src/main.ts'),
    "import {Vector3, type Node} from 'maker'\nexport function move(n:Node){n.SetPosition(Vector3(1,2,3))}\nexport function camera(n:Node):import('maker').Camera{return n.GetComponent('Camera')}\n// @ts-expect-error Vector3 arguments are numbers\nVector3('x',2,3)\n",
  )
  run(process.execPath, resolve('node_modules/typescript/bin/tsc'))
  const generated = [dts, '.maker/types/maker-operators.d.ts', 'docs/maker-api.md']
  for (const path of generated) writeFileSync(join(cwd, path), '')
  assert.ok(run('git', 'diff', '--name-only', '--', '.maker/types', 'docs').includes(dts))
  run(process.execPath, resolve('bin/maker-ts.ts'), 'sync-sdk')
  for (const path of generated)
    assert.equal(SdkSource.read(join(cwd, path)), files.get(path)!, path)
  run('git', 'diff', '--exit-code', '--', '.maker/types', 'docs')
  assert.deepEqual(readdirSync(join(cwd, '.maker/sdk')).sort(), ['src'])
})
