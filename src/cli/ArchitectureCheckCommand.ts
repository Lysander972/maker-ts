import type { ArchitectureCheckService } from '../inspection/ArchitectureCheck.ts'

/**
 * @need implementation: impl-maker-c4-architecture
 */
export class ArchitectureCheckCommand {
  private readonly service: ArchitectureCheckService
  public constructor(service: ArchitectureCheckService) {
    this.service = service
  }

  public async run(root: string): Promise<number> {
    const diagnostics: readonly string[] = await this.service.check(root)
    for (const diagnostic of diagnostics) console.error(diagnostic)
    if (diagnostics.length > 0) return 1
    console.log('C4 架构模型与 TypeScript 依赖一致。')
    return 0
  }
}
