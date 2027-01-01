import { Option } from 'static-oop-for-aot'
import type { PreviewProject, PreviewArguments } from './maker/protocol.ts'
import { execFileSync } from 'node:child_process'
import { type Stats, existsSync, statSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

class WorkspaceCommitError extends Error {
  private readonly label: string = 'WorkspaceCommitError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}
export interface WorkspaceCommit {
  ok: boolean
  pushed: boolean
  committed: boolean
  summary: string
}
interface CommitHash extends WorkspaceCommit {
  commitHash: string
}
export class CloudWorkspace {
  private constructor() {}
  /**
   * @need implementation: impl-cloud-workflow
   */
  public static cloudWorkspace(
    this: void,
    root: string,
    platform: string = process.platform,
  ): boolean {
    // 云端工作区随项目提供 Linux 引擎。
    return (
      platform === 'linux' &&
      Option.fromUndefined(
        statSync(resolve(root, '.cli/UrhoXRuntime'), { throwIfNoEntry: false }),
      ).mapOr(false, (info: Stats): boolean => info.isFile())
    )
  }

  /**
   * @need implementation: impl-cloud-workflow
   */
  public static async previewArguments(project: PreviewProject): Promise<PreviewArguments> {
    const { MakerConfiguration }: typeof import('../src/compiler/MakerConfiguration.ts') =
      await import('../src/compiler/MakerConfiguration.ts')
    const result: PreviewArguments = { scriptsPath: MakerConfiguration.scripts }
    const { entry, 'entry@client': client, 'entry@server': server }: PreviewProject = project
    const single: Option<string> = Option.fromUndefined(entry)
    const first: Option<string> = Option.fromUndefined(client)
    const second: Option<string> = Option.fromUndefined(server)
    if (single.isSome() && single.get().length > 0) result.entry = single.get()
    if (first.isSome() && first.get().length > 0) result.entry_client = first.get()
    if (second.isSome() && second.get().length > 0) result.entry_server = second.get()
    return result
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
      if (Option.fromUndefined(next.at(-1)).getOr('') === '') next[next.length - 1] = '/.cli'
      else next.push('/.cli')
      next.push('')
    }
    writeFileSync(file, next.join('\n'))
  }

  /**
   * @need implementation: impl-cloud-workflow
   */
  public static commitWorkspace(root: string, message: string): WorkspaceCommit {
    const git = (...args: string[]): string =>
      execFileSync('git', [...args], { cwd: root, encoding: 'utf8', windowsHide: true }).trim()
    if (git('rev-parse', '--show-prefix').length > 0)
      throw new WorkspaceCommitError('请在游戏仓库根目录提交')
    CloudWorkspace.ignoreCli(root)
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
