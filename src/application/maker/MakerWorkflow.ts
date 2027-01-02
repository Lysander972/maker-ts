import { Option, Dict } from 'static-oop-for-aot'
import { resolve } from 'node:path'
import { existsSync } from 'node:fs'
import { z } from 'zod'
import type { AssetError } from '../../compiler/AssetConfig.ts'
import { MakerConfiguration } from '../../compiler/MakerConfiguration.ts'
import {
  MakerCalls,
  type MakerLibrary,
  type ProjectRunner,
  type CloudFile,
  type CommandLog,
  type WorkbenchTask,
  type TaskResult,
  type PreviewOwner,
  type Values,
  type WorkspaceCommit,
  type WorkspaceStatus,
  type ServiceResult,
  type ServiceRequest,
  type ToolResponse,
} from './protocol.ts'
import { RuntimeStack } from './stack.ts'
import { MakerRuntime } from './runtime.ts'
import { ProjectScaffolder } from '../../workspace/ProjectScaffolder.ts'
import { MakerProject } from './project.ts'
import { MakerOutput } from './output.ts'
import { CloudWorkspace } from '../cloud.ts'

/**
 * @need implementation: impl-maker-command-selection
 * @need implementation: impl-maker-workspace-commands
 * @need implementation: impl-cli-error-stack
 */
export interface Invocation {
  root: string
  payload: Values
  target: string
  task: Option<WorkbenchTask>
  owner: Option<PreviewOwner>
  stack: Option<RuntimeStack>
}
export interface Operation {
  bound: boolean
  build: boolean
  configuration: boolean
  workbench: string
  execute(input: Invocation): Promise<TaskResult>
}
class MakerCommandError extends Error {
  private readonly label: string = 'MakerCommandError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}
/**
 * @need implementation: impl-cloud-workflow
 */
export class MakerWorkflow {
  private readonly project: ProjectRunner
  private static result(code: number): TaskResult {
    return { ok: code === 0, code }
  }
  private readonly library: () => MakerLibrary
  public readonly inContainer: (root: string) => boolean
  public constructor(
    project: ProjectRunner,
    library: () => MakerLibrary,
    inContainer: (root: string) => boolean = CloudWorkspace.cloudWorkspace,
  ) {
    this.project = project
    this.library = library
    this.inContainer = inContainer
  }

  public async login(): Promise<TaskResult> {
    const lib: MakerLibrary = this.library()
    await lib.runPatSet(lib.parseArgs(['login', '--pat-stdin']), { json: true, silent: true })
    return { ok: true, summary: 'Maker 登录成功' }
  }

