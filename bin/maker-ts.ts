#!/usr/bin/env node
/**
 * @need implementation: impl-public-site
 * @need implementation: impl-bun-aot
 * @need implementation: impl-maker-command-selection
 * @need implementation: impl-maker-workspace-commands
 * @need implementation: impl-cli-error-stack
 */
import { CloudWorkspace } from './cloud.ts'
import type {
  PreviewArguments,
  PreviewProject,
  MetadataResult,
  MakerLibrary,
} from './maker/protocol.ts'
import type { RuntimeOptions } from './runtime-options.ts'
import type { RuntimeStack as Stack } from './maker/stack.ts'
import type { CompilerError } from '../src/compiler/BuildOutput.ts'
import { CheckedException, Option } from 'static-oop-for-aot'
import project from '../package.json' with { type: 'json' }
import { z } from 'zod'
import { existsSync, readFileSync } from 'node:fs'
import type { SourceMapReceiver } from '../src/cli/BuildCommand.ts'
import { MakerOutput } from './maker/output.ts'
import { MakerAdapter } from './maker/library.ts'
import { resolve } from 'node:path'

class MakerCli {
  private constructor() {}
  private static usage(): Map<string, string> {
    const common: string =
      '[--scenario 名称] [--expect 标记] [--width 宽] [--height 高] [--frames 帧数] [--json]'
    const memory: string = '[--runtime 同目录含Autoload和Res的运行时文件] [--case 测试名] ' + common
    const usage: Map<string, string> = new Map([
      ['init', '[--app-id ID | --create --name 名称]  新建或接管已有项目，复用当前绑定'],
      [
        'check',
        '[--project 目录] [--game-entry 相对路径] [--stages eslint,prettier|all|none] [--chunk-size 数量] [--json]',
      ],
      ['typecheck', ''],
      ['build', '[--reinit]'],
      ['dev', ''],
      ['verify', memory.replace('[--case 测试名]', '[--built | --case 测试名]')],
      [
        'preview',
        '[--mode both] [--runtime 原生可执行文件] [--case 测试名] [--screenshot-frame 帧] [--network] ' +
          common +
          '\nmaker-ts preview --mode validate ' +
          memory,
      ],
      ['architecture', ''],
      ['maker', '<命令> [参数]'],
    ])

    if (existsSync('workspaces/maker-empty-sdk/.emmylua')) usage.set('sync-sdk', '')

    return usage
  }
  /**
   * @throws {CompilerError}
   */
  private static async run(
    this: void,
    args: readonly string[],
    directory: string = process.cwd(),
    ...receivers: readonly SourceMapReceiver[]
  ): Promise<number> {
    const { Main }: typeof import('../src/bootstrap/main.ts') =
      await import('../src/bootstrap/main.ts')
    const code: number = await Main.run(args, directory, Option.fromUndefined(receivers[0]))
    /**
     * 绑定前平台尚未分配作者与项目身份，离线编译不生成虚构 UUID。
     * @need implementation: impl-maker-workspace-commands
     */
    if (
      code === 0 &&
      Option.fromUndefined(args[0]).getOr('') === 'build' &&
      existsSync(resolve(directory, 'maker.json'))
    ) {
      const target: string = resolve(directory)
      const { results }: Awaited<ReturnType<MakerLibrary['generateResourceMeta']>> =
        await MakerAdapter.load().generateResourceMeta(
          {
            target_dir: target,
            paths: ['built-assets', 'scripts'].filter((p: string): boolean =>
              existsSync(resolve(target, p)),
            ),
          },
          new AbortController().signal,
        )
      const changed: number = results.filter(
        (row: MetadataResult): boolean => row.status === 'generated' || row.status === 'repaired',
      ).length
      if (changed > 0) console.log('已补齐或修复 ' + String(changed) + ' 个产物元数据文件。')
    }
    return code
  }

