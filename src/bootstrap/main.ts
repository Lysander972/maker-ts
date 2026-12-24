import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { MakerFacts } from '../sdk/maker-facts.ts'
import { z } from 'zod'
import { ProjectCommand } from './ProjectCommand.ts'
import { Option } from 'effect'
import type { SourceMapReceiver } from '../cli/BuildCommand.ts'
import { TypeScriptProject } from '../infrastructure/TypeScriptProject.ts'
import { SyncSdkCommand } from '../cli/SyncSdkCommand.ts'
import * as Lua from '../sdk/LuaDeclarationAnalyzer.ts'
import { InitCommand } from '../cli/InitCommand.ts'
import { ProjectScaffolder } from '../workspace/ProjectScaffolder.ts'
import * as TypeScript from '../sdk/TypeScriptDeclarationSerializer.ts'
import { GitWorkspaceAdapter } from '../infrastructure/GitWorkspaceAdapter.ts'
import { ArchitectureCheckCommand } from '../cli/ArchitectureCheckCommand.ts'
import { ArchitectureCheckService } from '../inspection/ArchitectureCheck.ts'
import { ArchitectureModelFile } from '../infrastructure/ArchitectureModelFile.ts'

export class Main {
  private constructor() {}

  private static async syncGameSdk(snapshot: string): Promise<number> {
    const hash: string = z
      .object({ declarationHash: z.string() })
      .parse(JSON.parse(readFileSync(snapshot, 'utf8'))).declarationHash
    if (hash !== MakerFacts.data.declarationHash) {
      console.error('当前 maker-ts 的 SDK 与游戏锁定版本不一致')
      return 1
    }
    const declarations: ReadonlyMap<string, string> = await new ProjectScaffolder().declarations(
      MakerFacts.data,
    )
    for (const [path, content] of declarations) {
      mkdirSync(dirname(path), { recursive: true })
      writeFileSync(path, content)
    }
    return 0
  }

  /** @throws {import('../compiler/BuildOutput.ts').CompilerError} 初始化或构建工作区失败。 */
  public static async run(
    args: readonly string[],
    directory: string = process.cwd(),
    receive: Option.Option<SourceMapReceiver> = Option.none(),
  ): Promise<number> {
    if (args[0] === 'architecture') {
      if (args.length !== 1) {
        console.error('用法 maker-ts architecture')
        return 2
      }
      return new ArchitectureCheckCommand(
        new ArchitectureCheckService(new TypeScriptProject(), ArchitectureModelFile.source),
      ).run(process.cwd())
    }
    if (args[0] === 'sync-sdk' || args[0] === 'init') {
      if (args.length !== 1) {
        console.error('用法 maker-ts ' + args[0])
        return 2
      }
      const snapshot: string = resolve(directory, '.maker/sdk/src/sdk/maker-sdk.lock.json')
      if (args[0] === 'sync-sdk' && existsSync(snapshot)) {
        return Main.syncGameSdk(snapshot)
      }
      const serializer: TypeScript.TypeScriptDeclarationSerializer =
        new TypeScript.TypeScriptDeclarationSerializer()
      if (args[0] === 'sync-sdk')
        return new SyncSdkCommand(new Lua.LuaDeclarationAnalyzer(), serializer).run()
      return new InitCommand(new ProjectScaffolder(), new GitWorkspaceAdapter()).run()
    }
    return ProjectCommand.run(args, directory, receive)
  }
}
