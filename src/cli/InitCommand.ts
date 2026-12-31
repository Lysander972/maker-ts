import { chmodSync, mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { ProjectScaffolder } from '../workspace/ProjectScaffolder.ts'
import type { GitWorkspace } from '../workspace/GitWorkspace.ts'
import { MakerFacts } from '../sdk/maker-facts.ts'

/**
 * @need implementation: impl-sdk-init-maker
 */
export class InitCommand {
  private readonly scaffolder: ProjectScaffolder
  private readonly git: GitWorkspace
  public constructor(scaffolder: ProjectScaffolder, git: GitWorkspace) {
    this.scaffolder = scaffolder
    this.git = git
  }
  private readonly hook: string = '.githooks/pre-commit'
  public async run(): Promise<number> {
    const files: ReadonlyMap<string, string> = await this.scaffolder.create(MakerFacts.data)
    for (const path of [...files.keys(), 'scripts', 'built-assets'])
      if (path !== 'AGENTS.md' && existsSync(path)) {
        console.error('目标已存在 ' + path)
        return 1
      }
    for (const [path, content] of files) {
      mkdirSync(dirname(resolve(path)), { recursive: true })
      if (path === 'AGENTS.md') ProjectScaffolder.updateGuide(resolve('.'), content)
      else writeFileSync(path, content)
    }
    chmodSync(this.hook, 0o755)
    this.git.initialize()
    for (const dir of [
      'assets/image',
      'assets/sprites',
      'assets/video',
      'assets/audio',
      'scripts',
      'built-assets',
    ])
      mkdirSync(dir, { recursive: true })
    return 0
  }
}
