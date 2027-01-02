import type { MakerLibrary, Request } from './maker/protocol.ts'
import type { AssetError } from '../compiler/AssetConfig.ts'
import { Option } from 'static-oop-for-aot'
import { existsSync, lstatSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type { InitCommand } from './InitCommand.ts'
import type { GitWorkspace } from '../workspace/GitWorkspace.ts'
import { ProjectScaffolder } from '../workspace/ProjectScaffolder.ts'
import { MakerProject, InitializationError } from './maker/project.ts'

interface BindingRequest {
  readonly args: readonly string[]
  readonly selection: string
  readonly expectedId: Option<string>
}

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
  public async run(args: readonly string[], reinitialize: boolean = false): Promise<number> {
    let selection: readonly string[] = args
    const root: string = process.cwd()
    if (this.inContainer(root)) return this.takeover(root, selection)
    const config: string = resolve(root, 'maker.json')
    const bound: boolean = existsSync(config)
    const legacyBinding: boolean = existsSync(resolve(root, '.maker-mcp/config.json'))
    if (!reinitialize && selection.length === 0 && !bound && !legacyBinding) {
      await ProjectScaffolder.cleanOriginal(root, false)
      return this.init.run()
    }
    if (bound && (lstatSync(config).isSymbolicLink() || selection.length > 0)) return 2
    if (bound) selection = ['--app-id', MakerProject.appId(root)]
    else if (legacyBinding && selection.length === 0)
      selection = ['--app-id', MakerProject.bindingId(root)]
    const request: Option<BindingRequest> = MakerInitializer.request(selection)
    if (request.isNone()) {
      console.error('用法 maker-ts init')
      return 2
    }
    const binding: string = resolve(root, '.maker-mcp')
    if (existsSync(binding) && lstatSync(binding).isSymbolicLink())
      throw new InitializationError('绑定目录不能是链接')
    if (legacyBinding) return this.reuse(root, config, bound, request.value.selection)
    const appId: string = await this.bind(root, request.value)
    if (!bound) writeFileSync(config, JSON.stringify({ appId }, null, 2) + '\n', { flag: 'wx' })
    await this.initialize(root, true)
    console.log('Maker 已绑定 ' + appId)
    return 0
  }

  private async bind(root: string, binding: BindingRequest): Promise<string> {
    const library: MakerLibrary = this.library()
    const request: Request = library.parseArgs([
      'init',
      '--target-dir',
      root,
      ...binding.args,
      '--skip-confirm',
    ])
    const appId: string = await library.runInit(request, { json: true, silent: true })
    if (binding.expectedId.isSome() && appId !== binding.expectedId.value)
      throw new InitializationError('Maker 返回了不同项目')
    return appId
  }

  /**
   * @need implementation: impl-maker-takeover
   * @need implementation: impl-cloud-workflow
   * @throws {AssetError}
   */
  private async initialize(
    target: string,
    fetched: boolean,
    cloud: boolean = false,
  ): Promise<void> {
    await ProjectScaffolder.cleanOriginal(target, cloud)
    this.init.run()
    MakerProject.initialize(target, fetched ? this.git.remoteProject(target) : Option.None())
  }
  /** @throws {AssetError} */
  private async takeover(target: string, selection: readonly string[]): Promise<number> {
    if (selection.length > 0) {
      console.error('容器使用宿主当前项目，运行 npm run init 补齐工作区文件。')
      return 2
    }
    await this.initialize(target, false, true)
    console.log('已接管当前容器项目。')
    return 0
  }
  private static request(args: readonly string[]): Option<BindingRequest> {
    const [action = '', field = '']: readonly string[] = args
    const reuse: boolean = args.length === 2 && action === '--app-id'
    const create: boolean = args.length === 3 && action === '--create' && field === '--name'
    if (!reuse && !create) return Option.None()
    const selection: Option<string> = Option.fromUndefined(args.at(-1))
    if (selection.isNone()) return Option.None()
    const value: string = selection.value.trim()
    if (value.length === 0 || value.startsWith('-')) return Option.None()
    return Option.Some({
      args,
      selection: value,
      expectedId: reuse ? Option.Some(value) : Option.None(),
    })
  }

  /** @throws {AssetError} */
  private async reuse(
    target: string,
    config: string,
    bound: boolean,
    value: string,
  ): Promise<number> {
    const id: string = MakerProject.bindingId()
    if (id !== value) {
      console.error(
        'Maker 工程与 maker.json 的项目 ID 不一致，当前绑定 ' + id + '，maker.json 记录 ' + value,
      )
      return 1
    }
    await this.initialize(target, false)
    if (!bound) writeFileSync(config, JSON.stringify({ appId: id }, null, 2) + '\n', { flag: 'wx' })
    console.log('已接管 Maker 项目 ' + value)
    return 0
  }
}
