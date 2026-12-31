import { Option } from 'static-oop-for-aot'
import { workspaceRuntimeRoot, workspaceWebFiles } from '../bin/maker-web.ts'
import assert from 'node:assert/strict'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  statSync,
  utimesSync,
  rmSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { test, type TestContext } from 'node:test'
import ts from 'typescript'
import { TypeScriptProject } from '../src/infrastructure/TypeScriptProject.ts'
import luaparse from 'luaparse'
import sharp from 'sharp'
import { BuildCommand } from '../src/cli/BuildCommand.ts'
import { AuthorProject } from '../src/compiler/AuthorProject.ts'
import { StaticResources } from '../src/compiler/StaticResources.ts'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'
import { UiTsxCompiler } from '../src/compiler/UiTsxCompiler.ts'
import { AuthorWorkspace } from './author-workspace.ts'

/**
 * @need verification: verification-tsx-event-references
 */
const form = `import type { ButtonClickHandler, PointerHandler, SliderChangeHandler, CheckboxChangeHandler, TextSubmitHandler, EventHandler } from 'maker/ui'
interface Props {
  press: ButtonClickHandler
  point: PointerHandler
  slide: SliderChangeHandler
  toggle: CheckboxChangeHandler
  send: TextSubmitHandler
  accept: EventHandler<'Alert.action','onClick'>
  open: EventHandler<'Timeline.items','onClick'>
}
export default function Form({press,point,slide,toggle,send,accept,open}:Props) {
  return (
  <Panel onPointerDown={point}>
    <Button onClick={press} text="$press" />
    <Button onClick={press} />
    <Slider onChange={slide} />
    <Checkbox onChange={toggle} />
    <TextField onSubmit={send} />
    <Alert action={{text:"OK",onClick:accept}} />
    <Timeline items={[{title:"Open",onClick:open}]} />
  </Panel>
) }`
const gameEntry = 'export class Game { static start(): void {} }\n'
const main = `import {UI} from 'maker/ui'
import form from './form'
export const page = UI.LoadJSON(form, {
  press: (button,event) => {button.SetDisabled(true);void event?.pointerId},
  point: (event,widget) => {void event.pointerId;void widget.props},
  slide: (_slider,value) => {void (value + 2)},
  toggle: (_checkbox,checked) => {void !checked},
  send: (_input,text) => {void text.length},
  accept: alert => {void alert.props},
  open: (item,index) => {void item.title;void index}
})`

/**
 * @need verification: verification-author-projection
 * @need verification: verification-tool-cache
 */
test('Node 测试读取本次检查的内存资源声明，保留失效成员诊断', () => {
  const root = resolve('templates/game')
  const declaration = join(root, '.maker/types/maker-resources.d.ts')
  const testFile = join(root, 'test/resource-probe.ts')
  const sources = new Map([
    [
      declaration,
      ts.createSourceFile(
        declaration,
        "declare module 'maker/assets' { export const assets: { readonly fresh$png: string } }",
        ts.ScriptTarget.Latest,
      ),
    ],
    [
      testFile,
      ts.createSourceFile(
        testFile,
        "import { assets } from 'maker/assets'\nexport const valid = assets.fresh$png\nexport const invalid = assets.old$png",
        ts.ScriptTarget.Latest,
      ),
    ],
  ])
  const reader = new TypeScriptProject(
    Option.Some(() => ({
      entries: [],
      node: Option.None(),
      program: Option.None(),
      errors: [],
      projection: [],
      virtualSources: sources,
    })),
  )
  const result = reader.read(root)
  const diagnostics = result.errors.filter(
    (issue) => issue.file && resolve(issue.file.fileName) === testFile,
  )
  assert.equal(diagnostics.length, 1)
  assert.ok(ts.flattenDiagnosticMessageText(diagnostics[0]!.messageText, ' ').includes('old$png'))
  sources.set(
    declaration,
    ts.createSourceFile(
      declaration,
      "declare module 'maker/assets' { export const assets: { readonly old$png: string } }",
      ts.ScriptTarget.Latest,
    ),
  )
  const updated = reader
    .read(root)
    .errors.filter((issue) => issue.file && resolve(issue.file.fileName) === testFile)
  assert.equal(updated.length, 1)
  assert.ok(ts.flattenDiagnosticMessageText(updated[0]!.messageText, ' ').includes('fresh$png'))
})

class EventProject {
  private constructor() {}
  public static reverse(root: string, file: string) {
    const project = new AuthorProject(join(root, 'tsconfig.json'))
    const layout = file.slice('built-assets/ui/'.length)
    const refs = JSON.parse(readFileSync(join(root, '.maker/ui-references', layout), 'utf8'))
    return new UiTsxCompiler().importTsx(
      readFileSync(join(root, file), 'utf8'),
      project.root,
      layout,
      new Set<string>(refs),
      StaticResources.create(project),
    ).contents
  }
  public static create(t: TestContext) {
    const root = mkdtempSync(join(tmpdir(), 'maker-events-'))
    t.after(() => AuthorWorkspace.close(root))
    mkdirSync(join(root, 'src'))
    AuthorWorkspace.configuration(root)
    AuthorWorkspace.sdkConfiguration(root)
    writeFileSync(join(root, 'package.json'), '{"type":"module"}')
    const view = join(root, 'src/form.tsx')
    const controller = join(root, 'src/main.ts')
    writeFileSync(view, form)
    writeFileSync(controller, main + '\n' + gameEntry)
    AuthorWorkspace.assertWorkspace(root)
    return { root, view, controller, build: new BuildCommand(new TypeScriptToLuaCompiler(), root) }
  }
}

/**
 * @need verification: verification-build-output-sync
 */
