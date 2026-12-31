import { ProjectScaffolder } from '../../src/workspace/ProjectScaffolder.ts'
import { cloudWorkspace, commitWorkspace } from '../cloud.ts'
import { makerLibrary, type WorkbenchTask, type TaskResult, type PreviewOwner } from './library.ts'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { z } from 'zod'
import { MakerProject } from './initialize.ts'
import { MakerConfiguration } from '../../src/compiler/MakerConfiguration.ts'
import { RuntimeStack } from './stack.ts'
import { MakerRuntime } from './runtime.ts'
import type { SourceMapReceiver } from '../../src/cli/BuildCommand.ts'
import { MakerOutput } from './output.ts'

import { MakerOptions, type Field, type Fields, type Values } from './options.ts'
import { services, serviceInput, serviceMessage, type Service } from './services.ts'
import { MakerReceipt } from './receipts.ts'

/**
 * @need implementation: impl-maker-command-selection
 * @need implementation: impl-maker-workspace-commands
 * @need implementation: impl-cli-error-stack
 */
interface Invocation {
  root: string
  payload: Values
  target?: string
  task?: WorkbenchTask
  owner?: PreviewOwner
  stack?: RuntimeStack
}
type RuntimeCommandSpec = readonly [string, string, Fields, readonly string[] | undefined]

type LocalCommandSpec = readonly [string, string, Fields, (value: unknown) => string]

interface Command {
  about: string
  guide?: readonly string[]
  fields: Fields
  example?: string
  containerHint?: string
  bound?: boolean
  build?: boolean
  configuration?: boolean
  workbench?: string
  execute(input: Invocation): Promise<TaskResult>
}
const result = (code: number): TaskResult => ({ ok: code === 0, code })
/**
 * @need implementation: impl-cloud-workflow
 */
export class MakerCommand {
  private readonly project: {
    run(args: string[], directory?: string, receive?: SourceMapReceiver): Promise<number>
  }
  private readonly library: typeof makerLibrary
  private readonly inContainer: typeof cloudWorkspace
  private readonly commands = new Map<string, Command>()

