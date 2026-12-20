import assert from 'node:assert/strict'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { test, type TestContext } from 'node:test'
import ts from 'typescript'
import luaparse from 'luaparse'
import { BuildCommand } from '../src/cli/BuildCommand.ts'
import { ImportUiCommand } from '../src/cli/ImportUiCommand.ts'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'
import { UiTsxCompiler } from '../src/compiler/UiTsxCompiler.ts'
import { assertCompiledWorkspace, assertWorkspace, closeWorkspace } from './author-workspace.ts'

// @need verification: verification-tsx-event-references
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

function project(t: TestContext) {
  const root = mkdtempSync(join(tmpdir(), 'maker-events-'))
  t.after(() => closeWorkspace(root))
  mkdirSync(join(root, 'src'))
  for (const name of ['ui', 'maker-ui.d.ts'])
    cpSync(join('templates/game/.maker/types', name), join(root, '.maker/types', name), {
      recursive: true,
    })
  cpSync('templates/game/tsconfig.json', join(root, 'tsconfig.json'))
  writeFileSync(join(root, 'package.json'), '{"type":"module"}')
  const view = join(root, 'src/form.tsx')
  const controller = join(root, 'src/main.ts')
  writeFileSync(view, form)
  writeFileSync(controller, main)
  assertWorkspace(root)
  return { root, view, controller, build: new BuildCommand(new TypeScriptToLuaCompiler(), root) }
}

test('TSX event references survive CLI import and remain static in Lua', async (t) => {
  const { root, view, build } = project(t)
  assert.equal(await build.run(['build']), 0)
  assertCompiledWorkspace(root)
  const file = 'assets/ui/form.ui.json'
  const output = join(root, 'build-artifacts', file)
  const layout = readFileSync(output, 'utf8')
  const json = JSON.parse(layout)
  assert.equal(json.onPointerDown, '$point')
  assert.deepEqual(json.children.map((child: { onClick?: string }) => child.onClick).slice(0, 2), [
    '$press',
    '$press',
  ])
  assert.equal(json.children[5].action.onClick, '$accept')
  assert.equal(json.children[6].items[0].onClick, '$open')
  const scripts = join(root, 'build-artifacts/scripts')
  const lua = readFileSync(join(scripts, 'main.lua'), 'utf8')
  const loads: luaparse.CallExpression[] = []
  luaparse.parse(lua, {
    luaVersion: '5.3',
    encodingMode: 'x-user-defined',
    onCreateNode(node) {
      if (node.type === 'Identifier') assert.notEqual(node.name, 'Form')
      if (
        node.type === 'CallExpression' &&
        node.base.type === 'MemberExpression' &&
        node.base.identifier.name === 'LoadJSON'
      )
        loads.push(node)
    },
  })
  assert.equal(loads.length, 1)
  const [page, handlers] = loads[0]!.arguments
  assert.ok(page?.type === 'Identifier' && page.name === 'form')
  assert.ok(handlers?.type === 'TableConstructorExpression')
  assert.deepEqual(
    handlers.fields.map((field) => field.type === 'TableKeyString' && field.key.name),
    ['press', 'point', 'slide', 'toggle', 'send', 'accept', 'open'],
  )
  const press = handlers.fields[0]!
  assert.equal(press.value.type, 'FunctionDeclaration')
  assert.deepEqual(
    press.value.parameters.map((p) => p.type === 'Identifier' && p.name),
    ['button', 'event'],
  )
  assert.equal(existsSync(join(scripts, 'form.lua')), false)
  assert.equal(await new ImportUiCommand(root).run(['import', file]), 0)
  const restored = readFileSync(view, 'utf8')
  assert.deepEqual(JSON.parse(new UiTsxCompiler().toJson(restored, view)), json)
  assert.equal(await build.run(['build']), 0)
  assert.equal(readFileSync(output, 'utf8'), layout)
  assert.equal(readFileSync(join(scripts, 'main.lua'), 'utf8'), lua)
})