test('构建按完整输出清除失效文件，仅改写内容变化的产物', async (t) => {
  const { root, view, controller, build } = EventProject.create(t)
  const target = root
  const server = join(root, 'src/server.ts')
  const asset = join(root, 'assets/message.txt')
  mkdirSync(join(root, 'assets'), { recursive: true })
  writeFileSync(asset, 'abc')
  writeFileSync(server, 'export const value = 1')
  assert.equal(await build.run(['build']), 0)
  AuthorWorkspace.assertCompiled(root)
  const runtime = workspaceRuntimeRoot(root)
  const web = workspaceWebFiles(root)
  assert.equal(web.get('/game/assets%2Fmessage.txt'), join(root, 'built-assets/message.txt'))
  assert.equal(web.get('/game/scripts%2Fmain.lua'), join(root, 'scripts/main.lua'))
  assert.equal(readFileSync(join(runtime, 'assets/message.txt'), 'utf8'), 'abc')
  assert.equal(
    readFileSync(join(runtime, 'scripts/main.lua'), 'utf8'),
    readFileSync(join(root, 'scripts/main.lua'), 'utf8'),
  )
  const expired = ['scripts/server.lua', 'built-assets/ui/form.ui.json']
  for (const file of expired) {
    assert.ok(existsSync(join(target, file)))
    writeFileSync(join(target, file + '.meta'), 'metadata')
  }
  const stable = ['scripts/main.lua', 'built-assets/ui/form.ui.json', 'built-assets/message.txt']
  const times = () => stable.map((file) => statSync(join(target, file)).mtimeMs)
  for (const file of stable) utimesSync(join(target, file), 100000, 100000)
  const before = times()
  writeFileSync(join(target, 'scripts/.luarc.json'), '{}')
  writeFileSync(join(target, 'built-assets/message.txt.meta'), 'identity')
  assert.equal(await build.run(['build']), 0)
  assert.deepEqual(times(), before)
  unlinkSync(server)
  unlinkSync(view)
  writeFileSync(controller, 'export const value = ;')
  assert.equal(await build.run(['build']), 1)
  assert.deepEqual(times(), before)
  assert.ok(existsSync(join(target, expired[0]!)))
  writeFileSync(controller, 'export const value = 2\n' + gameEntry)
  writeFileSync(asset, 'def')
  writeFileSync(join(target, 'built-assets/orphan.png'), 'orphan')
  assert.equal(await build.run(['build']), 0)
  AuthorWorkspace.assertCompiled(root)
  for (const file of expired) {
    assert.equal(existsSync(join(target, file)), false)
    assert.equal(existsSync(join(target, file + '.meta')), false)
  }
  assert.equal(existsSync(join(target, 'built-assets/orphan.png')), false)
  assert.equal(readFileSync(join(target, 'built-assets/message.txt'), 'utf8'), 'def')
  assert.equal(readFileSync(join(target, 'built-assets/message.txt.meta'), 'utf8'), 'identity')
  assert.equal(readFileSync(join(target, 'scripts/.luarc.json'), 'utf8'), '{}')
  writeFileSync(join(target, 'built-assets/message.txt'), 'xyz')
  assert.equal(readFileSync(join(runtime, 'assets/message.txt'), 'utf8'), 'xyz')
  assert.equal(readFileSync(asset, 'utf8'), 'def')
  assert.equal(await build.run(['build']), 0)
  assert.equal(readFileSync(join(target, 'built-assets/message.txt'), 'utf8'), 'def')
})

test('TSX event references survive in-memory conversion and remain static in Lua', async (t) => {
  const { root, view, build } = EventProject.create(t)
  assert.equal(await build.run(['build']), 0)
  AuthorWorkspace.assertCompiled(root)
  const file = 'built-assets/ui/form.ui.json'
  const output = join(root, file)
  const layout = readFileSync(output, 'utf8')
  const json = JSON.parse(layout)
  assert.equal(json.onPointerDown, '$point')
  assert.deepEqual(json.children.map((child: { onClick?: string }) => child.onClick).slice(0, 2), [
    '$press',
    '$press',
  ])
  assert.equal(json.children[5].action.onClick, '$accept')
  assert.equal(json.children[6].items[0].onClick, '$open')
  const scripts = join(root, 'scripts')
  const lua = readFileSync(join(scripts, 'main.lua'), 'utf8')
  const loads: luaparse.CallExpression[] = []
  const assertions: luaparse.CallExpression[] = []
  luaparse.parse(lua, {
    luaVersion: '5.3',
    encodingMode: 'x-user-defined',
    onCreateNode(node) {
      if (node.type === 'Identifier') assert.notEqual(node.name, 'Form')
      if (
        node.type === 'CallExpression' &&
        node.base.type === 'Identifier' &&
        node.base.name === 'assert'
      )
        assertions.push(node)
      if (
        node.type === 'CallExpression' &&
        node.base.type === 'MemberExpression' &&
        node.base.identifier.name === 'LoadJSON'
      )
        loads.push(node)
    },
  })
  assert.equal(loads.length, 1)
  // assert 的唯一实参必须是原调用，确保 Lua 将第二个返回值作为错误信息传入。
  assert.ok(
    assertions.some((call) => call.arguments.length === 1 && call.arguments[0] === loads[0]),
  )
  const [page, handlers] = loads[0]!.arguments
  assert.ok(page?.type === 'Identifier' && page.name === 'form')
  assert.ok(handlers?.type === 'TableConstructorExpression')
  assert.deepEqual(
    handlers.fields.map((field) => field.type === 'TableKeyString' && field.key.name),
    ['press', 'point', 'slide', 'toggle', 'send', 'accept', 'open'],
  )
  for (const [index, names] of [
    ['button', 'event'],
    ['event', 'widget'],
  ].entries()) {
    const guarded: luaparse.Expression = handlers.fields[index]!.value
    assert.equal(guarded.type, 'CallExpression')
    assert.ok(guarded.base.type === 'MemberExpression' && guarded.base.identifier.name === 'guard')
    const callback: luaparse.Expression = guarded.arguments[0]!
    assert.equal(callback.type, 'FunctionDeclaration')
    assert.deepEqual(
      callback.parameters.map((p) => p.type === 'Identifier' && p.name),
      names,
    )
  }
  assert.equal(existsSync(join(scripts, 'form.lua')), false)
  const restored = EventProject.reverse(root, file)
  assert.equal(readFileSync(view, 'utf8'), form)
  assert.deepEqual(JSON.parse(new UiTsxCompiler().toJson(restored, view)), json)
  assert.equal(await build.run(['build']), 0)
  assert.equal(readFileSync(output, 'utf8'), layout)
  assert.equal(readFileSync(join(scripts, 'main.lua'), 'utf8'), lua)
})

/**
 * @need verification: verification-runtime-pointer-handlers
 */
