import { environment } from './environment.ts'

/**
 * @need implementation: impl-case-run
 */
environment.useMemoryCache()
const { register } = await import('tsx/esm/api')
register()
