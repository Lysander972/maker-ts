import {
  makerLibrary,
  type WorkbenchTask,
  type TaskResult,
  type PreviewOwner,
  type SvgContract,
} from './library.ts'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { z } from 'zod'
import { MakerInitializer, MakerProject } from './initialize.ts'
import { MakerRuntime } from './runtime.ts'
import { DevelopmentWatch } from './dev.ts'
import { RuntimeStack } from './stack.ts'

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
  fileScope?: boolean
  svg?: SvgContract
  build?: boolean
  workbench?: string
  tool?: string
  execute(input: Invocation): Promise<TaskResult>
}

const result = (code: number): TaskResult => ({ ok: code === 0, code })
const managed = new Set(['target_dir', 'app_id', 'build_trigger', 'standalone'])
const runtimeOptions =
  '[--runtime 文件] [--scenario 名称] [--expect 标记] [--width 宽] [--height 高]'

export class MakerCommand {
  private readonly library: typeof makerLibrary
  private readonly commands = new Map<string, Command>()

  public constructor(
    project: { run(args: string[], directory?: string): Promise<number> },
    library = makerLibrary,
  ) {
    this.library = library
    this.commands.set('init', {
      usage: '[--app-id ID | --create --name 名称]',
      execute: async ({ args }) => result(await new MakerInitializer().run(args)),
    })
    this.commands.set('login', {
      usage: '--pat-stdin',
      execute: async ({ args }) => {
        if (args.length !== 1 || args[0] !== '--pat-stdin')
          throw new Error('用法 pnpm run maker login --pat-stdin')
        const lib = this.library()
        await lib.runPatSet(lib.parseArgs(['login', ...args]), { json: true })
        return result(0)
      },
    })
    this.commands.set('version', {
      usage: '',
      execute: async () => ({ ok: true, value: this.library().version }),
    })
    const status: Command = { usage: '', execute: async () => this.status() }
    this.commands.set('status', status)
    this.commands.set('doctor', status)
    this.commands.set('check', {
      usage: '[--json]',
      workbench: 'lua-lsp.check',
      execute: async ({ args, root }) =>
        result(
          await project.run(
            ['check', ...args, '--project', root, '--game-entry', 'src/main.ts'],
            root,
          ),
        ),
    })
    this.commands.set('import', {
      usage: 'assets/ui/<相对路径>.ui.json',
      execute: async ({ args }) => result(await project.run(['import', ...args])),
    })
    this.commands.set('build', {
      usage: '[--reinit]',
      execute: async ({ args, root }) => {
        if (args.length === 1 && args[0] === '--reinit') {
          const code = await new MakerInitializer().run([])
          if (code !== 0) return result(code)
          args = []
        }
        return result(await project.run(['build', ...args], root))
      },
    })
    this.commands.set('typecheck', {
      usage: '',
      execute: async ({ root }) => result(await project.run(['typecheck'], root)),
    })
    this.commands.set('dev', {
      usage: '',
      execute: async ({ root }) => {
        await new DevelopmentWatch(root, project).run()
        return result(0)
      },
    })
    for (const name of ['verify', 'preview'])
      this.commands.set(name, {
        usage:
          runtimeOptions +
          (name === 'preview' ? ' [--mode both|validate] [--screenshot-frame 帧]' : ''),
        build: true,
        execute: async ({ args }) => result(await new MakerRuntime().run([name, ...args])),
      })
    this.commands.set('trace', {
      usage: '<脚本.lua:行[:列] 或堆栈>',
      execute: async ({ args, root }) => {
        if (!args.length) throw new Error('请提供 Lua 堆栈或脚本位置')
        return { ok: true, value: new RuntimeStack(MakerProject.target(root)).map(args.join(' ')) }
      },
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
      ['image batch', 'batch_generate_images'],
      ['image edit', 'edit_image'],
      ['model', 'create_3d_asset'],
      ['music', 'text_to_music'],
      ['video create', 'create_video_task'],
      ['video query', 'query_video_task'],
      ['sound generate', 'text_to_sound_effect'],
      ['sound batch', 'batch_sound_effects'],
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
        tool,
        ...(workbench ? { workbench } : {}),
        execute: (input) => this.service(tool, input),
      })
    for (const [name, usage, bound] of [
      ['apps', '[--all]', false],
      ['image compress', '--input 文件 --output 文件', false],
      ['git status', '', true],
      ['git sync', '', true],
      ['git push', '[--message 消息]', true],
      ['git cloud-status', '', true],
      ['git cloud-diff', '[--path 路径] [--staged]', true],
      ['git cloud-commit', '--message 消息 [--expected-head 版本] (--all | 路径...)', true],
      ['settings get', '', true],
      [
        'settings set',
        '[--build-preview-preference 值] [--canvas-creation-preference 值] [--ui-workflow-preference 值] [--auto-open-workbench 值] [--reset | --reset-keys 键]',
        true,
      ],
      [
        'logs watch',
        '[--interval 时长] [--timeout-ms 毫秒] [--max-polls 次数] [--max-consecutive-failures 次数] [--limit 条数] [--reset]',
        true,
      ],
      [
        'console open',
        '[--page 页面] [--session-id ID] [--category 分类] [--template-q 查询] [--wait-canvas]',
        true,
      ],
      ['console status', '', false],
      ['console stop', '', false],
      ['plugin inspect', '[--client codex|workbuddy|dsh]', false],
      ['plugin migrate', '[--client codex|workbuddy|dsh] --confirm', false],
      ['plugin restore', '[--client codex|workbuddy|dsh] --confirm', false],
    ] as const)
      this.commands.set(name, {
        usage,
        bound,
        build: name === 'git push',
        execute: (input) => this.local(name, input),
      })
  }

