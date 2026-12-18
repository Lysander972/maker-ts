import 'tsx/esm'
// @need implementation: impl-author-flow
if (['check', 'typecheck', 'import'].includes(process.argv[2])) {
  const { AuthorProject } = await import('../.maker/build/src/compiler/AuthorProject.ts')
  const { StaticResources } = await import('../.maker/build/src/compiler/StaticResources.ts')
  new StaticResources(new AuthorProject('tsconfig.json')).synchronize()
}
if (process.argv[2] === 'typecheck') {
  process.argv = [process.execPath, 'tsc', '--noEmit']
  await import('typescript/bin/tsc')
} else if (process.argv[2] === 'maker-init') {
  const { initializeMaker } = await import('../.maker/initialize.mjs')
  process.exitCode = initializeMaker(process.argv.slice(3))
} else if (process.argv[2] === 'import') {
  const { ImportUiCommand } = await import('../.maker/build/src/cli/ImportUiCommand.ts')
  process.exitCode = await new ImportUiCommand(process.cwd()).run(process.argv.slice(2))
} else if (process.argv[2] === 'build') {
  if (process.argv.length === 4 && process.argv[3] === '--reinit') {
    const { initializeMaker } = await import('../.maker/initialize.mjs')
    const status = initializeMaker([])
    if (status !== 0) process.exit(status)
    process.argv.pop()
  }
  const { BuildCommand } = await import('../.maker/build/src/cli/BuildCommand.ts')
  const { TypeScriptToLuaCompiler } =
    await import('../.maker/build/src/compiler/TypeScriptToLuaCompiler.ts')
  process.exitCode = await new BuildCommand(new TypeScriptToLuaCompiler(), process.cwd()).run(
    process.argv.slice(2),
  )
} else {
  const { CheckCommand } = await import('../.maker/check/src/cli/CheckCommand.ts')
  const { CheckService } = await import('../.maker/check/src/inspection/CheckService.ts')
  const { TypeScriptProject } =
    await import('../.maker/check/src/infrastructure/TypeScriptProject.ts')
  const { CloneScanner } = await import('../.maker/check/src/infrastructure/CloneScanner.ts')
  const command = new CheckCommand(new CheckService(new TypeScriptProject(), new CloneScanner()))
  process.exitCode = await command.run([...process.argv.slice(2), '--game-entry', 'src/main.ts'])
}
