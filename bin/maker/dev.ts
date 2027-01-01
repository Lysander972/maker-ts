import { Option } from 'static-oop-for-aot'
import { watch, type FSWatcher, type WatchEventType, type WatchListener } from 'node:fs'
interface DevelopmentBuild {
  run(args: readonly string[]): Promise<number>
}
/**
 * @need implementation: impl-cli-runtime-workflows
 */
export class DevelopmentWatch {
  private timer: Option<NodeJS.Timeout> = Option.None()
  private pending: boolean = false
  private running: boolean = false

  private readonly projectRoot: string
  private readonly build: DevelopmentBuild

  public constructor(projectRoot: string, build: DevelopmentWatch['build']) {
    this.projectRoot = projectRoot
    this.build = build
  }

  private async rebuild(): Promise<number> {
    try {
      return await this.build.run(['build'])
    } catch (error: unknown) {
      console.error(error)
      return 1
    }
  }

  private scheduleBuild(): void {
    this.pending = true
    if (this.timer.isSome()) clearTimeout(this.timer.get())
    this.timer = Option.Some(
      setTimeout((): void => {
        void this.drain()
      }, 120),
    )
  }
  private async drain(): Promise<void> {
    if (this.running) return
    this.running = true
    while (this.pending) {
      this.pending = false
      await this.rebuild()
    }
    this.running = false
  }

  public async run(): Promise<void> {
    const first: number = await this.rebuild()
    if (first !== 0) console.error('首次构建失败，继续监视并在源码修改后重试。')
    const watcher: FSWatcher = watch(
      this.projectRoot,
      { recursive: true },
      (_event: WatchEventType, filename: Parameters<WatchListener<string>>[1]): void => {
        const name: Option<string> = Option.fromNullable(filename)
        if (name.isNone()) return
        const file: string = name.get().replaceAll('\\', '/')
        if (
          file === 'tsconfig.json' ||
          file.startsWith('config/') ||
          file.startsWith('.project/') ||
          file.startsWith('src/') ||
          file.startsWith('assets/')
        )
          this.scheduleBuild()
      },
    )
    await new Promise<void>((resolve: () => void): void => {
      const stop = (): void => {
        if (this.timer.isSome()) clearTimeout(this.timer.get())
        watcher.close()
        resolve()
      }
      process.once('SIGINT', stop)
      process.once('SIGTERM', stop)
    })
  }
}
