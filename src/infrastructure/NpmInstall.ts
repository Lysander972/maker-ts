import { execFileSync, spawnSync, type SpawnSyncReturns } from 'node:child_process'
import { Option } from 'static-oop-for-aot'
import { dirname, resolve } from 'node:path'
import { MakerPackage } from '../workspace/MakerPackage.ts'
export class NpmInstall {
  private constructor() {}
  /**
   * @need implementation: impl-maker-c4-architecture
   * @fallback Node 被信号终止时，命令失败。
   */
  public static script(name: string, args: readonly string[]): number {
    const result: SpawnSyncReturns<Buffer> = spawnSync(
      MakerPackage.isBun() ? 'node' : process.execPath,
      ['--run', name, '--', ...args],
      { windowsHide: true, stdio: 'inherit' },
    )
    const error: Option<Error> = Option.fromUndefined(result.error)
    if (error.isSome()) throw error.value
    return Option.fromNullable(result.status).getOr(1)
  }
  /**
   * @need implementation: impl-pnpm
   * @need implementation: impl-maker-takeover
   */
  public static run(this: void, root: string): void {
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
}