// @need verification: verification-author-projection
test('function pages and TS import local and shared assets with the same runtime paths', async (t) => {
  const { root, view, controller, build } = project(t)
  mkdirSync(join(root, 'assets/icons'), { recursive: true })
  const image = Buffer.from([0, 128, 255])
  writeFileSync(join(root, 'src/background.png'), image)
  writeFileSync(join(root, 'assets/settings.json'), '{"volume":1}')
  writeFileSync(join(root, 'assets/icons/buy.png'), image)
  writeFileSync(join(root, 'assets/icons/background.png'), image)
  writeFileSync(
    view,
    `import type { Button } from 'maker/ui'
import background from './background.png'
import icon from '../assets/icons/buy.png'
import hover from '../assets/icons/background.png'
interface Props { purchase: (button: Button) => void }
export default function Shop({purchase}: Props) {
  return <Panel backgroundImage={background}>
    <Button id="buy" icon={icon} hoverBackgroundImage={hover} onClick={purchase} text="icons/buy.png"/>
  </Panel>
}`,
  )
  writeFileSync(
    controller,
    `import { UI, type Page } from 'maker/ui'
import Shop from './form'
import settings from '../assets/settings.json'
import background from './background.png'
export const configPath:string = settings
export const page: Page = UI.LoadJSON(Shop, { purchase: button => button.SetDisabled(true) })
export const image = background`,
  )
  assert.equal(await build.run(['build']), 0)
  assertCompiledWorkspace(root)
  const output = join(root, 'build-artifacts')
  const layout = 'assets/ui/form.ui.json'
  const json = JSON.parse(readFileSync(join(output, layout), 'utf8'))
  assert.equal(json.backgroundImage, 'background.png')
  assert.deepEqual(json.children[0], {
    type: 'Button',
    id: 'buy',
    icon: 'icons/buy.png',
    hoverBackgroundImage: 'icons/background.png',
    onClick: '$purchase',
    text: 'icons/buy.png',
  })
  for (const name of ['background.png', 'icons/buy.png'])
    assert.deepEqual(readFileSync(join(output, 'assets', name)), image)
  const values: string[] = []
  const parameters: string[][] = []
  luaparse.parse(readFileSync(join(output, 'scripts/main.lua'), 'utf8'), {
    luaVersion: '5.3',
    encodingMode: 'x-user-defined',
    onCreateNode(node) {
      if (node.type === 'StringLiteral' && node.value !== null) values.push(node.value)
      if (node.type === 'FunctionDeclaration')
        parameters.push(node.parameters.map((p) => (p.type === 'Identifier' ? p.name : '...')))
    },
  })
  assert.ok(values.includes('background.png'))
  assert.ok(values.includes('settings.json'))
  assert.ok(values.includes('ui/form.ui.json'))
  assert.deepEqual(parameters, [['button']])
  assert.equal(await new ImportUiCommand(root).run(['import', layout]), 0)
  assert.equal(await build.run(['build']), 0)
  assert.deepEqual(JSON.parse(readFileSync(join(output, layout), 'utf8')), json)
  assert.deepEqual(
    JSON.parse(readFileSync(join(root, '.maker/ui-references/form.ui.json'), 'utf8')),
    ['$.backgroundImage', '$.children[0].icon', '$.children[0].hoverBackgroundImage'],
  )
  writeFileSync(join(root, 'assets/background.png'), image)
  assert.throws(() => build.read(), { message: 'background.png 资源输出路径冲突' })
})

test('asset imports report missing files and paths outside the project at the import', (t) => {
  const { root, controller, build } = project(t)
  writeFileSync(join(root, 'src/valid.png'), 'image')
  writeFileSync(
    controller,
    `import valid from './valid.png'
import missing from './missing.png'
import outside from '../../valid.png'
export const paths=[valid,missing,outside]`,
  )
  const issues = build.read().errors.filter((issue) => issue.code === 9002)
  assert.deepEqual(
    issues.map((issue) => issue.file!.getLineAndCharacterOfPosition(issue.start!).line),
    [1, 2],
  )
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
  const { root, view, controller, build } = project(t)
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
  const { controller, build } = project(t)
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
  const { root, controller, build } = project(t)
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
  const { root, controller, view } = project(t)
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
    getScriptFileNames: () => config.fileNames,
    getScriptVersion: () => '1',
    getDefaultLibFileName: ts.getDefaultLibFilePath,
    getCurrentDirectory: () => root,
    getScriptSnapshot(file) {
      const text = ts.sys.readFile(file)
      if (text !== undefined) return ts.ScriptSnapshot.fromString(text)
    },
  })
  t.after(() => service.dispose())
  for (const file of [view, controller]) assert.deepEqual(service.getSemanticDiagnostics(file), [])
  const completions = (file: string, offset: number) =>
    service.getCompletionsAtPosition(file, offset, {})!.entries.map((entry) => entry.name)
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
