import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { z } from 'zod'
import { CloudWorkspace } from '../cli/cloud.ts'
import { MakerAdapter } from '../cli/maker/library.ts'
import type {
  PreviewArguments,
  PreviewProject,
  MetadataResult,
  MakerLibrary,
} from '../cli/maker/protocol.ts'
import type { CompilerError } from '../compiler/BuildOutput.ts'
import { Option } from 'static-oop-for-aot'
import { ResourceError } from '../compiler/StaticResources.ts'
import { AssetError } from '../compiler/AssetConfig.ts'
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

  private static compiler(directory: string): BuildCommand {
    return new BuildCommand(new TypeScriptToLuaCompiler(), directory)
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
  ): Promise<number> {
    const code: number = await ProjectCommand.compiler(directory).build(receive)
    /**
     * 绑定前平台尚未分配作者与项目身份，离线编译不生成虚构 UUID。
     * @need implementation: impl-maker-workspace-commands
     */
    if (code === 0 && existsSync(resolve(directory, 'maker.json'))) {
      const target: string = resolve(directory)
      const { results }: Awaited<ReturnType<MakerLibrary['generateResourceMeta']>> =
        await MakerAdapter.load().generateResourceMeta(
          {
            target_dir: target,
            paths: ['built-assets', 'scripts'].filter((p: string): boolean =>
              existsSync(resolve(target, p)),
            ),
          },
          new AbortController().signal,
        )
      const changed: number = results.filter(
        (row: MetadataResult): boolean => row.status === 'generated' || row.status === 'repaired',
      ).length
      if (changed > 0) console.log('已补齐或修复 ' + String(changed) + ' 个产物元数据文件。')
    }
    return code
  }

  /**
   * @need implementation: impl-cloud-workflow
   * @throws {CompilerError}
   */
  public static async buildWorkspace(this: void): Promise<number> {
    const status: number = await ProjectCommand.build(process.cwd())
    if (status !== 0) return status
    if (CloudWorkspace.cloudWorkspace(process.cwd())) {
      const entrySchema: z.ZodType<PreviewProject> = z.object({
        entry: z.string().exactOptional(),
        'entry@client': z.string().exactOptional(),
        'entry@server': z.string().exactOptional(),
      })
      const config: PreviewProject = entrySchema.parse(
        JSON.parse(readFileSync('.project/project.json', 'utf8')),
      )
      const argumentsForBuild: PreviewArguments = await CloudWorkspace.previewArguments(config)
      await MakerAdapter.load().buildPreview(process.cwd(), {
        scriptsPath: argumentsForBuild.scriptsPath,
        ...Option.fromUndefined(argumentsForBuild.entry).mapOr({}, (value: string): object => ({
          entry: value,
        })),
        ...Option.fromUndefined(argumentsForBuild.entry_client).mapOr(
          {},
          (value: string): object => ({ entryClient: value }),
        ),
        ...Option.fromUndefined(argumentsForBuild.entry_server).mapOr(
          {},
          (value: string): object => ({ entryServer: value }),
        ),
      })
      console.log('云端预览已构建 ' + JSON.stringify(argumentsForBuild))
    }
    return status
  }

  /** @throws {ResourceError} */
  public static typecheck(): Promise<number> {
    return ProjectCommand.compiler(process.cwd()).typecheck()
  }

  public static check(args: readonly string[]): Promise<number> {
    const projects: TypeScriptProject = new TypeScriptProject(
      Option.Some((root: string): Project => ProjectCommand.compiler(root).read()),
    )
    const service: CheckService = new CheckService(projects)
    const command: CheckCommand = new CheckCommand(service)
    return command.run(args)
  }
}
