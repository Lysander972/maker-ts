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
import { MakerFacts } from '../sdk/maker-facts.ts'
import { RequirementsCli } from '@lilysandros/requirements-trace/RequirementsCli'
import { SyncSdkCommand } from '../cli/SyncSdkCommand.ts'
import { LuaDeclarationAnalyzer } from '../sdk/LuaDeclarationAnalyzer.ts'
import { InitCommand } from '../cli/InitCommand.ts'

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

  /** 初始化或构建工作区失败。 */
  @throws(CompilerError)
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
      const snapshot: string = resolve(directory, '.maker/sdk/src/sdk/maker-sdk.lock.json')
      if (command.value === 'sync-sdk' && existsSync(snapshot)) {
        return Main.syncGameSdk(snapshot)
      }
      const serializer: TypeScript.TypeScriptDeclarationSerializer =
        new TypeScript.TypeScriptDeclarationSerializer()
      if (command.value === 'sync-sdk') {
        return new SyncSdkCommand(new LuaDeclarationAnalyzer(), serializer).run()
      }
      return new InitCommand(new ProjectScaffolder(), new GitWorkspaceAdapter()).run()
    }
    return ProjectCommand.run(args, directory, receive)
  }
}
