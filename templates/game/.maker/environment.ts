import { z } from 'zod'

/**
 * 环境变量仅在此登记。读取按需进行，覆盖只作用于相应子进程。
 * @need implementation: impl-environment-registry
 */
export const environment = Object.freeze({
  useMemoryCache() {
    process.env.TSX_DISABLE_CACHE = '1'
  },
  hasNpmToken() {
    return Boolean(process.env.NPM_TOKEN)
  },
  npmCli() {
    return z.string().min(1).parse(process.env.npm_execpath)
  },
  windowsDirectory() {
    return z.string().min(1).parse(process.env.SystemRoot)
  },
  independentTests() {
    const child = { ...process.env }
    delete child.NODE_TEST_CONTEXT
    return Object.freeze(child)
  },
})
