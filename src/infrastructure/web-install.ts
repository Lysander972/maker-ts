import { existsSync, readFileSync, unlinkSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import {
  type Dispatcher,
  EnvHttpProxyAgent,
  getGlobalDispatcher,
  setGlobalDispatcher,
} from 'undici'
import { MakerEnvironment } from '#maker-environment'
import { z } from 'zod'

class WebInstallBusyError extends Error {
  private readonly label: string = 'WebInstallBusyError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}
interface WebInstallLock {
  readonly pid: number
}

/**
 * @need implementation: impl-cloud-workflow
 */
export class WebRuntimeInstall {
  private constructor() {}

  private static readonly lock: z.ZodType<WebInstallLock> = z.object({
    pid: z.number().int().positive(),
  })

  public static async run<T>(
    file: string,
    action: () => Promise<T>,
    claim: (file: string, busy: () => Error) => Promise<() => Promise<void>>,
    presence: (pid: number) => string,
  ): Promise<T> {
    mkdirSync(dirname(file), { recursive: true })
    const busy = (): Error => new WebInstallBusyError('Web 引擎安装正在进行，锁文件 ' + file)
    const release: () => Promise<void> = await claim(file, busy)
    try {
      if (existsSync(file)) {
        const previous: WebInstallLock = WebRuntimeInstall.lock.parse(
          JSON.parse(readFileSync(file, 'utf8')),
        )
        if (presence(previous.pid) !== 'missing') throw busy()
        unlinkSync(file)
      }
      const owner: string = JSON.stringify({
        pid: process.pid,
        created_at: new Date().toISOString(),
      })
      writeFileSync(file, owner, { flag: 'wx', mode: 0o600 })
      try {
        if (!MakerEnvironment.hasProxy()) return await action()
        const original: Dispatcher = getGlobalDispatcher()
        const proxy: EnvHttpProxyAgent = new EnvHttpProxyAgent()
        setGlobalDispatcher(proxy)
        try {
          return await action()
        } finally {
          setGlobalDispatcher(original)
          await proxy.close()
        }
      } finally {
        if (existsSync(file) && readFileSync(file, 'utf8') === owner) unlinkSync(file)
      }
    } finally {
      await release()
    }
  }
}
