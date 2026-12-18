import { execFileSync, spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

const git = (...args) =>
  execFileSync('git', [...args], { windowsHide: true, maxBuffer: 16 * 1024 * 1024 })
const tree = git('write-tree').toString().trim()
const files = git(
  'ls-tree',
  '-r',
  '-z',
  '--name-only',
  tree,
  '--',
  '.maker/check',
  '.maker/build',
  'assets',
  '.maker/types',
  'src',
  'bin',
  'test',
  '.githooks',
  'package.json',
  'tsconfig.json',
)
  .toString()
  .split('\0')
  .filter(Boolean)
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
    const result = spawnSync(process.execPath, ['bin/maker-tool.mjs', 'check'], {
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
