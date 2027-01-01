import { ProjectCommand } from '../src/bootstrap/ProjectCommand.ts'
import { MakerAdapter } from '../src/infrastructure/maker/library.ts'
import { AuthorWorkspace } from './author-workspace.ts'
import { cpSync, symlinkSync, renameSync } from 'node:fs'
import luaparse from 'luaparse'
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { UiTsxCompiler } from '../src/compiler/UiTsxCompiler.ts'
import { Main } from '../src/bootstrap/main.ts'
import { MakerProject } from '../src/application/maker/project.ts'

/**
 * @need verification: verification-tsx-ui-json-roundtrip
 */
test('translates a TSX module into Maker JSON and preserves its tree on round trip', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-ui-'))
  AuthorWorkspace.configuration(root)

  try {
    mkdirSync(join(root, 'src'), { recursive: true })
    writeFileSync(join(root, 'tsconfig.json'), JSON.stringify({ include: ['src/**/*.tsx'] }))
    writeFileSync(
      join(root, 'src', 'shop.tsx'),
      'export default <Panel id="shop" width={320}><Label id="title" text="金币" /><Button id="buy" backgroundColor={[1, 2, 3, 255]} /></Panel>',
    )
    const compiler = new UiTsxCompiler()
    const result = compiler.compile(join(root, 'tsconfig.json'))
    assert.deepEqual(result.diagnostics, [])
    assert.equal(result.files.length, 1)
    const value = JSON.parse(result.files[0]!.contents)
    assert.deepEqual(value, {
      type: 'Panel',
      id: 'shop',
      width: 320,
      children: [
        { type: 'Label', id: 'title', text: '金币' },
        { type: 'Button', id: 'buy', backgroundColor: [1, 2, 3, 255] },
      ],
    })
    writeFileSync(
      join(root, 'src', 'shop.tsx'),
      compiler.toTsx(result.files[0]!.contents, 'shop.ui.json'),
    )
    assert.deepEqual(
      JSON.parse(compiler.compile(join(root, 'tsconfig.json')).files[0]!.contents),
      value,
    )
    const duplicateId =
      'export default <Panel id="shop"><Label id="same" /><Label id="same" /></Panel>'
    assert.throws(
      () => compiler.toJson(duplicateId, 'duplicate.tsx'),
      (error) => error instanceof Error && error.message.includes('id 必须是文档内唯一'),
    )
  } finally {
    AuthorWorkspace.close(root)
  }
})

test('rejects bare elements, dynamic TSX and invalid UI JSON', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-ui-'))
  AuthorWorkspace.configuration(root)

  try {
    writeFileSync(join(root, 'tsconfig.json'), JSON.stringify({ include: ['*.tsx'] }))
    const compiler = new UiTsxCompiler()
    for (const source of [
      '<Panel />',
      'export default <Panel width={value} />',
      'export default <Panel {...props} />',
      'export default <Panel><Label></Panel>',
    ]) {
      writeFileSync(join(root, 'bad.tsx'), source)
      assert.ok(compiler.compile(join(root, 'tsconfig.json')).diagnostics.length > 0)
    }
    assert.throws(() => compiler.toTsx('{"type":"invalid name"}', 'bad.ui.json'))
    const custom = { type: 'CustomWidget', text: '<&"\n', children: [] }
    assert.deepEqual(
      JSON.parse(
        compiler.toJson(compiler.toTsx(JSON.stringify(custom), 'custom.ui.json'), 'custom.tsx'),
      ),
      custom,
    )
    assert.throws(() => compiler.toTsx('{"type":"Panel","children":{}}', 'bad.ui.json'))
  } finally {
    AuthorWorkspace.close(root)
  }
})

test('build writes mapped UI and ignores the entire Maker project subtree', async () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-ui-'))
  AuthorWorkspace.configuration(root)

  const previous = process.cwd()
  try {
    mkdirSync(join(root, 'src'), { recursive: true })
    mkdirSync(join(root, 'scripts'), { recursive: true })
    writeFileSync(
      join(root, 'tsconfig.json'),
      JSON.stringify({
        compilerOptions: { target: 'ES2022', rootDir: 'src' },
        include: ['**/*.ts', '**/*.tsx'],
      }),
    )
    writeFileSync(join(root, 'src', 'main.ts'), 'export class Game {static start():void {}}')
    writeFileSync(join(root, 'src', 'shop.tsx'), 'export default <Panel id="shop" />')
    cpSync('src/sdk/ui', join(root, 'ui'), { recursive: true })
    writeFileSync(join(root, 'ui.d.ts'), readFileSync('src/sdk/maker-ui.d.ts'))
    writeFileSync(join(root, 'scripts', 'broken.ts'), 'this is invalid TypeScript !!!')
    writeFileSync(join(root, 'scripts', 'broken.tsx'), '<Invalid>')
    process.chdir(root)
    AuthorWorkspace.assertWorkspace(root)
    assert.equal(await Main.run(['build']), 0)
    AuthorWorkspace.assertCompiled(root)
    assert.deepEqual(
      JSON.parse(readFileSync(join(root, 'built-assets', 'ui', 'shop.ui.json'), 'utf8')),
      { type: 'Panel', id: 'shop' },
    )
  } finally {
    process.chdir(previous)
    AuthorWorkspace.close(root)
  }
})

