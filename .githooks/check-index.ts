import { execFileSync, spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

const git = (...args: string[]) =>
  execFileSync('git', [...args], { windowsHide: true, maxBuffer: 16 * 1024 * 1024 })
const tree = git('write-tree').toString().trim()
// @need implementation: impl-fallback
const files = git('ls-tree', '-r', '-z', '--name-only', tree)
  .toString()
  .split('\0')
  .filter(
    (path) =>
      ['src/', 'bin/', 'test/', 'templates/game/', '.githooks/', '.maker/', 'assets/'].some(
        (prefix) => path.startsWith(prefix),
      ) ||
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
      writeFileSync(target, git('show', tree + ':' + file))
    }
    // @need implementation: design-audit-boundary
    const result = spawnSync(process.execPath, ['bin/maker-tool.ts', 'check'], {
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
