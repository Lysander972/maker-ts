import { Option } from 'static-oop-for-aot'
import { CompilerError } from './BuildOutput.ts'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { z } from 'zod'
import type { AssetOptions, ImageConfig, ImageFile, PruneConfig } from './AssetOptions.d.ts'

export class AssetError extends CompilerError {
  private readonly file: string
  public constructor(file: string, detail: string, options: ErrorOptions = {}) {
    super('AssetError', file + ' ' + detail, options)
    this.file = file
  }
  public get source(): string {
    return this.file
  }
}

/**
 * @need implementation: impl-asset-build
 */
export class AssetConfig {
  private static readonly format: z.ZodType<ImageConfig['format']> = z.enum([
    'auto',
    'webp',
    'jpeg',
    'png',
    'original',
  ])
  private static readonly quality: z.ZodNumber = z.number().int().min(1).max(100)
  private static readonly patterns: z.ZodArray<z.ZodString> = z.array(z.string().min(1))
  private static readonly override: z.ZodType<ImageFile> = z.strictObject({
    path: z.string().min(1),
    quality: AssetConfig.quality.exactOptional(),
    format: AssetConfig.format.exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  private static readonly images: z.ZodType<ImageConfig> = z.strictObject({
    enabled: z.boolean().default(false),
    quality: AssetConfig.quality.default(80),
    format: AssetConfig.format.default('auto'),
    exclude: AssetConfig.patterns.default([]),
    files: z.array(AssetConfig.override).default([]),
  })
  private static readonly prune: z.ZodType<PruneConfig> = z.strictObject({
    enabled: z.boolean().default(false),
    keep: AssetConfig.patterns.default([]),
  })
  private static readonly schema: z.ZodType<Partial<AssetOptions>> = z.strictObject({
    prune: AssetConfig.prune.exactOptional(),
    images: AssetConfig.images.exactOptional(),
  })
  private static readonly project: z.ZodType<AssetOptions> = z.strictObject({
    $schema: z.string().exactOptional(),
    prune: AssetConfig.prune.prefault({}),
    images: AssetConfig.images.prefault({}),
  })
  public static jsonSchema(): object {
    return z.toJSONSchema(AssetConfig.project, { target: 'draft-7', io: 'input' })
  }
  /**
   * @throws {AssetError}
   */
  private static parse<T>(schema: z.ZodType<T>, path: string, options: string): T {
    try {
      return schema.parse(JSON.parse(options))
    } catch (error: unknown) {
      throw new AssetError(path, String(error), { cause: error })
    }
  }
  /**
   * 命令行只替换显式给出的配置节。
   * @throws {AssetError}
   */
  public static load(root: string, options: string): AssetConfig {
    const path: string = '.project/assets.json'
    const file: string = resolve(root, path)
    const project: AssetOptions = AssetConfig.parse(
      AssetConfig.project,
      path,
      existsSync(file) ? readFileSync(file, 'utf8') : '{}',
    )
    const command: Partial<AssetOptions> = AssetConfig.parse(
      AssetConfig.schema,
      '--assets',
      options,
    )
    return new AssetConfig(
      { prune: project.prune, images: project.images, ...command },
      Option.fromUndefined(command.images).isSome() ? '--assets' : path,
    )
  }
  public readonly options: AssetOptions
  public readonly imageSource: string
  private constructor(options: AssetOptions, imageSource: string) {
    this.options = options
    this.imageSource = imageSource
  }
}
