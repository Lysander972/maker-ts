import { MakerWorkflow } from '../src/application/maker/MakerWorkflow.ts'
import { ProjectCommand } from '../src/bootstrap/ProjectCommand.ts'
import { CompilerProject } from './compiler-project.ts'
import { Option } from 'static-oop-for-aot'
import { AuthorWorkspace } from './author-workspace.ts'
import assert from 'node:assert/strict'
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'

import { SourceMap } from 'node:module'

import { BuildCommand } from '../src/application/BuildCommand.ts'
import { MakerCommand } from '../src/cli/maker/maker.ts'
import { MakerAdapter } from '../src/infrastructure/maker/library.ts'
const makerLibrary = MakerAdapter.load
import { RuntimeStack } from '../src/application/maker/stack.ts'
import { tmpdir } from 'node:os'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { test } from 'node:test'
import luaparse from 'luaparse'
import { Main } from '../src/bootstrap/main.ts'
import { AuthorProject } from '../src/compiler/AuthorProject.ts'
import { StaticResources } from '../src/compiler/StaticResources.ts'
import { UiTsxCompiler } from '../src/compiler/UiTsxCompiler.ts'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'

const compiler = new TypeScriptToLuaCompiler()
/**
 * @need verification: verification-lua-source-map
 * @need verification: verification-maker-workspace-commands
 * @need verification: verification-cli-error-stack
 */
