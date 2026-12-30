import assert from 'node:assert/strict'
import { enableCompileCache } from 'node:module'
import { tmpdir } from 'node:os'

/**
 * 环境变量仅在此登记。读取按需进行，覆盖只作用于相应子进程。
 * @need implementation: impl-environment-registry
 */
export const environment = Object.freeze({
  /**
   * @need implementation: impl-tool-cache
   */
  configureCache() {
    if (process.permission?.has('fs.write', tmpdir()) === false) {
      process.env.TSX_DISABLE_CACHE = '1'
      return
    }
    enableCompileCache()
  },
  hasProxy() {
    return Boolean(
      process.env.HTTP_PROXY ||
      process.env.HTTPS_PROXY ||
      process.env.http_proxy ||
      process.env.https_proxy,
    )
  },
  windowsDirectory() {
    const directory = process.env.SystemRoot
    assert(directory, '缺少 SystemRoot')
    return directory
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