test('标准 TSTL 事件回调保留方法接收者', async (t) => {
  const { root, controller, build } = EventProject.create(t)
  writeFileSync(
    controller,
    `${main}
import type { Button, ButtonClickHandler, PointerHandler, PointerEvent, Widget } from 'maker/ui'
class Controller {
  enabled = false
  bind(this: Controller, panel: Widget, button: Button): void {
    panel.OnEvent('pointerdown', (pressEvent, owner) => {
      this.enabled = pressEvent.IsPrimaryAction() && owner === panel
    })
    button.OnEvent('click', (target, input) => target.SetDisabled(this.enabled && !!input?.IsPrimaryAction()))
  }
}
export class Game {
  static start(): void {
    const widget = UI.Panel({onPointerDown: (initial, owner) => owner.SetVisible(initial.IsPrimaryAction())})
    const props = widget.props
    const cancel: PointerHandler = (cancelled, owner) => owner.SetVisible(cancelled.IsPrimaryAction())
    Object.assign(props, {
      onPointerDown: (down: PointerEvent) => down.IsPrimaryAction(),
      onPointerMove: function (move, owner) { owner.SetVisible(move.IsPrimaryAction()) },
      onPointerUp(up, owner) { owner.SetVisible(up.IsPrimaryAction()) },
      onPointerCancel: cancel,
    })
    widget.OnEvent('pointermove', function (this: void, drag, owner) { owner.SetVisible(drag.IsPrimaryAction()) })
    widget.OnEvent('pointercancel', cancel).OffEvent('pointercancel', cancel).OffEvent('pointerdown')
    const button = UI.Button({onClick: (sender, click) => sender.SetDisabled(!!click?.IsPrimaryAction())})
    const handler: ButtonClickHandler = (btn, tap) => btn.SetDisabled(!!tap?.IsPrimaryAction())
    button.OnEvent('click', handler).OffEvent('click', handler)
    const namedHandlers={onClick:handler}
    Object.assign(button.props, namedHandlers)
    Object.assign(UI.Label({text:'label'}).props, {onPointerDown: cancel})
    const controller = new Controller()
    controller.bind(widget, button)
    button.OnEvent('click', function (this: void, control, action) { control.SetDisabled(!!action?.IsPrimaryAction()) })
    Object.assign(button.props, {onClick: (item, pointer) => item.SetDisabled(!!pointer?.IsPrimaryAction())})
    const obj = {
      onClick: (n: number) => n + 1,
      OnEvent(_key: string, cb: (v: number) => number) { return cb(2) },
    }
    obj.onClick(42)
    obj.OnEvent('click', value => value + 1)
    const counter = {
      base: 3,
      onClick(this: {base: number}, left: number, right: number) { return this.base + left - right },
    }
    counter.onClick(11, 7)
    Object.assign({}, {onPointerDown: (index: number) => index + 1}).onPointerDown(1)
    ;[1].forEach(count => { void count })
  }
}`,
  )
  assert.equal(await build.run(['build']), 0)
  AuthorWorkspace.assertCompiled(root)
  const lua = readFileSync(join(root, 'scripts/main.lua'), 'utf8')
  const params: string[] = []
  const calls = new Map<string, luaparse.CallExpression>()
  const receivers = new Map<string, Set<string>>()
  luaparse.parse(lua, {
    luaVersion: '5.3',
    onCreateNode(node) {
      if (node.type === 'FunctionDeclaration')
        params.push(node.parameters.map((p) => p.type === 'Identifier' && p.name).join(','))
      if (
        node.type === 'MemberExpression' &&
        node.base.type === 'Identifier' &&
        node.indexer === '.'
      ) {
        const field = node.identifier.name
        if (!receivers.has(field)) receivers.set(field, new Set())
        receivers.get(field)!.add(node.base.name)
      }
      if (
        node.type === 'CallExpression' &&
        node.base.type === 'MemberExpression' &&
        node.base.base.type === 'Identifier'
      )
        calls.set(node.base.base.name + node.base.indexer + node.base.identifier.name, node)
      if (
        node.type === 'CallExpression' &&
        node.base.type === 'Identifier' &&
        node.base.name.startsWith('____direct_bind_')
      )
        calls.set('bind', node)
    },
  })
  // Lua 可为不同作用域的 this 改名；用字段访问的接收者核对第一个形参。
  const receiver = (field: string) => {
    const names = receivers.get(field)
    assert.equal(names?.size, 1, field)
    return [...names!][0]!
  }
  for (const signature of [
    'initial,owner',
    'down',
    'move,owner',
    'up,owner',
    'cancelled,owner',
    receiver('enabled') + ',panel,button',
    receiver('base') + ',left,right',
    'pressEvent,owner',
    'drag,owner',
    'sender,click',
    'btn,tap',
    'target,input',
    'control,action',
    'item,pointer',
    '____,n',
    '____,value',
    '____,index',
    '____,count',
  ])
    assert.ok(params.includes(signature), signature + '\n' + lua)
  assert.ok(calls.has('____makerStack.handlers'), lua)
  assert.ok(calls.has('____makerStack.guard'), lua)
  assert.ok(calls.has('obj:onClick'))
  assert.ok(calls.has('down:IsPrimaryAction'))
  const bindCall =
    calls.get('controller:bind') === undefined
      ? calls.get('controller.bind')
      : calls.get('controller:bind')
  assert.deepEqual(
    bindCall?.arguments.map((arg) => arg.type === 'Identifier' && arg.name),
    ['widget', 'button'],
  )
  assert.deepEqual(
    calls
      .get('counter:onClick')
      ?.arguments.map((arg) => arg.type === 'NumericLiteral' && arg.value),
    [11, 7],
  )
})

/**
 * @need verification: verification-runtime-pointer-handlers
 */
test('拒绝把需要 self 的独立回调、源对象和显式 this 写入控件', async (t) => {
  const { root, controller, build } = EventProject.create(t)
  writeFileSync(
    controller,
    `${main}
import type { PointerEvent, Widget } from 'maker/ui'
export class Game {
  static start(): void {
    const onPointerMove = (event: PointerEvent) => event.IsPrimaryAction()
    const widget = UI.Panel({onPointerDown: onPointerMove})
    const patch = {onPointerCancel: onPointerMove}
    Object.assign(widget.props, {onPointerMove})
    Object.assign(widget.props, {visible: true}, patch)
    Object.assign(widget.props, {onPointerUp: function(this: Widget, event: PointerEvent) {
      this.SetVisible(event.IsPrimaryAction())
    }})
    widget.OnEvent('pointerdown', onPointerMove)
  }
}`,
  )
  const errors = build.read().errors
  assert.deepEqual(
    errors.map((d) => [d.code, String(d.messageText).split(' ')[0]]),
    ['onPointerDown', 'onPointerMove', 'onPointerCancel', 'onPointerUp', "'pointerdown'"].map(
      (key) => [9007, key],
    ),
  )
  assert.equal(await build.run(['build']), 1)
  assert.equal(existsSync(join(root, 'scripts/main.lua')), false)
})

/**
 * @need verification: verification-asset-build
 * @need verification: verification-maker-workspace-commands
 */