  /**
   * @need implementation: impl-cloud-workflow
   * @throws {CompilerError}
   */
  private static async buildWorkspace(this: void): Promise<number> {
    const status: number = await MakerCli.run(['build'])
    if (status !== 0) return status
    if (CloudWorkspace.cloudWorkspace(process.cwd())) {
      const entrySchema: z.ZodType<PreviewProject> = z.object({
        entry: z.string().exactOptional(),
        'entry@client': z.string().exactOptional(),
        'entry@server': z.string().exactOptional(),
      })
      const config: PreviewProject = entrySchema.parse(
        JSON.parse(readFileSync('.project/project.json', 'utf8')),
      )
      const argumentsForBuild: PreviewArguments = await CloudWorkspace.previewArguments(config)
      await MakerAdapter.load().buildPreview(process.cwd(), {
        scriptsPath: argumentsForBuild.scriptsPath,
        ...Option.fromUndefined(argumentsForBuild.entry).mapOr({}, (value: string): object => ({
          entry: value,
        })),
        ...Option.fromUndefined(argumentsForBuild.entry_client).mapOr(
          {},
          (value: string): object => ({ entryClient: value }),
        ),
        ...Option.fromUndefined(argumentsForBuild.entry_server).mapOr(
          {},
          (value: string): object => ({ entryServer: value }),
        ),
      })
      console.log('云端预览已构建 ' + JSON.stringify(argumentsForBuild))
    }
    return status
  }
  private static async maker(args: readonly string[]): Promise<number> {
    const { MakerCommand }: typeof import('./maker/maker.ts') = await import('./maker/maker.ts')
    return new MakerCommand({ run: MakerCli.run }).run(args)
  }

  /**
   * @throws {CompilerError}
   */
  private static async main(args: readonly string[]): Promise<number> {
    const usage: Map<string, string> = MakerCli.usage()
    const name: string = Option.fromUndefined(args[0]).getOr('')
    if (name === '--version' && args.length === 1) {
      console.log(project.version)
      return 0
    }
    if (name === 'maker') return MakerCli.maker(args.slice(1))
    if (
      name.length === 0 ||
      name === 'help' ||
      name === '-h' ||
      name === '--help' ||
      args.includes('--help') ||
      args.includes('-h')
    ) {
      return MakerCli.help(name, args, usage)
    }
    if (!usage.has(name)) {
      console.error('未知命令 ' + name + '，运行 maker-ts --help 查看可用命令')
      return 2
    }
    if (name === 'init') return MakerCli.initialize(args)
    if (name === 'dev') return MakerCli.watch(args)
    if (name === 'verify' || name === 'preview') return MakerCli.preview(name, args)
    if (name === 'build' && args.length === 1) return MakerCli.buildWorkspace()
    if (
      name === 'build' &&
      args.length === 2 &&
      Option.fromUndefined(args[1]).getOr('') === '--reinit'
    ) {
      const { MakerInitializer }: typeof import('./maker/initialize.ts') =
        await import('./maker/initialize.ts')
      const code: number = await new MakerInitializer().run([])
      if (code !== 0) return code
      return MakerCli.buildWorkspace()
    }
    return MakerCli.run(args)
  }

