import { z } from 'zod'

// @need implementation: impl-environment-registry
// 环境变量仅在此登记。读取按需进行，覆盖只作用于相应子进程。
export const environment = Object.freeze({
  windowsDirectory() {
    return z.string().min(1).parse(process.env.SystemRoot)
  },
  makerInit() {
    return Object.freeze({ ...process.env, CI: '1', BROWSER: 'none' })
  },
  independentTests() {
    const child = { ...process.env }
    delete child.NODE_TEST_CONTEXT
    return Object.freeze(child)
  },
})
