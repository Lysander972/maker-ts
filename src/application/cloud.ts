import { Option } from 'static-oop-for-aot'
import { z } from 'zod'
import type {
  PreviewProject,
  PreviewArguments,
  MakerLibrary,
  MetadataResult,
} from './maker/protocol.ts'
import { type Stats, existsSync, statSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

export class CloudWorkspace {
  private constructor() {}
  /**
   * @need implementation: impl-cloud-workflow
   */
  public static cloudWorkspace(
    this: void,
    root: string,
    platform: string = process.platform,
  ): boolean {
    // 云端工作区随项目提供 Linux 引擎。
    return (
      platform === 'linux' &&
      Option.fromUndefined(
        statSync(resolve(root, '.cli/UrhoXRuntime'), { throwIfNoEntry: false }),
      ).mapOr(false, (info: Stats): boolean => info.isFile())
    )
  }

  /**
   * @need implementation: impl-cloud-workflow
   */
  public static async previewArguments(project: PreviewProject): Promise<PreviewArguments> {
    const { MakerConfiguration }: typeof import('../compiler/MakerConfiguration.ts') =
      await import('../compiler/MakerConfiguration.ts')
    const result: PreviewArguments = { scriptsPath: MakerConfiguration.scripts }
    const { entry, 'entry@client': client, 'entry@server': server }: PreviewProject = project
    const single: Option<string> = Option.fromUndefined(entry)
    const first: Option<string> = Option.fromUndefined(client)
    const second: Option<string> = Option.fromUndefined(server)
    if (single.isSome() && single.get().length > 0) result.entry = single.get()
    if (first.isSome() && first.get().length > 0) result.entry_client = first.get()
    if (second.isSome() && second.get().length > 0) result.entry_server = second.get()
    return result
  }

  public static async metadata(directory: string, library: () => MakerLibrary): Promise<number> {
    /**
     * 绑定前平台尚未分配作者与项目身份，离线编译不生成虚构 UUID。
     * @need implementation: impl-maker-workspace-commands
     */
    if (!existsSync(resolve(directory, 'maker.json'))) return 0
    const target: string = resolve(directory)
    const { results }: Awaited<ReturnType<MakerLibrary['generateResourceMeta']>> =
      await library().generateResourceMeta(
        {
          target_dir: target,
          paths: ['built-assets', 'scripts'].filter((p: string): boolean =>
            existsSync(resolve(target, p)),
          ),
        },
        new AbortController().signal,
      )
    return results.filter(
      (row: MetadataResult): boolean => row.status === 'generated' || row.status === 'repaired',
    ).length
  }

  /** @need implementation: impl-cloud-workflow */
  public static async preview(directory: string, library: MakerLibrary): Promise<PreviewArguments> {
    const entrySchema: z.ZodType<PreviewProject> = z.object({
      entry: z.string().exactOptional(),
      'entry@client': z.string().exactOptional(),
      'entry@server': z.string().exactOptional(),
    })
    const config: PreviewProject = entrySchema.parse(
      JSON.parse(readFileSync(resolve(directory, '.project/project.json'), 'utf8')),
    )
    const argumentsForBuild: PreviewArguments = await CloudWorkspace.previewArguments(config)
    await library.buildPreview(directory, {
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
    return argumentsForBuild
  }
}
