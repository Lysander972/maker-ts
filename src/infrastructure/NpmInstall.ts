import { execFileSync } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import { MakerPackage } from '../workspace/MakerPackage.ts'
export class NpmInstall {
  private constructor() {}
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
