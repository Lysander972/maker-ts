#!/usr/bin/env node
/**
 * @need implementation: impl-public-site
 * @need implementation: impl-bun-aot
 * @need implementation: impl-maker-command-selection
 * @need implementation: impl-maker-workspace-commands
 * @need implementation: impl-cli-error-stack
 */
import { CloudWorkspace } from '../cli/cloud.ts'
import type { RuntimeOptions } from '../cli/runtime-options.ts'
import type { RuntimeStack as Stack } from '../cli/maker/stack.ts'
import type { CompilerError } from '../compiler/BuildOutput.ts'
import { CheckedException, Option } from 'static-oop-for-aot'
import project from '../../package.json' with { type: 'json' }
import { existsSync } from 'node:fs'
import { MakerOutput } from '../cli/maker/output.ts'
import { resolve } from 'node:path'

interface Command {
  usage: string
  run(args: readonly string[]): Promise<number>
}

/**
 * @need implementation: impl-maker-c4-architecture
 */
export class Main {
  private constructor() {}

  private static commands(): Map<string, Command> {
    const cloud: boolean = CloudWorkspace.cloudWorkspace(process.cwd())
    const common: string =
      '[--scenario 名称] [--expect 标记] [--width 宽] [--height 高] [--frames 帧数] [--json]'
    const memory: string = '[--runtime 同目录含Autoload和Res的运行时文件] [--case 测试名] ' + common
    const commands: Map<string, Command> = new Map<string, Command>([
      [
        'init',
        {
          usage: cloud
            ? '（接管当前容器项目，复用宿主绑定）'
            : '[--app-id ID | --create --name 名称]  新建或接管已有项目，复用当前绑定',
          run: Main.initialize,
        },
      ],
      [
        'check',
        {
          usage:
            '[--project 目录] [--game-entry 相对路径] [--stages eslint,prettier|all|none] [--chunk-size 数量] [--json]',
          run: async (args: readonly string[]): Promise<number> =>
            (await import('./ProjectCommand.ts')).ProjectCommand.check(args),
        },
      ],
      [
        'typecheck',
        {
          usage: '',
          run: async (): Promise<number> =>
            (await import('./ProjectCommand.ts')).ProjectCommand.typecheck(),
        },
      ],
      [
        'build',
        { usage: cloud ? '[--reinit]  编译成功后自动更新在线预览' : '[--reinit]', run: Main.build },
      ],
      ['dev', { usage: '', run: Main.watch }],
      [
        'verify',
        {
          usage: memory.replace('[--case 测试名]', '[--built | --case 测试名]'),
          run: (args: readonly string[]): Promise<number> => Main.preview('verify', args),
        },
      ],
      [
        'preview',
        {
          usage:
            '[--mode both] [--runtime 原生可执行文件] [--case 测试名] [--screenshot-frame 帧] [--network] ' +
            common +
            '\nmaker-ts preview --mode validate ' +
            memory,
          run: (args: readonly string[]): Promise<number> => Main.preview('preview', args),
        },
      ],
      [
        'architecture',
        {
          usage: '',
          run: async (): Promise<number> => {
            const {
              RequirementsCli,
            }: typeof import('@lilysandros/requirements-trace/RequirementsCli') =
              await import('@lilysandros/requirements-trace/RequirementsCli')
            return RequirementsCli.run(process.cwd(), ['architecture'])
          },
        },
      ],
      [
        'maker',
        {
          usage: cloud ? '<命令> [参数]  用 npm run maker -- --help 查看可用命令' : '<命令> [参数]',
          run: Main.maker,
        },
      ],
    ])
    if (existsSync('workspaces/maker-empty-sdk/.emmylua'))
      commands.set('sync-sdk', { usage: '', run: Main.syncSdk })
    return commands
  }

