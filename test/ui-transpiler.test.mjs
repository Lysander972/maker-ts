import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { UiTsxCompiler } from '../src/compiler/UiTsxCompiler.ts'
import { Main } from '../src/bootstrap/main.ts'
import { initializeMaker } from '../templates/game/.maker/initialize.mjs'

// @need verification: verification-tsx-ui-json-roundtrip
test('translates static JSX into Maker JSON and preserves its tree on round trip', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-ui-'))
  try {
    mkdirSync(join(root, 'src'), { recursive: true })
    writeFileSync(join(root, 'tsconfig.json'), JSON.stringify({ include: ['src/**/*.tsx'] }))
    writeFileSync(
      join(root, 'src', 'shop.tsx'),
      '<Panel id="shop" width={320}><Label id="title" text="金币" /><Button id="buy" options={[1, { label: "buy" }]} /></Panel>',
    )
    const compiler = new UiTsxCompiler()
    const result = compiler.compile(join(root, 'tsconfig.json'))
    assert.deepEqual(result.diagnostics, [])
    assert.equal(result.files.length, 1)
    const value = JSON.parse(result.files[0].contents)
    assert.deepEqual(value, {
      type: 'Panel',
      id: 'shop',
      width: 320,
      children: [
        { type: 'Label', id: 'title', text: '金币' },
        { type: 'Button', id: 'buy', options: [1, { label: 'buy' }] },
      ],
    })
    writeFileSync(
      join(root, 'src', 'shop.tsx'),
      compiler.toTsx(result.files[0].contents, 'shop.ui.json'),
    )
    assert.deepEqual(
      JSON.parse(compiler.compile(join(root, 'tsconfig.json')).files[0].contents),
      value,
    )
    const duplicateId = '<Panel id="shop"><Label id="same" /><Label id="same" /></Panel>'
    assert.throws(
      () => compiler.toJson(duplicateId, 'duplicate.tsx'),
      (error) => error.message.includes('id 必须是文档内唯一'),
    )
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})

test('rejects dynamic JSX and invalid UI JSON', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-ui-'))
  try {
    writeFileSync(join(root, 'tsconfig.json'), JSON.stringify({ include: ['*.tsx'] }))
    const compiler = new UiTsxCompiler()
    for (const source of [
      '<Panel width={value} />',
      '<Panel {...props} />',
      '<Panel><Label></Panel>',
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
    rmSync(root, { recursive: true, force: true })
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
    writeFileSync(join(root, 'src', 'shop.tsx'), '<Panel id="shop" />')
    writeFileSync(join(root, 'build-artifacts', 'broken.ts'), 'this is invalid TypeScript !!!')
    writeFileSync(join(root, 'build-artifacts', 'broken.tsx'), '<Invalid>')
    process.chdir(root)
    assert.equal(await Main.run(['build']), 0)
    assert.deepEqual(
      JSON.parse(
        readFileSync(join(root, 'build-artifacts', 'assets', 'ui', 'src', 'shop.ui.json'), 'utf8'),
      ),
      { type: 'Panel', id: 'shop' },
    )
  } finally {
    process.chdir(previous)
    rmSync(root, { recursive: true, force: true })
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
      JSON.stringify({ compilerOptions: { rootDir: './src' }, include: ['src/**/*.tsx'] }),
    )
    writeFileSync(
      join(root, 'build-artifacts', 'assets', 'ui', 'shop.ui.json'),
      JSON.stringify({ type: 'Panel', id: 'shop' }),
    )
    process.chdir(root)
    assert.equal(await Main.run(['import', 'assets/ui/shop.ui.json']), 0)
    assert.equal(readFileSync(join(root, 'src', 'shop.tsx'), 'utf8'), '<Panel id={"shop"} />\n')
    const compiler = new UiTsxCompiler()
    assert.deepEqual(
      JSON.parse(compiler.toJson(readFileSync(join(root, 'src', 'shop.tsx'), 'utf8'), 'shop.tsx')),
      { type: 'Panel', id: 'shop' },
    )
  } finally {
    process.chdir(previous)
    rmSync(root, { recursive: true, force: true })
  }
})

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
    assert.equal(initializeMaker([cli, '--app-id', 'test-app']), 0)
    assert.equal(JSON.parse(readFileSync(join(root, 'maker.json'), 'utf8')).appId, 'test-app')
    rmSync(join(root, 'maker.json'))
    writeFileSync(
      cli,
      "console.log(JSON.stringify({step:'app',data:{app_id:'test-app'}})); process.exit(1)",
    )
    assert.equal(initializeMaker([cli, '--app-id', 'test-app']), 1)
    assert.equal(existsSync(join(root, 'maker.json')), false)
  } finally {
    process.chdir(previous)
    rmSync(root, { recursive: true, force: true })
  }
})
