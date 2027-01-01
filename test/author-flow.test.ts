import { MakerEnvironment } from '../src/infrastructure/environment.ts'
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
import { join, relative, resolve } from 'node:path'
import { MakerAdapter } from '../src/infrastructure/maker/library.ts'
const makerLibrary = MakerAdapter.load
import { test } from 'node:test'
import { MakerPublicApi } from './maker-public.ts'
import { UiPatches } from './maker-ui-patches.ts'
import { MakerUiInput } from './maker-ui.ts'
import luaparse from 'luaparse'
import { AuthorWorkspace } from './author-workspace.ts'
import { SdkArchitecture, SdkSource } from './sdk-architecture.ts'
import { BuildCommand } from '../src/application/BuildCommand.ts'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'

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
    const cwd = AuthorWorkspace.create(t, 'author-flow-')
    const isolated = join(cwd, '.tmp/isolated.exe')
    mkdirSync(dirname(isolated), { recursive: true })
    execFileSync(
      join(MakerEnvironment.windowsDirectory(), 'Microsoft.NET/Framework64/v4.0.30319/csc.exe'),
      ['/nologo', '/out:' + isolated, resolve('test/fixtures/IsolatedRuntime.cs')],
      { windowsHide: true },
    )
    const invoke = (args: string[], expected = 0) => {
      const result = spawnSync(
        args[1] === 'test:visual' ? isolated : process.execPath,
        [...(args[1] === 'test:visual' ? [process.execPath] : []), ...args],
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
      invoke([resolve('src/bootstrap/main.ts'), ...args], expected)
    const read = (file: string) => readFileSync(join(cwd, file), 'utf8')
    AuthorWorkspace.scaffold(cwd)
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
 * @need verification: verification-cli-runtime-workflows
 */
test('new author project keeps typed references across check, TSX edits, build and runtime', async (t) => {
  const { cwd, read, command } = AuthorFlow.create(t)
  const page = `import { assets } from 'maker/assets'
import type { ButtonClickHandler } from 'maker/ui'
interface Props {
  apply: ButtonClickHandler
}
export default function Settings({ apply }: Props): JSX.Element {
  return (
    <Panel width="100%" height="100%" flexDirection="column" backgroundColor={[26, 32, 52, 255]}>
      <Label id="title" text="Settings" fontSize={24} />
      <Button id="apply" width={160} height={48} onClick={apply} text={assets.data.mode$txt} />
      <Label visible={false} text="data/mode.txt" />
    </Panel>
  )
}
`
  const game = `import { assets } from 'maker/assets'
import { ResourceCache, type File, LogLevel, Log, Vector3 } from 'maker'
import { type Button, type Page, UI } from 'maker/ui'
import Settings from './settings'
export class Game {
  private constructor() {}
  public static start(): void {
    UI.Init({ theme: 'default-dark' })
    const file: File = ResourceCache.instance.GetFile(assets.data.mode$txt)
    const mode: string = file.ReadString()
    file.Close()
    let clicks: number = 0
    const page: Page = UI.LoadJSON(Settings, {
      apply: (sender: Button): void => {
        if (sender !== button) return
        clicks += 1
        sender.SetDisabled(true)
        page.Find('title').SetText(mode)
      },
    })
    UI.SetRoot(page.GetRoot())
    const button: Button = page.Find('apply')
    button.OnClick()
    button.OnClick()
    if (
      clicks === 1 &&
      button.IsDisabled() &&
      Vector3.create(3, 4, 0).Length() === 5 &&
      page.Find('title').GetText() === mode
    )
      Log.instance.Write(LogLevel.LOG_INFO, 'PASS_' + mode)
  }
}
`
  const main = join(cwd, 'src/main.ts')
  const view = join(cwd, 'src/settings.tsx')
  mkdirSync(join(cwd, 'assets/data'), { recursive: true })
  writeFileSync(join(cwd, 'assets/data/mode.txt'), 'Light')
  writeFileSync(view, page)
  writeFileSync(main, game)
  AuthorWorkspace.assertWorkspace(cwd)
  command(['check:types'])
  command(['check'])
  assert.equal(existsSync(join(cwd, '_build/types/maker-resources.d.ts')), false)
  command(['build'])
  AuthorWorkspace.assertCompiled(cwd)
  function outputs() {
    const files = new Map<string, Buffer>()
    for (const dir of ['scripts', 'built-assets', '.project']) {
      for (const entry of readdirSync(join(cwd, dir), { recursive: true, withFileTypes: true })) {
        if (!entry.isFile()) continue
        const path = join(entry.parentPath, entry.name)
        files.set(relative(cwd, path), readFileSync(path))
      }
    }
    return files
  }
  const initial = outputs()
  const lua = read('scripts/main.lua')
  assert.ok(lua.includes('button:OnClick()'), lua)
  luaparse.parse(lua, { luaVersion: '5.3' })
  const layout = () => JSON.parse(read('built-assets/ui/settings.ui.json'))
  const first = layout()
  assert.equal(first.children[1].onClick, '$apply')
  assert.equal(first.children[1].text, 'data/mode.txt')
  assert.equal(first.children[2].text, 'data/mode.txt')
  command(['build'])
  assert.deepEqual(layout(), first)
  assert.deepEqual(JSON.parse(read('_build/ui-references/settings.ui.json')), [
    '$.children[1].text',
  ])
  assert.equal(read('scripts/main.lua'), lua)
  const edited = structuredClone(first)
  edited.children[0].fontSize = 25
  writeFileSync(view, page.replace('fontSize={24}', 'fontSize={25}'))
  command(['build'])
  assert.deepEqual(layout(), edited)
  writeFileSync(view, page)
  command(['build'])
  AuthorWorkspace.assertCompiled(cwd)
  assert.deepEqual(outputs(), initial)
  const other = join(cwd, 'src/other.tsx')
  writeFileSync(other, 'export default <Panel><Button id="apply" /></Panel>\n')
  for (const [file, original, token, invalid, reason] of [
    [main, game, 'Vector3.create(3, 4, 0)', "Vector3.create('bad', 4, 0)", 'number'],
    [main, game, '(sender: Button)', '(sender: number)', 'MakerRuntimeButton'],
    [view, page, 'onClick={apply}', 'onChange={apply}', 'onChange'],
    [view, page, 'onClick={apply}', 'onClick="apply"', '事件须使用 JSX 引用表达式'],
    [main, game, 'apply: (sender: Button)', 'unknown: (sender: Button)', 'unknown'],
    [view, page, 'width="100%"', 'misspelled="100%"', 'misspelled'],
    [view, page, 'id="apply"', 'id="renamed"', '不存在节点 apply'],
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
    for (const action of ['check:types', 'build']) {
      const output = command([action], 1)
      assert.ok(output.includes(location) && output.includes(reason), output)
    }
    writeFileSync(file, original)
  }
  rmSync(other)
  const watcher = spawn(process.execPath, [resolve('src/bootstrap/main.ts'), 'build:watch'], {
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
    assert.equal(layout().children[0].fontSize, 26)
  } finally {
    const stopped = once(watcher, 'exit')
    watcher.kill()
    await stopped
  }
  writeFileSync(view, page)
  const modeFile = join(cwd, 'assets/data/mode.txt')
  rmSync(modeFile)
  const missing = command(['build'], 1)
  assert.ok(missing.includes('settings.tsx:') && missing.includes('mode$txt'), missing)
  writeFileSync(join(cwd, 'assets/data/cost.txt'), 'Light')
  writeFileSync(view, page.replace('assets.data.mode$txt', 'assets.data.cost$txt'))
  writeFileSync(main, game.replace('assets.data.mode$txt', 'assets.data.cost$txt'))
  command(['build'])
  assert.equal(existsSync(join(cwd, 'built-assets/data/mode.txt')), false)
  assert.equal(layout().children[1].text, 'data/cost.txt')
  assert.equal(layout().children[2].text, 'data/mode.txt')
  rmSync(join(cwd, 'assets/data/cost.txt'))
  writeFileSync(modeFile, 'Light')
  writeFileSync(main, game)
  writeFileSync(view, page)
  command(['build'])
  AuthorWorkspace.assertCompiled(cwd)
  /**
   * @need verification: verification-build-artifact-agents
   */
  writeFileSync(main, 'invalid TypeScript!')
  const built = command(['test:runtime', '--built', '--frames', '120'])
  assert.ok(built.includes('PASS main.lua'), built)
  writeFileSync(main, game)
  const validate = await AuthorFlow.runtimeValidation(t, cwd, command)
  const invalidNetworkPreview = command(['test:visual', '--network', '--screenshot-frame', '60'], 1)
  assert.ok(
    invalidNetworkPreview.includes('--network is only valid for network/server projects.'),
    invalidNetworkPreview,
  )
  const hashes = new Set()
  for (const mode of ['Light', 'Dark']) {
    const marker = 'PASS_' + mode
    writeFileSync(join(cwd, 'assets/data/mode.txt'), mode)
    const check = await verifyMemory(cwd, '', marker)
    assert.deepEqual(check.data.missingMarkers, [])
    for (const [width, height] of [
      [390, 844],
      [320, 568],
    ] as const) {
      const { data, directory } = validate(
        [
          'test:visual',
          '--expect',
          marker,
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
  assert.equal(read('scripts/main.lua'), lua)
  assert.deepEqual((await verifyMemory(cwd, '', 'PASS_Light', 1)).data.missingMarkers, [
    'PASS_Light',
  ])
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
    resolve('src/bootstrap/main.ts'),
    'test:runtime',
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
    `import { Log, LogLevel } from 'maker'
import { collect } from '../src/collections.js'
export class Game {
  static start(): void { Log.instance.Write(LogLevel.LOG_INFO, 'COLLECTIONS|' + collect() + '|END') }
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
    `import { Log, LogLevel } from 'maker'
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
    Log.instance.Write(LogLevel.LOG_INFO, 'POINTER|' + controller.calls.join(',') + '|END')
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
class Initial {
  static pick(enabled: boolean): Base {
    if (enabled) return new Leaf(3)
    return new Sibling(7)
  }
  static readonly first = Initial.pick(true)
}
export function collect(): string {
  const item: Base = Initial.first
  const other = Initial.pick(false)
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
    `import { Log, LogLevel } from 'maker'
import { collect } from '../src/dispatch.js'
export class Game {
  static start(): void { Log.instance.Write(LogLevel.LOG_INFO, 'DISPATCH|' + collect() + '|END') }
}`,
  )
  await verifyMemory(cwd, 'dispatch', 'DISPATCH|' + expected + '|END')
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
      "import { Log, LogLevel } from 'maker'\n" +
        "export class Game { public static start(): void { Log.instance.Write(LogLevel.LOG_INFO, 'PASS_" +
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
  writeFileSync(
    join(cwd, 'src/settings.tsx'),
    `import type { ButtonClickHandler } from 'maker/ui'
interface Props { open: ButtonClickHandler }
export default function Settings({ open }: Props): JSX.Element {
  return <Panel width="100%" height="100%"><Button id="open" width={160} height={48} text="Settings" onClick={open} /></Panel>
}
`,
  )
  const project = read('.project/project.json')
  writeFileSync(
    join(cwd, 'test/settings-debug.ts'),
    `import { UI } from 'maker/ui'
import { Log, LogLevel } from 'maker'
import Settings from '../src/settings'
export class Game {
 public static start():void {
   UI.Init({theme:'default-dark',scale:1.25})
   const page=UI.LoadJSON(Settings,{open:(sender,event)=>{
     if(event?.IsPrimaryAction()){
       sender.SetText('Settings open')
       Log.instance.Write(LogLevel.LOG_INFO,'PASS_touch')
     }
   }})
   UI.SetRoot(page.GetRoot())
   UI.Layout()
   const button=page.Find('open')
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
    'test:visual',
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
  assert.equal(evidence.entry, 'test/settings-debug.lua')
  assert.equal(evidence.screenshotFrame, 40)
  assert.equal(evidence.screenshots.length, 1)
  const image = readFileSync(join(evidence.destination, evidence.screenshots[0]))
  assert.deepEqual([image.readUInt32BE(16), image.readUInt32BE(20)], [390, 844])
  assert.equal(read('.project/project.json'), project)
  assert.equal(existsSync(join(cwd, 'scripts/test')), false)
  assert.equal(
    readdirSync(join(cwd, '_build/verification')).some((name) => name.startsWith('case-')),
    false,
  )
})

/**
 * @need verification: verification-standard-tstl
 * @need verification: ver-lua-runtime-stack
 * @need verification: verification-lua-lsp
 */
test('调用栈和 Lua 注解可独立装配并定位到同一条 TS 返回语句', async () => {
  const { SourceMap } = await import('node:module')
  const { Transpiler } = await import('typescript-to-lua')
  const { AuthorProject } = await import('../src/compiler/AuthorProject.ts')
  const { StaticResources } = await import('../src/compiler/StaticResources.ts')
  const { TypeScriptToLuaCompiler } = await import('../src/compiler/TypeScriptToLuaCompiler.ts')
  const { LuaAnnotations } = await import('../src/compiler/LuaAnnotations.ts')
  const { LuaStack } = await import('../src/compiler/LuaStack.ts')
  const { LuaProject } = await import('../src/compiler/LuaProject.ts')
  const project = new AuthorProject(resolve('test/games/blocks/tsconfig.json'))
  const resources = StaticResources.create(project)
  const { program, errors, scripts, host } = new TypeScriptToLuaCompiler().prepare(
    project,
    resources,
  )
  const modules = new LuaProject(project, resources, host)
  assert.deepEqual(
    errors.map((error) => error.messageText),
    [],
  )
  const board = scripts.find((source) => basename(source.fileName) === 'board.ts')!
  const expected = board.text
    .split('\n')
    .findIndex((line) => line.includes('return this.shape.map('))
  assert.ok(expected >= 0)
  const stack = new LuaStack(project.base, project.scripts)
  const { Option } = await import('static-oop-for-aot')
  const notes = new LuaAnnotations(program.getTypeChecker())
  const combined = new LuaAnnotations(program.getTypeChecker(), Option.Some(stack))
  const configurations: import('typescript-to-lua').Plugin[][] = [
    [stack],
    [notes],
    [{ visitors: stack.visitors }, combined],
  ]
  for (const plugins of configurations) {
    const files = new Map<string, string>()
    const result = new Transpiler().emit({
      program,
      sourceFiles: scripts.filter(
        (source) => source === board || project.libraries.has(resolve(source.fileName)),
      ),
      plugins: [modules, ...plugins],
      writeFile(path, code) {
        files.set(basename(path), code)
      },
    })
    assert.deepEqual(
      result.diagnostics.map((error) => error.messageText),
      [],
    )
    const lua = files.get('board.lua')!
    assert.equal(lua.includes('____makerStack.values('), !plugins.includes(notes))
    assert.equal(
      lua.includes('---@'),
      plugins.some((plugin) => plugin === notes || plugin === combined),
    )
    assert.equal(lua.includes('____makerStack.register('), !plugins.includes(notes))
    assert.ok(!lua.includes('____direct_'))
    const map = new SourceMap(JSON.parse(files.get('board.lua.map')!))
    const lines = lua.split('\n')
    const row = lines.findIndex((line) => line.includes('__TS__ArrayMap('))
    assert.ok(row >= 0)
    const entry = map.findEntry(row, lines[row]!.indexOf('__TS__ArrayMap'))
    assert.ok('originalLine' in entry)
    assert.equal(entry.originalLine, expected)
    if (!plugins.includes(notes))
      assert.ok(
        lua.includes('[' + String(row + 1) + '] = "src/board.ts:' + String(expected + 1) + ':'),
        lines[row],
      )
  }
})

/**
 * @need verification: verification-ts-game-cases
 */
for (const name of ['merge', 'snake', 'blocks', 'sudoku']) {
  test('Maker mini game ' + name, async () => {
    const game = resolve('test/games', name)
    const { BuildCommand } = await import('../src/application/BuildCommand.ts')
    const { TypeScriptToLuaCompiler } = await import('../src/compiler/TypeScriptToLuaCompiler.ts')
    const build = new BuildCommand(new TypeScriptToLuaCompiler(), game)
    const { files: compiled } = await build.validation('')
    const main = new TextDecoder().decode(compiled.get('scripts/main.lua'))
    assert.ok(main.includes('function Start()'))
    assert.ok(compiled.has('scripts/__maker_stack.lua'))
    luaparse.parse(main, { luaVersion: '5.3' })
    const calls = ['assert(UI.LoadJSON(', 'UI.SetRoot(', ':AddChild(', ':SetBackgroundColor(']
    calls.push('SubscribeToEvent(', 'Input.instance:GetKeyPress(')
    if (name === 'snake' || name === 'blocks') calls.push('Time.instance:GetTimeStep()')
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

/**
 * @need verification: ver-sdk-return-contract
 */
test('Maker Runtime 将 nil 和错误类型定位到 Lua 声明并保留 TS 调用位置', async (t) => {
  const game = AuthorWorkspace.create(t, 'sdk-nil-')
  AuthorWorkspace.configuration(game)
  AuthorWorkspace.sdkConfiguration(game)
  const sdk = resolve(game, '../sdk')
  mkdirSync(join(sdk, 'facade'), { recursive: true })
  mkdirSync(join(game, 'src'))
  const lua =
    '---@return string\nfunction string.match(text,pattern) end\n---@return boolean\nfunction string.len(text) end\n---@return nil\nfunction string.upper(text) end'
  const declaration =
    "declare module 'maker/internal' { const string:{match(this:void,text:string,pattern:string):string;len(this:void,text:string):boolean; upper(this:void,text:string):LuaMultiReturn<[undefined]>}; type LuaMultiReturn<T extends unknown[]> = T & { readonly __tstlMultiReturn:true } }"
  const place = 'string.match .emmylua/Texture.d.lua:1 #1'
  // Lua 的 string.match 无匹配时返回 nil。模拟原文故意把它标成必有字符串。
  const source = `import {string as text} from 'maker/internal'
import {SdkReturn} from './checkSdkReturn.js'
import * as Runtime from 'static-oop-for-aot'
export function find():string{
  try{
    SdkReturn.check(text.len('xyz'),'string.len .emmylua/Texture.d.lua:3 #1',{kind:'boolean'})
    throw new Error('漏掉 number 与 boolean 不匹配')
  }catch(error){
    if(!(error instanceof Runtime.UncheckedException)||error instanceof Runtime.CheckedException||!error.message.includes('预期 boolean，实际 number 3'))throw error
  }
  try{
    const [result]=text.upper('abc')
    SdkReturn.check(result,'string.upper .emmylua/Texture.d.lua:5 #1',{kind:'nil'})
    throw new Error('漏掉声明 nil 实际返回字符串')
  }catch(error){
    if(!(error instanceof Runtime.UncheckedException)||!error.message.includes('string.upper .emmylua/Texture.d.lua:5 #1')||!error.message.includes('预期 nil，实际 string "ABC"'))throw error
  }
  return SdkReturn.check(text.match('x','y'),'${place}',{kind:'string'})
}`
  const coverage = SdkArchitecture.sample(declaration, source, lua)
  assert.deepEqual(coverage.issues, [])
  assert.deepEqual(coverage.missing, [])
  writeFileSync(join(sdk, 'raw.d.ts'), declaration)
  writeFileSync(join(sdk, 'facade/index.ts'), source)
  writeFileSync(
    join(sdk, 'facade/checkSdkReturn.ts'),
    SdkSource.read('src/sdk/facade/checkSdkReturn.ts'),
  )
  writeFileSync(
    join(game, 'src/test.d.ts'),
    "declare module 'maker' {export function find():string}",
  )
  writeFileSync(
    join(game, 'src/main.ts'),
    "import {find} from 'maker';export class Game{static start():void{find()}}",
  )
  const compiler = new TypeScriptToLuaCompiler(pathToFileURL(sdk + '/'))
  const build = new BuildCommand(compiler, game)
  assert.equal(await build.build(), 0)
  AuthorWorkspace.assertCompiled(game, true, compiler)
  const result = spawnSync(
    process.execPath,
    [resolve('src/bootstrap/main.ts'), 'test:runtime', '--built', '--json', '--frames', '30'],
    { cwd: game, encoding: 'utf8', windowsHide: true },
  )
  assert.equal(result.status, 1, result.stderr)
  for (const fragment of [
    'SdkReturnTypeError',
    '预期 string，实际 nil',
    place,
    'TypeScript stack:',
    'src/main.ts:1:',
  ])
    assert.ok(result.stderr.includes(fragment), result.stderr)
})
