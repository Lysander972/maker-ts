import { execFileSync, spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs'
import { basename, dirname, extname, isAbsolute, join, resolve } from 'node:path'

class StagedTree {
  private constructor() {}
  private static git(...args: string[]): Buffer {
    return execFileSync('git', [...args], { windowsHide: true, maxBuffer: 16 * 1024 * 1024 })
  }

  private static isCheckInput(path: string): boolean {
    const name: string = basename(path).toLowerCase()
    return (
      ['.prettierrc', '.prettierignore'].includes(name) ||
      name.startsWith('.prettierrc.') ||
      name.startsWith('prettier.config.') ||
      ['.js', '.mjs', '.cjs', '.jsx', '.ts', '.tsx', '.mts', '.cts', '.json', '.jsonc'].includes(
        extname(name),
      )
    )
  }

  public static check(): void {
    const tree = StagedTree.git('write-tree').toString().trim()
    /**
     * @need implementation: impl-fallback
     * @need implementation: impl-game-install
     */
    const files = StagedTree.git('ls-tree', '-r', '-z', '--name-only', tree)
      .toString()
      .split('\0')
      .filter(
        (path) =>
          [
            'src/',
            'bin/',
            'test/',
            'templates/game/',
            '.githooks/',
            '.maker/',
            'assets/',
            '.project/',
            'config/',
          ].some((prefix) => path.startsWith(prefix)) || StagedTree.isCheckInput(path),
      )
    if (files.length) {
      /**
       * @need implementation: impl-scaffold-complete
       */
      const directory = resolve('.maker/staged-check')
      mkdirSync(directory, { recursive: true })
      const root = mkdtempSync(join(directory, 'index-'))
      try {
        for (const file of files) {
          const target = join(root, file)
          mkdirSync(dirname(target), { recursive: true })
          writeFileSync(target, StagedTree.git('show', tree + ':' + file))
        }
        const modules = join(root, 'node_modules')
        symlinkSync(
          resolve('node_modules'),
          modules,
          process.platform === 'win32' ? 'junction' : 'dir',
        )
        try {
          /**
           * @need implementation: design-audit-boundary
           */
          const entry = process.argv[2]!
          const result = spawnSync(
            process.execPath,
            [isAbsolute(entry) ? entry : join(root, entry), 'check', ...process.argv.slice(3)],
            {
              cwd: root,
              stdio: 'inherit',
              windowsHide: true,
            },
          )
          if (result.error) throw result.error
          process.exitCode = result.status === 0 ? 0 : 1
        } finally {
          unlinkSync(modules)
        }
      } finally {
        rmSync(root, { recursive: true, force: true })
      }
    }
  }
}

StagedTree.check()
