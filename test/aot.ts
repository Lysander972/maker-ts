import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { test } from 'node:test'
import { AuthorWorkspace } from './author-workspace.ts'
import { ProjectScaffolder } from '../src/workspace/ProjectScaffolder.ts'

/**
 * @need verification: verification-bun-aot
 */
test('AOT CLI creates the same game workspace and builds TS and TSX', async (t) => {
  const binary = resolve('_build/maker-ts' + (process.platform === 'win32' ? '.exe' : ''))
  const cwd = mkdtempSync(resolve('.tmp/aot-'))
  t.after(() => AuthorWorkspace.close(cwd))
  const invalid = spawnSync(binary, ['init', 'extra'], { cwd, windowsHide: true, encoding: 'utf8' })
  assert.equal(invalid.status, 2)
  assert.equal(invalid.stderr.trim(), '用法 maker-ts init')
  const files = new Map(new ProjectScaffolder().create())
  files.set('package.json', AuthorWorkspace.localManifest())
  mkdirSync(join(cwd, '.maker/types'), { recursive: true })
  for (const name of ['package.json', 'eslint.config.ts'])
    writeFileSync(join(cwd, name), files.get(name)!)
  execFileSync(binary, ['init'], { cwd, windowsHide: true })
  const embedded = execFileSync(binary, ['maker', 'doctor'], {
    cwd,
    windowsHide: true,
    encoding: 'utf8',
  })
  assert.ok(embedded.includes('未绑定'))
  assert.ok(!embedded.includes('--target-dir'))
  const help = execFileSync(binary, ['maker', 'runtime', '--help'], {
    cwd,
    windowsHide: true,
    encoding: 'utf8',
  })
  assert.ok(help.includes('runtime refresh') && help.includes('runtime logs'))
  for (const args of [
    ['maker', 'init'],
    ['maker', 'ui', 'open'],
    ['import', 'assets/ui/main.ui.json'],
    ['maker', 'build'],
  ]) {
    const hidden = spawnSync(binary, [...args], { cwd, windowsHide: true, encoding: 'utf8' })
    assert.equal(hidden.status, 2, hidden.stderr)
  }
  execFileSync(binary, ['sync-sdk'], { cwd, windowsHide: true })
  assert.ok(
    JSON.parse(readFileSync(join(cwd, 'package-lock.json'), 'utf8')).packages[
      'node_modules/maker-ts'
    ].integrity,
  )
  for (const [name, content] of files)
    assert.equal(readFileSync(join(cwd, name), 'utf8'), content, name)
  writeFileSync(
    join(cwd, 'src/title.tsx'),
    'export default function Title() { return <Label id="title" text="Ready" /> }',
  )
  execFileSync(binary, ['build'], { cwd, windowsHide: true })
  AuthorWorkspace.assertCompiled(cwd)
  const title = readFileSync(join(cwd, 'built-assets/ui/title.ui.json'), 'utf8')
  assert.ok(title.includes('"Ready"'))
})
