import { environment } from '../templates/game/.maker/environment.ts'
import { createHash } from 'node:crypto'
import { dirname, basename } from 'node:path'
import { spawn, execFileSync, execFile } from 'node:child_process'
import { once } from 'node:events'
import { pathToFileURL } from 'node:url'
import { setTimeout as delay } from 'node:timers/promises'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
  existsSync,
  readdirSync,
} from 'node:fs'
import { join, resolve } from 'node:path'
import { makerLibrary } from '../templates/game/.maker/library.ts'
import { test } from 'node:test'
import { MakerPublicApi } from './maker-public.ts'
import { UiPatches } from './maker-ui-patches.ts'
import { MakerUiInput } from './maker-ui.ts'
import { LuaLibImportKind, LuaTarget, transpileString } from 'typescript-to-lua'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'
import luaparse from 'luaparse'
import { AuthorWorkspace } from './author-workspace.ts'

/**
 * @need verification: verification-author-types
 */
test('Maker UI input matches the installed Dev Kit', () => {
  const expected = JSON.parse(readFileSync('workspaces/maker-empty-sdk/ui.json', 'utf8'))
  const installed = MakerUiInput.read('workspaces/maker-empty')
  const files = MakerPublicApi.read('workspaces/maker-empty')
  const actual = MakerPublicApi.scan(files)
  UiPatches.verifyInstalled(installed, actual.findings)
  assert.deepEqual(
    MakerPublicApi.scanUiUses(files, installed),
    JSON.parse(readFileSync('workspaces/maker-empty-sdk/ui-uses.json', 'utf8')),
  )
  assert.deepEqual(
    actual,
    JSON.parse(readFileSync('workspaces/maker-empty-sdk/public.json', 'utf8')),
  )
  assert.deepEqual(installed, expected)
})

class AuthorFlow {
  private constructor() {}
  public static create(t: import('node:test').TestContext) {
    mkdirSync('.tmp', { recursive: true })
    const cwd = mkdtempSync(resolve('.tmp/author-flow-'))
    t.after(() => AuthorWorkspace.close(cwd))
    const isolated = join(cwd, '.tmp/isolated.exe')
    mkdirSync(dirname(isolated), { recursive: true })
    execFileSync(
      join(environment.windowsDirectory(), 'Microsoft.NET/Framework64/v4.0.30319/csc.exe'),
      ['/nologo', '/out:' + isolated, resolve('test/fixtures/IsolatedRuntime.cs')],
      { windowsHide: true },
    )
    const invoke = (args: string[], expected = 0) => {
      const result = spawnSync(
        args[1] === 'preview' ? isolated : process.execPath,
        [...(args[1] === 'preview' ? [process.execPath] : []), ...args],
        {
          cwd,
          encoding: 'utf8',
          windowsHide: true,
        },
      )
      assert.equal(result.status, expected, result.stdout + result.stderr)
      return result.stdout + result.stderr
    }
    const command = (args: string[], expected = 0) =>
      invoke([resolve('bin/maker-ts.ts'), ...args], expected)
    const read = (file: string) => readFileSync(join(cwd, file), 'utf8')
    invoke([resolve('bin/maker-ts.ts'), 'init'])
    return { cwd, read, command }
  }
  public static async runtimeValidation(
    t: import('node:test').TestContext,
    cwd: string,
    command: ReturnType<typeof AuthorFlow.create>['command'],
  ) {
    const runtime = makerLibrary().previewInstallation(cwd).executable
    assert.ok(runtime, '默认验收需要本机 Maker Runtime')
    const runtimeVersion = JSON.parse(
      readFileSync(join(dirname(runtime), 'build.json'), 'utf8'),
    ).version
    const evidence = mkdtempSync(resolve('.tmp/maker-evidence-'))
    t.diagnostic(evidence)
    function validate(args: string[], marker: string, expected = 0) {
      AuthorWorkspace.assertWorkspace(cwd)
      const output = command([...args, '--scenario', marker], expected)
      const directory = output.trim().split('证据位于 ').at(-1)!.split('\n')[0]!.trim()
      const data = JSON.parse(readFileSync(join(directory, 'maker-evidence.json'), 'utf8'))
      const report = JSON.parse(readFileSync(join(directory, 'result.json'), 'utf8')).report
      assert.equal(report.result, 'PASS')
      for (const phase of ['load', 'init', 'run']) assert.equal(report.phases[phase].result, 'PASS')
      assert.equal(data.scenario, marker)
      assert.equal(data.platform, process.platform)
      assert.equal(data.sourceHash.length, 64)
      assert.equal(data.artifactHash.length, 64)
      assert.ok(data.localBytes > 0)
      assert.equal(report.launch_mode, 'local-resource-dirs')
      assert.ok(existsSync(join(directory, data.sourceLog)))
      assert.equal(data.runtimeVersion, runtimeVersion)
      const entries = readFileSync(join(directory, 'runtime.log'), 'utf8')
        .trim()
        .split('\n')
        .map((line) => JSON.parse(line).text)
      assert.ok(entries.includes('[lua] INFO: ' + marker))
      cpSync(directory, join(evidence, basename(directory)), { recursive: true })
      return { data, directory }
    }
    return validate
  }
}

