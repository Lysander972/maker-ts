import { Option } from 'effect'
import type { Project } from '../inspection/CheckService.ts'
import { CheckCommand } from '../cli/CheckCommand.ts'
import { TypeScriptProject } from '../infrastructure/TypeScriptProject.ts'
import { CheckService } from '../inspection/CheckService.ts'
import { CloneScanner } from '../infrastructure/CloneScanner.ts'
import { SyncSdkCommand } from '../cli/SyncSdkCommand.ts'
import * as Lua from '../sdk/LuaDeclarationAnalyzer.ts'
import { InitCommand } from '../cli/InitCommand.ts'
import { ProjectScaffolder } from '../workspace/ProjectScaffolder.ts'
import * as TypeScript from '../sdk/TypeScriptDeclarationSerializer.ts'
import { GitWorkspaceAdapter } from '../infrastructure/GitWorkspaceAdapter.ts'
import { BuildCommand } from '../cli/BuildCommand.ts'
import { TypeScriptToLuaCompiler } from '../compiler/TypeScriptToLuaCompiler.ts'
import { ArchitectureCheckCommand } from '../cli/ArchitectureCheckCommand.ts'
import { ArchitectureCheckService } from '../inspection/ArchitectureCheck.ts'
import { ArchitectureModelFile } from '../infrastructure/ArchitectureModelFile.ts'
import { ImportUiCommand } from '../cli/ImportUiCommand.ts'

export class Main {
  private constructor() {}

  public static async run(args: readonly string[]): Promise<number> {
    if (args[0] === 'architecture') {
      if (args.length !== 1) {
        console.error('用法 maker-tool architecture')
        return 2
      }
      return new ArchitectureCheckCommand(
        new ArchitectureCheckService(new TypeScriptProject(), ArchitectureModelFile.source),
      ).run(process.cwd())
    }
    if (args[0] === 'build' || args[0] === 'typecheck')
      return new BuildCommand(new TypeScriptToLuaCompiler(), process.cwd()).run(args)
    if (args[0] === 'import') return new ImportUiCommand(process.cwd()).run(args)
    if (args[0] === 'sync-sdk' || args[0] === 'init') {
      if (args.length !== 1) {
        console.error('用法 maker-tool ' + args[0])
        return 2
      }
      const serializer: TypeScript.TypeScriptDeclarationSerializer =
        new TypeScript.TypeScriptDeclarationSerializer()
      if (args[0] === 'sync-sdk')
        return new SyncSdkCommand(new Lua.LuaDeclarationAnalyzer(), serializer).run()
      return new InitCommand(new ProjectScaffolder(), new GitWorkspaceAdapter()).run()
    }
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
