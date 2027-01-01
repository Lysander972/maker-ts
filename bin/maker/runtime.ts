import type { MakerLibrary } from './protocol.ts'
import { Option } from 'static-oop-for-aot'
import { createHash, type Hash } from 'node:crypto'
import { MakerAdapter, type TaskResult, type ValidationOptions } from './library.ts'
import type { RuntimeStack } from './stack.ts'
import { MakerOutput } from './output.ts'
import {
  type Dirent,
  statSync,
  existsSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from 'node:fs'
import { join, resolve } from 'node:path'
import { z } from 'zod'
import { RuntimeCheck, type Assessment, type RuntimeOptions } from '../runtime-options.ts'
import { MakerProject } from './initialize.ts'

/**
 * @need implementation: impl-cli-runtime-workflows
 * @need implementation: impl-cli-error-stack
 */
class RuntimeExecutionError extends Error {
  private readonly operation: string = 'MAKER_RUNTIME_EXECUTION'
  public get code(): string {
    return this.operation
  }
  public constructor(message: string) {
    super(message)
  }
}
interface RuntimeSize {
  readonly appId: string
  readonly bytes: number
}
interface RuntimeLog {
  readonly text: string
}
interface RuntimeInvocation {
  readonly runtime_version: string
}
interface RuntimeEntry {
  entry: Option<string>
  'entry@client': Option<string>
}
interface RuntimeTarget {
  web: boolean
  validation: boolean
}
export class MakerRuntime {
  private static readonly size: z.ZodType<RuntimeSize> = z.object({
    appId: z.string(),
    bytes: z.number(),
  })
  private static readonly row: z.ZodType<RuntimeLog> = z.object({ text: z.string() })
  private static readonly invocation: z.ZodType<RuntimeInvocation> = z.object({
    runtime_version: z.string(),
  })
  private static readonly entry: z.ZodType<RuntimeEntry> = z.object({
    entry: z.string().optional().transform(Option.fromUndefined),
    'entry@client': z.string().optional().transform(Option.fromUndefined),
  })
  /**
   * @need implementation: impl-maker-workspace-commands
   * @need implementation: impl-case-run
   */
  public static async prepare(
    lib: MakerLibrary,
    project: string,
    target: RuntimeTarget,
    signal: Option<AbortSignal>,
  ): Promise<string> {
    if (!target.web) {
      if (Option.fromUndefined(lib.previewInstallation(project).executable).getOr('').length > 0)
        return ''
    } else {
      const web: ReturnType<MakerLibrary['webRuntimeInstallation']> = lib.webRuntimeInstallation()
      const directory: string = Option.fromUndefined(web.directory).getOr('')
      if (
        directory.length > 0 &&
        (!target.validation || lib.validationResources(project, directory).length > 0)
      )
        return ''
    }
    const engine: string = target.web ? 'web' : 'desktop'
    const installed: TaskResult = await lib.executePreviewOperation(
      'install',
      { target_dir: project, target: engine },
      ...signal.mapOr([], (value: AbortSignal): AbortSignal[] => [value]),
    )
    if (!installed.ok)
      throw new RuntimeExecutionError(
        Option.fromUndefined(installed.error).getOr('Maker Runtime 安装失败'),
      )
    return '警告：本次运行前已自动执行 npm run maker -- runtime install --target ' + engine
  }
  /**
   * @need implementation: impl-asset-build
   */
  private static localSize(files: readonly string[]): number {
    return files
      .filter((file: string): boolean => !file.endsWith('.map') && !file.endsWith('.meta'))
      .reduce((bytes: number, file: string): number => bytes + statSync(file).size, 0)
  }

  private static reportSize(project: string, appId: string, runId: string, bytes: number): void {
    const file: string = join(project, '.maker/verification/local-size.json')
    let change: string = ''
    if (existsSync(file)) {
      const previous: RuntimeSize = MakerRuntime.size.parse(JSON.parse(readFileSync(file, 'utf8')))
      if (previous.appId === appId) {
        const diff: number = bytes - previous.bytes
        change = '，较上次验收 ' + (diff > 0 ? '+' : '') + String(diff) + ' 字节'
      }
    }
    writeFileSync(file, JSON.stringify({ appId, runId, bytes }, null, 2) + '\n')
    console.log('本地脚本和资源 ' + String(bytes) + ' 字节' + change)
  }

  private static filesUnder(directory: string): string[] {
    if (!existsSync(directory)) return []
    return readdirSync(directory, { recursive: true, withFileTypes: true })
      .filter((entry: Dirent): boolean => entry.isFile())
      .map((entry: Dirent): string => join(entry.parentPath, entry.name))
      .sort()
  }

  private static fingerprint(files: readonly string[], root: string): string {
    const hash: Hash = createHash('sha256')
    for (const file of files)
      hash.update(file.slice(root.length)).update('\0').update(readFileSync(file)).update('\0')
    return hash.digest('hex')
  }

  private static jsonLines(output: string): RuntimeLog[] {
    return output.split('\n').flatMap((line: string): RuntimeLog[] => {
      try {
        const parsed: z.ZodSafeParseResult<RuntimeLog> = MakerRuntime.row.safeParse(
          JSON.parse(line),
        )
        return parsed.success ? [parsed.data] : []
      } catch (error: unknown) {
        if (error instanceof SyntaxError) return []
        else throw error
      }
    })
  }

  public static sourceHash(project: string, tests: readonly string[] = []): string {
    const sources: string[] = MakerRuntime.filesUnder(resolve(project, 'src')).filter(
      (file: string): boolean => file.endsWith('.ts') || file.endsWith('.tsx'),
    )
    const config: string[] = MakerRuntime.filesUnder(resolve(project, 'config')).filter(
      (file: string): boolean => file.endsWith('.ts') && !file.endsWith('.d.ts'),
    )
    return MakerRuntime.fingerprint(
      [
        ...sources,
        ...tests,
        ...MakerRuntime.filesUnder(resolve(project, 'assets')),
        ...config,
        ...MakerRuntime.filesUnder(resolve(project, '.project')),
      ],
      project,
    )
  }
  private readonly project: string = resolve('.')
  public async run(
    config: RuntimeOptions,
    stack: RuntimeStack,
    target: string = resolve('.'),
    tests: readonly string[] = [],
  ): Promise<number> {
    const project: string = this.project
    const appId: string = existsSync('maker.json') ? MakerProject.appId() : 'local'
    const { command, scenario, mode, frame, expected, width, height }: RuntimeOptions = config
    const runtime: string = config.runtime.length > 0 ? resolve(config.runtime) : ''
    const sourceHash: string = MakerRuntime.sourceHash(project, tests)
    const artifactFiles: string[] = MakerRuntime.filesUnder(resolve(target, 'scripts')).concat(
      MakerRuntime.filesUnder(resolve(target, 'built-assets')),
    )
    const artifactHash: string = MakerRuntime.fingerprint(
      artifactFiles
        .concat(MakerRuntime.filesUnder(resolve(target, '.project')))
        .filter((file: string): boolean => !file.endsWith('.meta')),
      target,
    )
    const description: RuntimeEntry = MakerRuntime.entry.parse(
      JSON.parse(readFileSync(resolve(target, '.project/project.json'), 'utf8')),
    )
    const { 'entry@client': client }: RuntimeEntry = description
    const selected: Option<string> =
      config.name.length > 0
        ? Option.Some('test/' + config.name + '.lua')
        : client.filter((v: string): boolean => v.length > 0).orElse(description.entry)
    if (selected.isNone()) throw new RuntimeExecutionError('验收工程缺少客户端脚本入口')
    const entry: string = selected.get()
    const startedAt: string = new Date().toISOString()
    const options: ValidationOptions = MakerRuntime.options(config, target, entry)
    const completed: Option<Awaited<ReturnType<MakerLibrary['runSkillValidation']>>> =
      await this.validate(runtime, options, stack)
    if (completed.isNone()) return 1
    const outcome: Awaited<ReturnType<MakerLibrary['runSkillValidation']>> = completed.get()
    const runId: string = z.uuid().parse(outcome.run_id)
    const destination: string = resolve(outcome.evidence_directory)
    const log: string = readFileSync(join(destination, 'runtime.log'), 'utf8')
    const entries: RuntimeLog[] = MakerRuntime.jsonLines(log)
    const mapped: string[] = entries.map((item: RuntimeLog): string => stack.map(item.text))
    const locations: string[] = entries.flatMap((entry: RuntimeLog, i: number): string[] => {
      const line: Option<string> = Option.fromUndefined(mapped[i])
      return line.isSome() && line.get() !== entry.text ? [line.get()] : []
    })
    writeFileSync(join(destination, 'typescript.log'), mapped.join('\n') + '\n')
    if (locations.length > 0) console.error(locations.join('\n'))
    const report: Option<
      NonNullable<Awaited<ReturnType<MakerLibrary['runSkillValidation']>>['report']>
    > = Option.fromUndefined(outcome.report)
    if (report.isNone()) {
      console.error(stack.map(MakerOutput.makerText(Option.fromUndefined(outcome.error).getOr(''))))
      console.error('Maker 运行验收失败。证据位于 ' + destination)
      return 1
    }
    const screenshots: string[] = MakerRuntime.filesUnder(destination)
      .filter((file: string): boolean => file.endsWith('.png'))
      .map((file: string): string => file.slice(destination.length + 1))
    const invocation: RuntimeInvocation = MakerRuntime.invocation.parse(
      JSON.parse(readFileSync(join(destination, 'invocation.json'), 'utf8')),
    )
    const localBytes: number = MakerRuntime.localSize(artifactFiles)
    const messages: Set<string> = new Set(entries.map((entry: RuntimeLog): string => entry.text))
    const missing: string[] = expected.filter(
      (marker: string): boolean => !messages.has('[lua] INFO: ' + marker),
    )
    const { passed, warnings }: Assessment = RuntimeCheck.assessReport(
      RuntimeCheck.reportSchema.parse(report.get()),
      config.frames,
      process.platform === 'linux',
    )
    const ok: boolean = outcome.ok && passed && missing.length === 0 && screenshots.length === 1
    for (const warning of warnings) console.warn('性能警告 ' + warning.message)
    const evidence: object = {
      ok,
      warnings,
      case: config.name,
      appId,
      command,
      mode,
      startedAt,
      sourceHash,
      artifactHash,
      runtimeVersion: invocation.runtime_version,
      platform: process.platform,
      scenario,
      entry,
      pages: artifactFiles
        .filter((file: string): boolean => file.endsWith('.ui.json'))
        .map((file: string): string => file.slice(target.length + 1)),
      log: 'runtime.log',
      sourceLog: 'typescript.log',
      locations,
      localBytes,
      runtimeResult: report.get().result,
      expectedMarkers: expected,
      missingMarkers: missing,
      viewport: {
        ...width.mapOr({}, (v: number): object => ({ width: v })),
        ...height.mapOr({}, (v: number): object => ({ height: v })),
      },
      ...(mode === 'validate' ? { screenshotFrame: null } : { screenshotFrame: frame }),
      screenshots,
    }
    writeFileSync(
      join(destination, 'maker-evidence.json'),
      JSON.stringify(evidence, null, 2) + '\n',
    )
    if (config.json) console.log(JSON.stringify({ ...evidence, destination }))
    if (!ok) {
      console.error(
        stack.map(
          MakerOutput.makerText({
            phases: report.get().phases,
            ...Option.fromUndefined(outcome.error).mapOr({}, (error: string): object => ({
              error,
            })),
            missing,
            screenshots,
          }),
        ),
      )
      console.error('Maker 运行验收失败。证据位于 ' + destination)
      return 1
    }
    if (config.json) return 0
    MakerRuntime.reportSize(project, appId, runId, localBytes)
    console.log('Maker 运行验收通过。证据位于 ' + destination)
    return 0
  }

  private async validate(
    path: string,
    options: ValidationOptions,
    stack: RuntimeStack,
  ): Promise<Option<Awaited<ReturnType<MakerLibrary['runSkillValidation']>>>> {
    let runtime: string = path
    const project: string = this.project
    const controller: AbortController = new AbortController()
    const cancel = (): void => {
      controller.abort()
    }
    process.once('SIGINT', cancel)
    process.once('SIGTERM', cancel)
    let outcome: Awaited<ReturnType<MakerLibrary['runSkillValidation']>>
    let warning: string = ''
    try {
      const lib: MakerLibrary = MakerAdapter.load()
      if (runtime.length === 0 && process.platform === 'linux') {
        const executable: Option<string> = Option.fromUndefined(
          lib.previewInstallation(project).executable,
        )
        if (executable.isNone() || executable.get().length === 0)
          throw new RuntimeExecutionError(
            'Linux 图形预览需要可执行文件 ' + join(project, '.cli/UrhoXRuntime'),
          )
        runtime = executable.get()
      }
      if (runtime.length === 0)
        warning = await MakerRuntime.prepare(
          lib,
          project,
          { web: false, validation: false },
          Option.Some(controller.signal),
        )
      outcome = await lib.runSkillValidation(
        project,
        runtime.length > 0 ? { ...options, runtime } : options,
        controller.signal,
      )
    } catch (error: unknown) {
      console.error(stack.map(MakerOutput.errorText(error)))
      return Option.None()
    } finally {
      if (warning.length > 0) console.warn(warning)
      process.removeListener('SIGINT', cancel)
      process.removeListener('SIGTERM', cancel)
    }
    return Option.Some(outcome)
  }

  private static options(config: RuntimeOptions, target: string, entry: string): ValidationOptions {
    const { width, height, mode, frame, network }: RuntimeOptions = config
    const options: ValidationOptions = {
      entry,
      mode,
      validate_frames: String(config.frames),
      nosound: true,
    }
    if (config.name.length > 0) options.case_root = target
    if (network) options.network = true
    if (mode === 'both') options.screenshot_frame = String(frame)
    if (width.isSome()) options.width = String(width.get())
    if (height.isSome()) options.height = String(height.get())
    return options
  }
}
