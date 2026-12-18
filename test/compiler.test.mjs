import assert from 'node:assert/strict'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative, resolve } from 'node:path'
import { test } from 'node:test'
import luaparse from 'luaparse'
import { Main } from '../src/bootstrap/main.ts'
import { UiTsxCompiler } from '../src/compiler/UiTsxCompiler.ts'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'

// @need verification: verification-typescript-lua-translation
const compiler = new TypeScriptToLuaCompiler()

function configureProject(root) {
  mkdirSync(join(root, 'build-artifacts'))
  const configPath = join(root, 'tsconfig.json')
  writeFileSync(
    configPath,
    JSON.stringify({
      compilerOptions: {
        target: 'ES2022',
        module: 'NodeNext',
        moduleResolution: 'NodeNext',
        strict: true,
        noEmit: true,
      },
      include: ['*.ts'],
    }),
  )
  return configPath
}

test('compiles classes, state, constructors, inheritance, and method receivers with TypeScriptToLua', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-tstl-'))
  try {
    const sourcePath = join(root, 'counter.ts')
    writeFileSync(
      sourcePath,
      `
export class Counter {
  value: number = 0
  constructor(initial: number) { this.value = initial }
  add(amount: number): number { this.value += amount; return this.value }
}
export class BonusCounter extends Counter {
  constructor(initial: number) { super(initial) }
  add(amount: number): number { return super.add(amount) + 1 }
}`,
    )
    const configPath = configureProject(root)
    const result = compiler.compile(configPath)
    assert.deepEqual(result.diagnostics, [])
    assert.equal(result.files.length, 1)
    const output = result.files[0]
    assert.ok(output)
    assert.ok(output.path.endsWith('counter.lua'))
    assert.ok(output.contents.includes('__TS__Class()'))
    assert.ok(output.contents.includes('self.value = self.value + amount'))
    assert.ok(output.contents.includes('__TS__ClassExtends(BonusCounter, ____exports.Counter)'))
    assert.ok(output.contents.includes('BonusCounter.____super.prototype.add(self, amount)'))
    assert.ok(output.contents.includes('return ____exports'))
    assert.equal(compiler.compile(configPath).files[0]?.contents, output.contents)
  } finally {
    rmSync(root, { recursive: true })
  }
})

// @need verification: verification-author-types
test('resolves typed TSX page imports and Maker value imports in a single project', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-page-'))
  try {
    mkdirSync(join(root, 'src/pages'), { recursive: true })
    mkdirSync(join(root, '.maker/types'), { recursive: true })
    cpSync('templates/game/.maker/types/ui', join(root, '.maker/types/ui'), { recursive: true })
    cpSync('src/sdk/api', join(root, '.maker/types/api'), { recursive: true })
    for (const name of ['maker-sdk.d.ts', 'maker-operators.d.ts', 'maker-ui.d.ts']) {
      const source = name === 'maker-ui.d.ts' ? 'templates/game/.maker/types/' : 'src/sdk/'
      writeFileSync(join(root, '.maker/types', name), readFileSync(source + name))
    }
    writeFileSync(join(root, 'package.json'), '{"type":"module"}')
    const config = relative('.', join(root, 'tsconfig.json'))
    writeFileSync(config, readFileSync('templates/game/tsconfig.json'))
    const page = join(root, 'src/pages/shop.tsx')
    const ui = new UiTsxCompiler()
    const original = 'export default <Panel width={320}><Label text="金币" /></Panel>'
    const json = ui.toJson(original, page)
    writeFileSync(page, ui.toTsx(json, 'shop.ui.json'))
    writeFileSync(
      join(root, 'src/main.ts'),
      `import shop from './pages/shop.jsx'
import { Vector3 as Vec, type Node, GetAudio } from 'maker'
export const page: MakerUiPage = shop
export function move(node: Node) { node.SetPosition(Vec(1,2,3)) }
export const audio = GetAudio()`,
    )
    const result = compiler.compile(config)
    assert.deepEqual(result.diagnostics, [])
    assert.equal(result.files.length, 1)
    const output = result.files[0].contents
    luaparse.parse(output, { luaVersion: '5.1' })
    assert.ok(output.includes('"ui/pages/shop.ui.json"'), output)
    assert.ok(output.includes('_G.Vector3'), output)
    assert.ok(output.includes(':SetPosition(Vec(1, 2, 3))'), output)
    assert.ok(output.includes('GetAudio()'), output)
    assert.ok(!output.includes('require('), output)
    const [asset] = ui.compile(config).files
    assert.equal(resolve(asset.path), join(root, 'build-artifacts/assets/ui/pages/shop.ui.json'))
    assert.deepEqual(JSON.parse(asset.contents), JSON.parse(json))
    writeFileSync(
      page,
      'export default <Panel misspelled={123}><Label text={42}/><Button variant="invalid"/></Panel>',
    )
    const bad = compiler.compile(config)
    assert.deepEqual(bad.files, [])
    for (const expected of ['misspelled', 'number', 'invalid'])
      assert.ok(
        bad.diagnostics.some((d) => d.includes('shop.tsx:1:') && d.includes(expected)),
        bad.diagnostics.join('\n'),
      )
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})

