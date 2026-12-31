import { CheckedException, Option } from 'static-oop-for-aot'
import { enableCompileCache } from 'node:module'
import { tmpdir } from 'node:os'

interface LinuxScreenshotEnvironment {
  readonly LIBGL_ALWAYS_SOFTWARE: string
  readonly GALLIUM_DRIVER: string
  readonly EGL_PLATFORM: string
}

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
    const permission: Option<NodeJS.ProcessPermission> = Option.fromUndefined(process.permission)
    if (permission.isSome() && permission.get().has('fs.write', tmpdir()) === false) {
      process.env.TSX_DISABLE_CACHE = '1'
      return
    }
    enableCompileCache()
  }

  public static hasProxy(): boolean {
    return (
      MakerEnvironment.filled(Option.fromUndefined(process.env.HTTP_PROXY)) ||
      MakerEnvironment.filled(Option.fromUndefined(process.env.HTTPS_PROXY)) ||
      MakerEnvironment.filled(Option.fromUndefined(process.env.http_proxy)) ||
      MakerEnvironment.filled(Option.fromUndefined(process.env.https_proxy))
    )
  }

  /**
   * @throws {MakerEnvironmentError}
   */
  public static windowsDirectory(): string {
    const directory: Option<string> = Option.fromUndefined(process.env.SystemRoot)
    if (directory.isNone()) throw new MakerEnvironmentError('缺少 SystemRoot')
    return directory.get()
  }

  /**
   * @need implementation: impl-cli-runtime-workflows
   */
  public static linuxScreenshot(): NodeJS.ProcessEnv {
    const extra: LinuxScreenshotEnvironment = {
      LIBGL_ALWAYS_SOFTWARE: '1',
      GALLIUM_DRIVER: 'llvmpipe',
      EGL_PLATFORM: 'surfaceless',
    }
    return {
      ...process.env,
      LIBGL_ALWAYS_SOFTWARE: extra.LIBGL_ALWAYS_SOFTWARE,
      GALLIUM_DRIVER: extra.GALLIUM_DRIVER,
      EGL_PLATFORM: extra.EGL_PLATFORM,
    }
  }

  public static independentTests(): NodeJS.ProcessEnv {
    const next: NodeJS.ProcessEnv = {}
    for (const entry of Object.entries(process.env)) {
      const value: Option<string> = Option.fromUndefined(entry[1])
      if (entry[0] !== 'NODE_TEST_CONTEXT' && value.isSome()) next[entry[0]] = value.get()
    }
    return next
  }

  private static filled(value: Option<string>): boolean {
    return value.isSome() && value.get().length > 0
  }
}