test('asset build follows dependencies, converts bound paths and reconciles incremental outputs', async (t) => {
  const { root, view, controller, build } = EventProject.create(t)
  mkdirSync(join(root, 'config'))
  const config = join(root, 'config/assets.ts')
  const input = join(root, 'assets')
  const output = join(root, 'built-assets')
  const cache = join(root, '.maker/asset-cache')
  const write = (path: string, content: Parameters<typeof writeFileSync>[1]) => {
    mkdirSync(join(input, path, '..'), { recursive: true })
    writeFileSync(join(input, path), content)
  }
  const raw = Buffer.alloc(128 * 128 * 4)
  for (let i = 0; i < raw.length; i += 4) {
    raw[i] = i / 4
    raw[i + 1] = i / 512
    raw[i + 2] = (i / 4) ** 2
    raw[i + 3] = i % 256
  }
  const image = await sharp(raw, { raw: { width: 128, height: 128, channels: 4 } })
    .png({ compressionLevel: 0 })
    .toBuffer()
  for (const file of ['home.png', 'icon.png', 'fx/page.png', 'skip.png', 'fixed.png'])
    write(file, image)
  write('orphan.png', 'unused')
  write('submission/images/home.png', image)
  write('submission/draft.png', image)
  write('fx/load.jsonc', '{ // "orphan.png"\n "chain": ["motion.fsm", "model.skel"] }')
  write('fx/motion.fsm', '{"more":"tree.blendspace"}')
  write('fx/tree.blendspace', '{"resource":"mat.xml","back":"motion.fsm"}')
  write('fx/mat.xml', '<texture src="../fixed.png"/>')
  write('fx/model.skel', 'skeleton')
  write('fx/model.atlas', '\npage.png\nsize: 128,128\n')
  write('dynamic/one.json', '{"sound":"audio.ogg"}')
  write('dynamic/audio.ogg', 'audio')
  const header = "import {assets} from 'maker/assets'\n"
  writeFileSync(
    controller,
    header +
      'export const list = [assets.home$png, assets.fx.load$jsonc, assets.skip$png]\n' +
      gameEntry,
  )
  writeFileSync(
    view,
    header +
      'export default <Panel backgroundImage={assets.icon$png}><Label text="icon.png"/></Panel>',
  )
  const configure = (quality: number) =>
    writeFileSync(
      config,
      `export default {
    prune:{enabled:true,keep:['dynamic/*.json','submission/images/**']},
    images:{enabled:true,quality:${quality},format:'webp',exclude:['skip.png','submission/**'],files:[{path:'icon.png',format:'png',quality:42}]},
  }`,
    )
  configure(83)
  // 源目录中的旧旁文件不应被复制到转码结果。
  write('home.png.meta', '{"uuid":"same"}')
  assert.equal(await build.run(['typecheck']), 0)
  assert.equal(existsSync(cache), false)
  assert.equal(await build.run(['build']), 0)
  const lua = () => readFileSync(join(root, 'scripts/main.lua'), 'utf8')
  const layout = 'built-assets/ui/form.ui.json'
  const ui = () => JSON.parse(readFileSync(join(root, layout), 'utf8'))
  assert.ok(lua().includes('home.webp'))
  assert.equal(ui().backgroundImage, 'icon.png')
  assert.equal(ui().children[0].text, 'icon.png')
  const read = (file: string) => readFileSync(join(output, file))
  for (const f of [
    'fx/page.png',
    'fx/model.atlas',
    'fx/model.skel',
    'fx/mat.xml',
    'fixed.png',
    'skip.png',
    'dynamic/audio.ogg',
  ])
    assert.deepEqual(read(f), readFileSync(join(input, f)))
  const submission = join(root, 'built-assets/submission')
  assert.deepEqual(readFileSync(join(submission, 'images/home.png')), image)
  assert.equal(existsSync(join(submission, 'draft.png')), false)
  assert.equal(existsSync(join(output, 'orphan.png')), false)
  assert.equal(existsSync(join(output, 'home.png')), false)
  assert.equal(existsSync(join(output, 'home.webp.meta')), false)
  writeFileSync(join(output, 'home.webp.meta'), '{}')
  assert.deepEqual(
    read('icon.png'),
    await sharp(image).png({ palette: true, quality: 42 }).toBuffer(),
  )
  assert.deepEqual(read('home.webp'), await sharp(image).webp({ quality: 83 }).toBuffer())
  assert.equal((await sharp(read('icon.png')).metadata()).hasAlpha, true)
  const report = JSON.parse(readFileSync(join(root, '.maker/asset-report.json'), 'utf8'))
  assert.equal(report.prunedBytes, image.length + 6)
  assert.equal(
    report.compressedBytes,
    image.length * 2 - read('icon.png').length - read('home.webp').length,
  )
  assert.equal(report.outputBytes, report.inputBytes - report.prunedBytes - report.compressedBytes)
  assert.deepEqual(readFileSync(join(input, 'icon.png')), image)
  const group = JSON.parse(readFileSync(join(root, '.project/resources.json'), 'utf8')).groups
    .default
  assert.deepEqual(group, ['**'])
  assert.ok(EventProject.reverse(root, layout).includes('assets.icon$png'))
  const lock = join(root, '.maker/image-lock.json')
  const records = JSON.parse(readFileSync(lock, 'utf8'))
  assert.deepEqual(
    records.map((r: { source: string }) => r.source),
    ['home.png', 'icon.png'],
  )
  const icon = read('icon.png')
  rmSync(cache, { recursive: true })
  writeFileSync(controller, readFileSync(controller, 'utf8') + '\n')
  assert.equal(await build.run(['build']), 0)
  assert.deepEqual(readdirSync(cache), [])
  assert.deepEqual(read('icon.png'), icon)
  writeFileSync(join(output, 'icon.png'), 'broken')
  assert.equal(await build.run(['build']), 0)
  assert.deepEqual(read('icon.png'), icon)
  const times = readdirSync(cache).map((f) => statSync(join(cache, f)).mtimeMs)
  configure(60)
  assert.equal(await build.run(['build']), 0)
  assert.deepEqual(read('home.webp'), await sharp(image).webp({ quality: 60 }).toBuffer())
  assert.ok(readdirSync(cache).some((f) => times.includes(statSync(join(cache, f)).mtimeMs)))
  assert.equal(ui().backgroundImage, 'icon.png')
  write('home.webp', 'collision')
  assert.equal(build.read().projection[0]?.rule, 'MKOUTPUT')
  unlinkSync(join(input, 'home.webp'))
  configure(101)
  assert.equal(build.read().projection[0]?.rule, 'MKASSET')
  writeFileSync(config, 'export default {prune: {enabled: true}')
  assert.equal(build.read().projection[0]?.rule, 'MKASSET')
  writeFileSync(config, 'export default { images: { quality: Math.random() } }')
  assert.equal(build.read().projection[0]?.rule, 'MKASSET')
  writeFileSync(config, 'export const assetConfig = {}')
  assert.equal(build.read().projection[0]?.rule, 'MKASSET')
  const opaque = await sharp(image).removeAlpha().png({ compressionLevel: 0 }).toBuffer()
  write('home.png', opaque)
  writeFileSync(
    config,
    "export default {prune:{enabled:true},images:{enabled:true,format:'jpeg',quality:75}}",
  )
  assert.equal(await build.run(['build']), 0)
  assert.deepEqual(read('home.jpg'), await sharp(opaque).jpeg({ quality: 75 }).toBuffer())
  assert.ok(lua().includes('home.jpg'))
  assert.deepEqual(read('icon.png'), image)
  assert.equal(ui().backgroundImage, 'icon.png')
  assert.equal(existsSync(join(output, 'dynamic/audio.ogg')), false)
  assert.equal(existsSync(join(submission, 'images/home.png')), false)
  assert.equal(existsSync(join(output, 'home.webp')), false)
  assert.equal(existsSync(join(output, 'home.webp.meta')), false)
  assert.equal(existsSync(join(output, 'home.jpg.meta')), false)
  write('home.png', image)
  writeFileSync(config, 'export default {}')
  assert.equal(await build.run(['build']), 0)
  AuthorWorkspace.assertCompiled(root)
  assert.equal(existsSync(join(output, 'home.jpg')), false)
  assert.deepEqual(read('home.png'), image)
  assert.equal(read('orphan.png').toString(), 'unused')
})

/**
 * @need verification: verification-author-projection
 * @need verification: verification-asset-whitelist
 */
