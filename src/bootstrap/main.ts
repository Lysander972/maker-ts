import { CompilerError } from '../compiler/BuildOutput.ts'
import { throws } from '@lilysandros/checked-exceptions'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { z } from 'zod'
import { ProjectCommand } from './ProjectCommand.ts'
import { Option } from '@bloodyowl/boxed'
import type { SourceMapReceiver } from '../cli/BuildCommand.ts'
import { ProjectScaffolder } from '../workspace/ProjectScaffolder.ts'
import * as TypeScript from '../sdk/TypeScriptDeclarationSerializer.ts'
import { GitWorkspaceAdapter } from '../infrastructure/GitWorkspaceAdapter.ts'

export class Main {
  private constructor() {}

  private static async syncGameSdk(snapshot: string): Promise<number> {
    const { MakerFacts }: typeof import('../sdk/maker-facts.ts') =
      await import('../sdk/maker-facts.ts')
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

  /** 初始化或构建工作区失败。 */
  @throws(CompilerError)
  public static async run(
    args: readonly string[],
    directory: string = process.cwd(),
    receive: Option<SourceMapReceiver> = Option.None(),
  ): Promise<number> {
    if (args[0] === 'architecture') {
      if (args.length !== 1) {
        console.error('用法 maker-ts architecture')
        return 2
      }
      const { RequirementsCli }: typeof import('@lilysandros/requirements-trace/RequirementsCli') =
        await import('@lilysandros/requirements-trace/RequirementsCli')
      return RequirementsCli.run(directory, ['architecture'])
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
      if (args[0] === 'sync-sdk') {
        const { SyncSdkCommand }: typeof import('../cli/SyncSdkCommand.ts') =
          await import('../cli/SyncSdkCommand.ts')
        const Lua: typeof import('../sdk/LuaDeclarationAnalyzer.ts') =
          await import('../sdk/LuaDeclarationAnalyzer.ts')
        return new SyncSdkCommand(new Lua.LuaDeclarationAnalyzer(), serializer).run()
      }
      const { InitCommand }: typeof import('../cli/InitCommand.ts') =
        await import('../cli/InitCommand.ts')
      return new InitCommand(new ProjectScaffolder(), new GitWorkspaceAdapter()).run()
    }
    return ProjectCommand.run(args, directory, receive)
  }
}
