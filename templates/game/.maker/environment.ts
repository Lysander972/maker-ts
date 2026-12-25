import { z } from 'zod'

/**
 * 环境变量仅在此登记。读取按需进行，覆盖只作用于相应子进程。
 * @need implementation: impl-environment-registry
 */
export const environment = Object.freeze({
  useMemoryCache() {
    process.env.TSX_DISABLE_CACHE = '1'
  },
  hasProxy() {
    return Boolean(
      process.env.HTTP_PROXY ||
      process.env.HTTPS_PROXY ||
      process.env.http_proxy ||
      process.env.https_proxy,
    )
  },
  hasNpmToken() {
    return Boolean(process.env.NPM_TOKEN)
  },
  windowsDirectory() {
    return z.string().min(1).parse(process.env.SystemRoot)
  },
  /**
   * @need implementation: impl-cli-runtime-workflows
   */
  linuxScreenshot() {
    return {
      ...process.env,
      LIBGL_ALWAYS_SOFTWARE: '1',
      GALLIUM_DRIVER: 'llvmpipe',
      EGL_PLATFORM: 'surfaceless',
    }
  },
  independentTests() {
    const child = { ...process.env }
    delete child.NODE_TEST_CONTEXT
    return Object.freeze(child)
  },
})
