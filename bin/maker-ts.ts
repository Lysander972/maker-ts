#!/usr/bin/env node
// @need implementation: impl-public-site
// @need implementation: impl-bun-aot
// @need implementation: impl-maker-workspace-commands
import { MakerCommand } from '../templates/game/.maker/maker.ts'

if (!process.versions.bun) (await import('tsx/esm/api')).register()
async function run(args: string[], directory = process.cwd()) {
  const { Main } = await import('../src/bootstrap/main.ts')
  return Main.run(args, directory)
}
const args = process.argv.slice(2)
process.exitCode =
  args[0] === 'maker' ? await new MakerCommand({ run }).run(args.slice(1)) : await run(args)
