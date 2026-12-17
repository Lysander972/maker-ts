import { chmodSync, mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { dirname } from 'node:path'
import type { TypeScriptDeclarationSerializer } from '../sdk/TypeScriptDeclarationSerializer.ts'
import type { ProjectScaffolder } from '../workspace/ProjectScaffolder.ts'
import type { GitWorkspaceAdapter } from '../infrastructure/GitWorkspaceAdapter.ts'

// @need implementation: impl-sdk-init-maker
export class InitCommand {
  public constructor(
    private readonly serializer: TypeScriptDeclarationSerializer,
    private readonly scaffolder: ProjectScaffolder,
    private readonly git: GitWorkspaceAdapter,
  ) {}
  private readonly hook: string = '.githooks/pre-commit'
  public async run(): Promise<number> {
    const { MakerFacts }: typeof import('../sdk/maker-facts.ts') =
      await import('../sdk/maker-facts.ts')
    const files: ReadonlyMap<string, string> = await this.scaffolder.create(
      await this.serializer.serialize(MakerFacts.data),
    )
    for (const path of [...files.keys(), 'build-artifacts', '.maker/build-artifacts.bundle'])
      if (existsSync(path)) {
        console.error('目标已存在 ' + path)
        return 1
      }
    for (const [path, content] of files) {
      mkdirSync(dirname(path), { recursive: true })
      writeFileSync(path, content)
    }
    chmodSync(this.hook, 0o755)
    this.git.initialize()
    return 0
  }
}
