import manifest from '../package.json' with { type: 'json' }

/**
 * Node ESM 提供发行包位置和版本，供源码、npm 分块和 Bun 内嵌资源共用。
 * @need implementation: impl-bun-aot
 * @need implementation: impl-npm-publish
 */
export const packageRoot: URL = new URL('../', import.meta.url)
export const packageVersion: string = manifest.version