/**
 * @need verification: verification-author-flow
 * @need verification: verification-maker-store-sample
 * @need verification: verification-cli-runtime-workflows
 */
test('new author project keeps typed references across check, TSX edits, build and runtime', async (t) => {
  const { cwd, read, command } = AuthorFlow.create(t)
  cpSync(join(cwd, '.maker/examples/store/src'), join(cwd, 'src'), { recursive: true })
  cpSync(join(cwd, '.maker/examples/store/assets'), join(cwd, 'assets'), { recursive: true })
  const page = readFileSync(join(cwd, 'src/shop.tsx'), 'utf8')
  const game = readFileSync(join(cwd, 'src/main.ts'), 'utf8')
  const main = join(cwd, 'src/main.ts')
  const view = join(cwd, 'src/shop.tsx')
  AuthorWorkspace.assertWorkspace(cwd)
  command(['typecheck'])
  command(['check'])
  command(['build'])
  const target = join(cwd, 'build-artifacts')
  AuthorWorkspace.assertCompiled(cwd)
  assert.ok(read('build-artifacts/scripts/store-state.lua').length > 0)
  const lua = read('build-artifacts/scripts/main.lua')
  luaparse.parse(lua, { luaVersion: '5.3' })
  const layout = () => JSON.parse(read('build-artifacts/assets/ui/shop.ui.json'))
  const first = layout()
  assert.equal(first.children[3].onClick, '$purchase')
  assert.equal(first.children[3].text, 'data/price.txt')
  assert.equal(first.children[4].text, 'data/price.txt')
  command(['build'])
  assert.deepEqual(layout(), first)
  assert.deepEqual(JSON.parse(read('.maker/ui-references/shop.ui.json')), ['$.children[3].text'])
  assert.equal(read('build-artifacts/scripts/main.lua'), lua)
  const edited = structuredClone(first)
  edited.children[1].fontSize = 25
  writeFileSync(view, page.replace('fontSize={24}', 'fontSize={25}'))
  command(['build'])
  assert.deepEqual(layout(), edited)
  writeFileSync(view, page)
  command(['build'])
  const second = mkdtempSync(resolve('.tmp/store-rebuild-'))
  t.after(() => AuthorWorkspace.close(second))
  const runSecond = (...args: string[]) =>
    execFileSync(process.execPath, [...args], { cwd: second, windowsHide: true })
  runSecond(resolve('bin/maker-ts.ts'), 'init')
  for (const folder of ['src', 'assets'])
    cpSync(join(second, '.maker/examples/store', folder), join(second, folder), { recursive: true })
  AuthorWorkspace.assertWorkspace(second)
  runSecond(resolve('bin/maker-ts.ts'), 'build')
  AuthorWorkspace.assertCompiled(second)
  function digest(root: string) {
    const hash = createHash('sha256')
    for (const dir of ['scripts', 'assets', '.project']) {
      const base = dir === '.project' ? join(root, dir) : join(root, 'build-artifacts', dir)
      for (const file of readdirSync(base, { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile())
        .map((f) => join(f.parentPath, f.name))
        .sort())
        hash.update(file.slice(root.length)).update(readFileSync(file))
    }
    return hash.digest('hex')
  }
  assert.equal(digest(cwd), digest(second))
  const other = join(cwd, 'src/other.tsx')
  writeFileSync(other, 'export default <Panel><Button id="buy" /></Panel>\n')
  for (const [file, original, token, invalid, reason] of [
    [main, game, 'Vector3(3, 4, 0)', "Vector3('bad', 4, 0)", 'number'],
    [main, game, '(sender) =>', '(sender: number) =>', 'MakerRuntimeButton'],
    [view, page, 'onClick={purchase}', 'onChange={purchase}', 'onChange'],
    [view, page, 'onClick={purchase}', 'onClick="purchase"', '事件须使用 JSX 引用表达式'],
    [main, game, 'purchase: (sender)', 'unknown: (sender)', 'unknown'],
    [view, page, 'width="100%"', 'misspelled="100%"', 'misspelled'],
    [view, page, 'id="buy"', 'id="renamed"', '不存在节点 buy'],
  ] as const) {
    const changed = original.replace(token, invalid)
    assert.notEqual(changed, original)
    writeFileSync(file, changed)
    const report = JSON.parse(command(['check', '--json'], 1))
    const issue = report.diagnostics.find(
      (item: import('../src/inspection/Diagnostic.ts').Diagnostic) => item.message.includes(reason),
    )
    assert.ok(issue, JSON.stringify(report))
    const location = basename(issue.file) + ':' + issue.line + ':' + issue.column
    for (const action of ['typecheck', 'build']) {
      const output = command([action], 1)
      assert.ok(output.includes(location) && output.includes(reason), output)
    }
    writeFileSync(file, original)
  }
  rmSync(other)
  const watcher = spawn(process.execPath, [resolve('bin/maker-ts.ts'), 'dev'], {
    cwd,
    windowsHide: true,
  })
  let messages = ''
  watcher.stdout.on('data', (data) => {
    messages += data
  })
  watcher.stderr.on('data', (data) => {
    messages += data
  })
  async function waitForBuild(predicate: () => boolean) {
    for (let attempt = 0; attempt < 300; attempt++) {
      if (predicate()) return
      await delay(100)
    }
    assert.fail(messages)
  }
  try {
    await waitForBuild(() => messages.includes('已生成'))
    writeFileSync(view, page.replace('width="100%"', 'misspelled="100%"'))
    await waitForBuild(() => messages.includes('misspelled'))
    writeFileSync(view, page.replace('fontSize={24}', 'fontSize={26}'))
    await waitForBuild(() => messages.split('已生成').length >= 3)
    assert.equal(layout().children[1].fontSize, 26)
  } finally {
    const stopped = once(watcher, 'exit')
    watcher.kill()
    await stopped
  }
  writeFileSync(view, page)
  const price = join(cwd, 'assets/data/price.txt')
  rmSync(price)
  const missing = command(['build'], 1)
  assert.ok(missing.includes('shop.tsx:') && missing.includes('price$txt'), missing)
  writeFileSync(join(cwd, 'assets/data/cost.txt'), '30')
  writeFileSync(view, page.replace('assets.data.price$txt', 'assets.data.cost$txt'))
  writeFileSync(main, game.replace('assets.data.price$txt', 'assets.data.cost$txt'))
  command(['build'])
  assert.equal(existsSync(join(target, 'assets/data/price.txt')), false)
  assert.equal(layout().children[3].text, 'data/cost.txt')
  assert.equal(layout().children[4].text, 'data/price.txt')
  rmSync(join(cwd, 'assets/data/cost.txt'))
  writeFileSync(price, '30')
  writeFileSync(main, game)
  writeFileSync(view, page)
  command(['build'])
  AuthorWorkspace.assertCompiled(cwd)
  /**
   * @need verification: verification-build-artifact-agents
   */
  writeFileSync(main, 'invalid TypeScript!')
  const built = command(['verify', '--built', '--frames', '120'])
  assert.ok(built.includes('PASS main.lua'), built)
  writeFileSync(main, game)
  const validate = await AuthorFlow.runtimeValidation(t, cwd, command)
  const invalidNetworkPreview = command(
    ['preview', '--mode', 'both', '--network', '--screenshot-frame', '60'],
    1,
  )
  assert.ok(
    invalidNetworkPreview.includes('--network is only valid for network/server projects.'),
    invalidNetworkPreview,
  )
  const hashes = new Set()
  for (const [amount, marker] of [
    ['20', 'STORE_ASSERT_INSUFFICIENT'],
    ['100', 'STORE_ASSERT_PURCHASED'],
  ] as const) {
    writeFileSync(join(cwd, 'assets/data/balance.txt'), amount)
    const check = await verifyMemory(cwd, '', marker)
    assert.deepEqual(check.data.missingMarkers, [])
    for (const [width, height] of [
      [390, 844],
      [320, 568],
    ] as const) {
      const { data, directory } = validate(
        [
          'preview',
          '--expect',
          marker,
          '--mode',
          'both',
          '--width',
          String(width),
          '--height',
          String(height),
          '--screenshot-frame',
          '60',
        ],
        marker,
      )
      assert.equal(data.sourceHash, check.data.sourceHash)
      assert.equal(data.artifactHash, check.data.artifactHash)
      assert.equal(data.screenshots.length, 1)
      const png = readFileSync(join(directory, data.screenshots[0]))
      assert.equal(png.toString('hex', 0, 8), '89504e470d0a1a0a')
      assert.equal(png.readUInt32BE(16), width)
      assert.equal(png.readUInt32BE(20), height)
      hashes.add(createHash('sha256').update(png).digest('hex'))
    }
  }
  assert.equal(hashes.size, 4)
  assert.equal(read('build-artifacts/scripts/main.lua'), lua)
  assert.deepEqual(
    (await verifyMemory(cwd, '', 'STORE_ASSERT_INSUFFICIENT', 1)).data.missingMarkers,
    ['STORE_ASSERT_INSUFFICIENT'],
  )
})

/**
 * @need verification: verification-case-run
 */
async function verifyMemory(cwd: string, name: string, marker: string, expected = 0) {
  const args = [
    '--permission',
    '--allow-fs-read=*',
    '--allow-worker',
    '--allow-child-process',
    '--allow-addons',
    resolve('bin/maker-ts.ts'),
    'verify',
    '--json',
    '--expect',
    marker,
    '--frames',
    '120',
    '--width',
    '320',
    '--height',
    '568',
  ]
  if (name) args.push('--case', name)
  const { stdout, stderr, code } = await new Promise<{
    stdout: string
    stderr: string
    code: number
  }>((done, reject) => {
    execFile(
      process.execPath,
      [...args],
      { cwd, windowsHide: true, encoding: 'utf8', timeout: 60000 },
      (error, stdout, stderr) => {
        if (error && typeof error.code !== 'number') reject(error)
        else done({ stdout, stderr, code: error ? Number(error.code) : 0 })
      },
    )
  })
  assert.equal(code, expected, stderr.slice(-1500))
  const data = JSON.parse(stdout)
  assert.equal(data.ok, expected === 0)
  assert.equal(data.report.result, 'PASS')
  return { data, stderr }
}

/**
 * @need verification: verification-typescript-lua-translation
 * @need verification: verification-case-run
 */
test('跨模块集合在 Node 和 Maker Runtime 中保留内容、顺序与对象身份', async (t) => {
  const { cwd } = AuthorFlow.create(t)
  writeFileSync(
    join(cwd, 'src/edges.ts'),
    `export const edges: ReadonlySet<string> = new Set(['9_5_6', '7_6_1'])
export const slots: ReadonlyMap<string, number> = new Map([['9_5_6', 1], ['7_6_1', 2]])
export const iterator = Symbol.iterator`,
  )
  const consumer = join(cwd, 'src/collections.ts')
  writeFileSync(
    consumer,
    `import { edges, slots, iterator } from './edges.js'
export function collect(): string {
  const copy = new Set(edges)
  const map = new Map(slots)
  const visits: string[] = []
  for (const key of edges) visits.push(key)
  const direct = new Set<string>()
  edges.forEach(key => direct.add(key))
  return [
    copy.size, copy.has('9_5_6') ? 1 : 0, visits.join(','), [...edges].join(','),
    Array.from(edges).join(','), map.size, map.get('7_6_1'), direct.size,
    iterator === Symbol.iterator ? 1 : 0, edges instanceof Set ? 1 : 0,
    slots instanceof Map ? 1 : 0
  ].join('|')
}`,
  )
  const { collect } = await import(pathToFileURL(consumer).href)
  const expected = collect()
  assert.equal(expected, '2|1|9_5_6,7_6_1|9_5_6,7_6_1|9_5_6,7_6_1|2|2|2|1|1|1')
  writeFileSync(
    join(cwd, 'test/collections.ts'),
    `import { log, LOG_INFO } from 'maker'
import { collect } from '../src/collections.js'
export class Game {
  static start(): void { log.Write(LOG_INFO, 'COLLECTIONS|' + collect() + '|END') }
}`,
  )
  await verifyMemory(cwd, 'collections', 'COLLECTIONS|' + expected + '|END')
})

/**
 * @need verification: verification-runtime-pointer-handlers
 */
test('Maker Runtime 触摸 Panel 时箭头函数捕获控制器，事件与控件参数不移位', async (t) => {
  const { cwd } = AuthorFlow.create(t)
  writeFileSync(
    join(cwd, 'test/pointer.ts'),
    `import { log, LOG_INFO } from 'maker'
import { UI, type PointerHandler, type Widget } from 'maker/ui'
class Controller {
  readonly calls: string[] = []
  bind(this: Controller, panel: Widget, label: string): PointerHandler {
    const listen: PointerHandler = (event, owner) => {
      if (event.IsPrimaryAction() && owner === panel) this.calls.push(label)
    }
    panel.OnEvent('pointerdown', listen)
    const calls = this.calls
    Object.assign(panel.props, {
      onPointerDown: (event, owner) => {
        if (event.IsPrimaryAction() && owner === panel) this.calls.push('down')
      },
      onPointerUp(event, owner) {
        if (event.IsPrimaryAction() && owner === panel) calls.push('up')
      },
      onClick: (owner, event) => {
        if (owner === panel && event?.IsPrimaryAction()) this.calls.push('click')
      },
    })
    return listen
  }
}
export class Game {
  static start(): void {
    UI.Init({theme: 'default-dark', scale: 1})
    const panel = UI.Panel({width: 240, height: 240, pointerEvents: 'box-only'})
    UI.SetRoot(panel)
    UI.Layout()
    const controller = new Controller()
    const listen = controller.bind(panel, 'listen')
    UI.HandleTouchBegin(1, 50, 50)
    UI.HandleTouchEnd(1, 50, 50)
    panel.OffEvent('pointerdown', listen)
    UI.HandleTouchBegin(2, 50, 50)
    UI.HandleTouchEnd(2, 50, 50)
    log.Write(LOG_INFO, 'POINTER|' + controller.calls.join(',') + '|END')
  }
}`,
  )
  await verifyMemory(cwd, 'pointer', 'POINTER|listen,down,up,click,down,up,click|END')
})

/**
 * @need verification: verification-typescript-lua-translation
 */
test('跨模块继承分派、类型判断和数组批量复制与 Node 一致', async (t) => {
  const { cwd } = AuthorFlow.create(t)
  writeFileSync(
    join(cwd, 'src/base.ts'),
    `export class Base {
  value: number
  constructor(value: number) { this.value = value }
  get score(): number { return this.value }
  set score(value: number) { this.value = value }
  read(): number { return this.score }
  twice(): number { return this.read() * 2 }
}
export class Mid extends Base {
  override read(): number { return super.read() + 1 }
}`,
  )
  const consumer = join(cwd, 'src/dispatch.ts')
  writeFileSync(
    consumer,
    `import { Base, Mid } from './base.js'
class Child extends Mid {}
class Leaf extends Child {}
class Sibling extends Base {}
export function collect(): string {
  const item: Base = new Leaf(3)
  const other = new Sibling(7)
  const values = [item.twice(), other.read()]
  item.score = 5
  const count = values.push(...values)
  const length = values.unshift(0, 1)
  return values.concat([], [count, length, item.twice()],
    item instanceof Base ? 1 : 0, item instanceof Mid ? 1 : 0,
    item instanceof Leaf ? 1 : 0, item instanceof Sibling ? 1 : 0).join('|')
}`,
  )
  const { collect } = await import(pathToFileURL(consumer).href)
  const expected = collect()
  assert.equal(expected, '0|1|8|7|8|7|4|6|12|1|1|1|0')
  writeFileSync(
    join(cwd, 'test/dispatch.ts'),
    `import { log, LOG_INFO } from 'maker'
import { collect } from '../src/dispatch.js'
export class Game {
  static start(): void { log.Write(LOG_INFO, 'DISPATCH|' + collect() + '|END') }
}`,
  )
  await verifyMemory(cwd, 'dispatch', 'DISPATCH|' + expected + '|END')
})

/**
 * @need verification: verification-typescript-lua-translation
 * @need verification: verification-public-site
 */
test('原版 TSTL 与 maker-ts 的继承方法调用对照', (t) => {
  const { cwd, command } = AuthorFlow.create(t)
  const source = [
    'class C0 { value = 1; read(): number { return this.value } }',
    ...Array.from({ length: 8 }, (_, i) => `class C${i + 1} extends C${i} {}`),
    'export { C8 }',
  ].join('\n')
  for (const name of ['stock', 'optimized']) writeFileSync(join(cwd, 'src', name + '.ts'), source)
  writeFileSync(
    join(cwd, 'src/main.ts'),
    `import { log, LOG_INFO, Time } from 'maker'
import { C8 as Stock } from './stock.js'
import { C8 as Optimized } from './optimized.js'
function measure(item: Stock): number {
  const start = Time.GetTimeSinceEpochMs()
  let sum = 0
  for (let i = 0; i < 500000; i++) sum += item.read()
  const elapsed = Time.GetTimeSinceEpochMs() - start
  if (sum !== 500000) throw new Error('dispatch')
  return elapsed
}
export class Game {
  static start(): void {
    const a = new Stock()
    const b = new Optimized()
    measure(a)
    measure(b)
    for (let i = 0; i < 6; i++) {
      let stock: number
      let optimized: number
      if (i % 2 === 0) { stock = measure(a); optimized = measure(b) }
      else { optimized = measure(b); stock = measure(a) }
      log.Write(LOG_INFO, 'DISPATCH_MS|' + stock + '|' + optimized)
    }
    log.Write(LOG_INFO, 'PASS_dispatch')
  }
}`,
  )
  // 原版独立生成自己的运行库，两个模块只共用计时入口和 Web 引擎。
  const stock = transpileString(source, {
    luaTarget: LuaTarget.Lua54,
    luaLibImport: LuaLibImportKind.Inline,
  })
  assert.deepEqual(
    stock.diagnostics.map((d) => d.messageText),
    [],
  )
  const original = stock.file!.lua!
  const result = new TypeScriptToLuaCompiler().compile(join(cwd, 'tsconfig.json'))
  assert.deepEqual(result.diagnostics, [])
  const assignment = 'C8.prototype.read = C7.prototype.read'
  assert.ok(original.includes('setmetatable(target.prototype, base.prototype)'))
  assert.ok(!original.includes(assignment))
  assert.ok(
    result.files.some(
      (file) => basename(file.path) === 'optimized.lua' && file.contents.includes(assignment),
    ),
  )
  const outputs = new Map(
    result.files.map(
      ({ path, contents }) => [path, basename(path) === 'stock.lua' ? original : contents] as const,
    ),
  )
  mkdirSync(join(cwd, 'build-artifacts/scripts'), { recursive: true })
  try {
    for (const [path, contents] of outputs) writeFileSync(path, contents)
    const log = command(['verify', '--built', '--expect', 'PASS_dispatch', '--frames', '120'])
    const pairs = log.split('\n').filter((line) => line.includes('DISPATCH_MS|'))
    assert.equal(pairs.length, 6, log)
    for (const line of pairs) t.diagnostic(line.slice(line.indexOf('DISPATCH_MS|')))
  } finally {
    for (const [path, contents] of outputs) {
      assert.equal(readFileSync(path, 'utf8'), contents)
      rmSync(path)
    }
  }
})

/**
 * @need verification: verification-case-run
 * @need verification: verification-maker-workspace-commands
 */
test('同一工作区并发验收分离入口、日志与断言', async (t) => {
  const { cwd } = AuthorFlow.create(t)
  for (const name of ['buy', 'sell']) {
    writeFileSync(
      join(cwd, 'test', name + '.ts'),
      "import { log, LOG_INFO } from 'maker'\n" +
        "export class Game { public static start(): void { log.Write(LOG_INFO, 'PASS_" +
        name +
        "') } }\n",
    )
  }
  const [buy, sell] = await Promise.all([
    verifyMemory(cwd, 'buy', 'PASS_buy'),
    verifyMemory(cwd, 'sell', 'PASS_sell'),
  ])
  assert.equal(buy.data.entry, 'test/buy.lua')
  assert.equal(sell.data.entry, 'test/sell.lua')
  assert.ok(!buy.stderr.includes('PASS_sell'))
  assert.ok(!sell.stderr.includes('PASS_buy'))
  assert.notEqual(buy.data.sourceHash, sell.data.sourceHash)
  assert.notEqual(buy.data.artifactHash, sell.data.artifactHash)
  const failure = await verifyMemory(cwd, 'buy', 'PASS_sell', 1)
  assert.deepEqual(failure.data.missingMarkers, ['PASS_sell'])
  assert.ok(failure.stderr.includes('PASS_buy'))
})

/**
 * @need verification: verification-cloud-workflow
 */
test('独立验收入口触摸按钮并在指定帧截图', async (t) => {
  const { cwd, command, read } = AuthorFlow.create(t)
  cpSync(join(cwd, '.maker/examples/store/src'), join(cwd, 'src'), { recursive: true })
  cpSync(join(cwd, '.maker/examples/store/assets'), join(cwd, 'assets'), { recursive: true })
  const project = read('.project/project.json')
  writeFileSync(
    join(cwd, 'test/settings-debug.ts'),
    `import { UI } from 'maker/ui'
import { log, LOG_INFO } from 'maker'
import Shop from '../src/shop'
export class Game {
 public static start():void {
   UI.Init({theme:'default-dark',scale:1.25})
   const page=UI.LoadJSON(Shop,{purchase:(sender,event)=>{
     if(event?.IsPrimaryAction()){
       sender.SetText('Settings open')
       log.Write(LOG_INFO,'PASS_touch')
     }
   }})
   UI.SetRoot(page.GetRoot())
   UI.Layout()
   const button=page.Find('buy')
   const rect=button.GetAbsoluteLayoutForHitTest()
   const x=rect.x+rect.w/2
   const y=rect.y+rect.h/2
   if(!button.IsVisible()||button.GetAbsoluteLayout().w<=0||UI.FindWidgetAt(x,y)!==button)return
   const scale=UI.GetScale()
   UI.HandleTouchBegin(1,x*scale,y*scale)
   UI.HandleTouchEnd(1,x*scale,y*scale)
 }
}`,
  )
  const output = command([
    'preview',
    '--mode',
    'both',
    '--scenario',
    'settings-debug',
    '--case',
    'settings-debug',
    '--width',
    '390',
    '--height',
    '844',
    '--screenshot-frame',
    '40',
    '--expect',
    'PASS_touch',
    '--json',
  ])
  const evidence = JSON.parse(
    output
      .trim()
      .split('\n')
      .find((line) => line.startsWith('{"ok":'))!,
  )
  assert.equal(evidence.ok, true)
  assert.equal(evidence.entry, 'build-artifacts/scripts/test/settings-debug.lua')
  assert.equal(evidence.screenshotFrame, 40)
  assert.equal(evidence.screenshots.length, 1)
  const image = readFileSync(join(evidence.destination, evidence.screenshots[0]))
  assert.deepEqual([image.readUInt32BE(16), image.readUInt32BE(20)], [390, 844])
  assert.equal(read('.project/project.json'), project)
  assert.equal(existsSync(join(cwd, 'build-artifacts/scripts/test')), false)
  assert.equal(
    readdirSync(join(cwd, '.maker/verification')).some((name) => name.startsWith('case-')),
    false,
  )
})

/**
 * @need verification: verification-ts-game-cases
 */
for (const name of ['merge', 'snake', 'blocks', 'sudoku']) {
  test('Maker mini game ' + name, async () => {
    const game = resolve('test/games', name)
    const { BuildCommand } = await import('../src/cli/BuildCommand.ts')
    const { TypeScriptToLuaCompiler } = await import('../src/compiler/TypeScriptToLuaCompiler.ts')
    const build = new BuildCommand(new TypeScriptToLuaCompiler(), game)
    const { files: compiled } = await build.validation('')
    const main = new TextDecoder().decode(compiled.get('scripts/main.lua'))
    assert.ok(main.includes('function Start()'))
    luaparse.parse(main, { luaVersion: '5.3' })
    const calls = ['UI.LoadJSON(', 'UI.SetRoot(', ':AddChild(', ':SetBackgroundColor(']
    calls.push('SubscribeToEvent(', 'input:GetKeyPress(')
    if (name === 'snake' || name === 'blocks') calls.push('time:GetTimeStep()')
    if (name === 'sudoku') calls.push(':OnEvent(')
    const modules = [...compiled]
      .filter(([file]) => file.endsWith('.lua'))
      .map(([, bytes]) => new TextDecoder().decode(bytes))
    for (const call of calls)
      assert.ok(
        modules.some((lua) => lua.includes(call)),
        call,
      )
    const { data } = await verifyMemory(game, 'verify', 'PASS_' + name)
    assert.deepEqual(data.missingMarkers, [])
    assert.equal(data.entry, 'test/verify.lua')
    assert.ok(!compiled.has('scripts/test/verify.lua'))
  })
}