test('maps emitted Lua lines to TS across component registrations and shared library imports', async (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-source-map-'))
  AuthorWorkspace.configuration(root)

  t.after(() => AuthorWorkspace.close(root))
  mkdirSync(join(root, 'src/components'), { recursive: true })
  mkdirSync(join(root, 'src/game'))
  AuthorWorkspace.sdkConfiguration(root)
  writeFileSync(join(root, 'package.json'), '{"type":"module"}')
  writeFileSync(join(root, 'src/components/Score.tsx'), 'export default <Label text="分数" />')
  writeFileSync(
    join(root, 'src/main.ts'),
    `import { Counter } from './game/counter.js'
export class Game {
  static start(): void {
    const counter = new Counter()
    counter.add(7)
  }
}`,
  )
  writeFileSync(
    join(root, 'src/game/counter.ts'),
    `export class Counter {
  value = 0
  add(amount: number): void {
    this.value += amount
  }
}`,
  )
  const build = new BuildCommand(compiler, root)
  const scripts = join(root, 'scripts')
  const target = dirname(scripts)
  assert.equal(await build.typecheck(), 0)
  assert.equal(existsSync(scripts), false)
  const memory = await build.validation('')
  assert.equal(existsSync(scripts), false)
  assert.deepEqual(
    [...memory.files.keys()].filter((key) => key.endsWith('.map')),
    [],
  )
  const library = 'scripts/lualib_bundle.lua'
  const entry = new TextDecoder().decode(memory.files.get('scripts/main.lua'))
  assert.ok(entry.includes('____loader.RegisterComponent("Score",'), entry)
  assert.ok(entry.includes('require("lualib_bundle")'), entry)
  assert.ok(memory.files.has(library))
  assert.equal(memory.sourceMaps.has(library), false)
  const validation = new RuntimeStack(target, memory)
  const stack = new RuntimeStack(target)
  assert.equal(await build.build(Option.Some(stack)), 0)
  AuthorWorkspace.assertCompiled(root)
  assert.deepEqual(readFileSync(join(target, library)), memory.files.get(library))
  assert.equal(stack.map(library + ':1'), library + ':1')
  const restore = t.mock.method(build, 'sourceMaps')
  const logs = new RuntimeStack(target, { load: () => build.sourceMaps() })
  assert.equal(logs.map('engine.lua:3'), 'engine.lua:3')
  assert.equal(restore.mock.callCount(), 0)
  const lib = { ...makerLibrary() }
  const owner = new lib.PreviewOwner()
  t.after(() => owner.close())
  let builds = 0
  let mainFrame = ''
  const command = new MakerCommand(
    new MakerWorkflow(
      {
        sourceMaps: ProjectCommand.sourceMaps,
        commit: ProjectCommand.commit,
        async check() {
          assert.fail('unexpected check')
        },
        async build(directory, receiver) {
          assert.equal(directory, root)
          assert.ok(receiver.isSome())
          builds++
          receiver.value.receive(memory.sourceMaps)
          return 0
        },
      },
      () => lib,
    ),
  )
  const live = lib.createConsoleExecutor({
    previewOwner: owner,
    dispatch: (task, session) => command.workbench(task, session),
  })
  for (const [module, statement, line] of [
    ['main', 'counter:add(7)', 5],
    ['game/counter', 'self.value = self.value + amount', 4],
  ] as const) {
    const file = join(scripts, module + '.lua')
    const lua = readFileSync(file, 'utf8').split('\n')
    assert.equal(existsSync(file + '.map'), false)
    assert.ok(!lua.some((text) => text.includes('sourceMappingURL')))
    const map = new SourceMap(JSON.parse(memory.sourceMaps.get('scripts/' + module + '.lua')!))
    const offset = lua.findIndex((text) => text.includes(statement))
    assert.ok(offset >= 0, statement)
    const entry = map.findEntry(offset, lua[offset]!.indexOf(statement))
    assert.ok('originalSource' in entry)
    assert.equal(entry.generatedLine, offset)
    assert.equal(resolve(dirname(file), entry.originalSource), join(root, 'src', module + '.ts'))
    assert.equal(entry.originalLine + 1, line)
    assert.deepEqual(map.findEntry(0, 0), {})
    const frame = '[string "' + module + '"]:' + String(offset + 1)
    if (module === 'main') mainFrame = frame
    const raw =
      'scripts/' +
      module +
      '.lua:' +
      String(offset + 1) +
      ':' +
      String(lua[offset]!.indexOf(statement) + 1)
    const source = 'src/' + module + '.ts:' + String(line) + ':'
    assert.ok(stack.map(frame).startsWith(source), stack.map(frame))
    assert.ok(stack.map(raw).startsWith(source))
    assert.equal(validation.map(frame), stack.map(frame))
    assert.equal(logs.map(raw), stack.map(raw))
    assert.equal(restore.mock.callCount(), 1)
    const messages: string[] = []
    const task = {
      action: 'preview.logs',
      project: root,
      onOutput: (text: string) => messages.push(text),
    }
    const message = [frame, raw, 'engine.lua:3'].join('\n')
    const translated = [stack.map(frame), stack.map(raw), 'engine.lua:3'].join('\n')
    lib.executePreviewOperation = async (_action, _options, _signal, _owner, output) => {
      output!(message)
      return {
        ok: false,
        logs: [{ cursor: 7, text: frame }],
        errors: [raw, 'engine.lua:3'],
        error: message,
      }
    }
    const response = await live(task)
    assert.deepEqual(messages, [translated])
    assert.equal(response.error, translated)
    assert.deepEqual(response.logs, [{ cursor: 7, text: stack.map(frame) }])
    assert.deepEqual(response.errors, [stack.map(raw), 'engine.lua:3'])
    lib.executePreviewOperation = async () => {
      throw new Error(message)
    }
    const failure = await live(task)
    assert.equal(failure.ok, false)
    if (failure.error === undefined) assert.fail('缺少错误文本')
    assert.ok(failure.error.startsWith('Error: ' + translated), failure.error)
    assert.ok(failure.error.includes(basename(import.meta.filename) + ':'), failure.error)
    assert.equal(stack.map(module + '.lua:1'), module + '.lua:1')
    assert.equal(stack.map('engine.lua:3'), 'engine.lua:3')
  }
  const main = join(root, 'src/main.ts')
  writeFileSync(main, readFileSync(main, 'utf8').replace('counter.add(7)', 'counter.add(9)'))
  const changed = build.sourceMaps()
  assert.equal(changed.has('scripts/main.lua'), false)
  assert.equal(changed.has('scripts/game/counter.lua'), true)
  assert.deepEqual(readFileSync(join(scripts, 'main.lua')), memory.files.get('scripts/main.lua'))
  assert.equal(builds, 0)
  lib.executePreviewOperation = async () => ({ ok: false, error: mainFrame })
  assert.equal(
    (await live({ action: 'preview.refresh', project: root })).error,
    stack.map(mainFrame),
  )
  assert.equal((await live({ action: 'preview.logs', project: root })).error, mainFrame)
  assert.equal(builds, 1)
})

/**
 * @need verification: verification-author-types
 */