test('static members preserve whitelisted paths in Lua, nested UI fields and TSX import', async (t) => {
  const { root, view, controller, build } = EventProject.create(t)
  mkdirSync(join(root, 'assets/icons'), { recursive: true })
  const image = Buffer.from([0, 128, 255])
  writeFileSync(join(root, 'src/background.png'), image)
  assert.ok(build.read().projection[0]!.message.includes('assets/'))
  unlinkSync(join(root, 'src/background.png'))
  writeFileSync(join(root, 'assets/settings.json'), '{"volume":1}')
  writeFileSync(join(root, 'assets/icons/buy.png'), image)
  writeFileSync(join(root, 'assets/icons/2-背景.png'), image)
  writeFileSync(join(root, 'assets/icons/unused.png'), image)
  writeFileSync(
    view,
    `import type { Button } from 'maker/ui'
import { assets as art } from 'maker/assets'
interface Props { purchase: (button: Button) => void }
export default function Shop({purchase}: Props) {
  return <Panel backgroundImage={art.icons.$$32_$$2d_背景$png}>
    <Button id="buy" icon={art.icons.buy$png} hoverBackgroundImage={art.icons.$$32_$$2d_背景$png} variantBackgroundImage={{primary:art.icons.buy$png}} onClick={purchase} text="icons/buy.png"/>
  </Panel>
}`,
  )
  writeFileSync(
    controller,
    `import { UI, type Page } from 'maker/ui'
import Shop from './form'
import { assets as files, type Asset } from 'maker/assets'
export const configPath:Asset = files.settings$json
export const page: Page = UI.LoadJSON(Shop, { purchase: button => button.SetDisabled(true) })
declare const selected:boolean
export const image:Asset = selected ? files.icons.buy$png : files.icons.$$32_$$2d_背景$png
${gameEntry}`,
  )
  assert.equal(await build.run(['build']), 0)
  AuthorWorkspace.assertCompiled(root)
  const output = root
  const layout = 'built-assets/ui/form.ui.json'
  const json = JSON.parse(readFileSync(join(output, layout), 'utf8'))
  assert.equal(json.backgroundImage, 'icons/2-背景.png')
  assert.equal(existsSync(join(output, 'built-assets/background.png')), false)
  assert.deepEqual(json.children[0], {
    type: 'Button',
    id: 'buy',
    icon: 'icons/buy.png',
    hoverBackgroundImage: 'icons/2-背景.png',
    variantBackgroundImage: { primary: 'icons/buy.png' },
    onClick: '$purchase',
    text: 'icons/buy.png',
  })
  for (const name of ['icons/2-背景.png', 'icons/buy.png'])
    assert.deepEqual(readFileSync(join(output, 'built-assets', name)), image)
  const values: string[] = []
  const parameters: string[][] = []
  luaparse.parse(readFileSync(join(output, 'scripts/main.lua')).toString('latin1'), {
    luaVersion: '5.3',
    encodingMode: 'pseudo-latin1',
    onCreateNode(node) {
      if (node.type === 'StringLiteral' && node.value !== null)
        values.push(Buffer.from(node.value, 'latin1').toString('utf8'))
      if (node.type === 'FunctionDeclaration')
        parameters.push(node.parameters.map((p) => (p.type === 'Identifier' ? p.name : '...')))
    },
  })
  assert.ok(values.includes('icons/2-背景.png'))
  assert.ok(values.includes('icons/buy.png'))
  assert.ok(!values.includes('icons/unused.png'))
  assert.ok(!values.includes('maker/assets'))
  assert.ok(values.includes('settings.json'))
  assert.ok(values.includes('ui/form.ui.json'))
  assert.deepEqual(
    parameters.filter((params) => params.includes('button')),
    [['button']],
  )
  const original = readFileSync(view, 'utf8')
  assert.equal(await build.run(['build']), 0)
  assert.deepEqual(JSON.parse(readFileSync(join(output, layout), 'utf8')), json)
  assert.deepEqual(
    JSON.parse(readFileSync(join(root, '.maker/ui-references/form.ui.json'), 'utf8')),
    [
      '$.backgroundImage',
      '$.children[0].icon',
      '$.children[0].hoverBackgroundImage',
      '$.children[0].variantBackgroundImage.primary',
    ],
  )
  const restored = EventProject.reverse(root, layout)
  assert.ok(restored.includes('assets.icons.$$32_$$2d_背景$png'))
  assert.ok(restored.includes('assets.icons.buy$png'))
  assert.ok(restored.includes('text={' + JSON.stringify(json.children[0].text) + '}'))
  json.backgroundImage = 'icons/2_背景.png'
  writeFileSync(join(output, layout), JSON.stringify(json))
  assert.throws(() => EventProject.reverse(root, layout), { name: 'LayoutError' })
  assert.equal(readFileSync(view, 'utf8'), original)
})

/**
 * @need verification: verification-asset-whitelist
 */
test('file and directory members remain distinct across replacement and incremental builds', async (t) => {
  const { root, controller, view, build } = EventProject.create(t)
  const input = join(root, 'assets')
  const output = join(root, 'built-assets')
  const index = () =>
    JSON.parse(readFileSync(join(root, '.maker/types/maker-registry.json'), 'utf8')).members
  mkdirSync(input)
  const names = {
    '金币图标.png': '金币图标$png',
    金币图标_png: '金币图标_png$',
    金币图标$png: '金币图标$$24_png$',
    'a.b.png': 'a$$2e_b$png',
    'a_b.png': 'a_b$png',
    'a-b.png': 'a$$2d_b$png',
    'a$$2d_b.png': 'a$$24_$$24_2d_b$png',
    '1.png': '$$31_$png',
    '_1.png': '_1$png',
    '.hidden': '$$2e_hidden$',
    'a b.png': 'a$$20_b$png',
    'a.💰': 'a$$$1f4b0_',
  }
  for (const name of Object.keys(names)) writeFileSync(join(input, name), name)
  const file = join(input, '金币图标.png')
  assert.throws(() => mkdirSync(file), { code: 'EEXIST' })
  const header = "import {assets} from 'maker/assets'\n"
  const bindings = Object.values(names).map((key) => 'assets.' + key)
  writeFileSync(
    controller,
    header + 'export const refs = [' + bindings.join(',') + ']\n' + gameEntry,
  )
  writeFileSync(view, header + 'export default <Panel backgroundImage={assets.金币图标$png}/>')
  assert.equal(await build.run(['build']), 0)
  AuthorWorkspace.assertCompiled(root)
  const original = index()
  assert.deepEqual(
    original,
    Object.fromEntries(Object.entries(names).map(([name, key]) => [key, name])),
  )
  for (const name of Object.keys(names))
    assert.equal(readFileSync(join(output, name), 'utf8'), name)
  const target = join(output, '金币图标.png')
  unlinkSync(file)
  mkdirSync(join(file, '图标'), { recursive: true })
  writeFileSync(join(file, '图标/小.png'), 'small')
  const report = build.read()
  for (const source of [controller, view])
    assert.ok(
      report.errors.some(
        (issue) => issue.file && resolve(issue.file.fileName) === source && issue.code === 9002,
      ),
    )
  assert.deepEqual(index(), original)
  writeFileSync(controller, header + 'export const ref = assets.金币图标_png$\n' + gameEntry)
  writeFileSync(
    view,
    header + 'export default <Panel backgroundImage={assets.金币图标$$2e_png.图标.小$png}/>',
  )
  assert.equal(await build.run(['build']), 0)
  AuthorWorkspace.assertCompiled(root)
  assert.equal(index().金币图标_png$, '金币图标_png')
  assert.equal(index().金币图标$$2e_png.图标.小$png, '金币图标.png/图标/小.png')
  assert.equal(readFileSync(join(target, '图标/小.png'), 'utf8'), 'small')
  const restored = EventProject.reverse(root, 'built-assets/ui/form.ui.json')
  assert.ok(restored.includes('assets.金币图标$$2e_png.图标.小$png'))
  rmSync(file, { recursive: true })
  writeFileSync(file, 'restored')
  assert.ok(
    build
      .read()
      .errors.some(
        (issue) => issue.file && resolve(issue.file.fileName) === view && issue.code === 9002,
      ),
  )
  writeFileSync(view, header + 'export default <Panel backgroundImage={assets.金币图标$png}/>')
  assert.equal(await build.run(['build']), 0)
  AuthorWorkspace.assertCompiled(root)
  assert.equal(readFileSync(target, 'utf8'), 'restored')
  assert.deepEqual(index(), original)
})

