import { existsSync, readFileSync } from 'node:fs'
import { SourceMap } from 'node:module'
import { dirname, join, relative, resolve } from 'node:path'
import type { SourceMapReceiver } from '../../../src/cli/BuildCommand.ts'

interface StackInput {
  files?: ReadonlyMap<string, Uint8Array>
  sourceMaps?: ReadonlyMap<string, string>
  load?: () => ReadonlyMap<string, string>
}

/**
 * @need implementation: impl-maker-workspace-commands
 */
export class RuntimeStack implements SourceMapReceiver {
  private sourceMaps?: ReadonlyMap<string, string>
  private readonly maps = new Map<string, { map: SourceMap; lines: string[] }>()
  private readonly root: string

  private readonly target: string
  private readonly input: StackInput
  public constructor(target: string, input: StackInput = {}) {
    this.target = target
    this.root = dirname(target)
    this.input = input
    if (input.sourceMaps) this.sourceMaps = input.sourceMaps
  }

  public receive(maps: ReadonlyMap<string, string>) {
    this.sourceMaps = maps
  }

  private read(file: string) {
    if (!this.input.files) return readFileSync(join(this.target, file), 'utf8')
    return new TextDecoder().decode(this.input.files.get(file))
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
        const file = 'scripts/' + (script.endsWith('.lua') ? script : script + '.lua')
        if (!this.sourceMaps) {
          if (
            !this.input.load ||
            script.split('/').includes('..') ||
            !existsSync(join(this.target, file))
          )
            return raw
          this.sourceMaps = this.input.load()
        }
        const payload = this.sourceMaps.get(file)
        if (!payload) return raw
        let source = this.maps.get(file)
        if (!source) {
          source = {
            map: new SourceMap(JSON.parse(payload)),
            lines: this.read(file).split('\n'),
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
        const ts = relative(
          this.root,
          resolve(this.target, dirname(file), location.originalSource),
        ).replaceAll('\\', '/')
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