test('resolves typed TSX page imports and Maker value imports in a single project', (t) => {
  const root = AuthorWorkspace.create(t, 'maker-page-')
  AuthorWorkspace.configuration(root)
  mkdirSync(join(root, 'src/pages'), { recursive: true })
  AuthorWorkspace.sdkConfiguration(root)
  writeFileSync(join(root, 'package.json'), '{"type":"module"}')
  const config = relative('.', join(root, 'tsconfig.json'))
  const page = join(root, 'src/pages/shop.tsx')
  const ui = new UiTsxCompiler()
  const original = 'export default <Panel width={320}><Label text="金币" /></Panel>'
  const json = ui.toJson(original, page)
  writeFileSync(page, ui.toTsx(json, 'shop.ui.json'))
  writeFileSync(
    join(root, 'src/main.ts'),
    `import shop from './pages/shop.jsx'
import { Vector3 as Vec, type Node, Audio } from 'maker'
export const page: MakerUiPage = shop
export function move(node: Node) { node.SetPosition(Vec.create(1,2,3)) }
const frame = { shade: [0, 0, 0, 255] }
export const shadeColor = [...frame.shade]
export const audio = Audio.getInstance()
export class Game {static start():void{}}`,
  )
  const project = new AuthorProject(config)
  const resources = StaticResources.create(project)
  const result = compiler.compile(config, project, resources)
  assert.deepEqual(result.diagnostics, [])
  const sdk = result.files.filter((file) => basename(dirname(file.path)) === '__maker_sdk')
  assert.ok(sdk.some((file) => basename(file.path) === 'index.lua'))
  assert.ok(
    sdk.some(
      (file) => basename(file.path) === 'math.lua' && file.contents.includes('Raw.Vector3('),
    ),
  )
  assert.ok(
    sdk.some(
      (file) =>
        basename(file.path) === 'scene.lua' && file.contents.includes('self.native:SetPosition('),
    ),
  )
  const output = result.files.find((file) => basename(file.path) === 'main.lua')!.contents
  luaparse.parse(output, { luaVersion: '5.3' })
  assert.ok(output.includes('"ui/pages/shop.ui.json"'), output)
  assert.ok(output.includes('table.unpack(frame.shade)'), output)
  assert.ok(!output.includes('{unpack(frame.shade)'), output)
  assert.ok(output.includes('require("__maker_sdk.index")'), output)
  assert.ok(output.includes(':SetPosition(Vec:create(1, 2, 3))'), output)
  assert.ok(output.includes('Audio:getInstance()'), output)
  assert.ok(output.includes('require("lualib_bundle")'), output)
  assert.ok(output.includes('require("__maker_stack")'), output)
  const pages = ui.compileProgram(project, result.program, resources)
  assert.deepEqual(pages.diagnostics, [])
  assert.equal(pages.files.length, 1)
  const [asset] = pages.files
  assert.ok(asset)
  assert.equal(resolve(asset.path), join(root, 'built-assets/ui/pages/shop.ui.json'))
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
})

test('returns TypeScript diagnostics with source positions', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-tstl-'))
  try {
    const sourcePath = join(root, 'example.ts')
    writeFileSync(sourcePath, 'export const result: number = "wrong"')
    const result = compiler.compile(CompilerProject.configure(root, 'example'))
    assert.equal(result.files.length, 0)
    assert.equal(result.sourceMaps.size, 0)
    assert.ok(result.diagnostics[0]?.includes('example.ts:1:14'))
    assert.ok(result.diagnostics[0]?.includes("Type 'string' is not assignable to type 'number'"))
  } finally {
    AuthorWorkspace.close(root)
  }
})

test('maps this to Lua method receivers and checks real Maker API types', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-tstl-'))
  try {
    const sdkPath = resolve('src/sdk/index.d.ts')
    const sdkImport = relative(root, sdkPath).replaceAll('\\', '/').replace('.d.ts', '')
    const sourcePath = join(root, 'controller.ts')
    writeFileSync(
      sourcePath,
      `import type { Node, Vector3 } from '${sdkImport}'
export class Game {static start():void{}}
export class Controller {
  constructor(private readonly node: Node) {}
  move(position: Vector3): Vector3 {
    this.node.SetPosition(position)
    return this.node.GetPosition()
  }
}`,
    )
    const configPath = CompilerProject.configure(root, 'controller')
    const result = compiler.compile(configPath)
    assert.deepEqual(result.diagnostics, [])
    assert.equal(result.files.length, 3)
    const output = result.files.find((file) => basename(file.path) === 'controller.lua')
    assert.ok(output)
    assert.ok(output.contents.includes('self.node:SetPosition(position)'))
    assert.ok(output.contents.includes('self.node:GetPosition()'))
    assert.doesNotThrow(() => luaparse.parse(output.contents, { luaVersion: '5.3' }))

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
    AuthorWorkspace.close(root)
  }
})

