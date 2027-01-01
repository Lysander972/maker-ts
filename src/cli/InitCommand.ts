import { chmodSync, mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { ProjectScaffolder } from '../workspace/ProjectScaffolder.ts'
import type { GitWorkspace } from '../workspace/GitWorkspace.ts'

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
  public run(takeover: boolean = false): number {
    const files: ReadonlyMap<string, string> = this.scaffolder.create()
    const workspace: boolean = ProjectScaffolder.isWorkspace(resolve('.'))
    for (const path of [...files.keys(), 'scripts', 'built-assets'])
      if (!takeover && path !== 'AGENTS.md' && existsSync(path)) {
        console.error('目标已存在 ' + path)
        return 1
      }
    if (takeover) ProjectScaffolder.cleanOriginal(resolve('.'))
    this.writeFiles(files, takeover, workspace)
    if (takeover) ProjectScaffolder.migrateSdk(resolve('.'))
    chmodSync(this.hook, 0o755)
    this.git.initialize()
    for (const dir of [
      'assets/image',
      'assets/sprites',
      'assets/video',
      'assets/audio',
      'scripts',
      'built-assets',
      '.maker/types',
    ])
      mkdirSync(dir, { recursive: true })
    return 0
  }

  private writeFiles(
    files: ReadonlyMap<string, string>,
    takeover: boolean,
    workspace: boolean,
  ): void {
    for (const [path, content] of files) {
      mkdirSync(dirname(resolve(path)), { recursive: true })
      if (path === 'AGENTS.md') ProjectScaffolder.updateGuide(resolve('.'), content)
      else if (takeover && path === '.gitignore')
        ProjectScaffolder.mergeIgnore(resolve('.'), content)
      else if (takeover && path === 'package.json' && existsSync(path))
        ProjectScaffolder.migratePackage(path, content, workspace)
      else if (
        !takeover ||
        !existsSync(path) ||
        (path.startsWith('.agents/skills/') && readFileSync(path, 'utf8') !== content)
      )
        writeFileSync(path, content)
    }
  }
}
