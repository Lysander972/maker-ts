import { environment } from './environment.ts'

/**
 * @need implementation: impl-case-run
 * @need implementation: impl-tool-cache
 */
environment.configureCache()
const { register } = await import('tsx/esm/api')
register()
