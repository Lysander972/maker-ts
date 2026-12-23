import { watch } from 'node:fs'
/**
 * @need implementation: impl-cli-runtime-workflows
 */
export class DevelopmentWatch {
  private timer: Parameters<typeof clearTimeout>[0]
  private pending = false
  private running = false

  private readonly projectRoot: string
  private readonly build: { run(args: string[]): Promise<number> }

  public constructor(projectRoot: string, build: DevelopmentWatch['build']) {
    this.projectRoot = projectRoot
    this.build = build
  }

  private async rebuild(): Promise<number> {
    try {
      return await this.build.run(['build'])
    } catch (error) {
      console.error(error)
      return 1
    }
  }

  private scheduleBuild(): void {
    this.pending = true
    clearTimeout(this.timer)
    this.timer = setTimeout(async () => {
      if (this.running) return
      this.running = true
      while (this.pending) {
        this.pending = false
        await this.rebuild()
      }
      this.running = false
    }, 120)
  }

  public async run(): Promise<void> {
    const first = await this.rebuild()
    if (first !== 0) console.error('首次构建失败，继续监视并在源码修改后重试。')
    const watcher = watch(this.projectRoot, { recursive: true }, (_event, filename) => {
      if (filename === null) return
      const file = filename.toString().replaceAll('\\', '/')
      if (
        file === 'tsconfig.json' ||
        file.startsWith('config/') ||
        file.startsWith('.project/') ||
        file.startsWith('src/') ||
        file.startsWith('assets/')
      )
        this.scheduleBuild()
    })
    await new Promise<void>((resolve) => {
      const stop = (): void => {
        clearTimeout(this.timer)
        watcher.close()
        resolve()
      }
      process.once('SIGINT', stop)
      process.once('SIGTERM', stop)
    })
  }
}
