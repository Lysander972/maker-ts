import type { LanguageVariant } from './LanguageCatalog.ts'
import { Option } from 'static-oop-for-aot'
import sharp from 'sharp'
import type { Metadata, Sharp } from 'sharp'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { matchesGlob, posix, resolve } from 'node:path'
import { z } from 'zod'
import { AssetConfig, AssetError } from './AssetConfig.ts'
import { BuildOutput } from './BuildOutput.ts'
import type { AssetOptions, ImageFile, ImageSettings } from './AssetOptions.d.ts'
import { AssetDependencies } from './AssetDependencies.ts'

interface ImageRecord {
  readonly source: string
  readonly target: string
  readonly inputHash: string
  readonly outputHash: string
  readonly format: string
  readonly quality: number
  readonly compressed: boolean
}

interface AssetEntry {
  readonly source: string
  readonly target: string
  readonly inputBytes: number
  readonly outputBytes: number
  readonly quality: number
}

export interface AssetReport {
  readonly inputBytes: number
  readonly prunedBytes: number
  readonly compressedBytes: number
  readonly outputBytes: number
  readonly files: readonly AssetEntry[]
}

interface MappingReport {
  readonly files: readonly AssetMapping[]
}
interface AssetMapping {
  readonly source: string
  readonly target: string
}

/**
 * @need implementation: impl-asset-build
 * @need implementation: impl-cloud-workflow
 */
export class AssetBuild {
  private readonly config: AssetOptions
  private readonly dependencies: AssetDependencies
  private readonly overrides: Map<string, ImageFile> = new Map()
  /**
   * @need implementation: impl-typed-i18n
   */
  public readonly variants: Map<string, string> = new Map()
  private readonly mappings: LanguageVariant[] = []
  private readonly variantsOnly: Set<string> = new Set()
  public files(): [string, string][] {
    const files: [string, string][] = []
    for (const [source, target] of this.targets)
      if (!this.variantsOnly.has(source)) files.push([source, target])
    for (const [target, source] of this.variants)
      if (
        !Option.fromUndefined(this.targets.get(source)).mapOr(
          false,
          (name: string): boolean => name === target,
        )
      )
        files.push([source, target])
    return files
  }
  private readonly targets: Map<string, string> = new Map()
  private readonly encodings: Map<string, ImageSettings> = new Map()
  private readonly encoded: Map<string, string> = new Map()
  public readonly buffers: Map<string, Buffer> = new Map()
  private readonly imageLock: string
  private readonly builtAssets: string
  private readonly imagesBuilt: ImageRecord[] = []
  private readonly previous: Map<string, ImageRecord> = new Map()
  private readonly cache: string
  private readonly report: string
  private readonly directory: string
  private readonly paths: readonly string[]
  private static readonly mapping: z.ZodType<AssetMapping> = z.object({
    source: z.string(),
    target: z.string(),
  })
  private static readonly images: ReadonlySet<string> = new Set(['.png', '.jpg', '.jpeg', '.webp'])

