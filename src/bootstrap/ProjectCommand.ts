import { Option } from 'effect'
import type { Project } from '../inspection/CheckService.ts'
import { CheckCommand } from '../cli/CheckCommand.ts'
import { TypeScriptProject } from '../infrastructure/TypeScriptProject.ts'
import { CheckService } from '../inspection/CheckService.ts'
import { CloneScanner } from '../infrastructure/CloneScanner.ts'
import { BuildCommand } from '../cli/BuildCommand.ts'
import { TypeScriptToLuaCompiler } from '../compiler/TypeScriptToLuaCompiler.ts'

// @need implementation: impl-maker-workspace-commands
export class ProjectCommand {
  private constructor() {}

  public static validation(scenario: string): Promise<ReadonlyMap<string, Uint8Array>> {
    return new BuildCommand(new TypeScriptToLuaCompiler(), process.cwd()).validation(scenario)
  }

  public static async run(
    args: readonly string[],
    directory: string = process.cwd(),
  ): Promise<number> {
    if (args[0] === 'build' || args[0] === 'typecheck')
      return new BuildCommand(new TypeScriptToLuaCompiler(), directory).run(args)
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
