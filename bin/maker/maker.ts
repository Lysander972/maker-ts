import { MakerVendor } from './vendor.ts'
import { Option, Dict, CheckedException } from 'static-oop-for-aot'
import type { AssetError } from '../../src/compiler/AssetConfig.ts'
import type { MakerDestinationError } from './destination.ts'
import type { MakerLibrary, ProjectRunner, CloudFile, CommandLog, HealthIssue } from './protocol.ts'
import { ProjectScaffolder } from '../../src/workspace/ProjectScaffolder.ts'
import { CloudWorkspace, type WorkspaceCommit } from '../cloud.ts'
import { MakerAdapter, type WorkbenchTask, type TaskResult, type PreviewOwner } from './library.ts'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { z } from 'zod'
import { MakerProject } from './initialize.ts'
import { MakerConfiguration } from '../../src/compiler/MakerConfiguration.ts'
import { RuntimeStack } from './stack.ts'
import { MakerRuntime } from './runtime.ts'
import { MakerOutput } from './output.ts'

import { MakerOptions, type Field, type Fields, type Values } from './options.ts'
import { MakerServices, type ServiceRequest, type Service } from './services.ts'
import { MakerReceipt, type ReceiptResult, type ReceiptFields } from './receipts.ts'

/**
 * @need implementation: impl-maker-command-selection
 * @need implementation: impl-maker-workspace-commands
 * @need implementation: impl-cli-error-stack
 */
interface Invocation {
  root: string
  payload: Values
  target: string
  task: Option<WorkbenchTask>
  owner: Option<PreviewOwner>
  stack: Option<RuntimeStack>
}
interface CommandAction {
  about: string
  fields: Fields
  execute(input: Invocation): Promise<TaskResult>
}
interface CommandOptions {
  guide: readonly string[]
  example: string
  containerHint: string
  bound: boolean
  build: boolean
  configuration: boolean
  workbench: string
}
interface Command extends CommandAction, CommandOptions {}
interface CommandDraft extends CommandAction, Partial<CommandOptions> {}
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
export class MakerCommand {
  private readonly project: ProjectRunner
  private static result(code: number): TaskResult {
    return { ok: code === 0, code }
  }
  private register(name: string, draft: CommandDraft): void {
    this.commands.set(name, {
      guide: [],
      example: '',
      containerHint: '',
      bound: false,
      build: false,
      configuration: false,
      workbench: '',
      ...draft,
    })
  }
  private readonly library: () => MakerLibrary
  private readonly inContainer: (root: string) => boolean
  private readonly commands: Map<string, Command> = new Map<string, Command>()

