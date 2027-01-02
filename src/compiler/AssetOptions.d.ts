export interface ImageSettings {
  readonly quality: number
  readonly format: 'auto' | 'webp' | 'jpeg' | 'png' | 'original'
  readonly enabled: boolean
}

export interface ImageFile extends Partial<ImageSettings> {
  readonly path: string
}

export interface ImageConfig extends ImageSettings {
  readonly files: readonly ImageFile[]
  readonly exclude: readonly string[]
}

export interface PruneConfig {
  readonly enabled: boolean
  readonly keep: readonly string[]
}

export interface AssetOptions {
  readonly prune: PruneConfig
  readonly images: ImageConfig
}
