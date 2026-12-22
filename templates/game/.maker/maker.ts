import { makerLibrary, type WorkbenchTask, type TaskResult, type PreviewOwner } from './library.ts'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { z } from 'zod'
import { MakerProject } from './initialize.ts'
import { MakerConfiguration } from '../../../src/compiler/MakerConfiguration.ts'
import { RuntimeStack } from './stack.ts'

// @need implementation: impl-maker-command-selection
// @need implementation: impl-maker-workspace-commands
interface Invocation {
  args: string[]
  root: string
  payload?: Record<string, unknown>
  target?: string
  task?: WorkbenchTask
  owner?: PreviewOwner
}

interface Command {
  usage: string
  bound?: boolean
  build?: boolean
  configuration?: boolean
  workbench?: string
  tool?: string
  execute(input: Invocation): Promise<TaskResult>
}

const result = (code: number): TaskResult => ({ ok: code === 0, code })
const managed = new Set([
  'target_dir',
  'app_id',
  'build_trigger',
  'standalone',
  'scriptsPath',
  'files',
])
const workspace =
  '在 TS 游戏工作区根目录运行。maker-ts 自动处理项目绑定和产物目录，文件路径相对游戏根目录。'

export class MakerCommand {
  private readonly project: { run(args: string[], directory?: string): Promise<number> }
  private readonly library: typeof makerLibrary
  private readonly commands = new Map<string, Command>()

  public constructor(project: MakerCommand['project'], library = makerLibrary) {
    this.library = library
    this.project = project
    this.commands.set('login', {
      usage: '--pat-stdin',
      execute: async ({ args }) => {
        if (args.length !== 1 || args[0] !== '--pat-stdin')
          throw new Error('用法 maker-ts maker login --pat-stdin')
        const lib = this.library()
        await lib.runPatSet(lib.parseArgs(['login', ...args]), { json: true })
        return result(0)
      },
    })
    this.commands.set('doctor', {
      usage: '',
      execute: async () => this.status(),
    })
    for (const action of ['status', 'install', 'update', 'start', 'refresh', 'stop', 'logs']) {
      const selectable = ['start', 'install', 'update'].includes(action)
      this.commands.set('runtime ' + action, {
        usage: selectable
          ? '[--target desktop|web]' + (action === 'start' ? ' [--auth guest|player]' : '')
          : '',
        workbench: 'preview.' + action,
        build: action === 'start' || action === 'refresh',
        execute: (input) => this.runtime(action, input),
      })
    }
    for (const [name, tool, workbench] of [
      ['submit', 'maker_build_current_directory', 'build'],
      ['meta', 'generate_resource_meta'],
      ['image generate', 'generate_image'],
      ['image edit', 'edit_image'],
      ['model', 'create_3d_asset'],
      ['music', 'text_to_music'],
      ['video create', 'create_video_task'],
      ['video query', 'query_video_task'],
      ['sound generate', 'text_to_sound_effect'],
      ['dialogue', 'text_to_dialogue'],
      ['voice audition', 'audition_voices_for_character'],
      ['voice confirm', 'confirm_character_voice'],
      ['qrcode', 'generate_test_qrcode', 'qrcode'],
      ['whitelist', 'add_test_whitelist'],
      ['ads', 'get_ad_config'],
      ['feedback', 'get_debug_feedbacks'],
    ] as const)
      this.commands.set(name, {
        usage: (name === 'meta' ? '路径... | ' : '') + '[--input JSON | --input-file 文件]',
        bound: true,
        build: name === 'submit' || name === 'qrcode',
        configuration: name === 'meta' || name === 'ads' || name === 'whitelist',
        tool,
        ...(workbench ? { workbench } : {}),
        execute: (input) => this.service(tool, input),
      })
    for (const [name, usage, bound] of [
      ['apps', '[--all]', false],
      ['canvas audio-characters', '[--q 名称] [--with-lines]', true],
      [
        'logs watch',
        '[--interval 时长] [--timeout-ms 毫秒] [--max-polls 次数] [--max-consecutive-failures 次数] [--limit 条数] [--reset]',
        true,
      ],
    ] as const)
      this.commands.set(name, {
        usage,
        bound,
        configuration: name === 'canvas audio-characters',
        execute: (input) => this.local(name, input),
      })
  }