test('returns TypeScript diagnostics with source positions', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-tstl-'))
  try {
    const sourcePath = join(root, 'example.ts')
    writeFileSync(sourcePath, 'export const result: number = "wrong"')
    const result = compiler.compile(configureProject(root))
    assert.equal(result.files.length, 0)
    assert.ok(result.diagnostics[0]?.includes('example.ts:1:14'))
    assert.ok(result.diagnostics[0]?.includes("Type 'string' is not assignable to type 'number'"))
  } finally {
    rmSync(root, { recursive: true })
  }
})

test('maps this to Lua method receivers and checks real Maker API types', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-tstl-'))
  try {
    const sdkPath = resolve('src/sdk/maker-sdk.d.ts')
    const sdkImport = relative(root, sdkPath).replaceAll('\\', '/').replace('.d.ts', '')
    const sourcePath = join(root, 'controller.ts')
    writeFileSync(
      sourcePath,
      `import type { Node, Vector3 } from '${sdkImport}'
export class Controller {
  constructor(private readonly node: Node) {}
  move(position: Vector3): Vector3 {
    this.node.SetPosition(position)
    return this.node.GetPosition()
  }
}`,
    )
    const configPath = configureProject(root)
    const result = compiler.compile(configPath)
    assert.deepEqual(result.diagnostics, [])
    assert.equal(result.files.length, 1)
    const output = result.files[0]
    assert.ok(output)
    assert.ok(output.contents.includes('self.node:SetPosition(position)'))
    assert.ok(output.contents.includes('self.node:GetPosition()'))
    assert.doesNotThrow(() => luaparse.parse(output.contents, { luaVersion: '5.1' }))

    const invalidPath = join(root, 'invalid.ts')
    writeFileSync(
      invalidPath,
      `import type { Node } from '${sdkImport}'
export class InvalidController {
  constructor(private readonly node: Node) {}
  move(): void { this.node.SetPosition({ x: 1, y: 2 }) }
}`,
    )
    const invalid = compiler.compile(configPath)
    assert.equal(invalid.files.length, 0)
    assert.ok(invalid.diagnostics[0]?.includes('Vector3'))
  } finally {
    rmSync(root, { recursive: true })
  }
})

test('rejects TypeScript syntax errors without emitting Lua', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-tstl-'))
  try {
    const sourcePath = join(root, 'invalid-syntax.ts')
    writeFileSync(sourcePath, 'export const value = ;')
    const result = compiler.compile(configureProject(root))
    assert.equal(result.files.length, 0)
    assert.ok(result.diagnostics[0]?.includes('invalid-syntax.ts:1:'))
  } finally {
    rmSync(root, { recursive: true })
  }
})

test('build writes Lua files produced by TypeScriptToLua', async () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-tstl-'))
  try {
    const sourcePath = join(root, 'main.ts')
    writeFileSync(sourcePath, 'export class Main { value = 1 }')
    configureProject(root)
    const previousRoot = process.cwd()
    let status
    try {
      process.chdir(root)
      status = await Main.run(['build'])
    } finally {
      process.chdir(previousRoot)
    }
    assert.equal(status, 0)
    const output = compiler.compile(join(root, 'tsconfig.json')).files[0]
    assert.ok(output)
    assert.equal(readFileSync(resolve(output.path), 'utf8'), output.contents)
    assert.ok(output.path.endsWith('main.lua'))
  } finally {
    rmSync(root, { recursive: true })
  }
})
