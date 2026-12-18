import { watch } from 'node:fs'
// @need implementation: impl-cli-runtime-workflows
export async function runDevelopmentWatch(
  projectRoot: string,
  build: { run(args: string[]): Promise<number> },
) {
  async function rebuild() {
    try {
      return await build.run(['build'])
    } catch (error) {
      console.error(error)
      return 1
    }
  }
  const first = await rebuild()
  if (first !== 0) console.error('首次构建失败，继续监视并在源码修改后重试。')
  const watcher = watch(projectRoot, { recursive: true }, (_event, filename) => {
    if (filename === null) return
    const file = filename.toString().replaceAll('\\', '/')
    if (file === 'tsconfig.json' || file.startsWith('src/') || file.startsWith('assets/'))
      scheduleBuild()
  })
  let timer: Parameters<typeof clearTimeout>[0]
  let pending = false
  let running = false
  async function scheduleBuild() {
    pending = true
    clearTimeout(timer)
    timer = setTimeout(async () => {
      if (running) return
      running = true
      while (pending) {
        pending = false
        await rebuild()
      }
      running = false
    }, 120)
  }
  await new Promise<void>((resolve) => {
    function stop() {
      clearTimeout(timer)
      watcher.close()
      resolve()
    }
    process.once('SIGINT', stop)
    process.once('SIGTERM', stop)
  })
}
