import { EventProject, gameEntry, form, main } from './event-project.ts'
import { Option } from 'static-oop-for-aot'
import { ValidationResources } from '../bin/maker-web.ts'
const { workspaceRuntimeRoot, workspaceWebFiles } = ValidationResources
import assert from 'node:assert/strict'
import {
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  utimesSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { join, resolve } from 'node:path'
import { test } from 'node:test'
import ts from 'typescript'
import { TypeScriptProject } from '../src/infrastructure/TypeScriptProject.ts'
import luaparse from 'luaparse'

import { UiTsxCompiler } from '../src/compiler/UiTsxCompiler.ts'
import { AuthorWorkspace } from './author-workspace.ts'

/**
 * @need verification: verification-author-projection
 * @need verification: verification-tool-cache
 */
test('Node 测试读取本次检查的内存资源声明，保留失效成员诊断', (t) => {
  const root = AuthorWorkspace.create(t, 'node-types-')
  AuthorWorkspace.scaffold(root)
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
  writeFileSync(testFile, sources.get(testFile)!.text)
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

/**
 * @need verification: verification-tsx-event-references
 */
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
  assert.equal(existsSync(widgetTypes), false)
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
  const outer = chunk.body.at(-1)
  assert.equal(outer?.type, 'ReturnStatement')
  const run = outer.arguments[0]
  assert.equal(run?.type, 'CallExpression')
  const module = run.arguments[0]
  assert.equal(module?.type, 'FunctionDeclaration')
  assert.ok(
    module.body.some(
      (node) =>
        node.type === 'FunctionDeclaration' &&
        node.identifier?.type === 'Identifier' &&
        node.identifier.name === 'Start',
    ),
  )
  AuthorWorkspace.assertCompiled(root)
})
