import { CompilerError } from './BuildOutput.ts'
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
  private constructor() {}
  private static readonly format: z.ZodType<ImageConfig['format']> = z.enum([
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
    format: AssetConfig.format.default('original'),
    exclude: AssetConfig.patterns.default([]),
    files: z.array(AssetConfig.override).default([]),
  })
  private static readonly prune: z.ZodType<PruneConfig> = z.strictObject({
    enabled: z.boolean().default(false),
    keep: AssetConfig.patterns.default([]),
  })
  private static readonly schema: z.ZodType<AssetOptions> = z.strictObject({
    prune: AssetConfig.prune.prefault({}),
    images: AssetConfig.images.prefault({}),
  })
  /**
   * @throws {AssetError}
   */
  public static parse(options: string): AssetOptions {
    try {
      return AssetConfig.schema.parse(JSON.parse(options))
    } catch (error: unknown) {
      throw new AssetError('--assets', String(error), { cause: error })
    }
  }
}