test('rejects TypeScript syntax errors without emitting Lua', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-tstl-'))
  try {
    const sourcePath = join(root, 'invalid-syntax.ts')
    writeFileSync(sourcePath, 'export const value = ;')
    const result = compiler.compile(CompilerProject.configure(root, 'invalid-syntax'))
    assert.equal(result.files.length, 0)
    assert.ok(result.diagnostics[0]?.includes('invalid-syntax.ts:1:'))
  } finally {
    AuthorWorkspace.close(root)
  }
})

/**
 * @need verification: verification-build-artifact-agents
 * @need verification: verification-typescript-lua-translation
 */
test('build writes Lua files without injecting a guide', async (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-tstl-'))
  try {
    mkdirSync(join(root, 'src'))
    const sourcePath = join(root, 'src/main.ts')
    writeFileSync(sourcePath, 'export class Game { static start():void {} }')
    CompilerProject.configure(root)
    AuthorWorkspace.sdkConfiguration(root)
    const previousRoot = process.cwd()
    let status
    try {
      process.chdir(root)
      AuthorWorkspace.assertWorkspace(root)
      status = await Main.run(['build'])
    } finally {
      process.chdir(previousRoot)
    }
    assert.equal(status, 0)
    AuthorWorkspace.assertCompiled(root)
    assert.equal(existsSync(join(root, 'scripts/AGENTS.md')), false)
    const output = compiler
      .compile(join(root, 'tsconfig.json'))
      .files.find((file) => basename(file.path) === 'main.lua')
    assert.ok(output)
    assert.equal(readFileSync(resolve(output.path), 'utf8'), output.contents)
    assert.ok(output.path.endsWith('main.lua'))
    const build = new BuildCommand(compiler, root)
    const warnings = t.mock.method(console, 'warn', () => {})
    assert.equal(await build.build(), 0)
    const valid = readFileSync(sourcePath, 'utf8')
    writeFileSync(sourcePath, 'export const value = ;')
    assert.equal(await build.build(), 1)
    writeFileSync(sourcePath, valid)
    assert.equal(warnings.mock.callCount(), 0)
    const nested = join(root, '.tmp', 'reference')
    const script = join(nested, 'scripts', 'main.lua')
    mkdirSync(dirname(script), { recursive: true })
    cpSync(output.path, script)
    assert.throws(() => AuthorWorkspace.assertWorkspace(root), {
      message: '独立 Lua 文件 ' + relative(root, script),
    })
    for (const marker of ['.maker-mcp/config.json', '.maker/ai-dev-kit-version.json']) {
      const file = join(nested, marker)
      mkdirSync(dirname(file), { recursive: true })
      writeFileSync(file, '{}')
    }
    AuthorWorkspace.assertWorkspace(root)
    assert.equal(await build.build(), 0)
    assert.equal(warnings.mock.callCount(), 0)
    rmSync(script)
    for (const path of ['unused.lua', '.tmp/other/unused.lua', 'assets/extra.LUA']) {
      const file = join(root, path)
      mkdirSync(dirname(file), { recursive: true })
      cpSync(output.path, file)
      assert.throws(() => AuthorWorkspace.assertWorkspace(root), {
        message: '独立 Lua 文件 ' + relative(root, file),
      })
      assert.equal(await build.build(), 0)
      assert.deepEqual(
        warnings.mock.calls.map((call) => call.arguments),
        [['工具不支持Lua与TS的混合 因此建议移除Lua以消除歧义和干扰\n' + relative(root, file)]],
      )
      warnings.mock.resetCalls()
      rmSync(file)
    }
    const old = join(root, 'scripts/old.lua')
    writeFileSync(old, '-- previous game')
    writeFileSync(old + '.meta', 'old id')
    try {
      assert.equal(await build.build(), 0)
      assert.ok(warnings.mock.calls.at(-1)!.arguments.join('').includes(relative(root, old)))
      assert.equal(readFileSync(old + '.meta', 'utf8'), 'old id')
      assert.equal(readFileSync(old, 'utf8'), '-- previous game')
      writeFileSync(output.path, '-- original entry')
      assert.equal(await build.build(), 1)
      assert.equal(readFileSync(output.path, 'utf8'), '-- original entry')
    } finally {
      rmSync(old, { force: true })
      rmSync(old + '.meta', { force: true })
      writeFileSync(output.path, output.contents)
    }
    writeFileSync(output.path, output.contents + '\n')
    assert.throws(
      () => AuthorWorkspace.assertWorkspace(root),
      (error) =>
        error instanceof Error &&
        error.message.startsWith('Lua 内容与来源不符 ' + relative(root, output.path)),
    )
    writeFileSync(output.path, output.contents)
  } finally {
    AuthorWorkspace.close(root)
  }
})
