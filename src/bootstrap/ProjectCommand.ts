import { ResourceError } from '../compiler/StaticResources.ts'
import { AssetError } from '../compiler/AssetConfig.ts'
import { throws } from '@lilysandros/checked-exceptions'
import { Option } from '@bloodyowl/boxed'
import { CheckService, type Project } from '../inspection/CheckService.ts'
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

  /** 验收场景编译失败。 */
  @throws(AssetError)
  public static validation(scenario: string): Promise<ValidationBuild> {
    return new BuildCommand(new TypeScriptToLuaCompiler(), process.cwd()).validation(scenario)
  }

  /**
   * 产物写入路径无效。
   */
  @throws(ResourceError)
  public static async run(
    args: readonly string[],
    directory: string,
    receive: Option<SourceMapReceiver>,
  ): Promise<number> {
    const commandName: Option<string> = Option.fromUndefined(args[0])
    if (
      commandName.isSome() &&
      (commandName.value === 'build' || commandName.value === 'typecheck')
    )
      return new BuildCommand(new TypeScriptToLuaCompiler(), directory).run(args, receive)
    const projects: TypeScriptProject = new TypeScriptProject(
      Option.Some((root: string): Project =>
        new BuildCommand(new TypeScriptToLuaCompiler(), root).read(),
      ),
    )
    const service: CheckService = new CheckService(projects)
    const command: CheckCommand = new CheckCommand(service)
    return command.run(args)
  }
}
