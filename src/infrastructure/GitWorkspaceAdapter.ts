import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { Option } from 'static-oop-for-aot'
import type { WorkspaceCommit } from '../application/maker/protocol.ts'
class WorkspaceCommitError extends Error {
  private readonly label: string = 'WorkspaceCommitError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}
interface CommitHash extends WorkspaceCommit {
  commitHash: string
}
import { execFileSync } from 'node:child_process'
import type { GitWorkspace } from '../workspace/GitWorkspace.ts'

/**
 * @need implementation: impl-sdk-init-maker
 */
export class GitWorkspaceAdapter implements GitWorkspace {
  private readonly root: string = process.cwd()
  /**
   * @need implementation: design-audit-boundary
   */
  public initialize(): void {
    GitWorkspaceAdapter.run(this.root, ['init', '--quiet', '--initial-branch=main'])
    GitWorkspaceAdapter.run(this.root, ['config', '--local', 'core.hooksPath', '.githooks'])
  }
  private static run(root: string, args: readonly string[]): string {
    return execFileSync('git', [...args], { cwd: root, encoding: 'utf8', windowsHide: true })
  }
  public remoteProject(root: string): Option<string> {
    if (!existsSync(resolve(root, '.git'))) return Option.None()
    const git = (...args: string[]): string => GitWorkspaceAdapter.run(root, args)
    if (
      git('branch', '-r', '--list', 'origin/main').trim().length === 0 ||
      git('ls-tree', '--name-only', 'origin/main', '--', '.project/project.json').trim().length ===
        0
    )
      return Option.None()
    return Option.Some(git('show', 'origin/main:.project/project.json'))
  }
  private static ignoreCli(root: string): void {
    const file: string = resolve(root, '.gitignore')
    const text: string = existsSync(file) ? readFileSync(file, 'utf8').replaceAll('\r\n', '\n') : ''
    const lines: string[] = text.split('\n')
    if (lines.some((line: string): boolean => line === '/.cli' || line === '.cli')) return
    const next: string[] = lines.map((line: string): string =>
      line === '/.cli/' || line === '.cli/' ? '/.cli' : line,
    )
    if (!next.some((line: string): boolean => line === '/.cli' || line === '.cli')) {
      const last: Option<string> = Option.fromUndefined(next.at(-1))
      if (last.isSome() && last.get() === '') next[next.length - 1] = '/.cli'
      else next.push('/.cli')
      next.push('')
    }
    writeFileSync(file, next.join('\n'))
  }

  /**
   * @need implementation: impl-cloud-workflow
   */
  public static commitWorkspace(this: void, root: string, message: string): WorkspaceCommit {
    const git = (...args: string[]): string => GitWorkspaceAdapter.run(root, args).trim()
    if (git('rev-parse', '--show-prefix').length > 0)
      throw new WorkspaceCommitError('请在游戏仓库根目录提交')
    GitWorkspaceAdapter.ignoreCli(root)
    git('add', '-A')
    if (git('diff', '--cached', '--name-only').length === 0)
      return { ok: true, pushed: false, committed: false, summary: '云端工作区没有待提交的改动。' }
    git('-c', 'user.name=Maker', '-c', 'user.email=maker@example.com', 'commit', '-m', message)
    const hash: string = git('rev-parse', '--short', 'HEAD')
    const receipt: CommitHash = {
      ok: true,
      pushed: false,
      committed: true,
      commitHash: hash,
      summary: '云端工作区已提交 ' + hash,
    }
    return receipt
  }
}
