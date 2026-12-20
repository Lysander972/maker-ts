import 'tsx/esm'
// @need implementation: impl-public-site
import { Option } from 'effect'
// @need implementation: impl-author-flow
const { BuildCommand } = await import('../.maker/tool/src/cli/BuildCommand.ts')
const { TypeScriptToLuaCompiler } =
  await import('../.maker/tool/src/compiler/TypeScriptToLuaCompiler.ts')
const build = new BuildCommand(new TypeScriptToLuaCompiler(), process.cwd())
const args = process.argv.slice(2)
const command = args[0]
if (command === 'preview' || command === 'verify') {
  const status = await build.run(['build'])
  if (status !== 0) process.exitCode = status
  else {
    const { MakerRuntime } = await import('../.maker/runtime.ts')
    process.exitCode = new MakerRuntime().run(args)
  }
} else if (command === 'dev' && args.length === 1) {
  const { DevelopmentWatch } = await import('../.maker/dev.ts')
  await new DevelopmentWatch(process.cwd(), build).run()
} else if (command === 'maker-init') {
  const { MakerInitializer } = await import('../.maker/initialize.ts')
  process.exitCode = new MakerInitializer().run(args.slice(1))
} else if (command === 'import') {
  const { ImportUiCommand } = await import('../.maker/tool/src/cli/ImportUiCommand.ts')
  process.exitCode = await new ImportUiCommand(process.cwd()).run(args)
} else if (command === 'build' || command === 'typecheck') {
  if (command === 'build' && args.length === 2 && args[1] === '--reinit') {
    const { MakerInitializer } = await import('../.maker/initialize.ts')
    const status = new MakerInitializer().run([])
    if (status !== 0) process.exit(status)
    args.pop()
  }
  process.exitCode = await build.run(args)
} else {
  const { CheckCommand } = await import('../.maker/tool/src/cli/CheckCommand.ts')
  const { CheckService } = await import('../.maker/tool/src/inspection/CheckService.ts')
  const { TypeScriptProject } =
    await import('../.maker/tool/src/infrastructure/TypeScriptProject.ts')
  const { CloneScanner } = await import('../.maker/tool/src/infrastructure/CloneScanner.ts')
  const projects = new TypeScriptProject(
    Option.some((root) => new BuildCommand(new TypeScriptToLuaCompiler(), root).read()),
  )
  const check = new CheckCommand(new CheckService(projects, new CloneScanner()))
  process.exitCode = await check.run([...args, '--game-entry', 'src/main.ts'])
}
