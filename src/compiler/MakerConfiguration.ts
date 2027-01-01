import assert from 'node:assert/strict'
import { Dict, Option } from 'static-oop-for-aot'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import Ajv from 'ajv'
import { z } from 'zod'
import { AssetError } from './AssetConfig.ts'
import { MakerPackage } from '../workspace/MakerPackage.ts'

export interface LanguageSettings {
  readonly enabled: boolean
  readonly source_lang: string
  readonly target_langs: readonly string[]
  readonly translations_dir: string
}

interface ResourceGroups {
  readonly groups: ReadonlyMap<string, string[]>
  readonly preload_groups: readonly string[]
}

/**
 * @need implementation: impl-maker-workspace-commands
 * @need implementation: impl-build-artifact-agents
 * @need implementation: impl-cloud-workflow
 */
export class MakerConfiguration {
  public static readonly names: readonly string[] = ['project', 'settings', 'i18n', 'resources']
  public static readonly scripts: string = 'scripts'
  public static readonly voices: readonly string[] = [
    'doubao-voices.json',
    'audio-voice-mapping.json',
    'elevenlabs-voice-mapping.json',
  ]
  private static readonly schema: Ajv.Ajv = new Ajv({ allErrors: true, jsonPointers: true })
  /**
   * @need implementation: impl-typed-i18n
   */
  public get languages(): LanguageSettings {
    const text: Option<string> = Option.fromUndefined(this.documents.get('i18n.json'))
    assert.ok(text.isSome())
    return MakerConfiguration.languageSchema.parse(JSON.parse(text.value))
  }
  private static readonly languageSchema: z.ZodType<LanguageSettings> = z.object({
    enabled: z.boolean().default(true),
    source_lang: z.string(),
    target_langs: z.array(z.string()),
    translations_dir: z.string().default('../i18n'),
  })
  private constructor() {}
  public readonly documents: Map<string, string> = new Map()
  /**
   * @need implementation: impl-server-entry
   */
  public readonly entries: Map<string, string> = new Map()
  private readonly patterns: string[] = []
  public get keep(): readonly string[] {
    return this.patterns
  }
  private static readonly json: z.ZodType<object> = z.record(z.string(), z.json())
  /**
   * 配置文件不符合随工具交付的 schema。
   * @throws {AssetError}
   */
  public static load(root: string): MakerConfiguration {
    const config: MakerConfiguration = new MakerConfiguration()
    for (const name of MakerConfiguration.names) {
      const path: string = '.project/' + name + '.json'
      const file: string = resolve(root, path)
      if (!existsSync(file)) throw new AssetError(path, '缺少配置，请运行 maker-ts init')
      const text: string = readFileSync(file, 'utf8')
      const value: object = MakerConfiguration.parse(path, text)
      const schema: object = MakerConfiguration.json.parse(
        JSON.parse(
          readFileSync(
            new URL(
              'templates/game/.maker/schemas/' + name + '.schema.json',
              MakerPackage.locate(),
            ),
            'utf8',
          ),
        ),
      )
      if (MakerConfiguration.schema.validate(schema, value) === false)
        throw new AssetError(path, MakerConfiguration.schema.errorsText())
      config.documents.set(name + '.json', text)
      if (name === 'project') config.readEntries(value)
      if (name === 'resources') config.readGroups(path, value)
    }
    return config
  }
  /**
   * JSON 语法错误。
   * @throws {AssetError}
   */
  private static parse(path: string, text: string): object {
    try {
      return MakerConfiguration.json.parse(JSON.parse(text))
    } catch (error: unknown) {
      throw new AssetError(path, String(error), { cause: error })
    }
  }
  private readEntries(project: object): void {
    const schema: z.ZodType<readonly [string, string][]> = z
      .record(z.string(), z.json())
      .transform(Dict.entries)
      .transform((entries: readonly [string, z.util.JSONType][]): [string, string][] =>
        entries.flatMap((entry: readonly [string, z.util.JSONType]): [string, string][] =>
          Option.fromNullable(entry[1]).mapOr(
            [],
            (value: NonNullable<z.util.JSONType>): [string, string][] =>
              typeof value === 'string' ? [[entry[0], value]] : [],
          ),
        ),
      )
    for (const [key, entry] of schema.parse(project)) {
      if (['entry', 'entry@client', 'entry@server'].includes(key))
        this.entries.set(key, entry.slice(0, -4) + '.ts')
    }
  }
  /**
   * 预加载项必须引用已声明的资源组。
   * @throws {AssetError}
   */
  private readGroups(path: string, value: object): void {
    const schema: z.ZodType<ResourceGroups> = z.object({
      groups: z
        .record(z.string(), z.array(z.string()))
        .transform(Dict.entries)
        .transform(
          (entry: readonly [string, string[]][]): ReadonlyMap<string, string[]> => new Map(entry),
        ),
      preload_groups: z.array(z.string()),
    })
    const config: ResourceGroups = schema.parse(value)
    const groups: ReadonlyMap<string, string[]> = config.groups
    for (const name of config.preload_groups)
      if (!groups.has(name)) throw new AssetError(path, '预加载组不存在 ' + name)
    for (const [name, patterns] of groups) if (name !== 'default') this.patterns.push(...patterns)
  }
}
