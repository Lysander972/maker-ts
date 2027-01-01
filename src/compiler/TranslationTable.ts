import { Dict, Option } from 'static-oop-for-aot'
import { existsSync, readFileSync, lstatSync } from 'node:fs'
import { resolve } from 'node:path'
import { z } from 'zod'
import { AssetError } from './AssetConfig.ts'

interface TranslationState {
  readonly current: Map<string, string>
  readonly owned: Map<string, string>
}
interface Translation {
  readonly text: string
  readonly position: string
}

/**
 * @need implementation: impl-typed-i18n
 */
export class TranslationTable {
  private merged: string = '{}'
  public get contents(): string {
    return this.merged
  }
  private readonly entries: Map<string, Translation> = new Map()
  private readonly path: string
  private readonly manifest: string
  private static readonly schema: z.ZodType<Map<string, string>> = z
    .record(z.string(), z.string())
    .transform(Dict.entries)
    .transform((value: readonly [string, string][]): Map<string, string> => new Map(value))
  public constructor(directory: string, code: string, root: string) {
    this.path = resolve(directory, code + '.json')
    this.manifest = resolve(root, '_build/i18n', code + '.json')
  }
  /** @throws {AssetError} */
  public add(source: string, text: string, position: string): void {
    const previous: Option<Translation> = Option.fromUndefined(this.entries.get(source))
    if (previous.isSome() && previous.value.text !== text)
      throw new AssetError(position, '同一原文有不同译文 ' + source + ' ' + previous.value.position)
    this.entries.set(source, { text, position })
  }
  /** @throws {AssetError} */
  private read(path: string): Map<string, string> {
    if (!existsSync(path)) return new Map()
    if (lstatSync(path).isSymbolicLink()) throw new AssetError(path, '翻译表不能是链接')
    try {
      return TranslationTable.schema.parse(JSON.parse(readFileSync(path, 'utf8')))
    } catch (error: unknown) {
      throw new AssetError(path, String(error), { cause: error })
    }
  }
  /** @throws {AssetError} */
  public plan(): Map<string, Buffer> {
    const files: Map<string, Buffer> = new Map()
    const current: Map<string, string> = this.read(this.path)
    const owned: Map<string, string> = this.read(this.manifest)
    const before: string = TranslationTable.json(current)
    this.merge({ current, owned })
    this.merged = TranslationTable.json(current)
    if (before !== this.contents) files.set(this.path, Buffer.from(this.contents))
    if (owned.size > 0 || existsSync(this.manifest))
      files.set(this.manifest, Buffer.from(TranslationTable.json(owned)))
    return files
  }
  /** @throws {AssetError} */
  public merge({ current, owned }: TranslationState): void {
    for (const [key, value] of owned.entries()) {
      if (this.entries.has(key)) continue
      if (
        Option.fromUndefined(current.get(key)).mapOr(
          false,
          (text: string): boolean => text === value,
        )
      )
        current.delete(key)
      owned.delete(key)
    }
    for (const [key, entry] of this.entries) {
      const value: Option<string> = Option.fromUndefined(current.get(key))
      if (value.isSome() && value.value === entry.text) {
        if (owned.has(key)) owned.set(key, entry.text)
        continue
      }
      if (
        value.isSome() &&
        value.value !== '' &&
        !Option.fromUndefined(owned.get(key)).mapOr(
          false,
          (text: string): boolean => text === value.value,
        )
      )
        throw new AssetError(this.path, '已有译文与 ' + entry.position + ' 冲突 ' + key)
      current.set(key, entry.text)
      owned.set(key, entry.text)
    }
  }
  private static json(map: ReadonlyMap<string, string>): string {
    return JSON.stringify(Dict.fromEntries(map), null, 2) + '\n'
  }
}