  private status(): TaskResult {
    const root = process.cwd()
    const target = MakerProject.target(root)
    const lib = this.library()
    const bound = existsSync('maker.json')
    const { status, issues, canBuild, canGenerateTestQrcode } = lib.inspectMakerProjectHealth(
      target,
      'status',
    )
    const initialization = lib.inspectMakerProjectInitialization(target)
    return {
      ok: true,
      value: {
        version: lib.version,
        workspace: root,
        bound,
        ...(bound ? { appId: MakerProject.boundApp() } : {}),
        health: {
          status,
          issues: issues.map((issue) => ({
            ...issue,
            path: issue.path
              .replace('.project/project.json', 'config/project.ts')
              .replace('.project/settings.json', 'config/settings.ts')
              .replace('.project/resources.json', 'config/resources.ts'),
          })),
          canBuild,
          canGenerateTestQrcode,
        },
        initialization: {
          status: initialization.status,
          missingFields: initialization.missingFields,
          error: initialization.error,
        },
        runtime: lib.previewInstallation(target).install_state,
      },
    }
  }

  private list(prefix: string) {
    return [...this.commands].filter(
      ([name]) => !prefix || name === prefix || name.startsWith(prefix + ' '),
    )
  }

  private usage(name: string, command: Command) {
    return ('maker-ts maker ' + name + ' ' + command.usage).trim()
  }

  private async help(name: string): Promise<number> {
    const entries = this.list(name)
    if (!entries.length) return this.unknown(name)
    const command = this.commands.get(name)
    if (command?.tool) {
      const { tools } = await this.library().listMakerTools()
      const found = tools.find((item) => item.name === command.tool)
      if (!found) throw new Error('Maker 未提供 ' + command.tool)
      const schema = found.inputSchema
      const properties = Object.fromEntries(
        Object.entries(schema.properties).filter(([field]) => !managed.has(field)),
      )
      if (name === 'submit') {
        for (const key of ['entry', 'entry_client', 'entry_server'])
          properties[key] = {
            type: 'string',
            description: '相对游戏根目录的 TS 入口，例如 src/main.ts。maker-ts 自动映射编译结果。',
          }
      }
      if (name === 'sound generate')
        properties.reference_image = {
          type: 'string',
          description: '游戏根目录相对路径、HTTP(S) URL 或 data URL。PNG/JPEG/WebP，最大 5 MiB。',
        }
      if (name === 'video query')
        properties.task_id = {
          type: 'string',
          description: '由 maker-ts maker video create 返回的任务 ID。',
        }
      console.log(
        JSON.stringify(
          {
            ...schema,
            description: workspace,
            properties,
            required: schema.required?.filter((field) => !managed.has(field)),
            usage: this.usage(name, command),
          },
          null,
          2,
        ),
      )
    } else if (name) console.log(entries.map(([key, value]) => this.usage(key, value)).join('\n'))
    else {
      const groups = Map.groupBy(entries, ([key]) => key.split(' ')[0]!)
      const lines = [
        'maker-ts maker <命令> [参数]',
        workspace + ' 用 <命令> --help 查看参数，服务命令支持 --input JSON 或 --input-file 文件。',
      ]
      for (const items of groups.values()) lines.push(items.map(([key]) => key).join(' | '))
      console.log(lines.join('\n'))
    }
    return 0
  }

