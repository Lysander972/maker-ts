import { linkSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import type { CompilerError } from '../compiler/BuildOutput.ts'
import type { MakerLibrary, SourceMapReceiver } from './maker/protocol.ts'
import { Validation, type ValidationEngine, type ValidationResult } from './validation.ts'
import { MakerRuntime } from './maker/runtime.ts'
import { RuntimeStack } from './maker/stack.ts'
import { Option } from 'static-oop-for-aot'
import type { ValidationBuild } from './BuildCommand.ts'
import type { RuntimeOptions } from './RuntimeReport.ts'

interface PreviewBuild {
  build(
    directory: string,
    receive: Option<SourceMapReceiver>,
    log: (text: string) => void,
  ): Promise<number>
  validation(scenario: string): Promise<ValidationBuild>
}

/**
 * @need implementation: impl-cloud-workflow
 */
export class Preview {
  private readonly project: PreviewBuild
  private readonly engine: ValidationEngine
  private readonly library: () => MakerLibrary
  public constructor(project: PreviewBuild, engine: ValidationEngine, library: () => MakerLibrary) {
    this.project = project
    this.engine = engine
    this.library = library
  }

  public prepare(config: RuntimeOptions): RuntimeOptions {
    if (config.mode !== 'validate' || config.runtime.length === 0) return config
    return { ...config, runtime: this.engine.resourceDirectory(config.runtime) }
  }

  /** @throws {CompilerError} */
  public async run(
    config: RuntimeOptions,
    log: (message: string) => void,
    report: (result: ValidationResult) => number,
    buildFailed: () => void,
  ): Promise<number> {
    if (config.mode === 'validate') {
      return report(
        await Validation.runValidation(
          config,
          (scenario: string): Promise<ValidationBuild> => this.project.validation(scenario),
          this.engine,
          this.library,
          log,
        ),
      )
    }
    const runtime: MakerRuntime = new MakerRuntime(this.library)
    if (config.name.length > 0)
      return Preview.runCase(config, await this.project.validation(config.name), runtime)
    const stack: RuntimeStack = new RuntimeStack(resolve('.'))
    const code: number = await this.project.build(process.cwd(), Option.Some(stack), log)
    if (code !== 0) {
      buildFailed()
      return code
    }
    return runtime.run(config, stack)
  }

  private static async runCase(
    config: RuntimeOptions,
    build: ValidationBuild,
    runtime: MakerRuntime,
  ): Promise<number> {
    const stack: RuntimeStack = new RuntimeStack(resolve('.'), build)
    const parent: string = resolve('.maker/verification')
    mkdirSync(parent, { recursive: true })
    const target: string = mkdtempSync(join(parent, 'case-'))
    try {
      mkdirSync(join(target, 'built-assets'), { recursive: true })
      for (const [name, bytes] of build.files) {
        const path: string = join(target, name)
        mkdirSync(dirname(path), { recursive: true })
        const source: Option<string> = Option.fromUndefined(build.inputs.get(name))
        if (source.isSome()) linkSync(source.get(), path)
        else writeFileSync(path, bytes)
      }
      return await runtime.run(config, stack, target, build.tests)
    } finally {
      rmSync(target, { recursive: true })
    }
  }
}
