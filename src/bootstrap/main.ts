#!/usr/bin/env node
/**
 * @need implementation: impl-public-site
 * @need implementation: impl-bun-aot
 * @need implementation: impl-maker-command-selection
 * @need implementation: impl-maker-workspace-commands
 * @need implementation: impl-cli-error-stack
 */
import type { CompilerError } from '../compiler/BuildOutput.ts'
import type { Option } from 'static-oop-for-aot'
import project from '../../package.json' with { type: 'json' }
import { existsSync } from 'node:fs'
import { parseArgs } from 'node:util'
import assert from 'node:assert/strict'

interface BuildOptions {
  readonly reinit: boolean
  readonly assets: string
}

interface Command {
  usage: string
  run(args: readonly string[]): Promise<number>
}

/**
 * @need implementation: impl-maker-c4-architecture
 */
export class Main {
  private constructor() {}

  private static async commands(): Promise<Map<string, Command>> {
    const { CloudWorkspace }: typeof import('../application/cloud.ts') =
      await import('../application/cloud.ts')
    const cloud: boolean = CloudWorkspace.cloudWorkspace(process.cwd())
    const { GameCommands }: typeof import('../workspace/GameCommands.ts') =
      await import('../workspace/GameCommands.ts')
    const { Option }: typeof import('static-oop-for-aot') = await import('static-oop-for-aot')
    const common: string =
      '[--scenario 名称] [--expect 标记] [--width 宽] [--height 高] [--frames 帧数] [--json]'
    const commands: Map<string, Command> = new Map<string, Command>([
      [
        GameCommands.init.name,
        {
          usage: cloud
            ? '（接管当前容器项目，复用宿主绑定）'
            : '[--app-id ID | --create --name 名称]  新建或接管已有项目，复用当前绑定',
          run: Main.initialize,
        },
      ],
      [
        GameCommands.check.name,
        {
          usage:
            '[--project 目录] [--game-entry 相对路径] [--stages eslint,prettier|all|none] [--chunk-size 数量] [--json]',
          run: async (args: readonly string[]): Promise<number> =>
            (await import('./ProjectCommand.ts')).ProjectCommand.checkCommand().run(args),
        },
      ],
      [
        GameCommands.types.name,
        {
          usage: '',
          run: async (): Promise<number> =>
            (await import('./ProjectCommand.ts')).ProjectCommand.typecheck(),
        },
      ],
      [
        GameCommands.build.name,
        {
          usage: '[--reinit] [--assets JSON]' + (cloud ? '  编译成功后自动更新在线预览' : ''),
          run: Main.build,
        },
      ],
      [GameCommands.watch.name, { usage: '', run: Main.watch }],
      [
        GameCommands.runtime.name,
        {
          usage: '[--runtime 运行时文件] [--built | --case 测试名] ' + common,
          run: (args: readonly string[]): Promise<number> =>
            Main.preview(GameCommands.runtime.name, args),
        },
      ],
      [
        GameCommands.visual.name,
        {
          usage:
            '[--runtime 原生可执行文件] [--case 测试名] [--screenshot-frame 帧] [--network] ' +
            common,
          run: (args: readonly string[]): Promise<number> =>
            Main.preview(GameCommands.visual.name, args),
        },
      ],
      [
        GameCommands.architecture.name,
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
        GameCommands.maker.name,
        {
          usage: cloud ? '<命令> [参数]  用 npm run maker -- --help 查看可用命令' : '<命令> [参数]',
          run: Main.maker,
        },
      ],
    ])
    const registered: Map<string, Command> = new Map()
    for (const command of GameCommands.all) {
      if (command.script.startsWith('maker-ts ')) {
        const handler: Option<Command> = Option.fromUndefined(commands.get(command.name))
        assert.ok(handler.isSome(), command.name)
        registered.set(command.name, handler.value)
        continue
      }
      registered.set(command.name, {
        usage: '[参数]  ' + command.description,
        run: async (args: readonly string[]): Promise<number> =>
          (await import('../infrastructure/NpmInstall.ts')).NpmInstall.script(command.name, args),
      })
    }
    if (existsSync('src/maintenance/build-maker.ts'))
      registered.set('sync-sdk', { usage: '', run: Main.syncSdk })
    return registered
  }

  public static async run(argv: readonly string[]): Promise<number> {
    const [name = '']: readonly string[] = argv
    if (name === '--version' && argv.length === 1) {
      console.log(project.version)
      return 0
    }
    const { Option }: typeof import('static-oop-for-aot') = await import('static-oop-for-aot')
    const commands: Map<string, Command> = await Main.commands()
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
    if (name === 'help') {
      const [topic = '']: readonly string[] = args
      return topic
    }
    return name === '-h' || name === '--help' ? '' : name
  }

  private static async maker(this: void, args: readonly string[]): Promise<number> {
    const { MakerCommand }: typeof import('../cli/maker/maker.ts') =
      await import('../cli/maker/maker.ts')
    const { ProjectCommand }: typeof import('./ProjectCommand.ts') =
      await import('./ProjectCommand.ts')
    const { MakerAdapter }: typeof import('../infrastructure/maker/library.ts') =
      await import('../infrastructure/maker/library.ts')
    const { MakerWorkflow }: typeof import('../application/maker/MakerWorkflow.ts') =
      await import('../application/maker/MakerWorkflow.ts')
    return new MakerCommand(new MakerWorkflow(ProjectCommand, MakerAdapter.load)).run(args)
  }

