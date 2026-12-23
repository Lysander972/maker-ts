import { Option } from 'effect'
import type { Project } from '../inspection/CheckService.ts'
import { CheckCommand } from '../cli/CheckCommand.ts'
import { TypeScriptProject } from '../infrastructure/TypeScriptProject.ts'
import { CheckService } from '../inspection/CheckService.ts'
import { CloneScanner } from '../infrastructure/CloneScanner.ts'
import { BuildCommand, type ValidationBuild, type SourceMapReceiver } from '../cli/BuildCommand.ts'
import { TypeScriptToLuaCompiler } from '../compiler/TypeScriptToLuaCompiler.ts'

/**
 * @need implementation: impl-maker-workspace-commands
 */
export class ProjectCommand {
  private constructor() {}

  public static sourceMaps(directory: string): ReadonlyMap<string, string> {
    return new BuildCommand(new TypeScriptToLuaCompiler(), directory).sourceMaps()
  }

  public static validation(scenario: string): Promise<ValidationBuild> {
    return new BuildCommand(new TypeScriptToLuaCompiler(), process.cwd()).validation(scenario)
  }

  public static async run(
    args: readonly string[],
    directory: string,
    receive: Option.Option<SourceMapReceiver>,
  ): Promise<number> {
    if (args[0] === 'build' || args[0] === 'typecheck')
      return new BuildCommand(new TypeScriptToLuaCompiler(), directory).run(args, receive)
    const projects: TypeScriptProject = args.includes('--game-entry')
      ? new TypeScriptProject(
          Option.some((root: string): Project =>
            new BuildCommand(new TypeScriptToLuaCompiler(), root).read(),
          ),
        )
      : new TypeScriptProject()
    const service: CheckService = new CheckService(projects, new CloneScanner())
    const command: CheckCommand = new CheckCommand(service)
    return command.run(args)
  }
}
