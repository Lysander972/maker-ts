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

export class Main {
  private constructor() {}

  public static async run(args: readonly string[]): Promise<number> {
    if (args[0] === 'sync-sdk' || args[0] === 'init') {
      if (args.length !== 1) {
        console.error('用法 maker-tool ' + args[0])
        return 2
      }
      const serializer: TypeScript.TypeScriptDeclarationSerializer =
        new TypeScript.TypeScriptDeclarationSerializer()
      if (args[0] === 'sync-sdk')
        return new SyncSdkCommand(new Lua.LuaDeclarationAnalyzer(), serializer).run()
      return new InitCommand(serializer, new ProjectScaffolder(), new GitWorkspaceAdapter()).run()
    }
    const service: CheckService = new CheckService(new TypeScriptProject(), new CloneScanner())
    const command: CheckCommand = new CheckCommand(service)
    return command.run(args)
  }
}
