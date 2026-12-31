import { Option } from 'static-oop-for-aot'
import { CompilerError } from '../compiler/BuildOutput.ts'
import { ProjectCommand } from './ProjectCommand.ts'
import type { SourceMapReceiver } from '../cli/BuildCommand.ts'
import { ProjectScaffolder } from '../workspace/ProjectScaffolder.ts'
import * as TypeScript from '../sdk/TypeScriptDeclarationSerializer.ts'
import { GitWorkspaceAdapter } from '../infrastructure/GitWorkspaceAdapter.ts'
import { RequirementsCli } from '@lilysandros/requirements-trace/RequirementsCli'
import { SyncSdkCommand } from '../cli/SyncSdkCommand.ts'
import { LuaDeclarationAnalyzer } from '../sdk/LuaDeclarationAnalyzer.ts'
import { InitCommand } from '../cli/InitCommand.ts'

export class Main {
  private constructor() {}

  /**
   * 初始化或构建工作区失败。
   * @throws {CompilerError}
   */
  public static async run(
    args: readonly string[],
    directory: string = process.cwd(),
    receive: Option<SourceMapReceiver> = Option.None(),
  ): Promise<number> {
    const command: Option<string> = Option.fromUndefined(args[0])
    if (command.isSome() && command.value === 'architecture') {
      if (args.length !== 1) {
        console.error('用法 maker-ts architecture')
        return 2
      }
      return RequirementsCli.run(directory, ['architecture'])
    }
    if (command.isSome() && (command.value === 'sync-sdk' || command.value === 'init')) {
      if (args.length !== 1) {
        console.error('用法 maker-ts ' + command.value)
        return 2
      }
      const serializer: TypeScript.TypeScriptDeclarationSerializer =
        new TypeScript.TypeScriptDeclarationSerializer()
      if (command.value === 'sync-sdk') {
        return new SyncSdkCommand(new LuaDeclarationAnalyzer(), serializer).run()
      }
      return new InitCommand(new ProjectScaffolder(), new GitWorkspaceAdapter()).run(
        ProjectScaffolder.isWorkspace(directory) || ProjectScaffolder.isOriginal(directory),
      )
    }
    return ProjectCommand.run(args, directory, receive)
  }
}