/**
 * @need verification: verification-asset-whitelist
 */
test('output conflicts name both inputs, explain the collision and preserve earlier outputs', async (t) => {
  const { root, build } = EventProject.create(t)
  const errors = t.mock.method(console, 'error', () => {})
  const ui = join(root, 'assets/ui')
  mkdirSync(ui, { recursive: true })
  const prior = join(root, 'built-assets/ui/form.ui.json')
  mkdirSync(join(root, 'built-assets/ui'), { recursive: true })
  writeFileSync(prior, 'previous')
  for (const [name, reason] of [
    ['form.ui.json', '目标路径相同'],
    ['FORM.ui.json', '仅大小写不同'],
    ['form.ui.json/icon.png', '文件与目录同名'],
  ] as const) {
    const file = join(ui, name)
    if (name.includes('/')) mkdirSync(join(ui, 'form.ui.json'))
    writeFileSync(file, 'resource')
    const projection = build.read().projection
    assert.equal(projection.length, 1)
    const diagnostic = projection[0]!
    assert.equal(diagnostic.file, 'assets/ui/' + name)
    assert.equal(diagnostic.rule, 'MKOUTPUT')
    for (const part of [
      reason,
      'src/form.tsx',
      'assets/ui/' + name,
      'built-assets/ui/form.ui.json',
      '重命名',
      '更新引用',
    ])
      assert.ok(diagnostic.message.includes(part), diagnostic.message)
    if (name.endsWith('.ui.json')) assert.ok(diagnostic.message.includes('避免使用 .ui.json 后缀'))
    assert.equal(await build.run(['build']), 1)
    assert.equal(await build.run(['typecheck']), 1)
    for (const call of errors.mock.calls.slice(-2))
      assert.deepEqual(call.arguments, ['MKOUTPUT ' + diagnostic.message])
    assert.equal(readFileSync(prior, 'utf8'), 'previous')
    assert.equal(readFileSync(file, 'utf8'), 'resource')
    assert.equal(existsSync(join(root, 'scripts/main.lua')), false)
    rmSync(join(ui, name.split('/')[0]!), { recursive: true })
  }
  writeFileSync(join(ui, 'other.ui.json'), 'reserved')
  assert.ok(build.read().projection[0]!.message.includes('TSX 页面保留路径'))
  unlinkSync(join(ui, 'other.ui.json'))
  writeFileSync(join(ui, 'form-data.json'), 'resource')
  assert.equal(await build.run(['build']), 0)
  AuthorWorkspace.assertCompiled(root)
  assert.equal(JSON.parse(readFileSync(prior, 'utf8')).type, 'Panel')
  assert.equal(readFileSync(join(root, 'built-assets/ui/form-data.json'), 'utf8'), 'resource')
})

test('Unicode-equivalent outputs and Lua module names cannot alias another source', async (t) => {
  const { root, build } = EventProject.create(t)
  const log = t.mock.method(console, 'error', () => {})
  mkdirSync(join(root, 'assets/ui'), { recursive: true })
  const page = join(root, 'src/café.tsx')
  writeFileSync(page, 'export default <Panel />')
  const asset = join(root, 'assets/ui/cafe\u0301.ui.json')
  writeFileSync(asset, 'resource')
  assert.equal(await build.run(['build']), 1)
  const unicode = String(log.mock.calls[0]!.arguments[0])
  for (const part of [
    'Unicode 规范化后相同',
    'src/café.tsx',
    'assets/ui/cafe\u0301.ui.json',
    '重命名',
  ])
    assert.ok(unicode.includes(part), unicode)
  unlinkSync(asset)
  for (const name of ['a.b', 'a_b'])
    writeFileSync(join(root, 'src', name + '.ts'), 'export const key = 1')
  assert.equal(await build.run(['build']), 1)
  const lua = String(log.mock.calls[1]!.arguments[0])
  for (const part of ['src/a.b.ts', 'src/a_b.ts', 'scripts/a_b.lua', '重命名'])
    assert.ok(lua.includes(part), lua)
  assert.equal(existsSync(join(root, 'build-artifacts')), false)
})

/**
 * @need verification: verification-asset-whitelist
 */
test('relative imports, path subscripts and raw file names cannot expand or bypass the whitelist', (t) => {
  const { root, view, controller, build } = EventProject.create(t)
  mkdirSync(join(root, 'assets'))
  writeFileSync(join(root, 'assets/valid.png'), 'registered')
  writeFileSync(
    join(root, '.maker/types/index.d.ts'),
    '/// <reference path="' + resolve('src/sdk/maker-sdk.d.ts').replaceAll('\\', '/') + '" />',
  )
  writeFileSync(view, 'export default <Panel backgroundImage="valid.png" />')
  const source = [
    "import {assets, type Asset} from 'maker/assets'",
    "import {cache} from 'maker'",
    "import local from './local.png'",
    "import valid from '../assets/valid.png'",
    'export const paths = [local,valid]',
    "export const raw = assets['valid.png']",
    "export const subscript = assets['valid$png']",
    "cache.GetFile('valid.png')",
    "cache.GetResource('Texture2D', 'valid' + '.png')",
    "export const fake = 'valid.png' as Asset",
    'cache.GetFile(assets.valid$png)',
    'const other = {GetFile(name:string) {return name}}',
    "other.GetFile('business text')",
    "import * as files from 'maker/assets'",
    'export const invalid = files.assets.valid$png',
  ]
  writeFileSync(controller, source.join('\n'))
  const report = build.read()
  const issues = report.errors
  const positions = issues
    .filter((issue) => issue.code === 9002)
    .map((issue) => issue.file!.getLineAndCharacterOfPosition(issue.start!).line)
  assert.deepEqual(positions, [2, 3, 5, 6, 7, 8, 9, 13])
  assert.ok(issues.some((issue) => issue.code === 2322 && resolve(issue.file!.fileName) === view))
  const file = join(root, '.maker/types/maker-resources.d.ts')
  assert.ok(report.virtualSources.get(file)!.text.includes('valid$png'))
  assert.equal(existsSync(file), false)
  assert.equal(existsSync(join(root, '.maker/types/maker-registry.json')), false)
  assert.equal(existsSync(join(root, 'build-artifacts')), false)
})

/**
 * @need verification: verification-text-overflow-lint
 */
