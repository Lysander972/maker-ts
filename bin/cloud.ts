import { execFileSync } from 'node:child_process'
import { existsSync, statSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

/**
 * @need implementation: impl-cloud-workflow
 */
export function cloudWorkspace(root: string, platform: string = process.platform) {
  // 云端工作区随项目提供 Linux 引擎。
  return (
    platform === 'linux' &&
    statSync(resolve(root, '.cli/UrhoXRuntime'), { throwIfNoEntry: false })?.isFile() === true
  )
}

/**
 * @need implementation: impl-cloud-workflow
 */
export async function previewArguments(project: {
  entry?: string
  'entry@client'?: string
  'entry@server'?: string
}) {
  const { MakerConfiguration } = await import('../src/compiler/MakerConfiguration.ts')
  const directory = MakerConfiguration.scripts
  return {
    scriptsPath: directory.slice(0, -1),
    ...(project.entry && { entry: project.entry.slice(directory.length) }),
    ...(project['entry@client'] && {
      entry_client: project['entry@client'].slice(directory.length),
    }),
    ...(project['entry@server'] && {
      entry_server: project['entry@server'].slice(directory.length),
    }),
  }
}

function ignoreCli(root: string) {
  const file = resolve(root, '.gitignore')
  const text = existsSync(file) ? readFileSync(file, 'utf8').replaceAll('\r\n', '\n') : ''
  const lines = text.split('\n')
  if (lines.some((line) => line === '/.cli' || line === '.cli')) return
  const next = lines.map((line) => (line === '/.cli/' || line === '.cli/' ? '/.cli' : line))
  if (!next.some((line) => line === '/.cli' || line === '.cli')) {
    if (next.at(-1) === '') next[next.length - 1] = '/.cli'
    else next.push('/.cli')
    next.push('')
  }
  writeFileSync(file, next.join('\n'))
}

/**
 * @need implementation: impl-cloud-workflow
 */
export function commitWorkspace(root: string, message: string) {
  const git = (...args: string[]) =>
    execFileSync('git', [...args], { cwd: root, encoding: 'utf8', windowsHide: true }).trim()
  if (git('rev-parse', '--show-prefix')) throw new Error('请在游戏仓库根目录提交')
  ignoreCli(root)
  git('add', '-A')
  if (!git('diff', '--cached', '--name-only'))
    return { ok: true, pushed: false, committed: false, summary: '云端工作区没有待提交的改动。' }
  git('-c', 'user.name=Maker', '-c', 'user.email=maker@example.com', 'commit', '-m', message)
  const hash = git('rev-parse', '--short', 'HEAD')
  return {
    ok: true,
    pushed: false,
    committed: true,
    commitHash: hash,
    summary: '云端工作区已提交 ' + hash,
  }
}
