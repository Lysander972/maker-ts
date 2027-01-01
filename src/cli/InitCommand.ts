import { execFileSync } from 'node:child_process'
import { MakerPackage } from '../../bin/package-context.ts'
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
    install: (root: string) => void = InitCommand.installDependencies,
  ) {
    this.install = install
    this.scaffolder = scaffolder
    this.git = git
  }
  /**
   * @need implementation: impl-pnpm
   * @need implementation: impl-maker-takeover
   */
  public static installDependencies(this: void, root: string): void {
    const args: string[] = [
      'install',
      '--include=dev',
      '--package-lock=true',
      '--engine-strict',
      '--no-audit',
      '--no-fund',
    ]
    if (process.platform === 'win32') {
      const node: string = MakerPackage.isBun()
        ? execFileSync('node', ['-p', 'process.execPath'], {
            windowsHide: true,
            encoding: 'utf8',
          }).trim()
        : process.execPath
      const npm: string = resolve(dirname(node), 'node_modules/npm/bin/npm-cli.js')
      execFileSync(node, [npm, ...args], {
        cwd: root,
        windowsHide: true,
        stdio: 'inherit',
      })
    } else execFileSync('npm', [...args], { cwd: root, windowsHide: true, stdio: 'inherit' })
  }

  private readonly hook: string = '.githooks/pre-commit'
  public run(takeover: boolean = false): number {
    const files: ReadonlyMap<string, string> = this.scaffolder.create()
    const workspace: boolean = ProjectScaffolder.isWorkspace(resolve('.'))
    for (const path of [...files.keys(), 'package-lock.json', 'scripts', 'built-assets'])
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
    this.install(resolve('.'))
    return 0
  }

  /**
   * @need implementation: impl-official-configuration
   */
  private writeFiles(
    files: ReadonlyMap<string, string>,
    takeover: boolean,
    workspace: boolean,
  ): void {
    for (const [path, content] of files) {
      if (path === 'eslint.config.ts' && (workspace || globSync('eslint.config.*').length > 0))
        continue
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