  public static async run(argv: readonly string[]): Promise<number> {
    const name: string = Option.fromUndefined(argv[0]).getOr('')
    if (name === '--version' && argv.length === 1) {
      console.log(project.version)
      return 0
    }
    const commands: Map<string, Command> = Main.commands()
    const args: readonly string[] = argv.slice(1)
    const topic: string = Main.topic(name, args)
    if (topic.length === 0) return Main.help(commands)
    const command: Option<Command> = Option.fromUndefined(commands.get(topic))
    if (command.isNone()) {
      console.error('未知命令 ' + topic + '，运行 maker-ts --help 查看可用命令')
      return 2
    }
    if (topic === 'maker')
      return command.value.run(name === 'help' ? ['help', ...args.slice(1)] : args)
    const help: boolean = name === 'help' || args.includes('--help') || args.includes('-h')
    if (help || (command.value.usage.length === 0 && args.length > 0)) {
      const usage: string = ('maker-ts ' + topic + ' ' + command.value.usage).trim()
      if (help) console.log(usage)
      else console.error('用法 ' + usage)
      return help ? 0 : 2
    }
    return command.value.run(args)
  }

  private static help(commands: ReadonlyMap<string, Command>): number {
    console.log('maker-ts --version')
    for (const [name, command] of commands)
      console.log(('maker-ts ' + name + ' ' + command.usage).trim())
    return 0
  }

  private static topic(name: string, args: readonly string[]): string {
    if (name === 'help') return Option.fromUndefined(args[0]).getOr('')
    return name === '-h' || name === '--help' ? '' : name
  }

  private static async maker(this: void, args: readonly string[]): Promise<number> {
    const { MakerCommand }: typeof import('../cli/maker/maker.ts') =
      await import('../cli/maker/maker.ts')
    const { ProjectCommand }: typeof import('./ProjectCommand.ts') =
      await import('./ProjectCommand.ts')
    return new MakerCommand(ProjectCommand).run(args)
  }

  private static async syncSdk(this: void): Promise<number> {
    const { SyncSdkCommand }: typeof import('../cli/SyncSdkCommand.ts') =
      await import('../cli/SyncSdkCommand.ts')
    const { LuaDeclarationAnalyzer }: typeof import('../sdk/LuaDeclarationAnalyzer.ts') =
      await import('../sdk/LuaDeclarationAnalyzer.ts')
    const {
      TypeScriptDeclarationSerializer,
    }: typeof import('../sdk/TypeScriptDeclarationSerializer.ts') =
      await import('../sdk/TypeScriptDeclarationSerializer.ts')
    return new SyncSdkCommand(
      new LuaDeclarationAnalyzer(),
      new TypeScriptDeclarationSerializer(),
    ).run()
  }

  /** @throws {CompilerError} */
  private static async build(this: void, args: readonly string[]): Promise<number> {
    if (args.length > 0) {
      if (args.length !== 1 || Option.fromUndefined(args[0]).getOr('') !== '--reinit') {
        console.error('用法 maker-ts build [--reinit]')
        return 2
      }
      const { MakerInitializer }: typeof import('./MakerInitializer.ts') =
        await import('./MakerInitializer.ts')
      const code: number = await new MakerInitializer().run([])
      if (code !== 0) return code
    }
    return (await import('./ProjectCommand.ts')).ProjectCommand.buildWorkspace()
  }