  public async local(
    name: string,
    { payload, target }: Invocation,
    write: Parameters<MakerLibrary['invokeLocal']>[1],
  ): Promise<TaskResult> {
    const options: Values = { ...payload, ...(target.length === 0 ? {} : { target_dir: target }) }
    await this.library().invokeLocal({ command: name.split(' '), positionals: [], options }, write)
    return MakerWorkflow.result(0)
  }
  public async status(root: string, cloudPath: string): Promise<WorkspaceStatus> {
    const target: string = MakerProject.target(root)
    const lib: MakerLibrary = this.library()
    const cloud: boolean = this.inContainer(root)
    const {
      status,
      issues,
      canBuild,
      canGenerateTestQrcode,
    }: ReturnType<MakerLibrary['inspectMakerProjectHealth']> = lib.inspectMakerProjectHealth(
      target,
      'status',
    )
    const initialization: ReturnType<MakerLibrary['inspectMakerProjectInitialization']> =
      lib.inspectMakerProjectInitialization(target)
    const appId: string =
      !cloud && (existsSync('maker.json') || cloudPath.length > 0)
        ? MakerProject.boundApp(root)
        : ''
    const residue: string[] = ProjectScaffolder.residue(root)

    const diff: string[] =
      appId.length > 0 && cloudPath.length > 0
        ? await MakerWorkflow.cloudDiff(lib, appId, cloudPath)
        : []
    return {
      status,
      issues,
      canBuild,
      canGenerateTestQrcode,
      initialization,
      appId,
      residue,
      cloud,
      version: lib.version,
      engine: cloud ? '.cli/UrhoXRuntime' : lib.previewInstallation(target).install_state,
      workspace: ProjectScaffolder.isWorkspace(root),
      diff,
    }
  }
  private static async cloudDiff(
    lib: MakerLibrary,
    appId: string,
    path: string,
  ): Promise<string[]> {
    const { branch, head, files }: Awaited<ReturnType<MakerLibrary['getCloudGitStatus']>> =
      await lib.getCloudGitStatus(appId)
    const summary: string[] = ['云端  ' + branch + '  ' + head]
    const found: Option<CloudFile> = Option.fromUndefined(
      files.find((item: CloudFile): boolean => item.path === path),
    )
    if (found.isNone()) return [...summary, '云端改动列表中未找到 ' + path]
    const file: CloudFile = found.get()
    summary.push(file.indexStatus + file.worktreeStatus + '  ' + file.path)
    for (const staged of [true, false]) {
      const status: string = staged ? file.indexStatus : file.worktreeStatus
      if (status.trim().length > 0 && status !== '?')
        summary.push((await lib.getCloudGitDiff(appId, { path, staged })).patch)
    }
    return summary
  }
  /** @throws {AssetError} */
  public async service(
    tool: string,
    { root, target, task }: Invocation,
    request: ServiceRequest,
    render: (value: ToolResponse, input: Values) => ServiceResult,
  ): Promise<TaskResult> {
    let input: Values = request.payload
    const lib: MakerLibrary = this.library()
    if (tool === 'maker_build_current_directory') {
      const { commit_cloud, ...rest }: Values = input
      input = MakerWorkflow.entries(root, target, rest)
      if (typeof commit_cloud === 'string') await MakerWorkflow.commit(lib, root, commit_cloud)
    }
    if (tool === 'generate_test_qrcode') {
      MakerWorkflow.publication(root, task, input)
      if (task.isSome()) return MakerCalls.qrcode(lib, target, task.get())
    }
    const value: ToolResponse = await MakerCalls.callTool(
      lib,
      tool,
      { ...input, target_dir: target },
      request.destination,
    )
    const response: ServiceResult = render(value, input)
    if (task.isSome()) {
      const output: Option<(message: string) => void> = MakerWorkflow.output(task)
      if (output.isSome()) output.get()(response.summary)
      return { ...response, result: value, ...(!response.ok ? { error: response.summary } : {}) }
    }
    return { ...response }
  }

  public async check(root: string): Promise<TaskResult> {
    return MakerWorkflow.result(await this.project.check(root))
  }

  public static workspace(root: string): boolean {
    return existsSync(resolve(root, '.project/project.json'))
  }
  private static signal(task: Option<WorkbenchTask>): Option<AbortSignal> {
    return task.flatMap((t: WorkbenchTask): Option<AbortSignal> => Option.fromUndefined(t.signal))
  }
  private static output(task: Option<WorkbenchTask>): Option<(message: string) => void> {
    return task.flatMap((t: WorkbenchTask): Option<(message: string) => void> =>
      MakerCalls.output(t),
    )
  }
  /**
   * 云端提交未指定说明时使用游戏源码和产物的统一提交说明。
   * @need implementation: impl-cloud-workflow
   * @throws {AssetError}
   */
  public async dispatch(command: Operation, request: Invocation): Promise<TaskResult> {
    const input: Invocation = { ...request }
    const { root, task }: Invocation = input
    const signal: Option<AbortSignal> = MakerWorkflow.signal(task)
    if (signal.isSome()) signal.get().throwIfAborted()
    const cloud: boolean = this.inContainer(root)
    if (command.workbench === 'build' && cloud) {
      return this.submit(input)
    }
    const { cloud_diff }: Values = input.payload
    if (cloud && typeof cloud_diff === 'string')
      return { ok: false, error: '当前仓库就是云端工作区，用 git status 和 git diff 查看改动。' }
    if (command.bound) input.target = MakerWorkflow.boundTarget(root, cloud)
    if (command.configuration) MakerConfiguration.load(root)
    if (command.build) {
      if (command.workbench.startsWith('preview.'))
        input.stack = Option.Some(new RuntimeStack(root))
      const build: TaskResult = MakerWorkflow.result(await this.project.build(root, input.stack))
      if (!build.ok) return { ...build, error: 'TS 构建失败，已停止本次操作。' }
      if (signal.isSome()) signal.get().throwIfAborted()
    }
    return command.execute(input)
  }

