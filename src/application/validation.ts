import { MakerConfiguration } from '../compiler/MakerConfiguration.ts'
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { createHash, type Hash } from 'node:crypto'
import { MakerRuntime } from './maker/runtime.ts'
import { RuntimeStack } from './maker/stack.ts'
import { join, resolve } from 'node:path'
import {
  RuntimeReport,
  ValidationError,
  type Assessment,
  type RuntimeOptions,
} from './RuntimeReport.ts'
import type { Failure, ValidationReport, MakerLibrary } from './maker/protocol.ts'
import { Option } from 'static-oop-for-aot'
import type { AssetError } from '../compiler/AssetConfig.ts'
import type { ValidationBuild } from './BuildCommand.ts'
export interface EngineFiles {
  script: string
  wasm: string
  resources: string
  version: string
}
export interface ValidationEngine {
  resourceDirectory(runtime: string): string
  engineFiles(runtime: string): EngineFiles
  execute(
    engine: EngineFiles,
    entry: string,
    files: ReadonlyMap<string, Uint8Array>,
    width: number,
    height: number,
    frames: number,
    signal: AbortSignal,
    log: (line: string) => void,
  ): Promise<ValidationReport>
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
export interface ValidationResult extends Fingerprint {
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

/**
 * @need implementation: impl-case-run
 */
export class Validation {
  private constructor() {}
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
    compile: (scenario: string) => Promise<ValidationBuild>,
    engine: ValidationEngine,
    library: () => MakerLibrary,
    log: (line: string) => void,
  ): Promise<ValidationResult> {
    const build: Artifacts = config.built ? Validation.readArtifacts() : await compile(config.name)
    const controller: AbortController = new AbortController()
    const cancel = (): void => {
      controller.abort()
    }
    process.once('SIGINT', cancel)
    process.once('SIGTERM', cancel)
    try {
      const warning: string = await MakerRuntime.prepare(
        library(),
        process.cwd(),
        { web: true, validation: config.runtime.length === 0 },
        Option.Some(controller.signal),
      )
      if (warning.length > 0) log(warning)
      return await Validation.executeValidation(config, build, engine, log, controller.signal)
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
    runner: ValidationEngine,
    log: (line: string) => void,
    signal: AbortSignal,
  ): Promise<ValidationResult> {
    const { files, tests }: Artifacts = build
    const width: number = config.width.getOr(1080),
      height: number = config.height.getOr(1920)
    const engine: EngineFiles = runner.engineFiles(config.runtime)
    const projectFile: Option<Uint8Array> = Option.fromUndefined(files.get('.project/project.json'))
    if (projectFile.isNone()) throw new ValidationError('验收产物缺少 .project/project.json')
    const entry: string = RuntimeReport.script(
      new TextDecoder().decode(projectFile.get()),
      config.name,
    )
    const stack: RuntimeStack = new RuntimeStack(resolve('.'), build)
    const fingerprint: Fingerprint = Validation.fingerprints(files, tests)
    const pending: Set<string> = new Set(config.expected)
    const errors: string[] = []
    const result: ValidationReport = await runner.execute(
      engine,
      entry,
      files,
      width,
      height,
      config.frames,
      signal,
      (message: string): void => {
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
      },
    )
    const { passed, warnings }: Assessment = RuntimeReport.assessReport(result, config.frames, true)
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
}