  public constructor(
    project: MakerCommand['project'],
    library: () => MakerLibrary = MakerAdapter.load,
    inContainer: (root: string) => boolean = CloudWorkspace.cloudWorkspace,
  ) {
    this.inContainer = inContainer
    this.library = library
    this.project = project
    this.register('login', {
      containerHint: '容器由宿主 Maker MCP 鉴权，无需登录。',
      about: '从标准输入读取 Maker 个人访问令牌。',
      fields: { 'pat-stdin': MakerOptions.option('', '从标准输入读取 PAT', { required: true }) },
      execute: async (): Promise<TaskResult> => {
        const lib: MakerLibrary = this.library()
        await lib.runPatSet(lib.parseArgs(['login', '--pat-stdin']), { json: true, silent: true })
        return { ok: true, summary: 'Maker 登录成功' }
      },
    })
    this.register('doctor', {
      about: '查看当前工作区的绑定、项目诊断和引擎状态。',
      guide: [
        '开始或恢复工作时先核对当前项目。未绑定时可用 npm run maker -- apps 查询项目，再用 npm run init 绑定。',
      ],
      fields: { 'cloud-diff': MakerOptions.option('路径', '查看云端工作区状态和该路径的差异') },
      execute: async ({ payload }: Invocation): Promise<TaskResult> =>
        this.status(typeof payload.cloud_diff === 'string' ? payload.cloud_diff : ''),
    })
    const target: Field = MakerOptions.choices('desktop web', '运行目标，默认 desktop')
    const runtimeCommands: readonly [string, string, Fields, readonly string[]][] = [
      ['status', '查看引擎安装和会话状态。', {}, []],
      ['install', '安装引擎。', { target }, ['运行时会自动补装缺少的引擎，也可提前安装。']],
      ['update', '更新引擎。', { target }, []],
      [
        'start',
        '构建后开始本地试玩。',
        { target, auth: MakerOptions.choices('guest player', '游客或玩家身份') },
        [
          '缺少引擎时自动安装并继续试玩。多人服务端改动需另行提交。',
          '启动后检查实际玩法和日志。用 npm run maker -- runtime logs 查看报错位置。',
        ],
      ],
      ['refresh', '重新构建并刷新试玩。', {}, ['仅用于正在运行的试玩。重启引擎会重置试玩进度。']],
      ['stop', '停止当前试玩。', {}, []],
      ['logs', '查看最新运行日志和对应的 TS 位置。', {}, []],
    ]
    for (const [action, about, fields, guide] of runtimeCommands)
      this.register('runtime ' + action, {
        about: about,
        fields: fields,
        guide,
        build: action === 'start' || action === 'refresh',
        workbench: 'preview.' + action,
        execute: (input: Invocation): Promise<TaskResult> => this.runtime(action, input),
      })
    for (const service of MakerServices.services)
      this.register(service.name, {
        ...service,
        guide: [...service.guide, '请求中断时先核对远端结果、任务状态和用量，避免重复请求。'],
        bound: true,
        execute: (input: Invocation): Promise<TaskResult> => this.service(service, input),
      })
    const localCommands: readonly [string, string, Fields, typeof MakerReceipt.apps][] = [
      [
        'apps',
        '列出可绑定项目的名称和 ID。',
        { all: MakerOptions.flag('显示全部项目') },
        MakerReceipt.apps,
      ],
      [
        'canvas audio-characters',
        '试音、确认音色和合成对白前用 --q 核对角色与音色绑定。重名时改用角色 ID。',
        {
          q: MakerOptions.option('名称或 ID', '精确查找角色'),
          'with-lines': MakerOptions.flag('附带角色台词'),
        },
        MakerReceipt.characters,
      ],
      [
        'logs watch',
        '持续拉取当前游戏的云端日志。',
        {
          interval: MakerOptions.option('时长', '轮询间隔，默认 5s'),
          'timeout-ms': MakerOptions.number('毫秒', '单次请求超时'),
          'max-polls': MakerOptions.number('次数', '最大轮询次数'),
          'max-consecutive-failures': MakerOptions.number('次数', '连续失败上限'),
          limit: MakerOptions.number('条数', '每次拉取上限'),
          reset: MakerOptions.flag('清空本地日志后重新拉取'),
        },
        MakerReceipt.cloudLog,
      ],
    ]
    for (const [name, about, fields, render] of localCommands)
      this.register(name, {
        about: about,
        fields: fields,
        ...(name === 'apps'
          ? {
              containerHint: '容器使用宿主当前项目，用 npm run maker -- doctor 查看工作区。',
            }
          : {}),
        bound: name !== 'apps',
        configuration: name === 'canvas audio-characters',
        execute: async ({ payload, target }: Invocation): Promise<TaskResult> => {
          const options: Values = {
            ...payload,
            ...(target.length === 0 ? {} : { target_dir: target }),
          }
          await this.library().invokeLocal(
            { command: name.split(' '), positionals: [], options },
            (value: Parameters<typeof MakerReceipt.apps>[0]): void => {
              const message: string = render(value)
              if (message.length > 0) console.log(message)
            },
          )
          return MakerCommand.result(0)
        },
      })
  }

