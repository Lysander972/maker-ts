import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { type TestContext } from 'node:test'

import { BuildCommand } from '../src/application/BuildCommand.ts'
import { AuthorProject } from '../src/compiler/AuthorProject.ts'
import { StaticResources } from '../src/compiler/StaticResources.ts'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'
import { UiTsxCompiler } from '../src/compiler/UiTsxCompiler.ts'
import { AuthorWorkspace } from './author-workspace.ts'

export const form = `import type { ButtonClickHandler, PointerHandler, SliderChangeHandler, CheckboxChangeHandler, TextSubmitHandler, EventHandler } from 'maker/ui'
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
export const gameEntry = 'export class Game { static start(): void {} }\n'
export const main = `import {UI} from 'maker/ui'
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

export class EventProject {
  private constructor() {}
  public static reverse(root: string, file: string) {
    const project = new AuthorProject(join(root, 'tsconfig.json'))
    const layout = file.slice('built-assets/ui/'.length)
    const refs = JSON.parse(readFileSync(join(root, '_build/ui-references', layout), 'utf8'))
    return new UiTsxCompiler().importTsx(
      readFileSync(join(root, file), 'utf8'),
      project.root,
      layout,
      new Set<string>(refs),
      StaticResources.create(project),
    ).contents
  }
  public static create(t: TestContext) {
    const root = AuthorWorkspace.create(t, 'maker-events-')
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
