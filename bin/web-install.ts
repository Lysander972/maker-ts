import { existsSync, readFileSync, unlinkSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { EnvHttpProxyAgent, getGlobalDispatcher, setGlobalDispatcher } from 'undici'
import { environment } from '../templates/game/.maker/environment.ts'

/**
 * @need implementation: impl-cloud-workflow
 */
export async function webInstall<T>(
  file: string,
  action: () => Promise<T>,
  claim: (file: string, busy: () => Error) => Promise<() => Promise<void>>,
  presence: (pid: number) => string,
) {
  mkdirSync(dirname(file), { recursive: true })
  const busy = () => new Error('Web 引擎安装正在进行，锁文件 ' + file)
  const release = await claim(file, busy)
  try {
    if (existsSync(file)) {
      const previous = JSON.parse(readFileSync(file, 'utf8'))
      if (presence(previous.pid) !== 'missing') throw busy()
      unlinkSync(file)
    }
    const owner = JSON.stringify({ pid: process.pid, created_at: new Date().toISOString() })
    writeFileSync(file, owner, { flag: 'wx', mode: 0o600 })
    try {
      if (!environment.hasProxy()) return await action()
      const original = getGlobalDispatcher()
      const proxy = new EnvHttpProxyAgent()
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
