import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * @need verification: verification-author-types
 */
export class MakerUiInput {
  private constructor() {}
  public static read(root: string) {
    const read = (path: string) => readFileSync(join(root, path), 'utf8').replaceAll('\r\n', '\n')
    const files: Record<string, string> = {}
    const source = (file: string) => {
      const text = read('urhox-libs/UI/' + file)
      files[file] = createHash('sha256').update(text).digest('hex')
      return text
    }
    const version: string = JSON.parse(read('.maker/ai-dev-kit-version.json')).version
    const init = source('init.lua')
    const inspector = source('Core/UIInspector/Schema.lua')
    const table = inspector.split('Schema.COMPONENTS = {')[1]!.split('\n}')[0]!
    const components: Record<string, string[]> = {}
    const schema: Record<string, Record<string, unknown>> = {}
    let owner = ''
    let options: string[] = []
    for (const line of table.split('\n')) {
      const component =
        line.startsWith('    ') && !line.startsWith('     ') && line.includes(' = {')
          ? line.trim().split(' = ')
          : []
      if (component.length) {
        owner = component[0]!
        schema[owner] = {}
      }
      if (line.includes('{ key =')) {
        const entry = line.split('"')
        assert.ok(entry[1] && entry[5], line)
        options = []
        assert.ok(!(entry[1]! in schema[owner]!), line)
        schema[owner]![entry[1]!] = entry[5] === 'enum' ? options : entry[5]!
      }
      for (const part of line.split('{ value = "').slice(1)) options.push(part.split('"')[0]!)
    }
    const render: string[] = []
    const spine = new Set<string>()
    for (const match of init.matchAll(
      // eslint-disable-next-line maker-test-regex/usage -- 对照 Lua 模块导入中组件名和相对路径。
      /^local (\w+) = require\("urhox-libs\/UI\/(Core\/Widget|Widgets\/\w+|Components\/\w+)"\)/gm,
    )) {
      const name = match[1]!
      const file = match[2]! + '.lua'
      const text = source(file)
      if (!text.includes(':Extend("' + name + '")') && name !== 'Widget') continue
      assert.ok(init.includes('UI.' + name + ' = ' + name), file)
      if (!text.includes('---@class ' + name + 'Props')) {
        // eslint-disable-next-line maker-test-regex/usage -- 缺少 Props 注解时枚举 Lua 源码的属性访问。
        for (const field of text.matchAll(/\bprops\.(\w+)/g)) spine.add(field[1]!)
        components[name] = []
        continue
      }
      const block = text.split('---@class ' + name + 'Props')[1]!.split('---@class')[0]!
      components[name] = block
        .split('\n')
        .filter((line) => line.startsWith('---@field '))
        .map((line) => line.slice(10).trimEnd())
      if (name === 'Widget') {
        const body = text.split('function Widget:RenderBackgroundImage(')[1]!.split('\nend')[0]!
        // eslint-disable-next-line maker-test-regex/usage -- 读取渲染分支实际比较的模式字面量。
        for (const choice of body.matchAll(/\bfit == "([^"]+)"/g)) render.push(choice[1]!)
        for (const [index, side] of ['Top', 'Right', 'Bottom', 'Left'].entries()) {
          assert.ok(
            text.includes('src' + side + ' = slice[' + (index + 1) + ']'),
            'source slice ' + side,
          )
          assert.ok(
            text.includes('local ' + side.toLowerCase() + ' = slice[' + (index + 1) + ']'),
            'target slice ' + side,
          )
        }
      }
    }
    for (const name of Object.keys(schema)) assert.ok(name in components, name)
    source('Core/UILoader.lua')
    source('Core/Style.lua')
    source('Core/UI.lua')
    return { version, files, schema, components, render, spine: [...spine].sort() }
  }
}
