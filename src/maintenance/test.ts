import { register } from 'tsx/esm/api'
import { MakerEnvironment } from '../infrastructure/environment.ts'

/**
 * @need implementation: impl-case-run
 * @need implementation: impl-tool-cache
 */
register()
MakerEnvironment.configureCache()
