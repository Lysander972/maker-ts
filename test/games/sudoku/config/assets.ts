import type { AssetOptions } from '../../../../src/compiler/AssetOptions.d.ts'

// 相对 assets/ 填写路径。keep 和 exclude 支持 glob，files 按单文件覆盖。
export const assetConfig: AssetOptions = {
  prune: { enabled: false, keep: [] },
  images: {
    enabled: false,
    format: 'original',
    quality: 80,
    exclude: [],
    files: [],
  },
}
