import { execFileSync } from 'node:child_process'
import { copyFileSync } from 'node:fs'
import type { GitWorkspace } from '../workspace/GitWorkspace.ts'

/**
 * @need implementation: impl-sdk-init-maker
 */
export class GitWorkspaceAdapter implements GitWorkspace {
  private readonly bundle: string = '.maker/build-artifacts.bundle'
  public initialize(): void {
    copyFileSync(new URL('../../workspaces/build-artifacts.bundle', import.meta.url), this.bundle)
    this.run(['init', '--quiet'])
    this.run(['clone', '--quiet', this.bundle, 'build-artifacts'])
    this.run(['add', '.gitmodules', this.bundle, 'build-artifacts'])
    this.run(['submodule', 'absorbgitdirs', 'build-artifacts'])
    this.run(['submodule', 'init', 'build-artifacts'])
    this.run(['config', '--local', 'core.hooksPath', '.githooks'])
  }
  private run(args: readonly string[]): void {
    execFileSync('git', [...args], { windowsHide: true, stdio: 'pipe' })
  }
}