  private unknown(name: string) {
    console.error('未知命令 ' + name + '，运行 maker-ts maker help 查看可用命令')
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
      if (
        args
          .slice(end)
          .some((arg) =>
            ['--target-dir', '--standalone'].includes(arg.split('=')[0]!.replaceAll('_', '-')),
          )
      )
        throw new Error('项目目录由工作区指定')
      if (args.length > end && !command.usage) {
        console.error('用法 ' + this.usage(name, command))
        return 2
      }
      const outcome = await this.dispatch(command, { args: args.slice(end), root: process.cwd() })
      if ('value' in outcome)
        console.log(
          typeof outcome.value === 'string' ? outcome.value : JSON.stringify(outcome.value),
        )
      else if (!('code' in outcome)) console.log(JSON.stringify(outcome))
      if (!outcome.ok && outcome.error) console.error(outcome.error)
      return typeof outcome.code === 'number' ? outcome.code : outcome.ok ? 0 : 1
    } catch (error) {
      console.error(error instanceof Error ? error.message : String(error))
      return 1
    }
  }

  private async dispatch(command: Command, input: Invocation): Promise<TaskResult> {
    const { root, task, args } = input
    task?.signal?.throwIfAborted()
    if (command.bound) {
      MakerProject.boundApp(root)
      input.target = MakerProject.target(root)
    }
    if (command.tool) {
      input.payload = this.input(command.tool, args)
      if (Object.keys(input.payload).some((key) => managed.has(key)))
        throw new Error('项目及提交方式由工作区绑定指定')
    }
    if (command.configuration) new MakerConfiguration(root).write(input.target!)
    if (command.build) {
      const build = result(await this.project.run(['build'], root))
      if (!build.ok) return { ...build, error: 'TS 构建失败，已停止本次操作。' }
      task?.signal?.throwIfAborted()
    }
    return command.execute(input)
  }

  public async workbench(task: WorkbenchTask, owner: PreviewOwner): Promise<TaskResult> {
    const root = dirname(task.project)
    try {
      if (resolve(task.project) !== MakerProject.target(root))
        return {
          ok: false,
          error: '工作台项目与当前游戏不匹配，请在 TS 游戏工作区运行 maker-ts maker doctor',
        }
      if (task.action === 'lua-lsp.check')
        return result(
          await this.project.run(['check', '--project', root, '--game-entry', 'src/main.ts'], root),
        )
      const command = [...this.commands.values()].find((entry) => entry.workbench === task.action)
      if (!command) return { ok: false, error: '工作区没有此操作 ' + task.action }
      return await this.dispatch(command, { args: [], root, task, owner })
    } catch (error) {
      return { ok: false, error: error instanceof Error ? error.message : String(error) }
    }
  }

  private async runtime(
    action: string,
    { root, args, task, owner }: Invocation,
  ): Promise<TaskResult> {
    const lib = this.library()
    const target = MakerProject.target(root)
    const options: Record<string, unknown> = { target_dir: target }
    if (['start', 'update', 'install'].includes(action)) {
      const request = lib.parseArgs(['runtime', ...args])
      if (request.positionals.length) throw new Error('请使用命名参数')
      const schema = z.strictObject({ target: z.enum(['desktop', 'web']).optional() })
      Object.assign(
        options,
        action === 'start'
          ? schema.extend({ auth: z.enum(['guest', 'player']).optional() }).parse(request.options)
          : schema.parse(request.options),
      )
      if (task?.previewTarget) options.target = task.previewTarget
      if (task?.previewAuthMode && action === 'start') options.auth = task.previewAuthMode
    }
    if (action === 'update') options.update = true
    if (action === 'logs') options.tail = true
    const session = action === 'start' && !owner ? new lib.PreviewOwner() : owner
    let stack: RuntimeStack
    const translate = (message: string) => {
      if (!stack) {
        if (!existsSync(resolve(target, 'scripts'))) return message
        stack = new RuntimeStack(target)
      }
      return stack.map(message)
    }
    const output = task?.onOutput
    let response: TaskResult
    try {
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
      return { ok: false, error: translate(error instanceof Error ? error.message : String(error)) }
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
    return response
  }

  private async local(name: string, { args, target }: Invocation): Promise<TaskResult> {
    const lib = this.library()
    const request = lib.parseArgs([...name.split(' '), ...args])
    const { options } = request
    if ('app_id' in options || 'scope' in options) throw new Error('项目及设置范围由工作区指定')
    if (target) options.target_dir = target
    options.json = true
    await lib.invokeLocal(request)
    return result(Number(process.exitCode || 0))
  }

  private async service(
    tool: string,
    { payload, target: directory, task, root }: Invocation,
  ): Promise<TaskResult> {
    const input = payload!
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
          !existsSync(resolve(target, 'scripts', entry))
        )
          throw new Error('提交入口应为本次构建的 src/ 下的 TS 文件 ' + source)
        input[key] = entry
        input.scriptsPath = 'scripts'
      }
    }
    if (tool === 'generate_resource_meta') {
      const { paths } = z.strictObject({ paths: z.array(z.string()).min(1).max(100) }).parse(input)
      const value = await lib.generateResourceMeta(
        { paths, target_dir: root },
        new AbortController().signal,
      )
      return { ok: value.success, value }
    }
    if (tool === 'generate_test_qrcode') {
      const orientation = task ? task.confirmedOrientation : input.confirmed_screen_orientation
      if (orientation !== undefined || task?.publication) {
        const publication = { ...task?.publication }
        if (orientation !== undefined)
          publication.screen_orientation = z.enum(['portrait', 'landscape']).parse(orientation)
        await MakerProject.completeProject(root, { taptap_publish: publication })
        new MakerConfiguration(root).write(target)
      }
      if (task) return lib.executeQrcodeCommand(target, task.confirmedOrientation, undefined, task)
    }
    const value = await lib.workspaceTool(tool, { ...input, target_dir: target })
    if (task) {
      const summary = value.content.map((item) => item.text).join('\n')
      task.onOutput?.(summary)
      return {
        ok: !value.isError,
        summary,
        result: value,
        ...(value.isError ? { error: summary } : {}),
      }
    }
    return { ok: !value.isError, value }
  }
  private input(tool: string, args: string[]): Record<string, unknown> {
    if (args.length === 0) return {}
    if (tool === 'generate_resource_meta' && !args[0]!.startsWith('-')) return { paths: args }
    const [flag, value] = z
      .tuple([z.enum(['--input', '--input-file']), z.string().min(1)])
      .parse(args)
    const json = flag === '--input-file' ? readFileSync(resolve(value), 'utf8') : value
    return z.record(z.string(), z.unknown()).parse(JSON.parse(json))
  }
}
