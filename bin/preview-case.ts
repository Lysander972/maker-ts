import { linkSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { ProjectCommand } from '../src/bootstrap/ProjectCommand.ts'
import { MakerRuntime } from '../templates/game/.maker/runtime.ts'
import { RuntimeStack } from '../templates/game/.maker/stack.ts'
import type { RuntimeOptions } from './runtime-options.ts'

/**
 * @need implementation: impl-cloud-workflow
 */
export async function previewCase(config: RuntimeOptions) {
  const build = await ProjectCommand.validation(config.name)
  const stack = new RuntimeStack(resolve('.'), build)
  const parent = resolve('.maker/verification')
  mkdirSync(parent, { recursive: true })
  const target = mkdtempSync(join(parent, 'case-'))
  try {
    mkdirSync(join(target, 'built-assets'), { recursive: true })
    for (const [name, bytes] of build.files) {
      const path = join(target, name)
      mkdirSync(dirname(path), { recursive: true })
      const source = build.inputs.get(name)
      if (source) linkSync(source, path)
      else writeFileSync(path, bytes)
    }
    return await new MakerRuntime().run(config, stack, target, build.tests)
  } finally {
    rmSync(target, { recursive: true })
  }
}
