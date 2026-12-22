import { readFileSync, readdirSync } from 'node:fs'
import { SourceMap } from 'node:module'
import { dirname, join, relative, resolve } from 'node:path'

// @need implementation: impl-maker-workspace-commands
export class RuntimeStack {
  private readonly files = new Map<string, string>()
  private readonly maps = new Map<string, { map: SourceMap; lines: string[] }>()
  private readonly root: string

  private readonly memory?: ReadonlyMap<string, Uint8Array>
  public constructor(target: string, memory?: ReadonlyMap<string, Uint8Array>) {
    this.root = dirname(target)
    if (memory) {
      this.memory = memory
      for (const key of memory.keys())
        if (key.startsWith('scripts/') && key.endsWith('.lua.map'))
          this.files.set(key.slice(8, -8), join(target, key))
      return
    }
    const scripts = join(target, 'scripts')
    for (const name of readdirSync(scripts, { recursive: true, encoding: 'utf8' }))
      if (name.endsWith('.lua.map'))
        this.files.set(name.slice(0, -8).replaceAll('\\', '/'), join(scripts, name))
  }

  private read(file: string) {
    if (!this.memory) return readFileSync(file, 'utf8')
    const key = relative(join(this.root, 'build-artifacts'), file).replaceAll('\\', '/')
    return new TextDecoder().decode(this.memory.get(key))
  }
  /** @format-exempt Runtime 单行栈使用 [string "模块"]:行 或 文件.lua:行:列。 */
  public map(text: string): string {
    return text.replace(
      /(?:\[string "([^"]+)"\]|@?([^\s"[\]]+\.lua)):(\d+)(?::(\d+))?/g,
      (raw: string, chunk: string, path: string, line: string, column?: string) => {
        const name = (chunk === undefined ? path : chunk).replaceAll('\\', '/')
        const marker = name.lastIndexOf('/scripts/')
        const script =
          marker >= 0 ? name.slice(marker + 9) : name.startsWith('scripts/') ? name.slice(8) : name
        const file = this.files.get(script.endsWith('.lua') ? script.slice(0, -4) : script)
        if (!file) return raw
        let source = this.maps.get(file)
        if (!source) {
          source = {
            map: new SourceMap(JSON.parse(this.read(file))),
            lines: this.read(file.slice(0, -4)).split('\n'),
          }
          this.maps.set(file, source)
        }
        const row = Number(line) - 1
        const lua = source.lines[row]
        if (lua === undefined) return raw
        const offset =
          column === undefined ? lua.length - lua.trimStart().length : Number(column) - 1
        const location = source.map.findEntry(row, offset)
        if (!('originalSource' in location) || location.generatedLine !== row) return raw
        const ts = relative(this.root, resolve(dirname(file), location.originalSource)).replaceAll(
          '\\',
          '/',
        )
        return (
          ts +
          ':' +
          String(location.originalLine + 1) +
          ':' +
          String(location.originalColumn + 1) +
          ' [' +
          raw +
          ']'
        )
      },
    )
  }
}
