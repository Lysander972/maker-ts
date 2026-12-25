import { execFileSync } from 'node:child_process'
import { existsSync, statSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { MakerConfiguration } from '../src/compiler/MakerConfiguration.ts'
import { makerLibrary } from '../templates/game/.maker/library.ts'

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

export async function refreshPreview(root: string, build = makerLibrary().buildPreview) {
  const project = JSON.parse(readFileSync(resolve(root, '.project/project.json'), 'utf8'))
  const args = {
    scriptsPath: '.',
    ...(project.entry && { entry: project.entry }),
    ...(project['entry@client'] && { entryClient: project['entry@client'] }),
    ...(project['entry@server'] && { entryServer: project['entry@server'] }),
  }
  try {
    await build(root, args)
  } finally {
    new MakerConfiguration(root).writeChanges()
  }
  const latest = resolve(root, 'dist/latest.json')
  if (!existsSync(latest)) throw new Error('平台构建未生成 ' + latest)
  console.log('云端预览已构建 ' + latest)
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
