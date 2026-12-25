import { Option } from 'effect'
import type { Project } from '../inspection/CheckService.ts'
import { CheckCommand } from '../cli/CheckCommand.ts'
import { TypeScriptProject } from '../infrastructure/TypeScriptProject.ts'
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

  /** @throws {import('../compiler/AssetConfig.ts').AssetError} 验收场景编译失败。 */
  public static validation(scenario: string): Promise<ValidationBuild> {
    return new BuildCommand(new TypeScriptToLuaCompiler(), process.cwd()).validation(scenario)
  }

  /**
   * @throws {import('../compiler/StaticResources.ts').ResourceError} 产物写入路径无效。
   */
  public static async run(
    args: readonly string[],
    directory: string,
    receive: Option.Option<SourceMapReceiver>,
  ): Promise<number> {
    if (args[0] === 'build' || args[0] === 'typecheck')
      return new BuildCommand(new TypeScriptToLuaCompiler(), directory).run(args, receive)
    const projects: TypeScriptProject = new TypeScriptProject(
      Option.some((root: string): Project =>
        new BuildCommand(new TypeScriptToLuaCompiler(), root).read(),
      ),
    )
    const { CheckService }: typeof import('../inspection/CheckService.ts') =
      await import('../inspection/CheckService.ts')
    const { CloneScanner }: typeof import('../infrastructure/CloneScanner.ts') =
      await import('../infrastructure/CloneScanner.ts')
    const service: import('../inspection/CheckService.ts').CheckService = new CheckService(
      projects,
      new CloneScanner(),
    )
    const command: CheckCommand = new CheckCommand(service)
    return command.run(args)
  }
}
