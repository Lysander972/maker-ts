import { existsSync, lstatSync, mkdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { BuildOutput } from './BuildOutput.ts'
import { Option, Record } from 'effect'
import ts from 'typescript'
import { z } from 'zod'
import { AssetConfig, AssetError } from './AssetConfig.ts'

interface MakerDocument {
  readonly name: string
  readonly value: Record<string, z.util.JSONType>
}

/**
 * @need implementation: impl-maker-workspace-commands
 */
export class MakerConfiguration {
  /**
   * @need implementation: impl-server-entry
   */
  public readonly entries: Map<string, string> = new Map()
  public static readonly types: ReadonlyMap<string, string> = new Map([
    ['project', 'ProjectOptions'],
    ['settings', 'SettingsOptions'],
    ['i18n', 'I18nOptions'],
    ['resources', 'ResourcesOptions'],
  ])
  public static readonly voices: readonly string[] = [
    'doubao-voices.json',
    'audio-voice-mapping.json',
    'elevenlabs-voice-mapping.json',
  ]
  private readonly data: MakerDocument[] = []
  private readonly root: string
  private readonly groups: Map<string, string[]> = new Map()
  private readonly resourceOptions: Record<string, z.util.JSONType> = {
    preload_groups: ['default'],
  }
  public get keep(): readonly string[] {
    return Array.from(this.groups.values()).flat()
  }

  /** @throws {AssetError} 配置文件必须是按声明类型检查过的静态常量。 */
  public constructor(root: string) {
    this.root = root
    const config: string = resolve(root, 'config')
    if (
      !existsSync(resolve(config, 'MakerOptions.d.ts')) &&
      !existsSync(resolve(config, 'project.ts'))
    )
      return
    const files: string[] = Array.from(MakerConfiguration.types.keys(), (key: string): string =>
      resolve(config, key + '.ts'),
    )
    const options: ts.CompilerOptions = {
      strict: true,
      exactOptionalPropertyTypes: true,
      types: [],
      skipLibCheck: true,
      lib: ['lib.es5.d.ts'],
      module: ts.ModuleKind.NodeNext,
      allowImportingTsExtensions: true,
      noEmit: true,
    }
    const host: ts.CompilerHost = ts.createCompilerHost(options, true)
    const program: ts.Program = ts.createProgram(files, options, host)
    for (const [name, type] of MakerConfiguration.types) {
      const path: string = 'config/' + name + '.ts'
      const file: string = resolve(root, path)
      const source: Option.Option<ts.SourceFile> = Option.fromUndefinedOr(
        program.getSourceFile(file),
      )
      if (Option.isNone(source))
        throw new AssetError(path, '缺少配置，请在游戏根目录运行 maker-ts init')
      const errors: readonly ts.Diagnostic[] = [
        ...program.getSyntacticDiagnostics(source.value),
        ...program.getSemanticDiagnostics(source.value),
      ]
      if (errors.length > 0) throw new AssetError(path, ts.formatDiagnostics(errors, host))
      const value: z.util.JSONType = AssetConfig.constant(source.value, path, name, type)
      if (typeof value !== 'object' || value === null || Array.isArray(value))
        throw new AssetError(path, '配置须为对象')
      if (name === 'project') this.readEntries(value)
      if (name === 'resources') this.readGroups(value)
      else this.data.push({ name, value })
    }
  }

  private readEntries(value: Record<string, z.util.JSONType>): void {
    const { 'entry@client': client, 'entry@server': server }: Record<string, z.util.JSONType> =
      value
    if (typeof client === 'string') this.entries.set('entry@client', client.slice(0, -4) + '.ts')
    if (typeof server === 'string') this.entries.set('entry@server', server.slice(0, -4) + '.ts')
  }

  /**
   * @external-input-exempt 资源组名称由作者定义，在静态数据入口转换为 Map。
   * @throws {AssetError} 保留默认组供构建生成。
   */
  private loadGroups(input: unknown): void {
    const groups: z.ZodSafeParseResult<Record<string, string[]>> = z
      .record(z.string(), z.array(z.string()))
      .safeParse(input)
    if (!groups.success) throw new AssetError('config/resources.ts', '请填写资源组')
    for (const [name, patterns] of Record.toEntries(groups.data)) {
      if (name === 'default')
        throw new AssetError('config/resources.ts', 'default 由构建自动生成，请使用其他组名')
      this.groups.set(name, patterns)
    }
  }

  /** @throws {AssetError} 预加载项必须引用实际存在的资源组。 */
  private readGroups(value: Record<string, z.util.JSONType>): void {
    const path: string = 'config/resources.ts'
    this.loadGroups(value.groups)
    for (const name of z.array(z.string()).parse(value.preload_groups))
      if (name !== 'default' && !this.groups.has(name))
        throw new AssetError(path, '预加载组不存在 ' + name)
    Object.assign(this.resourceOptions, value)
  }

  /** @throws {AssetError} 初始化目录包含链接。 */
  public initialize(target: string): void {
    for (const folder of ['assets/image', 'assets/sprites', 'assets/video', 'assets/audio'])
      mkdirSync(resolve(this.root, folder), { recursive: true })
    this.write(target)
    mkdirSync(resolve(target, 'scripts'), { recursive: true })
    mkdirSync(resolve(target, 'assets'), { recursive: true })
    if (!existsSync(resolve(target, '.project/resources.json'))) this.resources(target, ['**'])
  }

  /** @throws {AssetError} 配置产物必须位于项目内。 */
  private static destination(target: string, name: string): string {
    const directory: string = resolve(target, '.project')
    const file: string = resolve(directory, name)
    for (const path of [target, directory, file])
      if (existsSync(path) && lstatSync(path).isSymbolicLink())
        throw new AssetError(path, '产物路径不能是链接')
    mkdirSync(directory, { recursive: true })
    return file
  }

  private document(name: string, value: Record<string, z.util.JSONType>): string {
    return (
      JSON.stringify({ $schema: '../schemas/' + name + '.schema.json', ...value }, null, 2) + '\n'
    )
  }
  /**
   * @throws {AssetError} 配置输出路径包含链接。
   * @need implementation: impl-build-output-sync
   */
  public write(target: string): void {
    for (const { name, value } of this.data) {
      const output: string = MakerConfiguration.destination(target, name + '.json')
      BuildOutput.writeChanged(output, Buffer.from(this.document(name, value)))
    }
    for (const name of MakerConfiguration.voices) {
      const source: string = resolve(this.root, '.project', name)
      if (existsSync(source))
        BuildOutput.writeChanged(MakerConfiguration.destination(target, name), readFileSync(source))
    }
  }

  public documents(files: readonly string[]): ReadonlyMap<string, string> {
    const result: Map<string, string> = new Map()
    for (const { name, value } of this.data) result.set(name + '.json', this.document(name, value))
    result.set('resources.json', this.resourceDocument(files))
    return result
  }
  private resourceDocument(files: readonly string[]): string {
    const groups: Record<string, readonly string[]> = {
      default: files,
      ...Object.fromEntries(this.groups),
    }
    return JSON.stringify({ ...this.resourceOptions, groups }, null, 2) + '\n'
  }
  /** @throws {AssetError} 资源清单输出路径包含链接。 */
  public resources(target: string, files: readonly string[]): void {
    const output: string = MakerConfiguration.destination(target, 'resources.json')
    BuildOutput.writeChanged(output, Buffer.from(this.resourceDocument(files)))
  }
}
