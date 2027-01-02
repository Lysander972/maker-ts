import assert from 'node:assert/strict'
import { DevKit } from '../src/sdk/DevKit.ts'
import { MakerVendor } from '../src/infrastructure/maker/vendor.ts'
import { UiPatches } from './maker-ui-patches.ts'
import { MakerUiInput } from './maker-ui.ts'

/**
 * @need verification: verification-author-types
 */
export const kit = await DevKit.load(MakerVendor.load())
export const raw = MakerUiInput.read(kit)
export const input = UiPatches.apply(raw)
const layout = 'number | `${number}%` | "auto"'
const color = 'string | readonly [number,number,number,number?]'
const spacing = 'number | readonly [number,number] | readonly [number,number,number,number]'
const kinds: Record<string, string> = {
  Insets: 'readonly [top:number,right:number,bottom:number,left:number]',
  number: 'number',
  boolean: 'boolean',
  string: 'string',
  path: 'string',
  layout,
  color,
  spacing,
  integer: 'number',
  'number[]': 'number[]',
  table: 'MakerUiTable',
  any: 'MakerUiData',
  RGBAColor: color,
  false: 'false',
  nil: 'undefined',
  'number|string': layout,
  'string|string[]': 'string | readonly string[]',
  'number|string|table': spacing + ' | `${number}%`',
  'string|Widget|fun(nvg:': 'string',
  'string|fun(nvg:': 'string',
  'Widget|string': 'string',
  'SpriteSheet|string': 'string',
  'table<string,':
    'Readonly<Record<string,string>> | readonly { readonly name:string; readonly src:string }[]',
}
const eventTables: Record<string, string> = {
  'Accordion.expandedItems': 'readonly (string | number)[]',
  'Calendar.date': 'MakerDate',
  'ColorPicker.value': 'MakerColor',
  'DatePicker.value': 'MakerDateSelection',
  'TimePicker.value': 'MakerTime | undefined',
  'List.selected': 'string | number | readonly (string | number)[] | undefined',
}
export class UiContract {
  private constructor() {}
  private static valueType(type: string): string {
    if (type in kinds) return kinds[type]!
    if (type.endsWith('[]')) return 'readonly ' + UiContract.valueType(type.slice(0, -2)) + '[]'
    if (type.includes('|')) return type.split('|').map(UiContract.valueType).join(' | ')
    if (type.startsWith('"')) return type
    if (type.endsWith('?')) return UiContract.valueType(type.slice(0, -1)) + ' | undefined'
    if (type in input.components) {
      if (type === 'Button' || type === 'Widget') return 'MakerRuntime' + type
      return (
        'MakerRuntimeWidget & {\n/** 当前控件实例的属性集合。 */\nreadonly props: Maker' +
        type +
        'Props }'
      )
    }
    assert.ok(
      type.replace('UI.', '').charAt(0).toUpperCase() === type.replace('UI.', '').charAt(0),
      type,
    )
    return 'Maker' + type.replace('UI.', '')
  }
  private static handler(name: string, line: string) {
    const parameters = line
      .split('fun(')[1]!
      .split(')')[0]!
      .split(', ')
      .map((part) => {
        const [key, type] = part.split(': ')
        const mapped =
          name + '.' + key in eventTables
            ? eventTables[name + '.' + key]!
            : UiContract.valueType(type!)
        return key + ': ' + mapped
      })
    return '(this:void, ' + parameters.join(',') + ') => void'
  }
  private static readonly containers = new Set([
    'Card',
    'Carousel',
    'Drawer',
    'Modal',
    'Panel',
    'Popover',
    'SafeAreaView',
    'ScrollView',
    'SimpleGrid',
  ])
  private static projected(name: string) {
    const props = new Map<string, string>()
    const events = new Map<string, string>()
    const required = new Set<string>()
    const choices = new Map<string, Set<string>>()
    const options = (key: string, values: string[]) => {
      const all = new Set([...(choices.has(key) ? choices.get(key)! : []), ...values])
      choices.set(key, all)
      props.set(key, [...all].map((v) => JSON.stringify(v)).join(' | '))
    }
    for (const [key, kind] of Object.entries(name in input.schema ? input.schema[name]! : {})) {
      if (Array.isArray(kind)) {
        assert.ok(kind.length, name + '.' + key)
        options(key, kind)
      } else {
        assert.ok(typeof kind === 'string' && kind in kinds, String(kind))
        props.set(key, kinds[kind]!)
      }
    }
    for (const line of input.components[name]!) {
      if (line.startsWith('[string] any')) continue
      const [token, type] = line.split(' ') as [string, string]
      const key = token.replace('?', '')
      // Runtime objects and non-event functions cannot be represented in static UI JSON.
      if (
        ['Widget', 'Widget[]', 'Widget|fun(nvg:', 'InventoryManager', 'DragDropContext'].includes(
          type,
        )
      )
        continue
      if (type.startsWith('fun(')) {
        if (key.startsWith('on')) {
          events.set(key, UiContract.handler(name, line))
          props.set(key, UiContract.handler(name, line))
        }
        continue
      }
      if (!token.endsWith('?')) required.add(key)
      // eslint-disable-next-line maker-test-regex/usage -- 提取注解中连续的字符串枚举，排除后面的示例文字。
      const group = line.match(/"[^"]+"(?:\s*\|\s*"[^"]+")+/)?.[0]
      if (
        group &&
        (type === 'string' || type === 'string|number' || type.startsWith('"')) &&
        !line.includes('"100"-"900"')
      ) {
        const values = group.split('"').filter((_, i) => i % 2 === 1)
        options(key, values)
        if (type === 'string|number') props.set(key, props.get(key) + ' | number')
      } else if (!choices.has(key)) props.set(key, UiContract.valueType(type))
    }
    if (name !== 'Widget' && props.has('backgroundColor'))
      props.set('backgroundColor', color + ' | false')
    if (name === 'Widget') {
      props.set('margin', props.get('margin') + ' | "auto"')
      props.set('borderWidth', spacing)
      props.set(
        'borderRadius',
        'number | readonly [MakerCorner, MakerCorner, MakerCorner, MakerCorner]',
      )
      for (const key of ['gap', 'rowGap', 'columnGap']) props.set(key, 'number | `${number}%`')
    }
    if (name === 'Label')
      props.set('pointerEvents', UiContract.projected('Widget').props.get('pointerEvents')!)
    if (name === 'Button') {
      props.set('borderWidth', spacing)
      props.set('padding', spacing + ' | `${number}%`')
    }
    /**
     * @need verification: verification-asset-whitelist
     */
    for (const key of [
      'backgroundImage',
      'hoverBackgroundImage',
      'pressedBackgroundImage',
      'disabledBackgroundImage',
      'headerBackgroundImage',
      'coverImage',
      'src',
      'sheet',
    ]) {
      if (props.has(key)) props.set(key, 'MakerAsset')
    }
    if (name === 'Button')
      props.set('variantBackgroundImage', 'Readonly<Record<string, MakerAsset>>')
    if (name === 'Sprite')
      props.set(
        'animations',
        'Readonly<Record<string,MakerAsset>> | readonly {readonly name:string; readonly src:MakerAsset}[]',
      )
    if (UiContract.containers.has(name))
      props.set('children', 'MakerUiPage | readonly MakerUiPage[]')
    return { props, events, required }
  }

  public static expected() {
    const types = new Map(
      Object.keys(input.components).map((name) => [name, UiContract.projected(name)]),
    )
    return types
  }
}