  private static async syncSdk(this: void): Promise<number> {
    const { DevKit }: typeof import('../sdk/DevKit.ts') = await import('../sdk/DevKit.ts')
    const { MakerVendor }: typeof import('../infrastructure/maker/vendor.ts') =
      await import('../infrastructure/maker/vendor.ts')
    const kit: import('../sdk/DevKit.ts').DevKit = await DevKit.sync(MakerVendor.load())
    const { SyncSdkCommand }: typeof import('../application/SyncSdkCommand.ts') =
      await import('../application/SyncSdkCommand.ts')
    const { LuaDeclarationAnalyzer }: typeof import('../sdk/LuaDeclarationAnalyzer.ts') =
      await import('../sdk/LuaDeclarationAnalyzer.ts')
    const {
      TypeScriptDeclarationSerializer,
    }: typeof import('../sdk/TypeScriptDeclarationSerializer.ts') =
      await import('../sdk/TypeScriptDeclarationSerializer.ts')
    return new SyncSdkCommand(
      new LuaDeclarationAnalyzer(kit.version),
      new TypeScriptDeclarationSerializer(),
    ).run(kit)
  }

  /** @throws {CompilerError} */
  private static async build(this: void, args: readonly string[]): Promise<number> {
    const { ProjectCommand }: typeof import('./ProjectCommand.ts') =
      await import('./ProjectCommand.ts')
    let options: BuildOptions
    try {
      options = parseArgs({
        args: [...args],
        options: {
          reinit: { type: 'boolean', default: false },
          assets: { type: 'string', default: '{}' },
        },
      }).values
    } catch (error: unknown) {
      if (error instanceof TypeError) {
        console.error('用法 maker-ts build [--reinit] [--assets JSON]')
        return 2
      } else {
        throw error
      }
    }
    if (options.reinit) {
      const code: number = await ProjectCommand.initializer().run([], true)
      if (code !== 0) return code
    }
    return ProjectCommand.buildWorkspace(options.assets)
  }

  /** @throws {CompilerError} */
  private static async initialize(this: void, args: readonly string[]): Promise<number> {
    return (await import('./ProjectCommand.ts')).ProjectCommand.initializer().run(args)
  }
  /** @throws {CompilerError} */
  private static async watch(this: void): Promise<number> {
    const { DevelopmentWatch }: typeof import('../infrastructure/dev.ts') =
      await import('../infrastructure/dev.ts')
    const { ProjectCommand }: typeof import('./ProjectCommand.ts') =
      await import('./ProjectCommand.ts')
    await new DevelopmentWatch(process.cwd(), ProjectCommand.buildWorkspace).run()
    return 0
  }
  /**
   * @throws {CompilerError}
   */
  private static async preview(name: string, args: readonly string[]): Promise<number> {
    const { ProjectCommand }: typeof import('./ProjectCommand.ts') =
      await import('./ProjectCommand.ts')
    const { MakerAdapter }: typeof import('../infrastructure/maker/library.ts') =
      await import('../infrastructure/maker/library.ts')
    const { PreviewCommand }: typeof import('../cli/PreviewCommand.ts') =
      await import('../cli/PreviewCommand.ts')
    const { WebEngine }: typeof import('../infrastructure/WebEngine.ts') =
      await import('../infrastructure/WebEngine.ts')
    const { Preview }: typeof import('../application/preview-case.ts') =
      await import('../application/preview-case.ts')
    return new PreviewCommand(
      new Preview(ProjectCommand, new WebEngine(MakerAdapter.load), MakerAdapter.load),
    ).run(name, args)
  }
  /** @external-input-exempt Node 进程入口接收原始异常。 */
  private static async failure(
    error: unknown,
    code: number,
    argv: readonly string[],
  ): Promise<number> {
    const { MakerOutput }: typeof import('../application/maker/output.ts') =
      await import('../application/maker/output.ts')
    const message: string = MakerOutput.errorText(error)
    const [command = '']: readonly string[] = argv
    if (
      (command === 'test:visual' || command === 'test:runtime' || command === 'check') &&
      argv.includes('--json')
    )
      console.log(JSON.stringify({ ok: false, errors: [message] }))
    console.error(message)
    return code
  }
  public static async start(...checks: readonly (() => void)[]): Promise<void> {
    const argv: string[] = process.argv.slice(2)
    const [name = '']: readonly string[] = argv
    if (name !== 'init') for (const check of checks) check()
    try {
      const { Option }: typeof import('static-oop-for-aot') = await import('static-oop-for-aot')
      if (
        Option.fromUndefined(process.versions.bun).isNone() &&
        argv.length > 0 &&
        name !== '--version'
      ) {
        /**
         * @need implementation: impl-tool-cache
         */
        const { MakerEnvironment }: typeof import('#maker-environment') =
          await import('#maker-environment')
        MakerEnvironment.configureCache()
        ;(await import('tsx/esm/api')).register()
      }
      process.exitCode = await Main.run(argv)
    } catch (error: unknown) {
      process.exitCode = await Main.failure(error, 1, argv)
    }
  }
}
await (import.meta.main ? Main.start() : Promise.resolve())
