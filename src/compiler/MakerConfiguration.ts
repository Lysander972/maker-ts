import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import Ajv from 'ajv'
import { Record } from 'effect'
import { z } from 'zod'
import { AssetError } from './AssetConfig.ts'

/**
 * @need implementation: impl-maker-workspace-commands
 * @need implementation: impl-build-artifact-agents
 * @need implementation: impl-cloud-workflow
 */
export class MakerConfiguration {
  public static readonly names: readonly string[] = ['project', 'settings', 'i18n', 'resources']
  public static readonly scripts: string = 'build-artifacts/scripts/'
  public static readonly mainEntry: string = MakerConfiguration.scripts + 'main.lua'
  public static readonly assetDirs: readonly string[] = [
    '../build-artifacts/assets',
    '../build-artifacts/scripts',
  ]
  private readonly changed: Map<string, string> = new Map()
  public static readonly voices: readonly string[] = [
    'doubao-voices.json',
    'audio-voice-mapping.json',
    'elevenlabs-voice-mapping.json',
  ]
  private static readonly schema: Ajv.Ajv = new Ajv({ allErrors: true, jsonPointers: true })
  public readonly documents: Map<string, string> = new Map()
  /**
   * @need implementation: impl-server-entry
   */
  public readonly entries: Map<string, string> = new Map()
  private readonly patterns: string[] = []
  public get keep(): readonly string[] {
    return this.patterns
  }
  private static readonly json: z.ZodType<Record<string, z.util.JSONType>> = z.record(
    z.string(),
    z.json(),
  )
  /** @throws {AssetError} 配置文件不符合随工具交付的 schema。 */
  public constructor(root: string) {
    for (const name of MakerConfiguration.names) {
      const path: string = '.project/' + name + '.json'
      const file: string = resolve(root, path)
      if (!existsSync(file)) throw new AssetError(path, '缺少配置，请运行 maker-ts init')
      const text: string = readFileSync(file, 'utf8')
      const original: Record<string, z.util.JSONType> = MakerConfiguration.parse(path, text)
      const value: Record<string, z.util.JSONType> = MakerConfiguration.align(name, root, original)
      const schema: object = MakerConfiguration.json.parse(
        JSON.parse(
          readFileSync(
            new URL(
              '../../templates/game/.maker/schemas/' + name + '.schema.json',
              import.meta.url,
            ),
            'utf8',
          ),
        ),
      )
      if (MakerConfiguration.schema.validate(schema, value) === false)
        throw new AssetError(path, MakerConfiguration.schema.errorsText())
      const updated: boolean = JSON.stringify(original) !== JSON.stringify(value)
      const contents: string = updated ? JSON.stringify(value, null, 2) + '\n' : text
      if (updated) this.changed.set(file, contents)
      this.documents.set(name + '.json', contents)
      if (name === 'project') this.readEntries(value)
      if (name === 'resources') this.readGroups(path, value)
    }
  }
  /** @throws {AssetError} JSON 语法错误。 */
  private static parse(path: string, text: string): Record<string, z.util.JSONType> {
    try {
      return MakerConfiguration.json.parse(JSON.parse(text))
    } catch (error: unknown) {
      throw new AssetError(path, String(error))
    }
  }
  private readEntries(project: Record<string, z.util.JSONType>): void {
    for (const [key, entry] of Record.toEntries(project)) {
      if (['entry', 'entry@client', 'entry@server'].includes(key) && typeof entry === 'string')
        this.entries.set(key, entry.slice(MakerConfiguration.scripts.length, -4) + '.ts')
    }
  }
  private static align(
    name: string,
    root: string,
    value: Record<string, z.util.JSONType>,
  ): Record<string, z.util.JSONType> {
    if (name === 'project')
      return Record.map(value, (item: z.util.JSONType, key: string): z.util.JSONType =>
        MakerConfiguration.entry(root, key, item),
      )
    if (name !== 'settings') return value
    const parsed: z.ZodSafeParseResult<Record<string, z.util.JSONType>> =
      MakerConfiguration.json.safeParse(value.build)
    if (!parsed.success) return value
    const build: Record<string, z.util.JSONType> = Record.map(
      parsed.data,
      (item: z.util.JSONType, key: string): z.util.JSONType =>
        key.startsWith('asset_dirs@') ? [...MakerConfiguration.assetDirs] : item,
    )
    return { ...value, build: { ...build, asset_dirs: [...MakerConfiguration.assetDirs] } }
  }
  private static entry(root: string, key: string, input: z.util.JSONType): z.util.JSONType {
    if (
      !['entry', 'entry@client', 'entry@server'].includes(key) ||
      typeof input !== 'string' ||
      !input.endsWith('.lua')
    )
      return input
    const prefix: string = MakerConfiguration.scripts
    const script: string = input.startsWith(prefix) ? input.slice(prefix.length) : input
    const parts: string[] = script.split('/')
    if (
      parts.some((part: string): boolean => part.length === 0 || part === '.' || part === '..') ||
      script.includes('\\') ||
      script.includes(':') ||
      parts[0] === 'build-artifacts'
    )
      return input
    // 单入口工程迁回 src/main.ts 后，不再启动已经移除的旧入口。
    if (
      key === 'entry' &&
      !existsSync(resolve(root, 'src', script.slice(0, -4) + '.ts')) &&
      existsSync(resolve(root, 'src/main.ts'))
    )
      return MakerConfiguration.mainEntry
    return prefix + script
  }
  public writeChanges(): void {
    for (const [file, contents] of this.changed) writeFileSync(file, contents)
  }
  /** @throws {AssetError} 预加载项必须引用已声明的资源组。 */
  private readGroups(path: string, value: Record<string, z.util.JSONType>): void {
    const groups: Map<string, string[]> = new Map(
      Record.toEntries(z.record(z.string(), z.array(z.string())).parse(value.groups)),
    )
    for (const name of z.array(z.string()).parse(value.preload_groups))
      if (!groups.has(name)) throw new AssetError(path, '预加载组不存在 ' + name)
    for (const [name, patterns] of groups) if (name !== 'default') this.patterns.push(...patterns)
  }
}
