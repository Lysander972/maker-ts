import { createRequire } from 'node:module'
import type { MakerProxyManager } from '../../application/maker/protocol.ts'
import type {
  MakerLibraryExports,
  MakerLibrary,
  CanvasCharacterOptions,
} from '../../application/maker/protocol.ts'
import { MakerPackage } from '../../workspace/MakerPackage.ts'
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
  public static load(): MakerLibraryExports {
    const upstream: MakerLibraryExports =
      process.versions.bun !== undefined
        ? require('./maker.bundle')
        : createRequire(new URL('package.json', MakerPackage.locate()))(
            './src/infrastructure/maker/maker.bundle',
          )
    return upstream
  }
}