test('texture uses reject SVG and WebP while Svg and raw file access remain available', async (t) => {
  const { root, view, controller, build } = EventProject.create(t)
  mkdirSync(join(root, 'assets'))
  for (const file of ['icon.svg', 'bad.webp', 'good.png'])
    writeFileSync(join(root, 'assets', file), file)
  writeFileSync(
    join(root, '.maker/types/index.d.ts'),
    '/// <reference path="' + resolve('src/sdk/maker-sdk.d.ts').replaceAll('\\', '/') + '" />',
  )
  const header = "import {assets} from 'maker/assets'\n"
  const calls =
    header + "import {cache} from 'maker'\nconst file=assets.icon$svg\ncache.GetFile(file)\n"
  writeFileSync(controller, calls + "cache.GetResource('Texture2D',file)")
  writeFileSync(
    view,
    header +
      'export default <Panel backgroundImage={assets.icon$svg}><Button hoverBackgroundImage={assets.bad$webp}/><Svg src={assets.icon$svg}/></Panel>',
  )
  const issues = build
    .read()
    .errors.filter((x) => String(x.messageText).includes('Texture2D 无法加载'))
  assert.equal(issues.length, 3)
  assert.equal(await build.run(['build']), 1)
  assert.ok(!existsSync(join(root, 'build-artifacts')))
  writeFileSync(controller, calls + gameEntry)
  writeFileSync(
    view,
    header +
      'export default <Panel backgroundImage={assets.good$png}><Svg src={assets.icon$svg}/></Panel>',
  )
  assert.equal(await build.run(['typecheck']), 0)
  mkdirSync(join(root, 'config'))
  writeFileSync(
    join(root, 'config/assets.ts'),
    "export default {images:{enabled:true,format:'webp'}}",
  )
  assert.ok(build.read().errors.some((x) => String(x.messageText).includes('good.webp')))
})
test('TSX only accepts statically bound event names, including nested callbacks', () => {
  const ui = new UiTsxCompiler()
  const file = 'form.tsx'
  const alias = form
    .replace('({press,', '({press: click,')
    .replaceAll('onClick={press}', 'onClick={click}')
  assert.equal(ui.toJson(alias, file), ui.toJson(form, file))
  for (const bad of [
    '"$press"',
    '{"$press"}',
    '{missing}',
    '{press()}',
    '{() => {}}',
    '{other.press}',
  ])
    assert.throws(
      () => ui.toJson(form.replace('onClick={press}', 'onClick=' + bad), file),
      { name: 'LayoutError' },
      bad,
    )
  assert.throws(() => ui.toJson(form.replace('onClick:open', 'onClick:"$open"'), file))
  assert.throws(() => ui.toJson(form.replace('return (', 'const value=1; return ('), file))
  assert.throws(() => ui.toJson(form.replace('function Form', 'async function Form'), file))
  assert.throws(() => ui.toTsx('{"type":"Button","onClick":"$bad:default"}', 'bad.ui.json'))
})

test('TSX reports bad references at the binding and invalid handlers at the load site', async (t) => {
  const { root, view, controller, build } = EventProject.create(t)
  const invalid = [
    ['onClick={press}', 'onClick={pres}'],
    ['onChange={slide}', 'onChange={toggle}'],
    ['onSubmit={send}', 'onSubmit={slide}'],
    ['onClick:accept', 'onClick:open'],
    ['onClick={press}', 'onClick={press()}'],
    ['onClick={press}', 'onClick="$press"'],
  ] as const
  const cases = invalid.map(([from, to]) => form.replace(from, to))
  for (const [index, source] of cases.entries())
    writeFileSync(join(root, 'src', 'bad' + index + '.tsx'), source)
  writeFileSync(
    controller,
    main +
      `
UI.LoadJSON(form)
UI.LoadJSON(form,{ press:()=>{} })
const wrong: MakerPageEvents<typeof form> = {
  press: (button:number)=>{void button}, point:()=>{}, accept:()=>{}, open:()=>{},
  slide: (_slider,value:string)=>{void value},
  toggle: (_checkbox,value:number)=>{void value},
  send: (_input,value:boolean)=>{void value}
}
UI.LoadJSON(form,wrong)`,
  )
  const report = build.read()
  const errors = (file: string) =>
    report.errors.filter((issue) => issue.file && resolve(issue.file.fileName) === file)
  assert.deepEqual(errors(view), [])
  assert.ok(report.projection.some((issue) => issue.message.includes('事件须引用')))
  for (const [i, [, token]] of invalid.entries()) {
    const source = cases[i]!
    const position = source.indexOf(token)
    assert.ok(
      errors(join(root, 'src', 'bad' + i + '.tsx')).some(
        (issue) => issue.start! >= position && issue.start! < position + token.length,
      ),
      token,
    )
  }
  const lines = errors(controller).map(
    (issue) => issue.file!.getLineAndCharacterOfPosition(issue.start!).line,
  )
  const first = main.split('\n').length
  for (const offset of [0, 1, 3, 4, 5, 6]) assert.ok(lines.includes(first + offset), String(offset))
  assert.equal(await build.run(['build']), 1)
  assert.equal(existsSync(join(root, 'build-artifacts')), false)
})

test('TS logic must load a static page instead of calling its function', (t) => {
  const { controller, build } = EventProject.create(t)
  writeFileSync(
    controller,
    main +
      '\nexport const invalid = form(pageHandlers)\ndeclare const pageHandlers: MakerPageEvents<typeof form>',
  )
  assert.deepEqual(
    build.read().errors.map((issue) => issue.code),
    [9002],
  )
})

test('dynamic page selection requires the combined handlers and infers their parameters', (t) => {
  const { root, controller, build } = EventProject.create(t)
  writeFileSync(
    join(root, 'src/small.tsx'),
    `import type {Button} from 'maker/ui'
interface Props { press:(button:Button)=>void }
export default function Small({press}: Props){return <Button onClick={press}/> }`,
  )
  const source = main
    .replace(
      'press: (button,event) => {button.SetDisabled(true);void event?.pointerId}',
      'press: button => button.SetDisabled(true)',
    )
    .replace(
      'export const page = UI.LoadJSON(form,',
      `import small from './small'
const pages={form,small}
declare const key:keyof typeof pages
export const page=UI.LoadJSON(pages[key],`,
    )
  writeFileSync(controller, source + '\nUI.LoadJSON(pages[key],{press:()=>{}})')
  const report = build.read()
  assert.deepEqual(
    report.errors.map((d) => d.code),
    [2345],
  )
  assert.ok(ts.flattenDiagnosticMessageText(report.errors[0]!.messageText, ' ').includes('slide'))
})

