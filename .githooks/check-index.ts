import { execFileSync, spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

class StagedTree {
  private constructor() {}
  private static git(...args: string[]): Buffer {
    return execFileSync('git', [...args], { windowsHide: true, maxBuffer: 16 * 1024 * 1024 })
  }

  public static check(): void {
    const tree = StagedTree.git('write-tree').toString().trim()
    /**
     * @need implementation: impl-fallback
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
            'schemas/',
            'config/',
          ].some((prefix) => path.startsWith(prefix)) ||
          ['package.json', 'tsconfig.json', 'tsconfig.node.json'].includes(path) ||
          ['.js', '.mjs', '.cjs', '.jsx', '.ts', '.tsx'].some((extension) =>
            path.toLowerCase().endsWith(extension),
          ),
      )
    if (files.length) {
      mkdirSync('.tmp', { recursive: true })
      const root = mkdtempSync(resolve('.tmp/index-'))
      try {
        for (const file of files) {
          const target = join(root, file)
          mkdirSync(dirname(target), { recursive: true })
          writeFileSync(target, StagedTree.git('show', tree + ':' + file))
        }
        /**
         * @need implementation: design-audit-boundary
         */
        const [program, ...args] = process.argv.slice(2)
        const result = spawnSync(program!, [...args, 'check'], {
          cwd: root,
          stdio: 'inherit',
          windowsHide: true,
        })
        if (result.error) throw result.error
        process.exitCode = result.status === 0 ? 0 : 1
      } finally {
        rmSync(root, { recursive: true, force: true })
      }
    }
  }
}

StagedTree.check()
