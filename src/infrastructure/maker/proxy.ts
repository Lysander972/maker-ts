import type { MakerProxyManager } from '../../application/maker/protocol.ts'

/**
 * @need implementation: impl-maker-workspace-commands
 * @need implementation: impl-cloud-workflow
 */
export class MakerProxy {
  private constructor() {}

  public static async run<T>(
    manager: MakerProxyManager,
    call: (manager: MakerProxyManager) => Promise<T>,
  ): Promise<T> {
    try {
      return await call(manager)
    } finally {
      await manager.closeAll()
    }
  }
}
