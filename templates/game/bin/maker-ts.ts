import 'tsx/esm'
// @need implementation: impl-public-site
// @need implementation: impl-author-flow
// @need implementation: impl-maker-workspace-commands
const { MakerCommand } = await import('../.maker/maker.ts')
const command = new MakerCommand({
  async run(args, directory) {
    const { ProjectCommand } = await import('../.maker/tool/src/bootstrap/ProjectCommand.ts')
    return ProjectCommand.run(args, directory)
  },
})
process.exitCode = await command.run(process.argv.slice(2))
