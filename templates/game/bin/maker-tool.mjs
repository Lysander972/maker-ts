import 'tsx/esm'
import { Option } from 'effect'
// @need implementation: impl-author-flow
const { BuildCommand } = await import('../.maker/build/src/cli/BuildCommand.ts')
const { TypeScriptToLuaCompiler } =
  await import('../.maker/build/src/compiler/TypeScriptToLuaCompiler.ts')
const build = new BuildCommand(new TypeScriptToLuaCompiler(), process.cwd())
const args = process.argv.slice(2)
const command = args[0]
if (command === 'preview' || command === 'verify') {
  const status = await build.run(['build'])
  if (status !== 0) process.exitCode = status
  else {
    const { runMakerRuntime } = await import('../.maker/runtime.mjs')
    process.exitCode = runMakerRuntime(args)
  }
} else if (command === 'dev' && args.length === 1) {
  const { runDevelopmentWatch } = await import('../.maker/dev.mjs')
  await runDevelopmentWatch(process.cwd(), build)
} else if (command === 'maker-init') {
  const { initializeMaker } = await import('../.maker/initialize.mjs')
  process.exitCode = initializeMaker(args.slice(1))
} else if (command === 'import') {
  const { ImportUiCommand } = await import('../.maker/build/src/cli/ImportUiCommand.ts')
  process.exitCode = await new ImportUiCommand(process.cwd()).run(args)
} else if (command === 'build' || command === 'typecheck') {
  if (command === 'build' && args.length === 2 && args[1] === '--reinit') {
    const { initializeMaker } = await import('../.maker/initialize.mjs')
    const status = initializeMaker([])
    if (status !== 0) process.exit(status)
    args.pop()
  }
  process.exitCode = await build.run(args)
} else {
  const { CheckCommand } = await import('../.maker/check/src/cli/CheckCommand.ts')
  const { CheckService } = await import('../.maker/check/src/inspection/CheckService.ts')
  const { TypeScriptProject } =
    await import('../.maker/check/src/infrastructure/TypeScriptProject.ts')
  const { CloneScanner } = await import('../.maker/check/src/infrastructure/CloneScanner.ts')
  const projects = new TypeScriptProject(
    Option.some((root) => new BuildCommand(new TypeScriptToLuaCompiler(), root).read()),
  )
  const check = new CheckCommand(new CheckService(projects, new CloneScanner()))
  process.exitCode = await check.run([...args, '--game-entry', 'src/main.ts'])
}