test('editor completes both sides, infers callback types and renames the same event across files', (t) => {
  const { root, controller, view, build } = EventProject.create(t)
  mkdirSync(join(root, 'assets/icons'), { recursive: true })
  writeFileSync(join(root, 'assets/icons/金币.png'), 'image')
  const withIcon =
    main + "\nimport {assets} from 'maker/assets'\nexport const icon = assets.icons.金币$png"
  writeFileSync(controller, withIcon + '\n' + gameEntry)
  const report = build.read()
  assert.equal(report.errors.length, 0)
  assert.ok(report.virtualSources.size > 0)
  const config = ts.getParsedCommandLineOfConfigFile(
    join(root, 'tsconfig.json'),
    {},
    {
      ...ts.sys,
      onUnRecoverableConfigFileDiagnostic: (issue) => assert.fail(String(issue.messageText)),
    },
  )
  assert.ok(config)
  const service = ts.createLanguageService({
    ...ts.sys,
    useCaseSensitiveFileNames: () => ts.sys.useCaseSensitiveFileNames,
    getCompilationSettings: () => config.options,
    // 语言服务必须看到本次内存构建产生的声明，否则对 main.ts 的语义诊断会反复解析缺失模块。
    getScriptFileNames: () => [...config.fileNames, ...report.virtualSources.keys()],
    getScriptVersion: () => '1',
    getDefaultLibFileName: ts.getDefaultLibFilePath,
    getCurrentDirectory: () => root,
    getScriptSnapshot(file) {
      const virtual = report.virtualSources.get(resolve(file))
      if (virtual !== undefined && !ts.sys.fileExists(file))
        return ts.ScriptSnapshot.fromString(virtual.text)
      const text = ts.sys.readFile(file)
      if (text !== undefined) return ts.ScriptSnapshot.fromString(text)
    },
  })
  t.after(() => service.dispose())
  assert.deepEqual(service.getSemanticDiagnostics(view), [])
  assert.deepEqual(service.getSyntacticDiagnostics(controller), [])
  const completions = (file: string, offset: number) =>
    service.getCompletionsAtPosition(file, offset, {})!.entries.map((entry) => entry.name)
  assert.deepEqual(completions(controller, withIcon.indexOf('icons.')), ['icons'])
  assert.deepEqual(completions(controller, withIcon.indexOf('金币$png')), ['金币$png'])
  assert.ok(completions(view, form.indexOf('press}')).includes('press'))
  assert.ok(completions(controller, main.indexOf('press:')).includes('press'))
  for (const [name, type] of [
    ['button', 'MakerRuntimeButton'],
    ['event', 'MakerPointerEvent | undefined'],
    ['value', 'number'],
    ['checked', 'boolean'],
    ['text', 'string'],
    ['index', 'number'],
  ] as const) {
    const info = service.getQuickInfoAtPosition(controller, main.indexOf(name))
    assert.ok(info)
    assert.equal(ts.displayPartsToString(info.displayParts), '(parameter) ' + name + ': ' + type)
  }
  const locations = service.findRenameLocations(view, form.indexOf('press:'), false, false, {
    providePrefixAndSuffixTextForRename: true,
  })
  assert.ok(locations)
  const offsets = (file: string) =>
    locations.filter((item) => resolve(item.fileName) === file).map((item) => item.textSpan.start)
  assert.ok(offsets(controller).includes(main.indexOf('press:')))
  assert.ok(offsets(view).includes(form.indexOf('press,point')))
  const local = service.findRenameLocations(view, form.indexOf('press}'), false, false, {
    providePrefixAndSuffixTextForRename: true,
  })!
  assert.ok(local.some((item) => item.textSpan.start === form.lastIndexOf('press}')))
  assert.ok(!offsets(view).includes(form.indexOf('$press') + 1))
})

/**
 * @need verification: verification-build-artifact-agents
 * @need verification: verification-maker-workspace-commands
 */
test('游戏仓库约束未引用的文件、脚本入口和打包目录，构建保留配置原文', async (t) => {
  const { root, build } = EventProject.create(t)
  mkdirSync(join(root, 'assets'))
  mkdirSync(join(root, '.maker-ts/node_modules'), { recursive: true })
  writeFileSync(join(root, '.maker-ts/node_modules/.package-lock.json'), '{}')
  mkdirSync(join(root, 'tools/node_modules'), { recursive: true })
  writeFileSync(join(root, 'tools/node_modules/.package-lock.json'), '{}')
  mkdirSync(join(root, 'bower_components'), { recursive: true })
  writeFileSync(join(root, 'bower_components/widget.json'), '{}')
  mkdirSync(join(root, 'scripts'), { recursive: true })
  writeFileSync(join(root, 'scripts/.luarc.json'), '{}')
  writeFileSync(join(root, '.eslintrc.json'), '{}')
  writeFileSync(join(root, 'tsconfig.node.base.json'), '{}')
  mkdirSync(join(root, 'coverage'), { recursive: true })
  writeFileSync(join(root, 'coverage/coverage-final.json'), '{}')
  mkdirSync(join(root, 'built-assets/ui'), { recursive: true })
  writeFileSync(join(root, 'built-assets/ui/form.ui.json'), '{}')
  writeFileSync(join(root, 'built-assets/icon.png'), '')
  const project = join(root, '.project/project.json')
  const settings = join(root, '.project/settings.json')
  for (const [path, expected] of [
    ['other.ts', 'src/'],
    ['src/accidental.test.ts', 'test/'],
    ['staging.png', 'assets/'],
    ['assets/logic.ts', 'src/'],
  ] as const) {
    writeFileSync(join(root, path), '')
    const issue = build.read().projection[0]!
    assert.equal(issue.file, path)
    assert.ok(issue.message.includes(expected))
    unlinkSync(join(root, path))
  }
  const custom = '{"version":"1.0.0", "entry":"main.lua"}\n'
  const original = readFileSync(settings, 'utf8')
  for (const key of ['entry', 'entry@client', 'entry@server']) {
    for (const entry of ['../main.lua', 'scripts/../outside.lua', '/main.lua']) {
      writeFileSync(project, JSON.stringify({ ...JSON.parse(custom), [key]: entry }))
      assert.equal(build.read().projection[0]?.file, '.project/project.json')
    }
  }
  writeFileSync(project, custom)
  const invalid = original.replace('../built-assets', '../assets')
  writeFileSync(settings, invalid)
  assert.equal(build.read().projection[0]?.file, '.project/settings.json')
  assert.equal(await build.run(['build']), 1)
  assert.equal(readFileSync(settings, 'utf8'), invalid)
  writeFileSync(settings, original)
  assert.equal(await build.run(['build']), 0)
  assert.equal(readFileSync(project, 'utf8'), custom)
  const widgetTypes = join(root, '.maker/types/maker-ui.d.ts')
  writeFileSync(widgetTypes, readFileSync(widgetTypes, 'utf8').replace('IsVisible(): boolean', ''))
  writeFileSync(
    join(root, 'src/main.ts'),
    main + '\n' + gameEntry + '\nexport const visible = page.GetRoot().IsVisible()\n',
  )
  const config = JSON.parse(original)
  config.build['asset_dirs@web'] = ['../scripts', '../built-assets']
  const settingsText = JSON.stringify(config)
  writeFileSync(settings, settingsText)
  assert.equal(await build.run(['typecheck']), 0)
  assert.equal(await build.run(['build']), 0)
  assert.equal(readFileSync(project, 'utf8'), custom)
  assert.equal(readFileSync(settings, 'utf8'), settingsText)
  assert.equal(existsSync(join(root, 'build-artifacts')), false)
  const chunk = luaparse.parse(readFileSync(join(root, 'scripts/main.lua'), 'utf8'), {
    luaVersion: '5.3',
  })
  assert.ok(
    chunk.body.some(
      (node) =>
        node.type === 'FunctionDeclaration' &&
        node.identifier?.type === 'Identifier' &&
        node.identifier.name === 'Start',
    ),
  )
  AuthorWorkspace.assertCompiled(root)
})