  private status(): TaskResult {
    const target = MakerProject.target()
    const lib = this.library()
    const bound = existsSync('maker.json')
    return {
      ok: true,
      value: {
        version: lib.version,
        bound,
        ...(bound ? { appId: MakerProject.boundApp() } : {}),
        health: lib.inspectMakerProjectHealth(target, 'status'),
        initialization: lib.inspectMakerProjectInitialization(target),
        runtime: lib.previewInstallation(target).install_state,
      },
    }
  }

  // 普通 check、build 和暂存树检查无需加载发行包。
  private loadLocalCommands() {
    if (this.commands.has('ui capabilities')) return
    const lib = this.library()
    const { svg, ...groups } = lib.declarations()
    for (const [group, entries] of Object.entries(groups)) {
      for (const [action, fields] of Object.entries(entries)) {
        const name = group + ' ' + action
        const usage = [...new Set(fields)]
          .filter((field) => !managed.has(field) && !['json', 'no_open', 'env'].includes(field))
          .map(
            (field) =>
              '[--' +
              field.replaceAll('_', '-') +
              (lib.booleanOptions.has(field) ? '' : ' 值') +
              ']',
          )
          .join(' ')
        this.commands.set(name, {
          usage: action === 'capabilities' ? '' : usage,
          bound: action !== 'capabilities' && fields.includes('target_dir'),
          execute: (input) =>
            action === 'capabilities' ? this.capabilities(group) : this.local(name, input),
        })
      }
    }
    for (const [action, contract] of Object.entries(svg)) {
      const name = 'svg ' + action
      const normalized = this.svgContract(contract)
      const usage = normalized.usage.slice(('pnpm run maker ' + name).length).trim()
      this.commands.set(name, {
        usage,
        svg: normalized,
        fileScope: action === 'render',
        bound: contract.flags.some((f) => f.flag === '--target-dir'),
        execute: (input) =>
          action === 'capabilities' || action === 'help'
            ? this.capabilities('svg')
            : this.local(name, input),
      })
    }
  }

  private svgContract(contract: SvgContract): SvgContract {
    const usage = contract.usage
      .replace('taptap-maker svg ', 'pnpm run maker svg ')
      .replace('(--target-dir PATH | --standalone) ', '')
      .replace(' --target-dir PATH', '')
      .replace(' [--no-open]', '')
      .replace(' [--json]', '')
    const flags = contract.flags.filter(
      ({ flag }) => !['--target-dir', '--standalone', '--no-open', '--json'].includes(flag),
    )
    return { usage, flags }
  }

  private async capabilities(group: string): Promise<TaskResult> {
    const lib = this.library()
    const data = { ...lib.descriptions[group]!() }
    const entries = this.list(group)
    const usage = entries.map(([name, c]) => this.usage(name, c))
    if (group === 'svg') {
      const contracts = Object.fromEntries(
        entries.map(([name, command]) => [name.slice(4), command.svg]),
      )
      return {
        ok: true,
        value: { ...data, commands: Object.keys(contracts), usage, commandContracts: contracts },
      }
    }
    if (group === 'canvas')
      data.guides = {
        overview: '.agents/skills/taptap-maker-local/references/canvas.md',
        video: '.agents/skills/taptap-maker-local/references/canvas-video.md',
        instruction: '从 TS 游戏工作区读取指南。actions 为页面操作，usage 包含所有命令。',
      }
    if (group === 'ui')
      data.open = 'open 返回工作台地址。preview 和 layout 需要当前项目已连接的编辑器页面。'
    const clean = JSON.stringify(data, (_key, value) => {
      if (typeof value !== 'string') return value
      const text = value
        .replaceAll('--target-dir <bound project absolute path> ', '')
        .replaceAll(' --target-dir PATH', '')
      return text.startsWith(group + ' ') ? 'pnpm run maker ' + text : text
    })
    return { ok: true, value: { ...JSON.parse(clean), usage } }
  }

  private list(prefix: string) {
    return [...this.commands].filter(
      ([name]) => !prefix || name === prefix || name.startsWith(prefix + ' '),
    )
  }

  private usage(name: string, command: Command) {
    return ('pnpm run maker ' + name + ' ' + command.usage).trim()
  }

