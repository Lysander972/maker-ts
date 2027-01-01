import { CloudWorkspace } from '../application/cloud.ts'
import { Option } from 'static-oop-for-aot'
import { MakerAdapter } from '../infrastructure/maker/library.ts'
import { GitWorkspaceAdapter } from '../infrastructure/GitWorkspaceAdapter.ts'
import { NpmInstall } from '../infrastructure/NpmInstall.ts'
import { ProjectScaffolder } from '../workspace/ProjectScaffolder.ts'
import { InitCommand } from '../application/InitCommand.ts'
import { MakerInitializer } from '../application/MakerInitializer.ts'
import type {
  MakerLibrary,
  WorkspaceCommit,
  SourceMapReceiver,
} from '../application/maker/protocol.ts'
import { ResourceError } from '../compiler/StaticResources.ts'
import { AssetError } from '../compiler/AssetConfig.ts'
import { CheckService, type Project } from '../inspection/CheckService.ts'
import { CheckCommand } from '../cli/CheckCommand.ts'
import { TypeScriptProject } from '../infrastructure/TypeScriptProject.ts'
import { BuildCommand, type ValidationBuild } from '../application/BuildCommand.ts'
import { TypeScriptToLuaCompiler } from '../compiler/TypeScriptToLuaCompiler.ts'

/**
 * @need implementation: impl-maker-workspace-commands
 */
export class ProjectCommand {
  private constructor() {}

  private static compiler(
    directory: string,
    log: (text: string) => void = BuildCommand.log,
    assets: string = '{}',
  ): BuildCommand {
    return new BuildCommand(new TypeScriptToLuaCompiler(), directory, log, assets)
  }

  public static sourceMaps(directory: string): ReadonlyMap<string, string> {
    return ProjectCommand.compiler(directory).sourceMaps()
  }

  /**
   * 验收场景编译失败。
   * @throws {AssetError}
   */
  public static validation(scenario: string): Promise<ValidationBuild> {
    return ProjectCommand.compiler(process.cwd()).validation(scenario)
  }

  /**
   * 产物写入路径无效。
   * @throws {ResourceError}
   */
  public static async build(
    directory: string,
    receive: Option<SourceMapReceiver> = Option.None(),
    log: (text: string) => void = BuildCommand.log,
  ): Promise<number> {
    return ProjectCommand.compiler(directory, log).buildProject(MakerAdapter.load, receive)
  }

  /** @throws {ResourceError} */
  public static buildWorkspace(this: void, assets: string = '{}'): Promise<number> {
    return ProjectCommand.compiler(process.cwd(), BuildCommand.log, assets).buildWorkspace(
      MakerAdapter.load,
    )
  }

  public static initializer(
    library: () => MakerLibrary = MakerAdapter.load,
    install: (root: string) => void = NpmInstall.run,
    inContainer: (root: string) => boolean = CloudWorkspace.cloudWorkspace,
  ): MakerInitializer {
    const git: GitWorkspaceAdapter = new GitWorkspaceAdapter()
    const init: InitCommand = new InitCommand(new ProjectScaffolder(), git, install)
    return new MakerInitializer(init, git, library, inContainer)
  }

  public static readonly commit: (root: string, message: string) => WorkspaceCommit =
    GitWorkspaceAdapter.commitWorkspace

  /** @throws {ResourceError} */
  public static typecheck(): Promise<number> {
    return ProjectCommand.compiler(process.cwd()).typecheck()
  }

  public static check(root: string): Promise<number> {
    return ProjectCommand.checkCommand().project(root)
  }

  public static checkCommand(): CheckCommand {
    const projects: TypeScriptProject = new TypeScriptProject(
      Option.Some((root: string): Project => ProjectCommand.compiler(root).read()),
    )
    const service: CheckService = new CheckService(projects)
    return new CheckCommand(service, ProjectScaffolder.checkStages)
  }
}
