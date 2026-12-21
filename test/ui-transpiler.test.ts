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
import { MakerInitializer } from '../templates/game/.maker/initialize.ts'

// @need verification: verification-tsx-ui-json-roundtrip
test('translates a TSX module into Maker JSON and preserves its tree on round trip', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-ui-'))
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
  const previous = process.cwd()
  try {
    mkdirSync(join(root, 'src'), { recursive: true })
    mkdirSync(join(root, 'build-artifacts'), { recursive: true })
    writeFileSync(
      join(root, 'tsconfig.json'),
      JSON.stringify({ compilerOptions: { target: 'ES2022' }, include: ['**/*.ts', '**/*.tsx'] }),
    )
    writeFileSync(join(root, 'src', 'main.ts'), 'export const score = 1')
    writeFileSync(join(root, 'src', 'shop.tsx'), 'export default <Panel id="shop" />')
    cpSync('templates/game/.maker/types/ui', join(root, 'ui'), { recursive: true })
    writeFileSync(join(root, 'ui.d.ts'), readFileSync('templates/game/.maker/types/maker-ui.d.ts'))
    writeFileSync(join(root, 'build-artifacts', 'broken.ts'), 'this is invalid TypeScript !!!')
    writeFileSync(join(root, 'build-artifacts', 'broken.tsx'), '<Invalid>')
    process.chdir(root)
    AuthorWorkspace.assertWorkspace(root)
    assert.equal(await Main.run(['build']), 0)
    AuthorWorkspace.assertCompiled(root)
    assert.deepEqual(
      JSON.parse(
        readFileSync(join(root, 'build-artifacts', 'assets', 'ui', 'src', 'shop.ui.json'), 'utf8'),
      ),
      { type: 'Panel', id: 'shop' },
    )
  } finally {
    process.chdir(previous)
    AuthorWorkspace.close(root)
  }
})

test('import maps Maker assets/ui back to the matching author TSX path', async () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-ui-'))
  const previous = process.cwd()
  try {
    mkdirSync(join(root, 'src'), { recursive: true })
    mkdirSync(join(root, 'build-artifacts', 'assets', 'ui'), { recursive: true })
    writeFileSync(
      join(root, 'tsconfig.json'),
      JSON.stringify({
        compilerOptions: { rootDir: './src' },
        include: ['src/**/*.tsx', '.maker/types/**/*.d.ts'],
      }),
    )
    writeFileSync(
      join(root, 'build-artifacts', 'assets', 'ui', 'shop.ui.json'),
      JSON.stringify({ type: 'Panel', id: 'shop' }),
    )
    cpSync('templates/game/.maker/types', join(root, '.maker/types'), { recursive: true })
    process.chdir(root)
    assert.equal(await Main.run(['import', 'assets/ui/shop.ui.json']), 0)
    assert.equal(
      readFileSync(join(root, 'src', 'shop.tsx'), 'utf8'),
      "export default <Panel id={'shop'} />\n",
    )
    writeFileSync(
      join(root, 'build-artifacts/assets/ui/shop.ui.json'),
      JSON.stringify({ type: 'Panel', misspelled: 3 }),
    )
    assert.equal(await Main.run(['import', 'assets/ui/shop.ui.json']), 1)
    const compiler = new UiTsxCompiler()
    assert.deepEqual(
      JSON.parse(compiler.toJson(readFileSync(join(root, 'src', 'shop.tsx'), 'utf8'), 'shop.tsx')),
      { type: 'Panel', id: 'shop' },
    )
  } finally {
    process.chdir(previous)
    AuthorWorkspace.close(root)
  }
})

// @need verification: verification-scaffold-complete
test('Maker initialization keeps one set of agent instructions and reuses the installed project', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-agents-'))
  const previous = process.cwd()
  const target = join(root, 'build-artifacts')
  const cli = join(root, 'maker.js')
  try {
    process.chdir(root)
    mkdirSync(join(target, '.agents/skills/my-game'), { recursive: true })
    writeFileSync(join(target, '.agents/skills/my-game/SKILL.md'), 'user')
    writeFileSync(join(target, 'CLAUDE.md'), 'my instructions')
    writeFileSync(
      cli,
      `const fs = require('node:fs')
const args = process.argv.slice(2)
if (args.join('|') !== ['init','--target-dir',process.cwd(),'--create','--name','Shop','--skip-confirm','--skip-mcp-install','--no-open','--json'].join('|')) process.exit(4)
for (const name of ['.installer','.agents','.claude','.codex','.cursor','.gemini']) {
  fs.mkdirSync(name + '/skills/ui-split', {recursive:true})
  fs.writeFileSync(name + '/skills/ui-split/SKILL.md','official')
}
for (const name of ['.maker-mcp','.maker','urhox-libs']) fs.mkdirSync(name)
fs.writeFileSync('.maker-mcp/config.json',JSON.stringify({project_id:'shop'}))
fs.writeFileSync('.maker/ai-dev-kit-version.json','{}')
fs.writeFileSync('AGENTS.md','Lua')
fs.writeFileSync('CLAUDE.md','@AGENTS.md')
console.log(JSON.stringify({step:'app',data:{app_id:'shop'}}))
console.log(JSON.stringify({step:'dev_kit',data:{installedEntries:['skills','AGENTS.md','CLAUDE.md']}}))
console.log(JSON.stringify({step:'done'}))`,
    )
    assert.equal(new MakerInitializer().run([cli, '--create', '--name', 'Shop']), 0)
    assert.equal(existsSync(join(target, 'AGENTS.md')), false)
    assert.equal(readFileSync(join(target, 'CLAUDE.md'), 'utf8'), 'my instructions')
    assert.equal(readFileSync(join(target, '.agents/skills/my-game/SKILL.md'), 'utf8'), 'user')
    assert.equal(
      readFileSync(join(target, '.installer/skills/ui-split/SKILL.md'), 'utf8'),
      'official',
    )
    for (const client of ['.agents', '.claude', '.codex', '.cursor', '.gemini'])
      assert.equal(existsSync(join(target, client, 'skills/ui-split')), false)
    writeFileSync(cli, 'process.exit(5)')
    assert.equal(new MakerInitializer().run([]), 0)
    writeFileSync(join(target, '.maker-mcp/config.json'), JSON.stringify({ project_id: 'other' }))
    assert.equal(new MakerInitializer().run([]), 1)
  } finally {
    process.chdir(previous)
    AuthorWorkspace.close(root)
  }
})