  private async help(name: string): Promise<number> {
    this.loadLocalCommands()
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
      console.log(
        JSON.stringify(
          {
            ...schema,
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
        'pnpm run maker <命令> [参数]',
        '用 <命令> --help 查看参数，服务命令支持 --input JSON 或 --input-file 文件。',
      ]
      const descriptions = this.library().descriptions
      for (const [group, items] of groups) {
        if (Object.hasOwn(descriptions, group))
          lines.push(
            group +
              ' — ' +
              String(items.length) +
              ' 项操作，运行 pnpm run maker ' +
              group +
              ' --help',
          )
        else lines.push(items.map(([key]) => key).join(' | '))
      }
      console.log(lines.join('\n'))
    }
    return 0
  }

  private unknown(name: string) {
    console.error('未知命令 ' + name + '，运行 pnpm run maker help 查看可用命令')
    return 2
  }

  public async run(args: string[]): Promise<number> {
    try {
      const [first] = args
      if (!first || first === 'help') return await this.help(args.slice(1).join(' '))
      const helpIndex = args.findIndex((arg) => arg === '--help' || arg === '-h')
      if (helpIndex >= 0) return await this.help(args.slice(0, helpIndex).join(' '))
      if (!this.commands.has(first)) this.loadLocalCommands()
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
    if (
      command.bound &&
      !(command.fileScope && args.some((arg) => arg === '--file' || arg.startsWith('--file=')))
    ) {
      MakerProject.boundApp(root)
      input.target = MakerProject.target(root)
    }
    if (command.tool) {
      input.payload = this.input(command.tool, args)
      if (Object.keys(input.payload).some((key) => managed.has(key)))
        throw new Error('项目及提交方式由工作区绑定指定')
    }
    if (command.build) {
      const build = await this.commands.get('build')!.execute({ root, args: [] })
      if (!build.ok) return { ...build, error: 'TS 构建失败，已停止本次操作。' }
      task?.signal?.throwIfAborted()
    }
    return command.execute(input)
  }

  public async workbench(task: WorkbenchTask, owner: PreviewOwner): Promise<TaskResult> {
    const command = [...this.commands.values()].find((entry) => entry.workbench === task.action)
    if (!command) return { ok: false, error: '工作区没有此操作 ' + task.action }
    const root = dirname(task.project)
    try {
      if (resolve(task.project) !== MakerProject.target(root))
        return { ok: false, error: '工作台项目必须指向 TS 游戏工作区的 build-artifacts' }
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
    const response = await lib.executePreviewOperation(
      action === 'update' ? 'install' : action,
      options,
      task?.signal,
      session,
      task?.onOutput,
      [],
      task?.onProgress,
    )
    if (action === 'start' && session && !owner && response.ok && response.process_alive) {
      const stop = () => void session.close()
      process.once('SIGINT', stop)
      process.once('SIGTERM', stop)
    }
    if (
      (response.logs?.length || response.errors?.length || response.error) &&
      existsSync(resolve(target, 'scripts'))
    ) {
      const stack = new RuntimeStack(target)
      if (response.logs)
        response.logs = response.logs.map((row) => ({ ...row, text: stack.map(row.text) }))
      if (response.errors) response.errors = response.errors.map((line) => stack.map(line))
      if (response.error) response.error = stack.map(response.error)
    }
    return response
  }

  private async local(name: string, { args, target }: Invocation): Promise<TaskResult> {
    const lib = this.library()
    const request = lib.parseArgs([...name.split(' '), ...args])
    const { command, options } = request
    const [group, action = ''] = command
    if ('app_id' in options || 'scope' in options) throw new Error('项目及设置范围由工作区指定')
    if ('input_file' in options)
      options.input_file = resolve(z.string().min(1).parse(options.input_file))
    if (target) options.target_dir = target
    const open = action === 'open' && group !== 'canvas'
    if (open) options.no_open = true
    options.json = true
    try {
      if (group === 'settings' && action === 'set') options.scope = 'project'
      await lib.invokeLocal(request, (task, owner) => this.workbench(task, owner))
      return result(Number(process.exitCode || 0))
    } finally {
      if (!open || process.exitCode) await lib.closeConsole()
    }
  }

  private async service(
    tool: string,
    { payload, target: directory, task }: Invocation,
  ): Promise<TaskResult> {
    const input = payload!
    const target = directory!
    const lib = this.library()
    if (tool === 'maker_build_current_directory') input.build_trigger = 'explicit_remote_build'
    if (tool === 'generate_resource_meta') {
      const { paths } = z.strictObject({ paths: z.array(z.string()).min(1).max(100) }).parse(input)
      const value = await lib.generateResourceMeta(
        { paths, target_dir: target },
        new AbortController().signal,
      )
      return { ok: value.success, value }
    }
    if (tool === 'generate_test_qrcode' && task)
      return lib.executeQrcodeCommand(target, task.confirmedOrientation, undefined, task)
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
