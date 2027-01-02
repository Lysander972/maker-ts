import type { AssetError } from '../../compiler/AssetConfig.ts'
import { Option, Dict, CheckedException } from 'static-oop-for-aot'
import type { MakerDestinationError } from '../../application/maker/destination.ts'
import {
  type ServiceResult,
  type WorkspaceStatus,
  type ServiceRequest,
  type ToolResponse,
  type HealthIssue,
  type WorkbenchTask,
  type TaskResult,
  type PreviewOwner,
} from '../../application/maker/protocol.ts'
import { resolve } from 'node:path'
import { MakerOutput } from '../../application/maker/output.ts'

import { MakerOptions, type Field, type Fields, type Values } from './options.ts'
import { MakerServices, type Service } from './services.ts'
import { MakerReceipt, type ReceiptFields } from './receipts.ts'

import {
  MakerWorkflow,
  type Invocation,
  type Operation,
} from '../../application/maker/MakerWorkflow.ts'
/**
 * @need implementation: impl-maker-command-selection
 * @need implementation: impl-maker-workspace-commands
 * @need implementation: impl-cli-error-stack
 */
interface CommandAction {
  about: string
  fields: Fields
  execute(input: Invocation): Promise<TaskResult>
}
interface CommandOptions extends Omit<Operation, 'execute'> {
  guide: readonly string[]
  example: string
  containerHint: string
}
interface Command extends CommandAction, CommandOptions {}
interface CommandDraft extends CommandAction, Partial<CommandOptions> {}
export class MakerCommand {
  private readonly workflow: MakerWorkflow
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
  private readonly commands: Map<string, Command> = new Map<string, Command>()
  public constructor(workflow: MakerWorkflow) {
    this.workflow = workflow
    this.register('login', {
      containerHint: '容器由宿主 Maker MCP 鉴权，无需登录。',
      about: '从标准输入读取 Maker 个人访问令牌。',
      fields: { 'pat-stdin': MakerOptions.option('', '从标准输入读取 PAT', { required: true }) },
      execute: (): Promise<TaskResult> => this.workflow.login(),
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
        execute: async (input: Invocation): Promise<TaskResult> => {
          const result: TaskResult = await this.workflow.runtime(action, input)
          if (input.task.isNone()) result.summary = MakerReceipt.runtime(action, result)
          return result
        },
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
        execute: (input: Invocation): Promise<TaskResult> =>
          this.workflow.local(
            name,
            input,
            (value: Parameters<typeof MakerReceipt.apps>[0]): void => {
              const message: string = render(value)
              if (message.length > 0) console.log(message)
            },
          ),
      })
  }

  private async status(cloudPath: string): Promise<TaskResult> {
    const root: string = process.cwd()
    const {
      status,
      issues,
      canBuild,
      canGenerateTestQrcode,
      initialization,
      appId,
      residue,
      cloud,
      version,
      engine,
      workspace,
      diff,
    }: WorkspaceStatus = await this.workflow.status(root, cloudPath)
    const state: string = workspace ? (residue.length > 0 ? '仍有残留' : '已接管') : '未接管'
    const summary: string[] = [
      '工作区  ' + state,
      ...residue.map((path: string): string => '原版残留  ' + path),
      'Maker ' + version + '  ' + root,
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
      '引擎  ' + engine,
      ...issues.map((issue: HealthIssue): string => issue.path + '  ' + issue.message),
    ]
    const missing: Option<readonly string[]> = Option.fromUndefined(initialization.missingFields)
    if (missing.isSome() && missing.value.length > 0)
      summary.push('缺少  ' + missing.value.join('、'))
    const error: Option<string> = Option.fromUndefined(initialization.error)
    if (error.isSome()) summary.push(error.get())
    summary.push(...diff)
    return { ok: true, summary: summary.join('\n') }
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
    const cloud: boolean = this.workflow.inContainer(process.cwd())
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
    const first: Option<string> = Option.fromUndefined(args[0])
    if (first.isNone() || first.get() === '' || first.get() === 'help')
      return this.help(args.slice(1).join(' '))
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
    if (command.containerHint.length > 0 && this.workflow.inContainer(process.cwd())) {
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
      return await this.workflow.dispatch(command, input)
    } catch (error: unknown) {
      if (error instanceof CheckedException) {
        return { ok: false, error: MakerOutput.errorText(error) }
      } else {
        throw error
      }
    }
  }
  public async workbench(task: WorkbenchTask, owner: PreviewOwner): Promise<TaskResult> {
    const root: string = resolve(task.project)
    try {
      if (!MakerWorkflow.workspace(root))
        return {
          ok: false,
          error: '工作台项目与当前游戏不匹配，请在 TS 游戏工作区运行 npm run maker -- doctor',
        }
      if (task.action === 'lua-lsp.check') return await this.workflow.check(root)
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

  /**
   * @throws {MakerDestinationError}
   * @throws {AssetError}
   */
  private async service(service: Service, input: Invocation): Promise<TaskResult> {
    const request: ServiceRequest = MakerServices.serviceInput(service, input.root, input.payload)
    return this.workflow.service(
      service.tool,
      input,
      request,
      (value: ToolResponse, parameters: Values): ServiceResult =>
        MakerReceipt.serviceReceipt(
          value,
          parameters,
          (
            fields: ReceiptFields,
            request: ReceiptFields,
            advise: (result: ReceiptFields) => void,
          ): string => service.render(fields, request, advise),
          (message: string): string => MakerServices.serviceMessage(service, message),
        ),
    )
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

  /**
   * @fallback 上游省略退出码时，按命令成功或失败返回进程状态 0 或 1。
   */
  private static print(outcome: TaskResult): number {
    const text: Option<string> = Option.fromUndefined(outcome.summary)
      .filter((v: string): boolean => v.length > 0)
      .orElse(Option.fromUndefined(outcome.error))
    if (text.isSome() && text.value.length > 0) {
      if (outcome.ok) console.log(text.value)
      else console.error(text.value)
    }
    return Option.fromUndefined(outcome.code).getOr(outcome.ok ? 0 : 1)
  }
}
