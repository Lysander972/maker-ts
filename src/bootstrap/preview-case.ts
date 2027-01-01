import type { AssetError } from '../compiler/AssetConfig.ts'
import { linkSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { ProjectCommand } from './ProjectCommand.ts'
import { MakerRuntime } from '../cli/maker/runtime.ts'
import { RuntimeStack } from '../cli/maker/stack.ts'
import { Option } from 'static-oop-for-aot'
import type { ValidationBuild } from '../cli/BuildCommand.ts'
import type { RuntimeOptions } from '../cli/runtime-options.ts'

/**
 * @need implementation: impl-cloud-workflow
 */
export class PreviewCase {
  private constructor() {}
  /** @throws {AssetError} */
  public static async run(config: RuntimeOptions): Promise<number> {
    const build: ValidationBuild = await ProjectCommand.validation(config.name)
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
      return await new MakerRuntime().run(config, stack, target, build.tests)
    } finally {
      rmSync(target, { recursive: true })
    }
  }
}
