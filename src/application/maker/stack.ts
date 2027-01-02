import { Option } from 'static-oop-for-aot'
import { existsSync, readFileSync } from 'node:fs'
import { z } from 'zod'
import { SourceMap, type SourceMapPayload } from 'node:module'
import { dirname, join, relative, resolve } from 'node:path'
import type { SourceMapReceiver } from './protocol.ts'

interface StackInput {
  files: ReadonlyMap<string, Uint8Array>
  sourceMaps: ReadonlyMap<string, string>
  load(this: void): ReadonlyMap<string, string>
}
interface MappedScript {
  readonly map: SourceMap
  readonly lines: readonly string[]
}
interface Frame {
  generatedLine: number
  originalSource: string
  originalLine: number
  originalColumn: number
}

/**
 * @need implementation: impl-maker-workspace-commands
 */
export class RuntimeStack implements SourceMapReceiver {
  private static readonly schema: z.ZodType<SourceMapPayload> = z.looseObject({
    version: z.number(),
    file: z.string(),
    sources: z.array(z.string()),
    names: z.array(z.string()),
    mappings: z.string(),
    sourceRoot: z.string(),
    sourcesContent: z.array(z.string()).default([]),
  })
  private sourceMaps: Option<ReadonlyMap<string, string>>
  private static readonly frame: z.ZodType<Frame> = z.object({
    generatedLine: z.number(),
    originalSource: z.string(),
    originalLine: z.number(),
    originalColumn: z.number(),
  })
  private readonly maps: Map<string, MappedScript> = new Map()
  private readonly target: string
  private readonly input: Partial<StackInput>
  public constructor(target: string, input: Partial<StackInput> = {}) {
    this.target = target
    this.input = input
    this.sourceMaps = Option.fromUndefined(input.sourceMaps)
  }

  public receive(maps: ReadonlyMap<string, string>): void {
    this.sourceMaps = Option.Some(maps)
  }

  private read(file: string): string {
    const files: Option<ReadonlyMap<string, Uint8Array>> = Option.fromUndefined(this.input.files)
    if (files.isNone()) return readFileSync(join(this.target, file), 'utf8')
    return Option.fromUndefined(files.get().get(file)).mapOr('', (data: Uint8Array): string =>
      new TextDecoder().decode(data),
    )
  }
  private script(file: string, payload: string): MappedScript {
    const cached: Option<MappedScript> = Option.fromUndefined(this.maps.get(file))
    if (cached.isSome()) return cached.get()
    const source: MappedScript = {
      map: new SourceMap(RuntimeStack.schema.parse(JSON.parse(payload))),
      lines: this.read(file).split('\n'),
    }
    this.maps.set(file, source)
    return source
  }
  /** @format-exempt Runtime 单行栈使用 [string "模块"]:行 或 文件.lua:行:列。 */
  public map(text: string): string {
    return text.replace(
      /(\[string "[^"]+"\]|@?[^\s"[\]]+\.lua):(\d+)(?::(\d+))?/g,
      (raw: string, sourcePath: string, line: string, columnText: string): string => {
        const name: string = sourcePath.startsWith('[string "')
          ? sourcePath.slice(9, -2)
          : sourcePath.startsWith('@')
            ? sourcePath.slice(1)
            : sourcePath
        const normalized: string = name.replaceAll('\\', '/')
        const marker: number = normalized.lastIndexOf('/scripts/')
        const script: string =
          marker >= 0
            ? normalized.slice(marker + 9)
            : normalized.startsWith('scripts/')
              ? normalized.slice(8)
              : normalized
        const file: string = 'scripts/' + (script.endsWith('.lua') ? script : script + '.lua')
        if (this.sourceMaps.isNone()) {
          const load: Option<() => ReadonlyMap<string, string>> = Option.fromUndefined(
            this.input.load,
          )
          if (
            load.isNone() ||
            script.split('/').includes('..') ||
            !existsSync(join(this.target, file))
          )
            return raw
          this.sourceMaps = Option.Some(load.get()())
        }
        const payload: Option<string> = this.sourceMaps.flatMap(
          (maps: ReadonlyMap<string, string>): Option<string> =>
            Option.fromUndefined(maps.get(file)),
        )
        if (payload.isNone() || payload.get().length === 0) return raw
        const source: MappedScript = this.script(file, payload.get())
        const row: number = Number(line) - 1
        const lua: Option<string> = Option.fromUndefined(source.lines[row])
        if (lua.isNone()) return raw
        const offset: number = Option.fromUndefined(columnText).mapOr(
          lua.get().length - lua.get().trimStart().length,
          (column: string): number => Number(column) - 1,
        )
        const result: z.ZodSafeParseResult<Frame> = RuntimeStack.frame.safeParse(
          source.map.findEntry(row, offset),
        )
        if (!result.success || result.data.generatedLine !== row) return raw
        const location: Frame = result.data
        const ts: string = relative(
          this.target,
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
