import type { ResourcesOptions } from './MakerOptions.d.ts'

// default 由构建清单生成。这里添加其他资源组和需要预加载的组名。
export const resources: ResourcesOptions = { groups: {}, preload_groups: ['default'] }