test('UI round trips in memory without exposing a source-writing command', async () => {
  const compiler = new UiTsxCompiler()
  const layout = { type: 'Panel', id: 'shop' }
  const source = compiler.toTsx(JSON.stringify(layout), 'shop.tsx')
  assert.deepEqual(JSON.parse(compiler.toJson(source, 'shop.tsx')), layout)
  assert.equal(await Main.run(['import', 'assets/ui/shop.ui.json']), 2)
})

/**
 * @need verification: verification-maker-workspace-commands
 * @need verification: verification-scaffold-complete
 * @need verification: verification-tsx-ui-json-roundtrip
 */
test('Maker binds in process, preserves existing guides and installs the workspace skills', async (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-init-'))
  const previous = process.cwd()
  t.after(() => {
    process.chdir(previous)
    AuthorWorkspace.close(root)
  })
  process.chdir(root)
  const target = root
  writeFileSync(join(target, 'AGENTS.md'), 'my instructions')
  const calls: string[][] = []
  const init = ProjectCommand.initializer(
    () => ({
      ...MakerAdapter.load(),
      runInit: async (request, context) => {
        assert.equal(context.silent, true)
        assert.deepEqual(request.positionals, [])
        assert.equal(request.options.target_dir, target)
        assert.equal(request.options.skip_confirm, true)
        calls.push(request.command)
        mkdirSync(join(target, '.maker-mcp'))
        writeFileSync(
          join(target, '.maker-mcp/config.json'),
          JSON.stringify({ project_id: 'shop' }),
        )
        mkdirSync(join(target, '.project'), { recursive: true })
        writeFileSync(
          join(target, '.project/project.json'),
          JSON.stringify({
            version: '1.0.0',
            entry: 'main.lua',
            project_id: 'm_shop',
            author: { id: 'shop-owner' },
          }),
        )
        return 'shop'
      },
    }),
    () => {},
    () => false,
  )
  const failure = ProjectCommand.initializer(() => ({
    ...MakerAdapter.load(),
    runInit: async () => {
      throw new Error('bind failed')
    },
  }))
  await assert.rejects(failure.run(['--app-id', 'shop']), { message: 'bind failed' })
  assert.equal(existsSync('maker.json'), false)
  assert.equal(await init.run(['--create', '--name', 'Shop']), 0)
  assert.deepEqual(JSON.parse(readFileSync('maker.json', 'utf8')), { appId: 'shop' })
  const project = readFileSync(join(root, '.project/project.json'), 'utf8')
  writeFileSync(join(root, '.project/project.json'), project.replace('1.0.0', '1.2.3'))
  await MakerProject.completeProject(root, { taptap_publish: { title: 'Shop' } })
  await MakerProject.completeProject(root, {
    taptap_publish: { title: 'Old', screen_orientation: 'portrait' },
  })
  rmSync(join(root, '.project/settings.json'))
  assert.equal(await init.run([]), 0)
  assert.equal(
    JSON.parse(readFileSync(join(target, '.project/project.json'), 'utf8')).version,
    '1.2.3',
  )
  assert.ok(existsSync('.project/settings.json'))
  assert.deepEqual(
    JSON.parse(readFileSync(join(target, '.project/project.json'), 'utf8')).taptap_publish,
    { title: 'Shop', screen_orientation: 'portrait' },
  )
  assert.equal(
    JSON.parse(readFileSync(join(target, '.project/project.json'), 'utf8')).project_id,
    'm_shop',
  )
  const guide = join(target, 'AGENTS.md')
  const template = readFileSync(join(previous, 'templates/game/AGENTS.md'), 'utf8').replaceAll(
    '\r\n',
    '\n',
  )
  assert.equal(readFileSync(guide, 'utf8').replaceAll('\r\n', '\n'), 'my instructions\n' + template)
  const start = '<!-- maker-ts:begin -->'
  const end = '<!-- maker-ts:end -->'
  const prefix = 'author\r\n'
  const suffix = '\r\nkeep this'
  writeFileSync(guide, prefix + start + '\nold\n' + end + suffix)
  await init.run([])
  assert.equal(readFileSync(guide, 'utf8'), prefix + template.trimEnd() + suffix)
  for (const partial of [
    start + '\nunfinished',
    'missing start\n' + end,
    '文中举例 ' + start + ' 和 ' + end,
  ]) {
    writeFileSync(guide, partial)
    await init.run([])
    await init.run([])
    assert.equal(readFileSync(guide, 'utf8').replaceAll('\r\n', '\n'), partial + '\n' + template)
  }
  assert.ok(existsSync('.agents/skills/maker-sdk-lookup/SKILL.md'))
  for (const name of ['.installer', '.codex', '.cursor', '.claude', '.gemini', 'CLAUDE.md'])
    assert.equal(existsSync(join(target, name)), false)
  writeFileSync(join(target, '.maker-mcp/config.json'), JSON.stringify({ project_id: 'other' }))
  assert.equal(await init.run([]), 1)
  mkdirSync(join(root, 'outside'))
  rmSync(join(target, '.maker-mcp'), { recursive: true })
  symlinkSync(join(root, 'outside'), join(target, '.maker-mcp'), 'junction')
  await assert.rejects(init.run([]), { message: '绑定目录不能是链接' })
  rmSync(join(target, '.maker-mcp'), { recursive: true })
  assert.equal(await init.run([]), 0)
  assert.deepEqual(calls, [['init'], ['init']])
})