  private async status(cloudPath: string): Promise<TaskResult> {
    const root: string = process.cwd()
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
    const workspace: string = ProjectScaffolder.isWorkspace(root)
      ? residue.length > 0
        ? '仍有残留'
        : '已接管'
      : '未接管'
    const summary: string[] = [
      '工作区  ' + workspace,
      ...residue.map((path: string): string => '原版残留  ' + path),
      'Maker ' + lib.version + '  ' + root,
      cloud
        ? '云端容器  当前项目由宿主管理，云服务使用会话中的 Maker MCP'
        : appId.length > 0
          ? '已绑定  ' + appId
          : '未绑定，可离线构建',
      '项目  ' +
        status +
        '  ·  构建' +
        (canBuild ? '可用' : '受阻') +
        '  ·  测试二维码' +
        (canGenerateTestQrcode ? '可用' : '待配置'),
      cloud ? '引擎  .cli/UrhoXRuntime' : '引擎  ' + lib.previewInstallation(target).install_state,
      ...issues.map((issue: HealthIssue): string => issue.path + '  ' + issue.message),
    ]
    const missing: readonly string[] = Option.fromUndefined(initialization.missingFields).getOr([])
    if (missing.length > 0) summary.push('缺少  ' + missing.join('、'))
    const error: Option<string> = Option.fromUndefined(initialization.error)
    if (error.isSome()) summary.push(error.get())
    if (appId.length > 0 && cloudPath.length > 0)
      summary.push(...(await MakerCommand.cloudDiff(lib, appId, cloudPath)))
    return { ok: true, summary: summary.join('\n') }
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
  private list(prefix: string): [string, Command][] {
    return [...this.commands].filter(
      ([name]: [string, Command]): boolean =>
        prefix.length === 0 || name === prefix || name.startsWith(prefix + ' '),
    )
  }

  private help(name: string): number {
    const entries: [string, Command][] = this.list(name)
    if (entries.length === 0) return this.unknown(name)
    const selected: Option<Command> = Option.fromUndefined(this.commands.get(name))
    const cloud: boolean = this.inContainer(process.cwd())
    if (cloud && selected.isNone()) {
      return MakerCommand.containerHelp(entries)
    }
    if (cloud && selected.isSome() && selected.get().containerHint.length > 0) {
      console.log(selected.get().containerHint)
      return 0
    }
    if (cloud && name === 'doctor') {
      console.log(
        'npm run maker -- doctor\n查看当前容器项目和引擎状态。云端差异在当前仓库用 git status 查看。',
      )
      return 0
    }
    if (selected.isNone()) {
      console.log(
        [
          'npm run maker -- <命令> [选项]',
          '用 npm run maker -- <命令> --help 查看参数。',
          ...entries.map(([key, c]: [string, Command]): string => key.padEnd(26) + '  ' + c.about),
        ].join('\n'),
      )
      return 0
    }
    const command: Command = selected.get()
    if (command.workbench === 'build' && cloud) {
      console.log(
        'npm run maker -- submit [--message 说明]\n构建后提交当前云端仓库。npm run build 会同步更新在线预览。',
      )
      return 0
    }
    return MakerCommand.details(name, command)
  }
  private static details(name: string, command: Command): number {
    const fields: readonly (readonly [string, Field])[] = Dict.entries(command.fields)
    const heading: string = 'npm run maker -- ' + name
    const lines: string[] = [heading + (fields.length > 0 ? ' [选项]' : ''), command.about]
    if (command.guide.length > 0)
      lines.push('', '操作指引', ...command.guide.map((item: string): string => '  ' + item))
    for (const required of [true, false]) {
      const group: (readonly [string, Field])[] = fields.filter(
        ([, f]: readonly [string, Field]): boolean => f.required === required,
      )
      if (group.length === 0) continue
      lines.push('', required ? '必填' : '可选')
      for (const [key, f] of group) {
        lines.push(MakerCommand.flag(key, f))
      }
    }
    if (command.example.length > 0) lines.push('', heading + ' ' + command.example)
    console.log(lines.join('\n'))
    return 0
  }

  private unknown(name: string): number {
    console.error('未知命令 ' + name + '，运行 npm run maker -- help 查看可用命令')
    return 2
  }

  public async run(args: readonly string[]): Promise<number> {
    try {
      return await this.execute(args)
    } catch (error: unknown) {
      console.error(MakerOutput.errorText(error))
      return 1
    }
  }
  private commandLength(args: readonly string[]): number {
    for (const [index, part] of args.entries()) {
      if (part.startsWith('-')) break
      const prefix: string = args.slice(0, index + 1).join(' ')
      if (this.commands.has(prefix)) return index + 1
      if (this.list(prefix).length === 0) break
    }
    return 0
  }
  private static usageError(name: string, error: Error): number {
    const issue: string = error.message
    const message: string = issue.startsWith('Unknown option')
      ? '未知选项 ' + issue.split("'").slice(1, 2).join('')
      : issue.startsWith('Option ') && issue.includes('argument')
        ? '请为 ' + issue.split("'").slice(1, 2).join('') + ' 提供参数'
        : issue
    console.error(
      message + '\n用法  npm run maker -- ' + name + ' --help\n' + MakerOutput.errorText(error),
    )
    return 2
  }
  private async execute(args: readonly string[]): Promise<number> {
    const first: string = Option.fromUndefined(args[0]).getOr('')
    if (first.length === 0 || first === 'help') return this.help(args.slice(1).join(' '))
    const helpIndex: number = args.findIndex(
      (arg: string): boolean => arg === '--help' || arg === '-h',
    )
    if (helpIndex >= 0) return this.help(args.slice(0, helpIndex).join(' '))
    const end: number = this.commandLength(args)
    if (end === 0) return this.help(args.join(' '))
    const name: string = args.slice(0, end).join(' ')
    const selected: Option<Command> = Option.fromUndefined(this.commands.get(name))
    if (selected.isNone()) return this.unknown(name)
    const command: Command = selected.get()
    if (command.containerHint.length > 0 && this.inContainer(process.cwd())) {
      console.error(command.containerHint)
      return 1
    }
    let payload: Values
    try {
      payload = MakerOptions.parse(args.slice(end), command.fields)
    } catch (error: unknown) {
      if (error instanceof CheckedException) {
        return MakerCommand.usageError(name, error)
      } else if (error instanceof TypeError) {
        return MakerCommand.usageError(name, error)
      } else {
        throw error
      }
    }
    const outcome: TaskResult = await this.invoke(command, {
      root: process.cwd(),
      payload,
      target: '',
      task: Option.None(),
      owner: Option.None(),
      stack: Option.None(),
    })
    return MakerCommand.print(outcome)
  }
  private async invoke(command: Command, input: Invocation): Promise<TaskResult> {
    try {
      return await this.dispatch(command, input)
    } catch (error: unknown) {
      if (error instanceof CheckedException) {
        return { ok: false, error: MakerOutput.errorText(error) }
      } else {
        throw error
      }
    }
  }
  private static signal(task: Option<WorkbenchTask>): Option<AbortSignal> {
    return task.flatMap((t: WorkbenchTask): Option<AbortSignal> => Option.fromUndefined(t.signal))
  }
  private static output(task: Option<WorkbenchTask>): Option<(message: string) => void> {
    return task.flatMap((t: WorkbenchTask): Option<(message: string) => void> =>
      MakerVendor.output(t),
    )
  }
  /**
   * 云端提交未指定说明时使用游戏源码和产物的统一提交说明。
   * @need implementation: impl-cloud-workflow
   * @throws {AssetError}
   */
  private async dispatch(command: Command, request: Invocation): Promise<TaskResult> {
    const input: Invocation = { ...request }
    const { root, task }: Invocation = input
    const signal: Option<AbortSignal> = MakerCommand.signal(task)
    if (signal.isSome()) signal.get().throwIfAborted()
    const cloud: boolean = this.inContainer(root)
    if (command.workbench === 'build' && cloud) {
      return this.submit(input)
    }
    if (cloud && typeof input.payload.cloud_diff === 'string')
      return { ok: false, error: '当前仓库就是云端工作区，用 git status 和 git diff 查看改动。' }
    if (command.bound) input.target = MakerCommand.boundTarget(root, cloud)
    if (command.configuration) MakerConfiguration.load(root)
    if (command.build) {
      if (command.workbench.startsWith('preview.'))
        input.stack = Option.Some(new RuntimeStack(root))
      const build: TaskResult = MakerCommand.result(
        await this.project.run(
          ['build'],
          root,
          ...input.stack.mapOr([], (value: RuntimeStack): RuntimeStack[] => [value]),
        ),
      )
      if (!build.ok) return { ...build, error: 'TS 构建失败，已停止本次操作。' }
      if (signal.isSome()) signal.get().throwIfAborted()
    }
    return command.execute(input)
  }

  private static boundTarget(root: string, cloud: boolean): string {
    if (!cloud) MakerProject.boundApp(root)
    return MakerProject.target(root)
  }
  public async workbench(task: WorkbenchTask, owner: PreviewOwner): Promise<TaskResult> {
    const root: string = resolve(task.project)
    try {
      if (!existsSync(resolve(root, '.project/project.json')))
        return {
          ok: false,
          error: '工作台项目与当前游戏不匹配，请在 TS 游戏工作区运行 npm run maker -- doctor',
        }
      if (task.action === 'lua-lsp.check')
        return MakerCommand.result(await this.project.run(['check', '--project', root], root))
      const command: Option<Command> = Option.fromUndefined(
        [...this.commands.values()].find(
          (entry: Command): boolean => entry.workbench === task.action,
        ),
      )
      if (command.isNone()) return { ok: false, error: '工作区没有此操作 ' + task.action }
      return await this.invoke(command.get(), {
        payload: {},
        root,
        task: Option.Some(task),
        owner: Option.Some(owner),
        target: '',
        stack: Option.None(),
      })
    } catch (error: unknown) {
      return { ok: false, error: MakerOutput.errorText(error) }
    }
  }

  private static async stack(
    root: string,
    target: string,
    stack: Option<RuntimeStack>,
  ): Promise<RuntimeStack> {
    if (stack.isSome()) return stack.get()
    const { ProjectCommand }: typeof import('../../src/bootstrap/ProjectCommand.ts') =
      await import('../../src/bootstrap/ProjectCommand.ts')
    return new RuntimeStack(target, {
      load: (): ReadonlyMap<string, string> => ProjectCommand.sourceMaps(root),
    })
  }
  private static previewOptions(action: string, target: string, input: Invocation): Values {
    const options: Values = { ...input.payload, target_dir: target }
    const selected: Option<string> = input.task.flatMap((task: WorkbenchTask): Option<string> =>
      Option.fromUndefined(task.previewTarget),
    )
    const auth: Option<string> = input.task.flatMap((task: WorkbenchTask): Option<string> =>
      Option.fromUndefined(task.previewAuthMode),
    )
    if (selected.isSome() && ['start', 'install', 'update'].includes(action))
      options.target = selected.get()
    if (auth.isSome() && action === 'start') options.auth = auth.get()
    if (action === 'update') options.update = true
    if (action === 'logs') options.tail = true
    return options
  }
  private async runtime(action: string, input: Invocation): Promise<TaskResult> {
    const lib: MakerLibrary = this.library()
    const target: string = MakerProject.target(input.root)
    if (!existsSync(target))
      throw new MakerCommandError('请在 TS 游戏工作区根目录执行，首次使用先运行 npm run init。')
    const options: Values = MakerCommand.previewOptions(action, target, input)
    const owned: boolean = action === 'start' && input.owner.isNone()
    const session: Option<PreviewOwner> = owned ? Option.Some(new lib.PreviewOwner()) : input.owner
    const stack: RuntimeStack = await MakerCommand.stack(input.root, target, input.stack)
    const translate = (raw: string): string => stack.map(MakerOutput.makerText(raw))
    const output: Option<(message: string) => void> = MakerCommand.output(input.task)
    const signal: Option<AbortSignal> = MakerCommand.signal(input.task)
    let response: TaskResult
    let warning: string = ''
    try {
      if (action === 'start' || action === 'refresh') {
        const selected: string =
          action === 'start'
            ? z.string().default('').parse(options.target)
            : Option.fromUndefined(lib.previewSession(target).target).getOr('')
        if (action === 'start' || selected.length > 0)
          warning = await MakerRuntime.prepare(
            lib,
            target,
            { web: selected === 'web', validation: false },
            signal,
          )
      }
      response = await MakerVendor.preview(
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
      Option.fromUndefined(response.process_alive).getOr(false)
    ) {
      const owner: PreviewOwner = session.get()
      const stop = (): void => {
        void owner.close()
      }
      process.once('SIGINT', stop)
      process.once('SIGTERM', stop)
    }
    return MakerCommand.translateResponse(response, action, input.task.isNone(), translate)
  }
  private static translateResponse(
    response: TaskResult,
    action: string,
    local: boolean,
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
    if (local) result.summary = MakerReceipt.runtime(action, result)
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
    const orientation: Option<string> = task.isSome()
      ? Option.fromUndefined(task.get().confirmedOrientation)
      : Option.fromUndefined(z.string().optional().parse(input.confirmed_screen_orientation))
    const details: Option<Values> = task.flatMap((v: WorkbenchTask): Option<Values> =>
      Option.fromUndefined(v.publication),
    )
    if (orientation.isNone() && details.isNone()) return
    const publication: Values = { ...details.getOr({}) }
    if (orientation.isSome())
      publication.screen_orientation = z.enum(['portrait', 'landscape']).parse(orientation.get())
    MakerProject.completeProject(root, { taptap_publish: publication })
    MakerConfiguration.load(root)
  }
  /**
   * @throws {MakerDestinationError}
   * @throws {AssetError}
   */
  private async service(
    service: Service,
    { payload, target, task, root }: Invocation,
  ): Promise<TaskResult> {
    const tool: string = service.tool
    const request: ServiceRequest = MakerServices.serviceInput(service, root, payload)
    let input: Values = request.payload
    const lib: MakerLibrary = this.library()
    if (tool === 'maker_build_current_directory') {
      const { commit_cloud, ...rest }: Values = input
      input = MakerCommand.entries(root, target, rest)
      if (typeof commit_cloud === 'string') await MakerCommand.commit(lib, root, commit_cloud)
    }
    if (tool === 'generate_test_qrcode') {
      MakerCommand.publication(root, task, input)
      if (task.isSome()) return MakerVendor.qrcode(lib, target, task.get())
    }
    const value: Awaited<ReturnType<MakerLibrary['workspaceTool']>> = await MakerVendor.callTool(
      lib,
      tool,
      { ...input, target_dir: target },
      request.destination,
    )
    const response: ReceiptResult = MakerReceipt.serviceReceipt(
      value,
      input,
      (
        value: ReceiptFields,
        request: ReceiptFields,
        advise: (result: ReceiptFields) => void,
      ): string => service.render(value, request, advise),
      (message: string): string => MakerServices.serviceMessage(service, message),
    )
    if (task.isSome()) {
      const output: Option<(message: string) => void> = MakerCommand.output(task)
      if (output.isSome()) output.get()(response.summary)
      return { ...response, result: value, ...(!response.ok ? { error: response.summary } : {}) }
    }
    return { ...response }
  }

  private static containerHelp(entries: readonly [string, Command][]): number {
    const local: string[] = []
    for (const [key, c] of entries) {
      if (c.containerHint.length === 0) local.push('  npm run maker -- ' + key)
    }
    const lines: string[] = ['云端容器  项目和鉴权由宿主管理']
    if (local.length > 0) lines.push('工作区 CLI', ...local)
    console.log(lines.join('\n'))
    return 0
  }

  private static flag(key: string, f: Field): string {
    const flag: string =
      '  --' + key + (f.label.length > 0 ? ' <' + f.label + '>' : '') + (f.multiple ? '…' : '')
    // 参数标签中的汉字在终端占两列。
    const extra: number = Array.from(f.label).filter(
      (c: string): boolean => c >= '一' && c <= '鿿',
    ).length
    return (
      flag.padEnd(24 - extra) +
      '  ' +
      f.description +
      (f.choices.length > 0 ? '  ' + f.choices.join(' | ') : '')
    )
  }

  private static print(outcome: TaskResult): number {
    const text: string = Option.fromUndefined(outcome.summary)
      .filter((v: string): boolean => v.length > 0)
      .orElse(Option.fromUndefined(outcome.error))
      .getOr('')
    if (text.length > 0) {
      if (outcome.ok) console.log(text)
      else console.error(text)
    }
    return Option.fromUndefined(outcome.code).getOr(outcome.ok ? 0 : 1)
  }

  private async submit(input: Invocation): Promise<TaskResult> {
    const { root, task }: Invocation = input
    if (Dict.keys(input.payload).some((key: string): boolean => key !== 'message'))
      throw new MakerCommandError(
        '云端 submit 仅提交当前工作区，支持 --message。入口和多人设置由 .project/ 指定。',
      )
    const code: number = await this.project.run(['build'], root)
    if (code !== 0) return MakerCommand.result(code)
    const receipt: WorkspaceCommit = CloudWorkspace.commitWorkspace(
      root,
      z.string().default('更新游戏源码与编译产物').parse(input.payload.message),
    )
    const output: Option<(message: string) => void> = MakerCommand.output(task)
    if (output.isSome()) output.get()(receipt.summary)
    return { ...receipt }
  }
}
