import 'tsx/esm'
const { CheckCommand } = await import('../.maker/check/src/cli/CheckCommand.ts')
const { CheckService } = await import('../.maker/check/src/inspection/CheckService.ts')
const { TypeScriptProject } =
  await import('../.maker/check/src/infrastructure/TypeScriptProject.ts')
const { CloneScanner } = await import('../.maker/check/src/infrastructure/CloneScanner.ts')
const command = new CheckCommand(new CheckService(new TypeScriptProject(), new CloneScanner()))
process.exitCode = await command.run([...process.argv.slice(2), '--game-entry', 'src/main.ts'])