  private static async help(
    name: string,
    args: readonly string[],
    commands: ReadonlyMap<string, string>,
  ): Promise<number> {
    const usage: Map<string, string> = new Map(commands)
    const topic: string =
      name === 'help' ? Option.fromUndefined(args[1]).getOr('') : name.startsWith('-') ? '' : name
    if (topic === 'maker') return MakerCli.maker(['help', ...args.slice(2)])
    if (topic.length > 0 && !usage.has(topic)) return 2
    if (CloudWorkspace.cloudWorkspace(process.cwd())) {
      usage.set('init', '（接管当前容器项目，复用宿主绑定）')
      usage.set('build', '[--reinit]  编译成功后自动更新在线预览')
      usage.set('maker', '<命令> [参数]  用 npm run maker -- --help 查看可用命令')
    }
    if (topic.length === 0) console.log('maker-ts --version')
    for (const [command, options] of usage)
      if (topic.length === 0 || command === topic)
        console.log(('maker-ts ' + command + ' ' + options).trim())
    return 0
  }
  /**
   * @throws {CompilerError}
   */
  private static async initialize(args: readonly string[]): Promise<number> {
    const root: string = process.cwd()
    const { ProjectScaffolder }: typeof import('../src/workspace/ProjectScaffolder.ts') =
      await import('../src/workspace/ProjectScaffolder.ts')
    const workspace: boolean =
      ProjectScaffolder.isWorkspace(root) || ProjectScaffolder.isOriginal(root)
    const bound: boolean = existsSync('maker.json') || existsSync('.maker-mcp/config.json')
    if (CloudWorkspace.cloudWorkspace(root) || bound || (workspace && args.length > 1)) {
      const { MakerInitializer }: typeof import('./maker/initialize.ts') =
        await import('./maker/initialize.ts')
      return new MakerInitializer().run(args.slice(1))
    }

    return MakerCli.run(args)
  }
  /**
   * @throws {CompilerError}
   */
  private static async preview(name: string, args: readonly string[]): Promise<number> {
    const { RuntimeCheck }: typeof import('./runtime-options.ts') =
      await import('./runtime-options.ts')
    let config: RuntimeOptions
    try {
      config = RuntimeCheck.runtimeOptions(name, args.slice(1))
    } catch (error: unknown) {
      return MakerCli.failure(error, 2)
    }
    if (config.mode === 'validate') {
      const { Validation }: typeof import('./validation.ts') = await import('./validation.ts')
      if (config.runtime.length > 0) {
        try {
          config.runtime = Validation.resourceDirectory(config.runtime)
        } catch (error: unknown) {
          return MakerCli.failure(error, 2)
        }
      }
      return Validation.validate(config)
    }
    if (config.name.length > 0) {
      const { PreviewCase }: typeof import('./preview-case.ts') = await import('./preview-case.ts')
      return PreviewCase.run(config)
    }
    const { MakerRuntime }: typeof import('./maker/runtime.ts') = await import('./maker/runtime.ts')
    const { RuntimeStack }: typeof import('./maker/stack.ts') = await import('./maker/stack.ts')
    const stack: Stack = new RuntimeStack(resolve('.'))
    const output: Console['log'] = console.log
    try {
      if (config.json) console.log = console.error
      const code: number = await MakerCli.run(['build'], process.cwd(), stack)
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
  private static failure(error: unknown, code: number): number {
    const message: string = MakerOutput.errorText(error)
    const argv: string[] = process.argv.slice(2)
    const command: string = Option.fromUndefined(argv[0]).getOr('')
    if (
      (command === 'preview' || command === 'verify' || command === 'check') &&
      argv.includes('--json')
    )
      console.log(JSON.stringify({ ok: false, errors: [message] }))
    console.error(message)
    return code
  }
  public static async start(): Promise<void> {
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
      await MakerCli.execute(argv)
    } catch (error: unknown) {
      process.exitCode = MakerCli.failure(error, 1)
    }
  }
  private static async execute(argv: readonly string[]): Promise<void> {
    try {
      process.exitCode = await MakerCli.main(argv)
    } catch (error: unknown) {
      if (error instanceof CheckedException) {
        process.exitCode = MakerCli.failure(error, 1)
      } else {
        throw error
      }
    }
  }

  private static async watch(args: readonly string[]): Promise<number> {
    if (args.length !== 1) {
      console.error('用法 maker-ts dev')
      return 2
    }
    const { DevelopmentWatch }: typeof import('./maker/dev.ts') = await import('./maker/dev.ts')
    await new DevelopmentWatch(process.cwd(), { run: MakerCli.buildWorkspace }).run()
    return 0
  }
}

await MakerCli.start()
