import { MakerPackage } from '../workspace/MakerPackage.ts'
/**
 * @need implementation: impl-case-run
 */
import { MakerConfiguration } from '../compiler/MakerConfiguration.ts'
import { type Stats, readFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { createHash, type Hash } from 'node:crypto'
import { MakerRuntime } from '../cli/maker/runtime.ts'
import { RuntimeStack } from '../cli/maker/stack.ts'
import { dirname, join, resolve } from 'node:path'
import { spawn, type ChildProcessWithoutNullStreams } from 'node:child_process'
import { createInterface, type Interface } from 'node:readline'
import { pipeline } from 'node:stream/promises'
import { buffer } from 'node:stream/consumers'
import {
  RuntimeCheck,
  type Failure,
  type Assessment,
  type ValidationReport,
  type RuntimeOptions,
} from '../cli/runtime-options.ts'
import { ValidationResources } from '../cli/maker-web.ts'

import { z } from 'zod'
import { Option } from 'static-oop-for-aot'
import { ProjectCommand } from './ProjectCommand.ts'
import { MakerAdapter } from '../cli/maker/library.ts'

class ValidationError extends Error {
  private readonly label: string = 'ValidationError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}
import type { ExitCode, ExitSignal, MakerLibrary } from '../cli/maker/protocol.ts'
import type { AssetError } from '../compiler/AssetConfig.ts'
interface EngineFiles {
  script: string
  wasm: string
  resources: string
  version: string
}
interface Fingerprint {
  localBytes: number
  sourceHash: string
  artifactHash: string
}
interface Artifacts {
  files: ReadonlyMap<string, Uint8Array>
  tests: readonly string[]
}
interface Viewport {
  width: number
  height: number
}
interface ValidationResult extends Fingerprint {
  ok: boolean
  errors: string[]
  missingMarkers: string[]
  report: ValidationReport
  viewport: Viewport
  runtimeVersion: string
  case: string
  scenario: string
  entry: string
  warnings: Failure[]
}
interface ValidationEntry {
  readonly entry: Option<string>
  readonly 'entry@client': Option<string>
}

interface EngineFile {
  readonly uuid: string
  readonly hash: string
  readonly ext: string
  readonly fs_path: string
}
interface EngineManifest {
  readonly files: readonly EngineFile[]
}
export class Validation {
  private constructor() {}
  private static readonly validationEntry: z.ZodType<ValidationEntry> = z.object({
    entry: z.string().optional().transform(Option.fromUndefined),
    'entry@client': z.string().optional().transform(Option.fromUndefined),
  })

  private static readonly engineFile: z.ZodType<EngineFile> = z.object({
    uuid: z.string(),
    hash: z.string(),
    ext: z.string(),
    fs_path: z.string(),
  })
  private static readonly manifest: z.ZodType<EngineManifest> = z.object({
    files: z.array(Validation.engineFile),
  })
  public static resourceDirectory(runtime: string): string {
    if (
      !Option.fromUndefined(statSync(runtime, { throwIfNoEntry: false })).mapOr(
        false,
        (v: Stats): boolean => v.isFile(),
      )
    )
      throw new ValidationError(
        '--runtime 需要安装目录中的运行时文件，收到 ' +
          runtime +
          '。省略 --runtime 可自动准备 Web 验收资源。',
      )
    const directory: string = dirname(resolve(runtime))
    const missing: string[] = ValidationResources.missingValidationResources(directory)
    if (missing.length > 0)
      throw new ValidationError(
        '--runtime ' +
          runtime +
          ' 需要完整的 Web 验收资源，缺少 ' +
          missing.join('、') +
          '。省略 --runtime 可自动准备资源，原生引擎截图使用 preview --mode both。',
      )
    return directory
  }

  private static engineFiles(runtime: string): EngineFiles {
    const lib: MakerLibrary = MakerAdapter.load()
    const web: ReturnType<MakerLibrary['webRuntimeInstallation']> = lib.webRuntimeInstallation()
    const root: string = Option.fromUndefined(web.directory).getOr('')
    const version: string = Option.fromUndefined(web.version).getOr('')
    const clientHash: string = Option.fromUndefined(web.client_hash).getOr('')
    if (root.length === 0 || version.length === 0 || clientHash.length === 0)
      throw new ValidationError('Web 引擎安装后仍缺少运行文件')
    const engine: string = join(root, 'engine')
    const index: EngineManifest = Validation.manifest.parse(
      JSON.parse(readFileSync(join(engine, version, 'manifest-' + clientHash + '.json'), 'utf8')),
    )
    const asset = (name: string): string => {
      const file: Option<EngineFile> = Option.fromUndefined(
        index.files.find((x: EngineFile): boolean => x.fs_path === name),
      )
      if (file.isNone()) throw new ValidationError('Web 引擎清单缺少 ' + name)
      return join(engine, 'assets', file.get().uuid + '-' + file.get().hash + file.get().ext)
    }
    const resources: string =
      runtime.length > 0 ? runtime : lib.validationResources(resolve('.'), root)
    if (resources.length === 0) throw new ValidationError('Web 引擎安装后仍缺少验收资源')
    return {
      script: asset('UrhoXRuntimeST.js'),
      wasm: asset('UrhoXRuntimeST.wasm'),
      resources,
      version,
    }
  }
  private static fingerprints(
    files: ReadonlyMap<string, Uint8Array>,
    tests: readonly string[],
  ): Fingerprint {
    const hash: Hash = createHash('sha256')
    let localBytes: number = 0
    for (const group of ['scripts/', 'built-assets/', '.project/']) {
      for (const key of [...files.keys()]
        .filter((file: string): boolean => file.startsWith(group) && !file.endsWith('.meta'))
        .sort()) {
        const bytes: Option<Uint8Array> = Option.fromUndefined(files.get(key))
        if (bytes.isNone()) throw new ValidationError('验收产物缺少 ' + key)
        hash.update(join('/', key)).update('\0').update(bytes.get()).update('\0')
        if (group !== '.project/' && !key.endsWith('.map')) localBytes += bytes.get().byteLength
      }
    }
    return {
      localBytes,
      sourceHash: MakerRuntime.sourceHash(process.cwd(), tests),
      artifactHash: hash.digest('hex'),
    }
  }
  /**
   * @throws {AssetError}
   * @need implementation: impl-build-artifact-agents
   */
  private static readArtifacts(): Artifacts {
    const files: Map<string, Uint8Array> = new Map()
    const config: MakerConfiguration = MakerConfiguration.load(process.cwd())
    for (const [name, text] of config.documents) files.set('.project/' + name, Buffer.from(text))
    for (const dir of ['scripts', 'built-assets']) {
      const root: string = resolve(dir)
      if (dir === 'built-assets' && !existsSync(root)) continue
      for (const file of readdirSync(root, { recursive: true, withFileTypes: true })) {
        if (!file.isFile() || file.name.endsWith('.meta')) continue
        const path: string = join(file.parentPath, file.name)
        files.set(dir + '/' + path.slice(root.length + 1).replaceAll('\\', '/'), readFileSync(path))
      }
    }
    for (const source of config.entries.values()) {
      const entry: string = 'scripts/' + source.slice(0, -3) + '.lua'
      if (!files.has(entry)) throw new ValidationError('缺少已编译入口 ' + entry)
    }
    return { files, tests: [] }
  }
  /** @throws {AssetError} */
  public static async runValidation(
    config: RuntimeOptions,
    log: (line: string) => void,
  ): Promise<ValidationResult> {
    const build: Artifacts = config.built
      ? Validation.readArtifacts()
      : await ProjectCommand.validation(config.name)
    const controller: AbortController = new AbortController()
    const cancel = (): void => {
      controller.abort()
    }
    process.once('SIGINT', cancel)
    process.once('SIGTERM', cancel)
    try {
      const warning: string = await MakerRuntime.prepare(
        MakerAdapter.load(),
        process.cwd(),
        { web: true, validation: config.runtime.length === 0 },
        Option.Some(controller.signal),
      )
      if (warning.length > 0) log(warning)
      return await Validation.executeValidation(config, build, log, controller.signal)
    } finally {
      process.removeListener('SIGINT', cancel)
      process.removeListener('SIGTERM', cancel)
    }
  }
  /**
   * @fallback Web 验收默认视口宽度为 1080。
   * @fallback Web 验收默认视口高度为 1920。
   */
  private static async executeValidation(
    config: RuntimeOptions,
    build: Artifacts,
    log: (line: string) => void,
    signal: AbortSignal,
  ): Promise<ValidationResult> {
    const { files, tests }: Artifacts = build
    const width: number = config.width.getOr(1080),
      height: number = config.height.getOr(1920)
    const engine: EngineFiles = Validation.engineFiles(config.runtime)
    const projectFile: Option<Uint8Array> = Option.fromUndefined(files.get('.project/project.json'))
    if (projectFile.isNone()) throw new ValidationError('验收产物缺少 .project/project.json')
    const project: ValidationEntry = Validation.validationEntry.parse(
      JSON.parse(new TextDecoder().decode(projectFile.get())),
    )
    const { 'entry@client': client }: ValidationEntry = project
    const runtimeEntry: Option<string> = client.isSome() ? client : project.entry
    const selectedEntry: Option<string> =
      config.name === '' ? runtimeEntry : Option.Some('test/' + config.name + '.lua')
    if (selectedEntry.isNone()) throw new ValidationError('验收工程缺少客户端脚本入口')
    const entry: string = selectedEntry.get()
    const stack: RuntimeStack = new RuntimeStack(resolve('.'), build)
    const fingerprint: Fingerprint = Validation.fingerprints(files, tests)
    const pending: Set<string> = new Set(config.expected)
    const errors: string[] = []
    const source: string = readFileSync(
      new URL('src/cli/validation-worker.ts', MakerPackage.locate()),
      'utf8',
    )
    const payload: string = JSON.stringify({
      engine,
      entry,
      files: [...files].map(([key, data]: [string, Uint8Array]): [string, number] => [
        ValidationResources.runtimePath(key),
        data.byteLength,
      ]),
      width,
      height,
      frames: config.frames,
    })
    const child: ChildProcessWithoutNullStreams = spawn(
      MakerPackage.isBun() ? 'node' : process.execPath,
      ['--permission', '--allow-fs-read=*', '--input-type=module-typescript', '--eval', source],
      {
        windowsHide: true,
        stdio: ['pipe', 'pipe', 'pipe'],
        timeout: 45000,
        signal,
      },
    )
    const logs: Interface = createInterface({ input: child.stderr })
    const output: Promise<Buffer> = buffer(child.stdout)
    const exit: Promise<void> = new Promise<void>(
      (accept: () => void, reject: (error: Error) => void): void => {
        child.on('error', reject)
        child.on('close', (code: ExitCode, signal: ExitSignal): void => {
          const status: Option<number> = Option.fromNullable(code)
          if (status.isSome() && status.get() === 0) accept()
          else
            reject(
              new ValidationError(
                '引擎在报告前退出 ' +
                  Option.fromNullable(signal).mapOr(
                    status.mapOr('null', String),
                    (v: NodeJS.Signals): string => v,
                  ),
              ),
            )
        })
      },
    )
    logs.on('line', (message: string): void => {
      const line: string = stack.map(message)
      log(line)
      if (
        line.startsWith('Execute Lua function failed:') ||
        line.includes(' ERROR: Lua Execute failed') ||
        line === 'stack traceback:'
      )
        errors.push(line)
      const marker: number = message.indexOf(']INFO')
      if (marker >= 0 && message.startsWith('[')) pending.delete(message.slice(marker + 5))
    })
    await Promise.all([
      output,
      exit,
      pipeline([Buffer.from(payload + '\n'), ...files.values()], child.stdin),
    ])
    const data: Buffer = await output
    const result: ValidationReport = RuntimeCheck.reportSchema.parse(
      JSON.parse(data.toString('utf8')),
    )
    const { passed, warnings }: Assessment = RuntimeCheck.assessReport(result, config.frames, true)
    for (const warning of warnings) log('性能警告 ' + warning.message)
    return {
      warnings,
      ...fingerprint,
      entry,
      scenario: config.scenario,
      case: config.name,
      runtimeVersion: engine.version,
      viewport: { width, height },
      report: result,
      missingMarkers: [...pending],
      errors,
      ok: passed && pending.size === 0 && errors.length === 0,
    }
  }

  /** @throws {AssetError} */
  public static async validate(config: RuntimeOptions): Promise<number> {
    const result: ValidationResult = await Validation.runValidation(
      config,
      (line: string): boolean => process.stderr.write(line + '\n'),
    )
    if (config.json) console.log(JSON.stringify(result))
    else
      console.log(
        [
          result.ok ? 'PASS' : 'FAIL',
          result.entry,
          '帧数',
          result.report.frames_completed,
          ...result.missingMarkers.map((s: string): string => '缺少断言 ' + s),
        ].join(' '),
      )
    return result.ok ? 0 : 1
  }
}
