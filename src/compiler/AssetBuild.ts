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
  readonly images: readonly ImageRecord[]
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
  public readonly originals: Set<string> = new Set()
  private readonly targets: Map<string, string> = new Map()
  private readonly encodings: Map<string, ImageSettings> = new Map()
  private readonly encoded: Map<string, string> = new Map()
  public readonly buffers: Map<string, Buffer> = new Map()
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
  private static readonly images: ReadonlySet<string> = new Set([
    '.png',
    '.jpg',
    '.jpeg',
    '.webp',
    '.svg',
  ])

  /**
   * 单文件选项必须指向一个存在的图片。
   * @throws {AssetError}
   */
  public static create(
    root: string,
    paths: readonly string[],
    keep: readonly string[],
    options: string,
  ): AssetBuild {
    const config: AssetConfig = AssetConfig.load(root, options)
    const build: AssetBuild = new AssetBuild(root, paths, keep, config.options)
    build.checkImages(config.imageSource)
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
    this.builtAssets = resolve(root, 'built-assets')
    this.cache = resolve(root, '_build/asset-cache')
    this.report = resolve(root, '_build/asset-report.json')
    this.dependencies = new AssetDependencies(this.directory, paths)
  }
  /**
   * @throws {AssetError}
   */
  private checkImages(source: string): void {
    for (const item of this.config.images.files) {
      if (
        !this.paths.includes(item.path) ||
        !AssetBuild.images.has(posix.extname(item.path).toLowerCase())
      )
        throw new AssetError(source, '未找到可配置的图片 ' + item.path)
      if (this.overrides.has(item.path)) throw new AssetError(source, '重复的图片配置 ' + item.path)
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
    textures: ReadonlySet<string> = new Set(),
    originals: ReadonlySet<string> = new Set(),
  ): void {
    const transform: boolean =
      this.overrides.size > 0 ||
      Array.from(textures).some((file: string): boolean =>
        ['.svg', '.webp'].includes(posix.extname(file).toLowerCase()),
      )
    this.planVariants(new Set(roots), variants, codes, transform)
    this.planTargets(textures, originals)
    this.resolveVariants()
  }
  /** @throws {AssetError} */
  private planVariants(
    ordinary: ReadonlySet<string>,
    variants: readonly LanguageVariant[],
    codes: readonly string[],
    transform: boolean,
  ): void {
    const mappings: LanguageVariant[] = [...variants]
    mappings.push(...this.nativeVariants(codes))
    this.dependencies.collect(ordinary, this.config, transform)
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
    if (this.variants.size > 0)
      this.dependencies.collect(this.variants.values(), this.config, transform)
    for (const file of this.dependencies.fixed) this.variantsOnly.delete(file)
  }
  /** @throws {AssetError} */
  private resolveVariants(): void {
    this.variants.clear()
    for (const item of this.mappings) {
      const base: string = this.target(item.base)
      const ext: string = posix.extname(base)
      if (posix.extname(this.target(item.source)) !== ext)
        throw new AssetError(item.source, '语言变体与默认资源的目标格式不一致 ' + base)
      const target: string = base.slice(0, -ext.length) + '@' + item.code + ext
      const previous: Option<string> = Option.fromUndefined(this.variants.get(target))
      if (previous.isSome() && previous.value !== item.source)
        throw new AssetError(target, '语言资源冲突 ' + previous.value + ' ' + item.source)
      this.variants.set(target, item.source)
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
  private planTargets(textures: ReadonlySet<string>, originals: ReadonlySet<string>): void {
    const uses: Set<string> = new Set(textures)
    for (const item of this.mappings) if (uses.has(item.base)) uses.add(item.source)
    for (const file of this.dependencies.retained) {
      this.targets.set(file, file)
      const ext: string = posix.extname(file).toLowerCase()
      if (!AssetBuild.images.has(ext)) continue
      if (this.config.images.exclude.some((pattern: string): boolean => matchesGlob(file, pattern)))
        continue
      const texture: boolean = uses.has(file) && (ext === '.svg' || ext === '.webp')
      const fixed: boolean = this.dependencies.fixed.has(file) || originals.has(file)
      if (fixed && !texture) continue
      this.planImage(file, ext, texture)
      if (fixed && this.target(file) !== file) this.originals.add(file)
    }
  }
  private planImage(file: string, ext: string, texture: boolean): void {
    const images: ImageSettings = this.config.images
    const override: Option<ImageFile> = Option.fromUndefined(this.overrides.get(file))
    const settings: ImageSettings = override.isSome() ? { ...images, ...override.value } : images
    // Texture2D 不支持 SVG、WebP。必需的转换独立于可选的同格式压缩。
    if (texture && (!settings.enabled || settings.format === 'auto')) {
      this.encodings.set(file, { ...settings, format: 'auto' })
      this.targets.set(file, file.slice(0, -ext.length) + '.png')
      return
    }
    if (!settings.enabled) return
    if (settings.format === 'auto' || settings.format === 'original') {
      if (ext === '.svg') return
    } else {
      const suffix: string = settings.format === 'jpeg' ? '.jpg' : '.' + settings.format
      this.targets.set(file, file.slice(0, -ext.length) + suffix)
    }
    this.encodings.set(file, settings)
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
  /** @fallback 未转码的资源和未缩小的同格式图片直接使用源文件。 */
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
      if (!this.variants.has(target) && !this.originals.has(source))
        this.targets.set(source, target)
  }
  /** @throws {AssetError} */
  private static async decode(
    file: string,
    original: Buffer,
    target: string,
  ): Promise<Option<Sharp>> {
    let image: Sharp
    let metadata: Metadata
    try {
      image = sharp(original).autoOrient()
      metadata = await image.metadata()
    } catch (error: unknown) {
      if (error instanceof Error) throw new AssetError(file, error.message, { cause: error })
      else {
        throw error
      }
    }
    if (posix.extname(target) === '.jpg' && metadata.hasAlpha)
      throw new AssetError(file, 'JPEG 无法保留透明通道，请使用 PNG')
    if (Option.fromUndefined(metadata.pages).mapOr(false, (pages: number): boolean => pages > 1)) {
      if (file !== target) throw new AssetError(file, '多帧图片无法转换为单帧图片 ' + target)
      return Option.None()
    }
    return Option.Some(image)
  }
  /** @throws {AssetError} */
  private static async render(
    file: string,
    image: Sharp,
    suffix: string,
    quality: number,
    lossless: boolean,
  ): Promise<Buffer> {
    try {
      if (suffix === '.png') image.png(lossless ? {} : { palette: true, quality })
      else if (suffix === '.webp') image.webp({ quality })
      else image.jpeg({ quality })
      return await image.toBuffer()
    } catch (error: unknown) {
      if (error instanceof Error) throw new AssetError(file, error.message, { cause: error })
      else {
        throw error
      }
    }
  }
  private static digest(bytes: Buffer): string {
    return createHash('sha256').update(bytes).digest('hex')
  }
  private reuse(file: string, settings: ImageSettings, inputHash: string): boolean {
    const record: Option<ImageRecord> = Option.fromUndefined(this.previous.get(file))
    if (record.isNone()) return false
    const found: ImageRecord = record.value
    const target: string = this.target(file)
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
    if (found.compressed) this.encoded.set(file, path)
    this.imagesBuilt.push(found)
    return true
  }
  /** @throws {AssetError} */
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
  /** @throws {AssetError} */
  private async encodeImage(
    file: string,
    settings: ImageSettings,
    persist: boolean,
    original: Buffer,
  ): Promise<void> {
    const target: string = this.target(file)
    const suffix: string = posix.extname(target).toLowerCase()
    const convert: boolean = target !== file
    const lossless: boolean = convert && suffix === '.png' && settings.format === 'auto'
    const key: string = createHash('sha256')
      .update(JSON.stringify([sharp.versions, suffix, settings.quality, lossless]))
      .update(original)
      .digest('hex')
    const output: string = resolve(this.cache, key + suffix)
    if (existsSync(output)) {
      if (convert || statSync(output).size < original.length) this.encoded.set(file, output)
      return
    }
    const image: Option<Sharp> = await AssetBuild.decode(file, original, target)
    if (image.isNone()) return
    const bytes: Buffer = await AssetBuild.render(
      file,
      image.value,
      suffix,
      settings.quality,
      lossless,
    )
    if (!persist) {
      if (convert || bytes.length < original.length) this.buffers.set(file, bytes)
      return
    }
    writeFileSync(output, bytes)
    if (convert || bytes.length < original.length) this.encoded.set(file, output)
  }
  /**
   * 编码错误标明源图，避免写入不完整的构建结果。
   * @throws {AssetError}
   */
  public async encode(persist: boolean = true): Promise<void> {
    if (this.encodings.size === 0) return
    if (existsSync(this.report)) {
      const records: ImageRecord[] = z
        .object({
          images: z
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
            .default([]),
        })
        .parse(JSON.parse(readFileSync(this.report, 'utf8'))).images
      for (const item of records) this.previous.set(item.source, item)
    }
    if (persist) mkdirSync(this.cache, { recursive: true })
    for (const [file, settings] of this.encodings) await this.encodeFile(file, settings, persist)
  }
  private quality(source: string): number {
    if (!this.encoded.has(source)) return 0
    const settings: Option<ImageSettings> = Option.fromUndefined(this.encodings.get(source))
    assert.ok(settings.isSome())
    return settings.value.quality
  }
  /** @fallback 已裁剪的文件没有输出路径，以空串记录。 */
  public summarize(): AssetReport {
    this.imagesBuilt.sort((a: ImageRecord, b: ImageRecord): number =>
      a.source < b.source ? -1 : a.source > b.source ? 1 : 0,
    )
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
      const quality: number = this.quality(source)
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
    for (const source of this.originals) {
      const size: number = statSync(resolve(this.directory, source)).size
      outputBytes += size
      files.push({ source, target: source, inputBytes: 0, outputBytes: size, quality: 0 })
    }
    const compressedBytes: number = inputBytes - prunedBytes - outputBytes
    const report: AssetReport = {
      inputBytes,
      prunedBytes,
      compressedBytes,
      outputBytes,
      files,
      images: this.imagesBuilt,
    }
    if (
      files.some((item: AssetEntry): boolean => item.quality > 0 && item.target.endsWith('.webp'))
    )
      console.warn('WebP 已输出。Texture2D 需要 PNG 或 JPEG，纹理请使用 auto。')
    BuildOutput.writeChanged(this.report, Buffer.from(JSON.stringify(report, null, 2) + '\n'))
    return report
  }
}