  /**
   * 单文件选项必须指向一个存在的图片。
   * @throws {AssetError}
   */
  public static create(
    root: string,
    paths: readonly string[],
    keep: readonly string[],
    config: AssetOptions = AssetConfig.read(root),
  ): AssetBuild {
    const build: AssetBuild = new AssetBuild(root, paths, keep, config)
    build.checkImages()
    return build
  }
  private constructor(
    root: string,
    paths: readonly string[],
    keep: readonly string[],
    config: AssetOptions,
  ) {
    this.paths = paths
    this.config = { ...config, prune: { ...config.prune, keep: [...config.prune.keep, ...keep] } }
    this.directory = resolve(root, 'assets')
    this.imageLock = resolve(root, 'config/image-lock.json')
    this.builtAssets = resolve(root, 'built-assets')
    this.cache = resolve(root, '_build/asset-cache')
    this.report = resolve(root, '_build/asset-report.json')
    this.dependencies = new AssetDependencies(this.directory, paths)
  }
  /**
   * @throws {AssetError}
   */
  private checkImages(): void {
    for (const item of this.config.images.files) {
      if (
        !this.paths.includes(item.path) ||
        !AssetBuild.images.has(posix.extname(item.path).toLowerCase())
      )
        throw new AssetError(AssetConfig.file, '未找到可配置的图片 ' + item.path)
      if (this.overrides.has(item.path))
        throw new AssetError(AssetConfig.file, '重复的图片配置 ' + item.path)
      this.overrides.set(item.path, item)
    }
  }
  /**
   * 依赖文件解析失败。
   * @throws {AssetError}
   */
  public plan(
    roots: Iterable<string>,
    variants: readonly LanguageVariant[] = [],
    codes: readonly string[] = [],
  ): void {
    this.planVariants(new Set(roots), variants, codes)
    this.planTargets()
    this.resolveVariants()
  }
  /** @throws {AssetError} */
  private planVariants(
    ordinary: ReadonlySet<string>,
    variants: readonly LanguageVariant[],
    codes: readonly string[],
  ): void {
    const mappings: LanguageVariant[] = [...variants]
    mappings.push(...this.nativeVariants(codes))
    this.dependencies.collect(ordinary, this.config)
    for (const item of mappings) {
      if (!this.dependencies.retained.has(item.base)) continue
      const ext: string = posix.extname(item.base)
      const target: string =
        item.base.slice(0, item.base.length - ext.length) + '@' + item.code + ext
      const previous: Option<string> = Option.fromUndefined(this.variants.get(target))
      if (previous.isSome() && previous.value !== item.source)
        throw new AssetError(target, '语言资源冲突 ' + previous.value + ' ' + item.source)
      this.variants.set(target, item.source)
      this.mappings.push(item)
      if (
        item.source !== target &&
        !ordinary.has(item.source) &&
        !this.dependencies.fixed.has(item.source)
      )
        this.variantsOnly.add(item.source)
    }
    if (this.variants.size > 0) this.dependencies.collect(this.variants.values(), this.config)
    for (const file of this.dependencies.fixed) this.variantsOnly.delete(file)
  }
  // Maker 按默认资源的实际扩展名寻找变体。组内有图片无法转码时，整组保留原格式。
  private resolveVariants(): void {
    if (this.mappings.length === 0) return
    this.alignFormats()
    for (let i: number = this.imagesBuilt.length - 1; i >= 0; i -= 1) {
      const image: Option<ImageRecord> = Option.fromUndefined(this.imagesBuilt[i])
      if (image.isSome() && image.value.target !== this.target(image.value.source))
        this.imagesBuilt.splice(i, 1)
    }
    this.variants.clear()
    for (const item of this.mappings) {
      const base: string = this.target(item.base)
      const ext: string = posix.extname(base)
      this.variants.set(
        base.slice(0, base.length - ext.length) + '@' + item.code + ext,
        item.source,
      )
    }
  }
  private alignFormats(): void {
    let changed: boolean = true
    while (changed) {
      changed = false
      for (const item of this.mappings) {
        if (posix.extname(this.target(item.source)) === posix.extname(this.target(item.base)))
          continue
        for (const path of [item.source, item.base]) {
          if (this.target(path) === path) continue
          changed = true
          this.targets.set(path, path)
          this.encodings.delete(path)
          this.buffers.delete(path)
          this.encoded.delete(path)
        }
      }
    }
  }
  private nativeVariants(codes: readonly string[]): LanguageVariant[] {
    const mappings: LanguageVariant[] = []
    if (codes.length === 0) return mappings
    const members: Set<string> = new Set(this.paths)
    for (const base of this.paths) {
      const ext: string = posix.extname(base)
      for (const code of codes) {
        const source: string = base.slice(0, base.length - ext.length) + '@' + code + ext
        if (members.has(source)) mappings.push({ base, source, code })
      }
    }
    return mappings
  }
  private planTargets(): void {
    for (const file of this.dependencies.retained) {
      this.targets.set(file, file)
      if (!this.config.images.enabled || this.dependencies.fixed.has(file)) continue
      const ext: string = posix.extname(file)
      if (!AssetBuild.images.has(ext.toLowerCase())) continue
      const override: Option<ImageFile> = Option.fromUndefined(this.overrides.get(file))
      const settings: ImageSettings = override.isSome()
        ? { ...this.config.images, ...override.value }
        : { ...this.config.images }
      if (
        !settings.enabled ||
        this.config.images.exclude.some((pattern: string): boolean => matchesGlob(file, pattern))
      )
        continue
      this.encodings.set(file, settings)
      if (settings.format === 'jpeg') this.targets.set(file, file.slice(0, -ext.length) + '.jpg')
      else if (settings.format !== 'original')
        this.targets.set(file, file.slice(0, -ext.length) + '.' + settings.format)
    }
  }
  public kept(path: string): boolean {
    return this.config.prune.keep.some((pattern: string): boolean => matchesGlob(path, pattern))
  }
  public get outputs(): ReadonlyMap<string, string> {
    return this.targets
  }
  /** @fallback 单独编译或导回页面时尚未规划转换，使用作者路径。 */
  public target(file: string): string {
    return Option.fromUndefined(this.targets.get(file)).getOr(file)
  }
  /** @fallback 没有更小的编码结果时直接复制原文件。 */
  public input(file: string): string {
    return Option.fromUndefined(this.encoded.get(file)).match({
      Some: (path: string): string => path,
      None: (): string => resolve(this.directory, file),
    })
  }
  public originalPaths(): ReadonlyMap<string, string> {
    const result: Map<string, string> = new Map()
    if (!existsSync(this.report)) return result
    const data: z.ZodType<MappingReport> = z.object({ files: z.array(AssetBuild.mapping) })
    for (const item of data.parse(JSON.parse(readFileSync(this.report, 'utf8'))).files)
      if (item.target.length > 0) result.set(item.target, item.source)
    return result
  }
  /**
   * 独立日志查询复用上次构建实际选用的图片路径，避免重新编码。
   * @need implementation: impl-typescript-lua-translation
   */
  public useBuiltPaths(): void {
    for (const [target, source] of this.originalPaths())
      if (!this.variants.has(target)) this.targets.set(source, target)
  }
  private static async compress(image: Sharp, suffix: string, quality: number): Promise<Buffer> {
    if (suffix === '.png') image.png({ palette: true, quality })
    else if (suffix === '.webp') image.webp({ quality })
    else image.jpeg({ quality })
    return image.toBuffer()
  }
  private static digest(bytes: Buffer): string {
    return createHash('sha256').update(bytes).digest('hex')
  }
  private reuse(file: string, settings: ImageSettings, inputHash: string): boolean {
    const record: Option<ImageRecord> = Option.fromUndefined(this.previous.get(file))
    if (record.isNone()) return false
    const found: ImageRecord = record.value
    const target: string = found.compressed ? this.target(file) : file
    if (
      found.inputHash !== inputHash ||
      found.format !== settings.format ||
      found.quality !== settings.quality ||
      found.target !== target
    )
      return false
    const path: string = resolve(this.builtAssets, target)
    if (!existsSync(path) || AssetBuild.digest(readFileSync(path)) !== found.outputHash)
      return false
    this.targets.set(file, target)
    if (found.compressed) this.encoded.set(file, path)
    this.imagesBuilt.push(found)
    return true
  }
  private async encodeFile(file: string, settings: ImageSettings, persist: boolean): Promise<void> {
    const original: Buffer = readFileSync(resolve(this.directory, file))
    const inputHash: string = AssetBuild.digest(original)
    if (this.reuse(file, settings, inputHash)) return
    await this.encodeImage(file, settings, persist, original)
    if (persist)
      this.imagesBuilt.push({
        source: file,
        target: this.target(file),
        inputHash,
        outputHash: AssetBuild.digest(readFileSync(this.input(file))),
        format: settings.format,
        quality: settings.quality,
        compressed: this.encoded.has(file),
      })
  }
  private async encodeImage(
    file: string,
    settings: ImageSettings,
    persist: boolean,
    original: Buffer,
  ): Promise<void> {
    const target: string = this.target(file)
    const suffix: string = posix.extname(target).toLowerCase()
    const key: string = createHash('sha256')
      .update(JSON.stringify([sharp.versions, suffix, settings.quality]))
      .update(original)
      .digest('hex')
    const output: string = resolve(this.cache, key + suffix)
    if (!existsSync(output)) {
      const image: Sharp = sharp(original).autoOrient()
      const metadata: Metadata = await image.metadata()
      if (
        (settings.format === 'jpeg' && metadata.hasAlpha) ||
        Option.fromUndefined(metadata.pages).mapOr(false, (pages: number): boolean => pages > 1)
      ) {
        this.targets.set(file, file)
        return
      }
      const bytes: Buffer = await AssetBuild.compress(image, suffix, settings.quality)
      if (!persist) {
        if (bytes.length < original.length) this.buffers.set(file, bytes)
        else this.targets.set(file, file)
        return
      }
      writeFileSync(output, bytes)
    }
    if (statSync(output).size < original.length) this.encoded.set(file, output)
    else this.targets.set(file, file)
  }
  /**
   * 编码错误标明源图，避免写入不完整的构建结果。
   * @throws {AssetError}
   */
  public async encode(persist: boolean = true): Promise<void> {
    if (this.encodings.size === 0) return
    if (existsSync(this.imageLock)) {
      const records: ImageRecord[] = z
        .array(
          z.object({
            source: z.string(),
            target: z.string(),
            inputHash: z.string(),
            outputHash: z.string(),
            format: z.string(),
            quality: z.number(),
            compressed: z.boolean(),
          }),
        )
        .parse(JSON.parse(readFileSync(this.imageLock, 'utf8')))
      for (const item of records) this.previous.set(item.source, item)
    }
    if (persist) mkdirSync(this.cache, { recursive: true })
    for (const [file, settings] of this.encodings) {
      try {
        await this.encodeFile(file, settings, persist)
      } catch (error: unknown) {
        if (error instanceof Error) throw new AssetError(file, error.message, { cause: error })
        else {
          throw error
        }
      }
    }
    this.resolveVariants()
  }
  /** @fallback 已裁剪的文件没有输出路径，以空串记录。 */
  public summarize(): AssetReport {
    if (this.imagesBuilt.length > 0 || existsSync(this.imageLock)) {
      this.imagesBuilt.sort((a: ImageRecord, b: ImageRecord): number =>
        a.source < b.source ? -1 : a.source > b.source ? 1 : 0,
      )
      BuildOutput.writeChanged(
        this.imageLock,
        Buffer.from(JSON.stringify(this.imagesBuilt, null, 2) + '\n'),
      )
    }
    const files: AssetEntry[] = []
    let inputBytes: number = 0
    let prunedBytes: number = 0
    let outputBytes: number = 0
    for (const source of this.paths) {
      const before: number = statSync(resolve(this.directory, source)).size
      const target: string = this.variantsOnly.has(source)
        ? ''
        : Option.fromUndefined(this.targets.get(source)).getOr('')
      const after: number = target.length === 0 ? 0 : statSync(this.input(source)).size
      inputBytes += before
      if (target.length === 0) prunedBytes += before
      outputBytes += after
      let quality: number = 0
      if (this.encoded.has(source)) {
        const settings: Option<ImageSettings> = Option.fromUndefined(this.encodings.get(source))
        assert.ok(settings.isSome())
        quality = settings.value.quality
      }
      files.push({ source, target, inputBytes: before, outputBytes: after, quality })
    }
    const uncounted: Set<string> = new Set(this.variantsOnly)
    for (const [target, source] of this.variants) {
      if (target === this.target(source)) continue
      const after: number = statSync(this.input(source)).size
      const before: number = uncounted.delete(source)
        ? statSync(resolve(this.directory, source)).size
        : 0
      prunedBytes -= before
      outputBytes += after
      files.push({ source, target, inputBytes: before, outputBytes: after, quality: 0 })
    }
    const compressedBytes: number = inputBytes - prunedBytes - outputBytes
    const report: AssetReport = { inputBytes, prunedBytes, compressedBytes, outputBytes, files }
    if (
      files.some((item: AssetEntry): boolean => item.quality > 0 && item.target.endsWith('.webp'))
    )
      console.warn(
        'WebP 已输出。Maker Runtime 1.43.0 实测无法以 Texture2D 加载 WebP，供该运行时加载的图片请选 original。',
      )
    BuildOutput.writeChanged(this.report, Buffer.from(JSON.stringify(report, null, 2) + '\n'))
    return report
  }
}
