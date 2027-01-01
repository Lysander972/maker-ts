import type { Values, TaskResult, WorkbenchTask, PreviewOwner } from './protocol.ts'
import { Option } from 'static-oop-for-aot'
import { createRequire } from 'node:module'
import type { MakerProxyManager } from './proxy.ts'
import type { MakerLibraryExports, MakerLibrary, CanvasCharacterOptions } from './protocol.ts'
import { MakerPackage } from '../package-context.ts'
/** Bun 编译需要静态字面量，Node 从安装包位置加载同一份构建产物。
 * @need implementation: impl-maker-workspace-commands
 */
export class MakerVendor {
  private constructor() {}
  public static characters(
    library: MakerLibraryExports,
    options: CanvasCharacterOptions,
  ): ReturnType<MakerLibraryExports['queryCharacters']> {
    return library.queryCharacters(options.target_dir, options.q, options.with_lines)
  }
  public static invoke(
    library: MakerLibraryExports,
    manager: MakerProxyManager,
    args: Parameters<MakerLibrary['workspaceTool']>,
  ): ReturnType<MakerLibrary['workspaceTool']> {
    return library.invokeMaker(args[0], args[1], manager, args[2])
  }
  public static output(task: WorkbenchTask): Option<(message: string) => void> {
    return Option.fromUndefined(task.onOutput)
  }
  public static preview(
    lib: MakerLibrary,
    action: string,
    options: Values,
    signal: Option<AbortSignal>,
    session: Option<PreviewOwner>,
    output: Option<(message: string) => void>,
    task: Option<WorkbenchTask>,
    translate: (value: string) => string,
  ): Promise<TaskResult> {
    return lib.executePreviewOperation(
      action === 'update' ? 'install' : action,
      options,
      signal.toUndefined(),
      session.toUndefined(),
      output
        .map(
          (write: (message: string) => void): ((message: string) => void) =>
            (message: string): void => {
              write(translate(message))
            },
        )
        .toUndefined(),
      [],
      task
        .flatMap((value: WorkbenchTask): Option<NonNullable<WorkbenchTask['onProgress']>> =>
          Option.fromUndefined(value.onProgress),
        )
        .toUndefined(),
    )
  }
  public static qrcode(
    lib: MakerLibrary,
    target: string,
    task: WorkbenchTask,
  ): Promise<TaskResult> {
    return lib.executeQrcodeCommand(target, task.confirmedOrientation, undefined, task)
  }
  public static callTool(
    lib: MakerLibrary,
    tool: string,
    request: Values,
    destination: Option<string>,
  ): ReturnType<MakerLibrary['workspaceTool']> {
    return lib.workspaceTool(tool, request, destination.toUndefined())
  }
  public static load(): MakerLibraryExports {
    const upstream: MakerLibraryExports =
      process.versions.bun !== undefined
        ? require('../../templates/game/.maker/vendor/maker.bundle')
        : createRequire(new URL('package.json', MakerPackage.locate()))(
            './templates/game/.maker/vendor/maker.bundle',
          )
    return upstream
  }
}
