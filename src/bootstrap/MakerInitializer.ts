import type { MakerLibrary } from '../cli/maker/protocol.ts'
import type { AssetError } from '../compiler/AssetConfig.ts'
import { Option } from 'static-oop-for-aot'
import { existsSync, lstatSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { InitCommand } from '../cli/InitCommand.ts'
import { GitWorkspaceAdapter } from '../infrastructure/GitWorkspaceAdapter.ts'
import { ProjectScaffolder } from '../workspace/ProjectScaffolder.ts'
import { CloudWorkspace } from '../cli/cloud.ts'
import { MakerAdapter, type Request } from '../cli/maker/library.ts'
import { MakerProject, InitializationError } from '../cli/maker/project.ts'

/**
 * @need implementation: impl-scaffold-complete
 * @need implementation: impl-tsx-ui-json-transpiler
 * @need implementation: impl-maker-workspace-commands
 */
export class MakerInitializer {
  private readonly bind: MakerLibrary['runInit']
  private readonly inContainer: (root: string) => boolean
  private readonly install: (root: string) => void
  public constructor(
    bind: MakerInitializer['bind'] = MakerAdapter.load().runInit,
    inContainer: (root: string) => boolean = CloudWorkspace.cloudWorkspace,
    install: (root: string) => void = InitCommand.installDependencies,
  ) {
    this.install = install
    this.bind = bind
    this.inContainer = inContainer
  }

  /**
   * @need implementation: impl-maker-takeover
   * @need implementation: impl-cloud-workflow
   * @throws {AssetError}
   */
  private initialize(target: string, fetched: boolean): void {
    new InitCommand(new ProjectScaffolder(), new GitWorkspaceAdapter(), this.install).run(true)
    MakerProject.initialize(target, fetched)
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
  public async run(args: readonly string[]): Promise<number> {
    let selection: readonly string[] = args
    const target: string = MakerProject.target()
    if (this.inContainer(target)) return this.takeover(target, selection)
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
    const request: Request = MakerAdapter.load().parseArgs([
      'init',
      '--target-dir',
      target,
      ...selection,
      '--skip-confirm',
    ])
    const appId: string = await this.bind(request, { json: true, silent: true })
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