/**
 * @need verification: verification-author-projection
 */
test('projects typed asset references and registers TSX components from author files', async () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-assets-'))
  AuthorWorkspace.configuration(root)

  const previous = process.cwd()
  try {
    for (const path of ['src/components', 'assets/image', '_build/types'])
      mkdirSync(join(root, path), { recursive: true })
    AuthorWorkspace.sdkConfiguration(root)
    writeFileSync(join(root, 'package.json'), '{"type":"module"}')
    process.chdir(root)
    writeFileSync(join(root, 'src/components/ItemRow.tsx'), 'export default <Label text="金币" />')
    writeFileSync(
      join(root, 'src/shop.tsx'),
      'import {assets as images} from \'maker/assets\'\nexport default <Panel backgroundImage={images.image.coin$png}><ItemRow id="gold" /></Panel>',
    )
    writeFileSync(
      join(root, 'src/main.ts'),
      `import {assets} from 'maker/assets'
import shop from './shop.jsx'
export const image=assets.image.coin$png
export const view=shop
export class Game {static start():void{}}`,
    )
    const bytes = Buffer.from([0, 129, 255, 1])
    writeFileSync(join(root, 'assets/image/coin.png'), bytes)
    AuthorWorkspace.assertWorkspace(root)
    assert.equal(await Main.run(['build']), 0)
    AuthorWorkspace.assertCompiled(root)
    assert.equal(
      JSON.parse(readFileSync('built-assets/ui/shop.ui.json', 'utf8')).backgroundImage,
      'image/coin.png',
    )
    const lua = readFileSync('scripts/main.lua', 'utf8')
    const tree = luaparse.parse(lua, { luaVersion: '5.3', encodingMode: 'x-user-defined' })
    const outer = tree.body.at(-1)
    assert.equal(outer?.type, 'ReturnStatement')
    const run = outer.arguments[0]
    assert.equal(run?.type, 'CallExpression')
    const module = run.arguments[0]
    assert.equal(module?.type, 'FunctionDeclaration')
    const call = module.body[1]
    assert.ok(call?.type === 'CallStatement' && call.expression.type === 'CallExpression')
    const registration = call.expression
    assert.equal(registration.base.type, 'MemberExpression')
    assert.equal(registration.base.identifier.name, 'RegisterComponent')
    assert.deepEqual(
      registration.arguments.map((arg) => {
        assert.equal(arg.type, 'StringLiteral')
        return arg.value
      }),
      ['ItemRow', 'ui/components/ItemRow.ui.json'],
    )
    const binding = module.body.find(
      (stmt) =>
        stmt.type === 'AssignmentStatement' &&
        stmt.variables[0]?.type === 'MemberExpression' &&
        stmt.variables[0].identifier.name === 'image',
    )
    assert.equal(binding?.type, 'AssignmentStatement')
    const image = binding.init[0]
    assert.equal(image?.type, 'StringLiteral')
    assert.equal(image.value, 'image/coin.png')
    assert.deepEqual(readFileSync('built-assets/image/coin.png'), bytes)
    assert.deepEqual(
      JSON.parse(readFileSync(join(root, '.project/resources.json'), 'utf8')).preload_groups,
      ['default'],
    )
    const registry = () => JSON.parse(readFileSync('_build/types/maker-registry.json', 'utf8'))
    assert.deepEqual(registry(), {
      assets: ['image/coin.png'],
      members: { image: { coin$png: 'image/coin.png' } },
      components: { ItemRow: 'ui/components/ItemRow.ui.json' },
    })
    renameSync(join(root, 'assets/image/coin.png'), join(root, 'assets/image/gold.png'))
    assert.equal(await Main.run(['build']), 1)
    assert.deepEqual(registry().assets, ['image/gold.png'])
    rmSync(join(root, 'assets/image/gold.png'))
    assert.equal(await Main.run(['build']), 1)
    assert.deepEqual(registry().assets, [])
  } finally {
    process.chdir(previous)
    AuthorWorkspace.close(root)
  }
})
