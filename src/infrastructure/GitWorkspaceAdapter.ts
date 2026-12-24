import { execFileSync } from 'node:child_process'
import type { GitWorkspace } from '../workspace/GitWorkspace.ts'

/**
 * @need implementation: impl-sdk-init-maker
 */
export class GitWorkspaceAdapter implements GitWorkspace {
  private readonly executable: string = 'git'
  public initialize(): void {
    this.run(['init', '--quiet', '--initial-branch=main'])
    this.run(['config', '--local', 'core.hooksPath', '.githooks'])
  }
  private run(args: readonly string[]): void {
    execFileSync(this.executable, [...args], { windowsHide: true, stdio: 'pipe' })
  }
}