  public constructor(
    project: MakerCommand['project'],
    library = makerLibrary,
    inContainer = cloudWorkspace,
  ) {
    this.inContainer = inContainer
    this.library = library
    this.project = project
    this.commands.set('login', {
      containerHint: '容器由宿主 Maker MCP 鉴权，无需登录。',
      about: '从标准输入读取 Maker 个人访问令牌。',
      fields: { 'pat-stdin': MakerOptions.option('', '从标准输入读取 PAT', { required: true }) },
      execute: async () => {
        const lib = this.library()
        await lib.runPatSet(lib.parseArgs(['login', '--pat-stdin']), { json: true, silent: true })
        return { ok: true, summary: 'Maker 登录成功' }
      },
    })
    this.commands.set('doctor', {
      about: '查看当前工作区的绑定、项目诊断和引擎状态。',
      guide: [
        '开始或恢复工作时先核对当前项目。未绑定时可用 npm run maker -- apps 查询项目，再用 npm run init 绑定。',
      ],
      fields: { 'cloud-diff': MakerOptions.option('路径', '查看云端工作区状态和该路径的差异') },
      execute: async ({ payload }) => this.status(payload.cloud_diff),
    })
    const target = MakerOptions.choices('desktop web', '运行目标，默认 desktop')
    const runtimeCommands: readonly RuntimeCommandSpec[] = [
      ['status', '查看引擎安装和会话状态。', {}, undefined],
      ['install', '安装引擎。', { target }, ['运行时会自动补装缺少的引擎，也可提前安装。']],
      ['update', '更新引擎。', { target }, undefined],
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
      ['stop', '停止当前试玩。', {}, undefined],
      ['logs', '查看最新运行日志和对应的 TS 位置。', {}, undefined],
    ]
    for (const [action, about, fields, guide] of runtimeCommands)
      this.commands.set('runtime ' + action, {
        about: about,
        fields: fields,
        ...(guide === undefined ? {} : { guide }),
        build: action === 'start' || action === 'refresh',
        workbench: 'preview.' + action,
        execute: (input: Invocation): Promise<TaskResult> => this.runtime(action, input),
      })
    for (const service of services)
      this.commands.set(service.name, {
        ...service,
        guide: [...service.guide, '请求中断时先核对远端结果、任务状态和用量，避免重复请求。'],
        bound: true,
        execute: (input) => this.service(service, input),
      })
    const localCommands: readonly LocalCommandSpec[] = [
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
      this.commands.set(name, {
        about: about,
        fields: fields,
        ...(name === 'apps'
          ? {
              containerHint: '容器使用宿主当前项目，用 npm run maker -- doctor 查看工作区。',
            }
          : {}),
        bound: name !== 'apps',
        configuration: name === 'canvas audio-characters',
        execute: async ({ payload, target }) => {
          const options = { ...payload, ...(target === undefined ? {} : { target_dir: target }) }
          await this.library().invokeLocal(
            { command: name.split(' '), positionals: [], options },
            (value) => {
              const message: string = render(value)
              if (message.length > 0) console.log(message)
            },
          )
          return result(0)
        },
      })
  }

  private async status(cloudPath: unknown): Promise<TaskResult> {
    const root = process.cwd()
    const target = MakerProject.target(root)
    const lib = this.library()
    const cloud = this.inContainer(root)
    const { status, issues, canBuild, canGenerateTestQrcode } = lib.inspectMakerProjectHealth(
      target,
      'status',
    )
    const initialization = lib.inspectMakerProjectInitialization(target)
    const appId =
      !cloud && (existsSync('maker.json') || cloudPath) ? MakerProject.boundApp(root) : undefined
    const residue = ProjectScaffolder.residue(root)
    const workspace = ProjectScaffolder.isWorkspace(root)
      ? residue.length > 0
        ? '仍有残留'
        : '已接管'
      : '未接管'
    const summary = [
      '工作区  ' + workspace,
      ...residue.map((path) => '原版残留  ' + path),
      'Maker ' + lib.version + '  ' + root,
      cloud
        ? '云端容器  当前项目由宿主管理，云服务使用会话中的 Maker MCP'
        : appId
          ? '已绑定  ' + appId
          : '未绑定，可离线构建',
      '项目  ' +
        status +
        '  ·  构建' +
        (canBuild ? '可用' : '受阻') +
        '  ·  测试二维码' +
        (canGenerateTestQrcode ? '可用' : '待配置'),
      cloud ? '引擎  .cli/UrhoXRuntime' : '引擎  ' + lib.previewInstallation(target).install_state,
      ...issues.map((issue) => issue.path + '  ' + issue.message),
    ]
    if (initialization.missingFields !== undefined && initialization.missingFields.length > 0)
      summary.push('缺少  ' + initialization.missingFields.join('、'))
    if (initialization.error !== undefined) summary.push(initialization.error)
    if (appId !== undefined && typeof cloudPath === 'string') {
      const { branch, head, files } = await lib.getCloudGitStatus(appId)
      summary.push('云端  ' + branch + '  ' + head)
      const file = files.find((item) => item.path === cloudPath)
      if (file === undefined) summary.push('云端改动列表中未找到 ' + cloudPath)
      else {
        summary.push(file.indexStatus + file.worktreeStatus + '  ' + file.path)
        for (const staged of [true, false]) {
          const status = staged ? file.indexStatus : file.worktreeStatus
          if (status.trim().length > 0 && status !== '?')
            summary.push((await lib.getCloudGitDiff(appId, { path: cloudPath, staged })).patch)
        }
      }
    }
    return { ok: true, summary: summary.join('\n') }
  }
  private list(prefix: string) {
    return [...this.commands].filter(
      ([name]) => prefix.length === 0 || name === prefix || name.startsWith(prefix + ' '),
    )
  }

  private help(name: string): number {
    const entries = this.list(name)
    if (entries.length === 0) return this.unknown(name)
    const command = this.commands.get(name)
    const cloud = this.inContainer(process.cwd())
    if (cloud === true && command === undefined) {
      const local: string[] = []
      for (const [key, c] of entries) {
        if (c.containerHint === undefined) local.push('  npm run maker -- ' + key)
      }
      const lines = ['云端容器  项目和鉴权由宿主管理']
      if (local.length > 0) lines.push('工作区 CLI', ...local)
      console.log(lines.join('\n'))
      return 0
    }
    if (cloud === true && command !== undefined) {
      if (command.containerHint !== undefined) {
        console.log(command.containerHint)
        return 0
      }
    }
    if (cloud && name === 'doctor') {
      console.log(
        'npm run maker -- doctor\n查看当前容器项目和引擎状态。云端差异在当前仓库用 git status 查看。',
      )
      return 0
    }
    if (command === undefined) {
      console.log(
        [
          'npm run maker -- <命令> [选项]',
          '用 npm run maker -- <命令> --help 查看参数。',
          ...entries.map(([key, c]) => key.padEnd(26) + '  ' + c.about),
        ].join('\n'),
      )
      return 0
    }
    if (command.workbench === 'build' && cloud) {
      console.log(
        'npm run maker -- submit [--message 说明]\n构建后提交当前云端仓库。npm run build 会同步更新在线预览。',
      )
      return 0
    }
    const fields: readonly [string, Field][] = Object.entries(command.fields)
    const heading = 'npm run maker -- ' + name
    const lines = [heading + (fields.length ? ' [选项]' : ''), command.about]
    if (command.guide)
      lines.push('', '操作指引', ...command.guide.map((item: string) => '  ' + item))
    for (const required of [true, false]) {
      const group = fields.filter(([, f]) => !!f.required === required)
      if (!group.length) continue
      lines.push('', required ? '必填' : '可选')
      for (const [key, f] of group) {
        const flag = '  --' + key + (f.label ? ' <' + f.label + '>' : '') + (f.multiple ? '…' : '')
        // 参数标签中的汉字在终端占两列。
        const extra = [...f.label].filter((c) => c >= '一' && c <= '鿿').length
        lines.push(
          flag.padEnd(24 - extra) +
            '  ' +
            f.description +
            (f.choices ? '  ' + f.choices.join(' | ') : ''),
        )
      }
    }
    if (command.example) lines.push('', heading + ' ' + command.example)
    console.log(lines.join('\n'))
    return 0
  }

  private unknown(name: string) {
    console.error('未知命令 ' + name + '，运行 npm run maker -- help 查看可用命令')
    return 2
  }

  public async run(args: string[]): Promise<number> {
    try {
      const [first] = args
      if (!first || first === 'help') return await this.help(args.slice(1).join(' '))
      const helpIndex = args.findIndex((arg) => arg === '--help' || arg === '-h')
      if (helpIndex >= 0) return await this.help(args.slice(0, helpIndex).join(' '))
      let end = 0
      for (const [index, part] of args.entries()) {
        if (part.startsWith('-')) break
        const prefix = args.slice(0, index + 1).join(' ')
        if (this.commands.has(prefix)) {
          end = index + 1
          break
        }
        if (!this.list(prefix).length) break
      }
      if (!end) return await this.help(args.join(' '))
      const name = args.slice(0, end).join(' ')
      const command = this.commands.get(name)!
      if (command.containerHint && this.inContainer(process.cwd())) {
        console.error(command.containerHint)
        return 1
      }
      let payload: Values
      try {
        payload = MakerOptions.parse(args.slice(end), command.fields)
      } catch (error) {
        const issue = error instanceof Error ? error.message : String(error)
        const message = issue.startsWith('Unknown option')
          ? '未知选项 ' + issue.split("'")[1]
          : issue.startsWith('Option ') && issue.includes('argument')
            ? '请为 ' + issue.split("'")[1] + ' 提供参数'
            : issue
        console.error(
          message + '\n用法  npm run maker -- ' + name + ' --help\n' + MakerOutput.errorText(error),
        )
        return 2
      }
      const outcome = await this.dispatch(command, { root: process.cwd(), payload })
      const text = outcome.summary || outcome.error
      if (text) {
        if (outcome.ok) console.log(text)
        else console.error(text)
      }
      return typeof outcome.code === 'number' ? outcome.code : outcome.ok ? 0 : 1
    } catch (error) {
      console.error(MakerOutput.errorText(error))
      return 1
    }
  }

  /**
   * @fallback 云端提交未指定说明时使用游戏源码和产物的统一提交说明。
   * @need implementation: impl-cloud-workflow
   */
  private async dispatch(command: Command, input: Invocation): Promise<TaskResult> {
    const { root, task } = input
    task?.signal?.throwIfAborted()
    const cloud = this.inContainer(root)
    if (command.workbench === 'build' && cloud) {
      if (Object.keys(input.payload).some((key) => key !== 'message'))
        throw new Error(
          '云端 submit 仅提交当前工作区，支持 --message。入口和多人设置由 .project/ 指定。',
        )
      const code = await this.project.run(['build'], root)
      if (code !== 0) return result(code)
      const receipt = commitWorkspace(
        root,
        String(input.payload.message ?? '更新游戏源码与编译产物'),
      )
      task?.onOutput?.(receipt.summary)
      return receipt
    }
    if (cloud && input.payload.cloud_diff !== undefined)
      return { ok: false, error: '当前仓库就是云端工作区，用 git status 和 git diff 查看改动。' }
    if (command.bound) {
      if (!cloud) MakerProject.boundApp(root)
      input.target = MakerProject.target(root)
    }
    if (command.configuration) MakerConfiguration.load(root)
    if (command.build) {
      if (command.workbench?.startsWith('preview.')) input.stack = new RuntimeStack(root)
      const build = result(await this.project.run(['build'], root, input.stack))
      if (!build.ok) return { ...build, error: 'TS 构建失败，已停止本次操作。' }
      task?.signal?.throwIfAborted()
    }
    return command.execute(input)
  }

  public async workbench(task: WorkbenchTask, owner: PreviewOwner): Promise<TaskResult> {
    const root = resolve(task.project)
    try {
      if (!existsSync(resolve(root, '.project/project.json')))
        return {
          ok: false,
          error: '工作台项目与当前游戏不匹配，请在 TS 游戏工作区运行 npm run maker -- doctor',
        }
      if (task.action === 'lua-lsp.check')
        return result(await this.project.run(['check', '--project', root], root))
      const command = [...this.commands.values()].find((entry) => entry.workbench === task.action)
      if (command === undefined) return { ok: false, error: '工作区没有此操作 ' + task.action }
      return await this.dispatch(command, { payload: {}, root, task, owner })
    } catch (error) {
      return { ok: false, error: MakerOutput.errorText(error) }
    }
  }

  private async runtime(
    action: string,
    { root, payload, task, owner, stack }: Invocation,
  ): Promise<TaskResult> {
    const lib = this.library()
    const target = MakerProject.target(root)
    if (!existsSync(target))
      throw new Error('请在 TS 游戏工作区根目录执行，首次使用先运行 npm run init。')
    const options: Values = { ...payload, target_dir: target }
    if (task?.previewTarget && (action === 'start' || action === 'install' || action === 'update'))
      options.target = task.previewTarget
    if (task?.previewAuthMode && action === 'start') options.auth = task.previewAuthMode
    if (action === 'update') options.update = true
    if (action === 'logs') options.tail = true
    const session = action === 'start' && !owner ? new lib.PreviewOwner() : owner
    if (!stack) {
      const { ProjectCommand } = await import('../../src/bootstrap/ProjectCommand.ts')
      stack = new RuntimeStack(target, {
        load: () => ProjectCommand.sourceMaps(root),
      })
    }
    const runtimeStack = stack
    const translate = (raw: string) => runtimeStack.map(MakerOutput.makerText(raw))
    const output = task?.onOutput
    let response: TaskResult
    let warning = ''
    try {
      if (action === 'start' || action === 'refresh') {
        const selected = action === 'start' ? options.target : lib.previewSession(target).target
        if (action === 'start' || selected)
          warning = await MakerRuntime.prepare(
            lib,
            target,
            { web: selected === 'web' },
            task?.signal,
          )
      }
      response = await lib.executePreviewOperation(
        action === 'update' ? 'install' : action,
        options,
        task?.signal,
        session,
        output && ((message) => output(translate(message))),
        [],
        task?.onProgress,
      )
    } catch (error) {
      return { ok: false, error: translate(MakerOutput.errorText(error)) }
    } finally {
      if (warning) {
        if (output) output(warning)
        else console.warn(warning)
      }
    }
    if (action === 'start' && session && !owner && response.ok && response.process_alive) {
      const stop = () => void session.close()
      process.once('SIGINT', stop)
      process.once('SIGTERM', stop)
    }
    if (response.logs)
      response.logs = response.logs.map((row) => ({ ...row, text: translate(row.text) }))
    if (response.errors) response.errors = response.errors.map(translate)
    if (response.error) response.error = translate(response.error)
    if (!task) response.summary = MakerReceipt.runtime(action, response)
    return response
  }
  private async service(
    service: Service,
    { payload, target: directory, task, root }: Invocation,
  ): Promise<TaskResult> {
    const tool = service.tool
    const { payload: input, destination } = serviceInput(service, root, payload)
    const target = directory!
    const lib = this.library()
    if (tool === 'maker_build_current_directory') {
      input.build_trigger = 'explicit_remote_build'
      for (const key of ['entry', 'entry_client', 'entry_server']) {
        if (!(key in input)) continue
        const source = z.string().parse(input[key]).replaceAll('\\', '/')
        const entry = source.slice(4, -3) + '.lua'
        if (
          !source.startsWith('src/') ||
          !source.endsWith('.ts') ||
          source.split('/').includes('..') ||
          !existsSync(resolve(root, source)) ||
          !existsSync(resolve(target, MakerConfiguration.scripts, entry))
        )
          throw new Error('提交入口应为本次构建的 src/ 下的 TS 文件 ' + source)
        input[key] = entry
        input.scriptsPath = MakerConfiguration.scripts
      }
      if (!('scriptsPath' in input)) {
        const config = MakerConfiguration.load(root)
        input.scriptsPath = MakerConfiguration.scripts
        for (const [key, file] of config.entries)
          input[key.replace('@', '_')] = file.slice(0, -3) + '.lua'
      }
      if (typeof input.commit_cloud === 'string') {
        const path = input.commit_cloud
        delete input.commit_cloud
        const appId = MakerProject.appId(root)
        const { head, files } = await lib.getCloudGitStatus(appId)
        if (!files.some((file) => file.path === path))
          throw new Error('云端改动列表中未找到 ' + path)
        const { commitSha } = await lib.commitCloudGit(appId, {
          message: 'chore: commit cloud changes',
          paths: [path],
          expectedHead: head,
        })
        console.log('云端提交  ' + commitSha + '  ' + path)
      }
    }
    if (tool === 'generate_test_qrcode') {
      const orientation = task ? task.confirmedOrientation : input.confirmed_screen_orientation
      if (orientation !== undefined || task?.publication) {
        const publication = { ...task?.publication }
        if (orientation !== undefined)
          publication.screen_orientation = z.enum(['portrait', 'landscape']).parse(orientation)
        MakerProject.completeProject(root, { taptap_publish: publication })
        MakerConfiguration.load(root)
      }
      if (task) return lib.executeQrcodeCommand(target, task.confirmedOrientation, undefined, task)
    }
    const value = await lib.workspaceTool(tool, { ...input, target_dir: target }, destination)
    const response = MakerReceipt.serviceReceipt(value, input, service.render, (message) =>
      serviceMessage(service, message),
    )
    if (task) {
      task.onOutput?.(response.summary)
      return { ...response, result: value, ...(!response.ok ? { error: response.summary } : {}) }
    }
    return { ...response }
  }
}
