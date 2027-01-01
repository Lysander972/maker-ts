import type { MakerLibrary, Request } from './maker/protocol.ts'
import type { AssetError } from '../compiler/AssetConfig.ts'
import { Option } from 'static-oop-for-aot'
import { existsSync, lstatSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type { InitCommand } from './InitCommand.ts'
import type { GitWorkspace } from '../workspace/GitWorkspace.ts'
import { ProjectScaffolder } from '../workspace/ProjectScaffolder.ts'
import { MakerProject, InitializationError } from './maker/project.ts'

/**
 * @need implementation: impl-scaffold-complete
 * @need implementation: impl-tsx-ui-json-transpiler
 * @need implementation: impl-maker-workspace-commands
 */
export class MakerInitializer {
  private readonly init: InitCommand
  private readonly git: GitWorkspace
  private readonly library: () => MakerLibrary
  private readonly inContainer: (root: string) => boolean
  public constructor(
    init: InitCommand,
    git: GitWorkspace,
    library: () => MakerLibrary,
    inContainer: (root: string) => boolean,
  ) {
    this.init = init
    this.git = git
    this.library = library
    this.inContainer = inContainer
  }

  /** @throws {AssetError} */
  public async run(selection: readonly string[], reinitialize: boolean = false): Promise<number> {
    const root: string = process.cwd()
    const workspace: boolean =
      ProjectScaffolder.isWorkspace(root) || ProjectScaffolder.isOriginal(root)
    if (this.inContainer(root)) return this.takeover(root, selection)
    if (
      reinitialize ||
      existsSync('maker.json') ||
      existsSync('.maker-mcp/config.json') ||
      (workspace && selection.length > 0)
    )
      return this.bind(selection)
    if (selection.length > 0) {
      console.error('用法 maker-ts init')
      return 2
    }
    return this.init.run(workspace)
  }

  /**
   * @need implementation: impl-maker-takeover
   * @need implementation: impl-cloud-workflow
   * @throws {AssetError}
   */
  private initialize(target: string, fetched: boolean): void {
    this.init.run(true)
    MakerProject.initialize(target, fetched ? this.git.remoteProject(target) : Option.None())
  }
  /** @throws {AssetError} */
  private takeover(target: string, selection: readonly string[]): number {
    if (selection.length > 0) {
      console.error('容器使用宿主当前项目，运行 npm run init 补齐工作区文件。')
      return 2
    }
    this.initialize(target, false)
    console.log('已接管当前容器项目。')
    return 0
  }
  private static createRequest(selection: readonly string[]): boolean {
    return (
      selection.length === 3 &&
      Option.fromUndefined(selection[0]).getOr('') === '--create' &&
      Option.fromUndefined(selection[1]).getOr('') === '--name'
    )
  }
  /** @throws {AssetError} */
  private async bind(args: readonly string[]): Promise<number> {
    let selection: readonly string[] = args
    const target: string = MakerProject.target()
    const config: string = resolve('maker.json')
    const bound: boolean = existsSync(config)
    const legacyBinding: boolean = existsSync(resolve(target, '.maker-mcp/config.json'))
    if (!bound && legacyBinding && selection.length === 0)
      selection = ['--app-id', MakerProject.bindingId(target)]
    if (bound) {
      if (lstatSync(config).isSymbolicLink() || selection.length > 0) return 2
      selection = ['--app-id', MakerProject.appId()]
    }
    const reuse: boolean =
      selection.length === 2 && Option.fromUndefined(selection[0]).getOr('') === '--app-id'
    const create: boolean = MakerInitializer.createRequest(selection)
    const value: string = Option.fromUndefined(selection.at(-1)).getOr('').trim()
    if ((!create && !reuse) || value.length === 0 || value.startsWith('-')) {
      console.error('首次使用请指定 --app-id ID 或 --create --name 名称')
      return 2
    }
    const binding: string = resolve(target, '.maker-mcp')
    if (existsSync(binding) && lstatSync(binding).isSymbolicLink())
      throw new InitializationError('绑定目录不能是链接')
    if (legacyBinding) return this.reuse(target, config, bound, value)
    const library: MakerLibrary = this.library()
    const request: Request = library.parseArgs([
      'init',
      '--target-dir',
      target,
      ...selection,
      '--skip-confirm',
    ])
    const appId: string = await library.runInit(request, { json: true, silent: true })
    if (reuse && appId !== value) throw new InitializationError('Maker 返回了不同项目')
    if (!bound) writeFileSync(config, JSON.stringify({ appId }, null, 2) + '\n', { flag: 'wx' })
    this.initialize(target, true)
    console.log('Maker 已绑定 ' + appId)
    return 0
  }

  /** @throws {AssetError} */
  private reuse(target: string, config: string, bound: boolean, value: string): number {
    const id: string = MakerProject.bindingId()
    if (id !== value) {
      console.error(
        'Maker 工程与 maker.json 的项目 ID 不一致，当前绑定 ' + id + '，maker.json 记录 ' + value,
      )
      return 1
    }
    this.initialize(target, false)
    if (!bound) writeFileSync(config, JSON.stringify({ appId: id }, null, 2) + '\n', { flag: 'wx' })
    console.log('已接管 Maker 项目 ' + value)
    return 0
  }
}
