import { globSync, chmodSync, mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { ProjectScaffolder } from '../workspace/ProjectScaffolder.ts'
import type { GitWorkspace } from '../workspace/GitWorkspace.ts'

/**
 * @need implementation: impl-sdk-init-maker
 */
export class InitCommand {
  private readonly scaffolder: ProjectScaffolder
  private readonly git: GitWorkspace
  private readonly install: (root: string) => void
  public constructor(
    scaffolder: ProjectScaffolder,
    git: GitWorkspace,
    install: (root: string) => void,
  ) {
    this.install = install
    this.scaffolder = scaffolder
    this.git = git
  }
  private readonly hook: string = '.githooks/pre-commit'
  /**
   * @need implementation: impl-maker-takeover
   */
  public run(): number {
    const files: ReadonlyMap<string, string> = this.scaffolder.create()
    const workspace: boolean = ProjectScaffolder.isWorkspace(resolve('.'))
    this.writeFiles(files, workspace)
    ProjectScaffolder.migrateSdk(resolve('.'))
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
    this.install(resolve('.'))
    return 0
  }

  /**
   * @need implementation: impl-official-configuration
   */
  private writeFiles(files: ReadonlyMap<string, string>, workspace: boolean): void {
    for (const [path, content] of files) {
      if (workspace && path === '.jscpd.json') continue
      if (path === 'eslint.config.ts' && (workspace || globSync('eslint.config.*').length > 0))
        continue
      mkdirSync(dirname(resolve(path)), { recursive: true })
      if (path === 'AGENTS.md') ProjectScaffolder.updateGuide(resolve('.'), content)
      else if (path === '.gitignore' && existsSync(path))
        ProjectScaffolder.mergeIgnore(resolve('.'), content)
      else if (path === 'package.json' && existsSync(path))
        ProjectScaffolder.migratePackage(path, content, workspace)
      else if (
        !existsSync(path) ||
        (path.startsWith('.agents/skills/') && readFileSync(path, 'utf8') !== content)
      )
        writeFileSync(path, content)
    }
  }
}