// @need verification: verification-tsx-ui-json-roundtrip
test('Maker initialization creates its fixed target and stores binding only after success', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-init-'))
  const previous = process.cwd()
  try {
    const cli = join(root, 'maker.js')
    writeFileSync(
      cli,
      "const args = process.argv.slice(2); if (!args.includes('--no-open') || !args.includes('--skip-mcp-install') || !args.includes('--json')) process.exit(3); console.log(JSON.stringify({step:'app',data:{app_id:'test-app'}})); console.log(JSON.stringify({step:'done',data:{}}))",
    )
    process.chdir(root)
    assert.equal(new MakerInitializer().run([cli, '--app-id', 'test-app']), 0)
    assert.equal(JSON.parse(readFileSync(join(root, 'maker.json'), 'utf8')).appId, 'test-app')
    writeFileSync(
      cli,
      `const args=process.argv.slice(2)
if(args.join('|')!==['init','--target-dir',process.cwd(),'--app-id','test-app','--skip-confirm','--skip-mcp-install','--no-open','--json'].join('|')||process.env.BROWSER!=='none'||process.env.CI!=='1')process.exit(4)
console.log(JSON.stringify({step:'app',data:{app_id:'test-app'}}))
console.log(JSON.stringify({step:'done',data:{}}))`,
    )
    assert.equal(new MakerInitializer().run([]), 0)
    const outside = join(root, 'outside')
    mkdirSync(outside)
    symlinkSync(outside, join(root, 'build-artifacts', 'nested'), 'junction')
    assert.equal(new MakerInitializer().run([]), 2)
    rmSync(join(root, 'build-artifacts', 'nested'), { recursive: true })
    rmSync(join(root, 'maker.json'))
    writeFileSync(
      cli,
      "console.log(JSON.stringify({step:'app',data:{app_id:'test-app'}})); process.exit(1)",
    )
    assert.equal(new MakerInitializer().run([cli, '--app-id', 'test-app']), 1)
    assert.equal(existsSync(join(root, 'maker.json')), false)
  } finally {
    process.chdir(previous)
    AuthorWorkspace.close(root)
  }
})

// @need verification: verification-author-projection
test('projects typed asset references and registers TSX components from author files', async () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-assets-'))
  const previous = process.cwd()
  try {
    for (const path of ['src/components', 'assets/image', '.maker/types'])
      mkdirSync(join(root, path), { recursive: true })
    cpSync('templates/game/.maker/types/ui', join(root, '.maker/types/ui'), { recursive: true })
    for (const path of ['tsconfig.json', '.maker/types/maker-ui.d.ts'])
      writeFileSync(join(root, path), readFileSync('templates/game/' + path))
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
export const view=shop`,
    )
    const bytes = Buffer.from([0, 129, 255, 1])
    writeFileSync(join(root, 'assets/image/coin.png'), bytes)
    AuthorWorkspace.assertWorkspace(root)
    assert.equal(await Main.run(['build']), 0)
    AuthorWorkspace.assertCompiled(root)
    assert.equal(
      JSON.parse(readFileSync('build-artifacts/assets/ui/shop.ui.json', 'utf8')).backgroundImage,
      'image/coin.png',
    )
    const lua = readFileSync('build-artifacts/scripts/main.lua', 'utf8')
    const tree = luaparse.parse(lua, { luaVersion: '5.3', encodingMode: 'x-user-defined' })
    const call = tree.body[1]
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
    const binding = tree.body.find(
      (stmt) =>
        stmt.type === 'AssignmentStatement' &&
        stmt.variables[0]?.type === 'MemberExpression' &&
        stmt.variables[0].identifier.name === 'image',
    )
    assert.equal(binding?.type, 'AssignmentStatement')
    const image = binding.init[0]
    assert.equal(image?.type, 'StringLiteral')
    assert.equal(image.value, 'image/coin.png')
    assert.deepEqual(readFileSync('build-artifacts/assets/image/coin.png'), bytes)
    assert.deepEqual(
      JSON.parse(readFileSync(join(root, 'build-artifacts/.project/resources.json'), 'utf8'))
        .preload_groups,
      ['default'],
    )
    const registry = () => JSON.parse(readFileSync('.maker/types/maker-registry.json', 'utf8'))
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