  /** @throws {CompilerError} */
  private static async initialize(this: void, args: readonly string[]): Promise<number> {
    const root: string = process.cwd()
    const { ProjectScaffolder }: typeof import('../workspace/ProjectScaffolder.ts') =
      await import('../workspace/ProjectScaffolder.ts')
    const workspace: boolean =
      ProjectScaffolder.isWorkspace(root) || ProjectScaffolder.isOriginal(root)
    const bound: boolean = existsSync('maker.json') || existsSync('.maker-mcp/config.json')
    if (CloudWorkspace.cloudWorkspace(root) || bound || (workspace && args.length > 0)) {
      const { MakerInitializer }: typeof import('./MakerInitializer.ts') =
        await import('./MakerInitializer.ts')
      return new MakerInitializer().run(args)
    }
    if (args.length > 0) {
      console.error('用法 maker-ts init')
      return 2
    }
    const { InitCommand }: typeof import('../cli/InitCommand.ts') =
      await import('../cli/InitCommand.ts')
    const { GitWorkspaceAdapter }: typeof import('../infrastructure/GitWorkspaceAdapter.ts') =
      await import('../infrastructure/GitWorkspaceAdapter.ts')
    return new InitCommand(new ProjectScaffolder(), new GitWorkspaceAdapter()).run(workspace)
  }
  /** @throws {CompilerError} */
  private static async watch(this: void): Promise<number> {
    const { DevelopmentWatch }: typeof import('../cli/maker/dev.ts') =
      await import('../cli/maker/dev.ts')
    const { ProjectCommand }: typeof import('./ProjectCommand.ts') =
      await import('./ProjectCommand.ts')
    await new DevelopmentWatch(process.cwd(), ProjectCommand.buildWorkspace).run()
    return 0
  }
  /**
   * @throws {CompilerError}
   */
  private static async preview(name: string, args: readonly string[]): Promise<number> {
    const { RuntimeCheck }: typeof import('../cli/runtime-options.ts') =
      await import('../cli/runtime-options.ts')
    let config: RuntimeOptions
    try {
      config = RuntimeCheck.runtimeOptions(name, args)
    } catch (error: unknown) {
      return Main.failure(error, 2, [name, ...args])
    }
    if (config.mode === 'validate') {
      const { Validation }: typeof import('./validation.ts') = await import('./validation.ts')
      if (config.runtime.length > 0) {
        try {
          config.runtime = Validation.resourceDirectory(config.runtime)
        } catch (error: unknown) {
          return Main.failure(error, 2, [name, ...args])
        }
      }
      return Validation.validate(config)
    }
    if (config.name.length > 0) {
      const { PreviewCase }: typeof import('./preview-case.ts') = await import('./preview-case.ts')
      return PreviewCase.run(config)
    }
    const { MakerRuntime }: typeof import('../cli/maker/runtime.ts') =
      await import('../cli/maker/runtime.ts')
    const { RuntimeStack }: typeof import('../cli/maker/stack.ts') =
      await import('../cli/maker/stack.ts')
    const stack: Stack = new RuntimeStack(resolve('.'))
    const output: Console['log'] = console.log
    try {
      if (config.json) console.log = console.error
      const { ProjectCommand }: typeof import('./ProjectCommand.ts') =
        await import('./ProjectCommand.ts')
      const code: number = await ProjectCommand.build(process.cwd(), Option.Some(stack))
      if (code !== 0) {
        if (config.json)
          output(JSON.stringify({ ok: false, errors: ['项目构建失败，详见标准错误输出'] }))
        return code
      }
    } finally {
      console.log = output
    }
    return new MakerRuntime().run(config, stack)
  }
  /** @external-input-exempt Node 进程入口接收原始异常。 */
  private static failure(error: unknown, code: number, argv: readonly string[]): number {
    const message: string = MakerOutput.errorText(error)
    const command: string = Option.fromUndefined(argv[0]).getOr('')
    if (
      (command === 'preview' || command === 'verify' || command === 'check') &&
      argv.includes('--json')
    )
      console.log(JSON.stringify({ ok: false, errors: [message] }))
    console.error(message)
    return code
  }
  public static async start(...checks: readonly (() => void)[]): Promise<void> {
    const argv: string[] = process.argv.slice(2)
    if (
      Option.fromUndefined(process.versions.bun).isNone() &&
      argv.length > 0 &&
      Option.fromUndefined(argv[0]).getOr('') !== '--version'
    ) {
      /**
       * @need implementation: impl-tool-cache
       */
      const { MakerEnvironment }: typeof import('#maker-environment') =
        await import('#maker-environment')
      MakerEnvironment.configureCache()
      ;(await import('tsx/esm/api')).register()
    }
    try {
      if (Option.fromUndefined(argv[0]).getOr('') !== 'init') for (const check of checks) check()
      await Main.execute(argv)
    } catch (error: unknown) {
      process.exitCode = Main.failure(error, 1, argv)
    }
  }
  private static async execute(argv: readonly string[]): Promise<void> {
    try {
      process.exitCode = await Main.run(argv)
    } catch (error: unknown) {
      if (error instanceof CheckedException) {
        process.exitCode = Main.failure(error, 1, argv)
      } else {
        throw error
      }
    }
  }
}
await (import.meta.main ? Main.start() : Promise.resolve())
