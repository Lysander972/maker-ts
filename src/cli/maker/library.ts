import { realpathSync } from 'node:fs'
import { ValidationResources } from '../maker-web.ts'
import { Option } from 'static-oop-for-aot'
import { z } from 'zod'
import { MakerProxy, type MakerProxyManager } from './proxy.ts'

import { MakerVendor } from './vendor.ts'
import type {
  Request,
  LocalOutput,
  MakerLibrary,
  MakerLibraryExports,
  CanvasCharacterOptions,
} from './protocol.ts'
export type {
  MakerLibraryExports,
  Request,
  TaskResult,
  WorkbenchTask,
  PreviewOwner,
  ValidationOptions,
} from './protocol.ts'
class MakerOperationError extends Error {
  private readonly label: string = 'MakerOperationError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}
/**
 * @need implementation: impl-maker-workspace-commands
 */
class MakerLocalOperations {
  private constructor() {}

  private static readonly characterOptions: z.ZodType<CanvasCharacterOptions> = z.object({
    target_dir: z.string().optional(),
    q: z.string().optional(),
    with_lines: z.boolean().optional(),
  })

  public static async run(
    library: MakerLibraryExports,
    request: Request,
    output: LocalOutput,
  ): Promise<void> {
    const name: string = request.command.join(' ')
    if (name === 'apps') return library.runApps(request, output)
    if (name === 'logs watch') return library.runLogsWatch(request, output)
    if (name !== 'canvas audio-characters') throw new MakerOperationError('未公开的 Maker 操作')
    const options: CanvasCharacterOptions = MakerLocalOperations.characterOptions.parse(
      request.options,
    )
    output.write(MakerVendor.characters(library, options))
  }
}

export class MakerAdapter {
  private constructor() {}
  // 未绑定的离线构建与工程检查不加载 Maker。
  private static loaded: Option<MakerLibrary> = Option.None()

  public static load(this: void): MakerLibrary {
    if (MakerAdapter.loaded.isSome()) return MakerAdapter.loaded.get()
    const upstream: MakerLibraryExports = MakerVendor.load()
    const library: MakerLibrary = {
      ...upstream,
      validationResources(project: string, web: string): string {
        return ValidationResources.select(
          Option.fromUndefined(upstream.previewInstallation(project).executable),
          web,
        )
      },
      previewSession(project: string): ReturnType<MakerLibrary['previewSession']> {
        return Option.fromUndefined(upstream.readPreviewRecord(realpathSync.native(project)))
          .flatMap((record: ReturnType<MakerLibrary['previewSession']>): Option<string> =>
            Option.fromUndefined(record.target),
          )
          .mapOr({}, (target: string): ReturnType<MakerLibrary['previewSession']> => ({ target }))
      },
      workspaceTool(
        ...args: Parameters<MakerLibrary['workspaceTool']>
      ): ReturnType<MakerLibrary['workspaceTool']> {
        return MakerProxy.run(
          upstream.createMakerRemoteProxyManager(),
          (manager: MakerProxyManager): ReturnType<MakerLibrary['workspaceTool']> =>
            MakerVendor.invoke(upstream, manager, args),
        )
      },
      buildPreview(
        target: string,
        options: Parameters<MakerLibrary['buildPreview']>[1],
      ): ReturnType<MakerLibrary['buildPreview']> {
        return MakerProxy.run(
          upstream.createMakerRemoteProxyManager(),
          (remoteProxyManager: MakerProxyManager): ReturnType<MakerLibrary['buildPreview']> =>
            upstream.runRemoteBuildCurrentDirectory({ ...options, remoteProxyManager }, target),
        )
      },
      invokeLocal(request: Request, write: LocalOutput['write']): Promise<void> {
        return MakerLocalOperations.run(upstream, request, { write })
      },
    }
    MakerAdapter.loaded = Option.Some(library)
    return library
  }
}