  private static boundTarget(root: string, cloud: boolean): string {
    if (!cloud) MakerProject.boundApp(root)
    return MakerProject.target(root)
  }
  private stack(root: string, target: string, stack: Option<RuntimeStack>): RuntimeStack {
    if (stack.isSome()) return stack.get()
    return new RuntimeStack(target, {
      load: (): ReadonlyMap<string, string> => this.project.sourceMaps(root),
    })
  }
  private static previewOptions(action: string, target: string, input: Invocation): Values {
    const selected: Option<string> = input.task.flatMap((task: WorkbenchTask): Option<string> =>
      Option.fromUndefined(task.previewTarget),
    )
    const auth: Option<string> = input.task.flatMap((task: WorkbenchTask): Option<string> =>
      Option.fromUndefined(task.previewAuthMode),
    )
    return {
      ...input.payload,
      target_dir: target,
      ...(selected.isSome() && ['start', 'install', 'update'].includes(action)
        ? { target: selected.get() }
        : {}),
      ...(auth.isSome() && action === 'start' ? { auth: auth.get() } : {}),
      ...(action === 'update' ? { update: true } : {}),
      ...(action === 'logs' ? { tail: true } : {}),
    }
  }
  /**
   * @fallback 刷新时若不存在预览会话目标，留空以跳过引擎预装，由 Maker 返回会话状态。
   */
  public async runtime(action: string, input: Invocation): Promise<TaskResult> {
    const lib: MakerLibrary = this.library()
    const target: string = MakerProject.target(input.root)
    if (!existsSync(target))
      throw new MakerCommandError('请在 TS 游戏工作区根目录执行，首次使用先运行 npm run init。')
    const options: Values = MakerWorkflow.previewOptions(action, target, input)
    const owned: boolean = action === 'start' && input.owner.isNone()
    const session: Option<PreviewOwner> = owned ? Option.Some(new lib.PreviewOwner()) : input.owner
    const stack: RuntimeStack = this.stack(input.root, target, input.stack)
    const translate = (raw: string): string => stack.map(MakerOutput.makerText(raw))
    const output: Option<(message: string) => void> = MakerWorkflow.output(input.task)
    const signal: Option<AbortSignal> = MakerWorkflow.signal(input.task)
    let response: TaskResult
    let warning: string = ''
    try {
      if (action === 'start' || action === 'refresh') {
        const { target: requested }: Values = options
        const selected: string =
          action === 'start'
            ? z.string().default('').parse(requested)
            : Option.fromUndefined(lib.previewSession(target).target).getOr('')
        if (action === 'start' || selected.length > 0)
          warning = await MakerRuntime.prepare(
            lib,
            target,
            { web: selected === 'web', validation: false },
            signal,
          )
      }
      response = await MakerCalls.preview(
        lib,
        action,
        options,
        signal,
        session,
        output,
        input.task,
        translate,
      )
    } catch (error: unknown) {
      return { ok: false, error: translate(MakerOutput.errorText(error)) }
    } finally {
      if (warning.length > 0) {
        if (output.isSome()) output.get()(warning)
        else console.warn(warning)
      }
    }
    if (
      owned &&
      session.isSome() &&
      response.ok &&
      Option.fromUndefined(response.process_alive).mapOr(false, (alive: boolean): boolean => alive)
    ) {
      const owner: PreviewOwner = session.get()
      const stop = (): void => {
        void owner.close()
      }
      process.once('SIGINT', stop)
      process.once('SIGTERM', stop)
    }
    return MakerWorkflow.translateResponse(response, translate)
  }
  private static translateResponse(
    response: TaskResult,
    translate: (raw: string) => string,
  ): TaskResult {
    const result: TaskResult = { ...response }
    const logs: Option<CommandLog[]> = Option.fromUndefined(response.logs)
    if (logs.isSome())
      result.logs = logs
        .get()
        .map((row: CommandLog): CommandLog => ({ ...row, text: translate(row.text) }))
    const errors: Option<string[]> = Option.fromUndefined(response.errors)
    if (errors.isSome()) result.errors = errors.get().map(translate)
    const error: Option<string> = Option.fromUndefined(response.error)
    if (error.isSome() && error.get().length > 0) result.error = translate(error.get())
    return result
  }
  /** @throws {AssetError} */
  private static entries(root: string, target: string, request: Values): Values {
    const entries: Map<string, string> = new Map()
    for (const [key, value] of Dict.entries(request)) {
      if (!['entry', 'entry_client', 'entry_server'].includes(key)) continue
      const source: string = z.string().parse(value).replaceAll('\\', '/')
      const entry: string = source.slice(4, -3) + '.lua'
      if (
        !source.startsWith('src/') ||
        !source.endsWith('.ts') ||
        source.split('/').includes('..') ||
        !existsSync(resolve(root, source)) ||
        !existsSync(resolve(target, MakerConfiguration.scripts, entry))
      )
        throw new MakerCommandError('提交入口应为本次构建的 src/ 下的 TS 文件 ' + source)
      entries.set(key, entry)
    }
    if (entries.size === 0) {
      const config: MakerConfiguration = MakerConfiguration.load(root)
      for (const [key, file] of config.entries)
        entries.set(key.replace('@', '_'), file.slice(0, -3) + '.lua')
    }
    return {
      ...request,
      build_trigger: 'explicit_remote_build',
      scriptsPath: MakerConfiguration.scripts,
      ...Dict.fromEntries(entries),
    }
  }
  private static async commit(lib: MakerLibrary, root: string, path: string): Promise<void> {
    const appId: string = MakerProject.appId(root)
    const { head, files }: Awaited<ReturnType<MakerLibrary['getCloudGitStatus']>> =
      await lib.getCloudGitStatus(appId)
    if (!files.some((file: CloudFile): boolean => file.path === path))
      throw new MakerCommandError('云端改动列表中未找到 ' + path)
    const { commitSha }: Awaited<ReturnType<MakerLibrary['commitCloudGit']>> =
      await lib.commitCloudGit(appId, {
        message: 'chore: commit cloud changes',
        paths: [path],
        expectedHead: head,
      })
    console.log('云端提交  ' + commitSha + '  ' + path)
  }
  /** @throws {AssetError} */
  private static publication(root: string, task: Option<WorkbenchTask>, input: Values): void {
    const { confirmed_screen_orientation }: Values = input
    const orientation: Option<string> = task.isSome()
      ? Option.fromUndefined(task.get().confirmedOrientation)
      : Option.fromUndefined(z.string().optional().parse(confirmed_screen_orientation))
    const details: Option<Values> = task.flatMap((v: WorkbenchTask): Option<Values> =>
      Option.fromUndefined(v.publication),
    )
    if (orientation.isNone() && details.isNone()) return
    const detailValues: Values = details.mapOr({}, (value: Values): Values => value)
    const publication: Values = {
      ...detailValues,
      ...(orientation.isSome()
        ? { screen_orientation: z.enum(['portrait', 'landscape']).parse(orientation.get()) }
        : {}),
    }
    MakerProject.completeProject(root, { taptap_publish: publication })
    MakerConfiguration.load(root)
  }
  private async submit(input: Invocation): Promise<TaskResult> {
    const { root, task }: Invocation = input
    if (Dict.keys(input.payload).some((key: string): boolean => key !== 'message'))
      throw new MakerCommandError(
        '云端 submit 仅提交当前工作区，支持 --message。入口和多人设置由 .project/ 指定。',
      )
    const code: number = await this.project.build(root, Option.None())
    if (code !== 0) return MakerWorkflow.result(code)
    const { message }: Values = input.payload
    const receipt: WorkspaceCommit = this.project.commit(
      root,
      z.string().default('更新游戏源码与编译产物').parse(message),
    )
    const output: Option<(message: string) => void> = MakerWorkflow.output(task)
    if (output.isSome()) output.get()(receipt.summary)
    return { ...receipt }
  }
}
