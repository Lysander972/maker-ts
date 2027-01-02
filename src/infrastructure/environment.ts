import { CheckedException, Option } from 'static-oop-for-aot'
import { enableCompileCache } from 'node:module'
import { tmpdir } from 'node:os'
import type {} from './tsx.d.ts'

export class MakerEnvironmentError extends CheckedException {
  private readonly detail: string

  public constructor(detail: string) {
    super(detail)
    this.detail = detail
  }

  public override get name(): string {
    return 'MakerEnvironmentError'
  }

  public messageText(): string {
    return this.detail
  }
}

/**
 * 环境变量仅在此登记。读取按需进行，覆盖只作用于相应子进程。
 * @need implementation: impl-environment-registry
 */
export class MakerEnvironment {
  private constructor() {}

  /**
   * @need implementation: impl-tool-cache
   */
  public static configureCache(): void {
    // Node 只在启用权限模型时提供 process.permission。
    if (
      Option.fromUndefined(process.permission).mapOr(
        false,
        (permission: NodeJS.ProcessPermission): boolean => !permission.has('fs.write', tmpdir()),
      )
    ) {
      process.env.TSX_DISABLE_CACHE = '1'
      return
    }
    enableCompileCache()
  }

  public static hasProxy(): boolean {
    const { HTTP_PROXY, HTTPS_PROXY, http_proxy, https_proxy }: NodeJS.ProcessEnv = process.env
    const proxies: readonly Option<string>[] = [
      Option.fromUndefined(HTTP_PROXY),
      Option.fromUndefined(HTTPS_PROXY),
      Option.fromUndefined(http_proxy),
      Option.fromUndefined(https_proxy),
    ]
    return proxies.some((value: Option<string>): boolean =>
      value.mapOr(false, (proxy: string): boolean => proxy.length > 0),
    )
  }

  /**
   * @throws {MakerEnvironmentError}
   */
  public static windowsDirectory(): string {
    const { SystemRoot }: NodeJS.ProcessEnv = process.env
    const directory: Option<string> = Option.fromUndefined(SystemRoot)
    if (directory.isNone() || directory.value.length === 0)
      throw new MakerEnvironmentError('缺少 SystemRoot')
    return directory.value
  }

  /**
   * @need implementation: impl-cli-runtime-workflows
   */
  public static linuxScreenshot(): Readonly<NodeJS.ProcessEnv> {
    return {
      ...process.env,
      LIBGL_ALWAYS_SOFTWARE: '1',
      GALLIUM_DRIVER: 'llvmpipe',
      EGL_PLATFORM: 'surfaceless',
    }
  }

  public static independentTests(): Readonly<NodeJS.ProcessEnv> {
    // Node 启动子进程时省略值为 undefined 的环境变量。
    return { ...process.env, NODE_TEST_CONTEXT: undefined }
  }
}
