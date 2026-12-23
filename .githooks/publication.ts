import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

/**
 * @need implementation: impl-public-site
 */
export function publicReadme(source: string): string {
  const end = source.indexOf('<!-- public:end -->')
  if (end < 0) throw new Error('README.md 缺少公开内容结束标记')
  let text = source.slice(0, end)
  for (const dir of ['src/', 'templates/', 'test/']) {
    let link = text.indexOf('](' + dir)
    while (link !== -1) {
      const start = text.lastIndexOf('[', link)
      const stop = text.indexOf(')', link)
      if (start < 0 || stop < 0) throw new Error('无效的 README 内部链接')
      text = text.slice(0, start) + text.slice(start + 1, link) + text.slice(stop + 1)
      link = text.indexOf('](' + dir)
    }
  }
  return text.trimEnd() + '\n'
}

function git(...args: string[]): string {
  return execFileSync('git', [...args], { encoding: 'utf8', windowsHide: true })
}

const destination = 'git@github.com:Lysander972/maker-ts.git'
export const assets = [
  '.github/workflows/npm.yml',
  'docs/index.html',
  'docs/theme.css',
  'docs/maker-ts.svg',
  'docs/maker-cli-license.txt',
  'docs/maker-cli-third-party-notices.txt',
  'docs/typescript-to-lua-license.txt',
  'docs/maker-skills-license.txt',
  'docs/lua-ui-to-json-license.txt',
  'docs/urhox-libs-license.txt',
  'docs/games.html',
  'test/games/README.md',
  ...['blocks', 'merge', 'snake', 'sudoku'].flatMap((game) =>
    ['src/board.ts', 'src/main.ts', 'src/screen.tsx', 'test/main.test.ts', 'test/verify.ts'].map(
      (path) => 'test/games/' + game + '/' + path,
    ),
  ),
]
const documents = ['README.md', ...assets]
const retired = ['docs/ludocue.svg', 'npm/.gitattributes']
const branch = 'refs/heads/public'

/**
 * @need implementation: impl-npm-publish
 */
function sync(): void {
  const readme = publicReadme(git('show', 'main:README.md'))
  const checkout = git('for-each-ref', '--format=%(worktreepath)', branch).trim()
  const dir = checkout || resolve(git('rev-parse', '--git-common-dir').trim(), 'maker-ts-public')
  const local = (...args: string[]) => git('-C', dir, ...args)
  if (!existsSync(dir)) {
    const refs = git('for-each-ref', '--format=%(refname)', branch, 'refs/remotes/public/public')
    if (refs.split('\n').includes(branch)) git('worktree', 'add', dir, 'public')
    else if (refs) git('worktree', 'add', '-b', 'public', dir, 'public/public')
    else git('worktree', 'add', '--orphan', '-b', 'public', dir)
  }
  if (local('branch', '--show-current').trim() !== 'public' || local('status', '--porcelain'))
    throw new Error('请检查公开工作树分支和未提交改动 ' + dir)
  writeFileSync(join(dir, 'README.md'), readme)
  for (const asset of assets) {
    const target = join(dir, asset)
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(
      target,
      execFileSync('git', ['show', 'main:' + asset], {
        windowsHide: true,
        maxBuffer: 8 * 1024 * 1024,
      }),
    )
  }
  local('rm', '--ignore-unmatch', '--', ...retired)
  local('add', '--', ...documents)
  if (local('diff', '--cached', '--name-only'))
    console.log(local('commit', '-m', '更新 maker-ts 项目说明、网站与小游戏源码'))
}

function check(): void {
  if (process.argv[3] !== destination) throw new Error('公开仓库地址不匹配')
  for (const update of readFileSync(0, 'utf8').trim().split('\n').filter(Boolean)) {
    const [source, commit, target] = update.split(' ')
    if (source !== branch || target !== branch) throw new Error('只允许推送 public 分支')
    const files = git('log', '--format=', '--name-only', '--root', '-m', commit!)
    for (const name of files.split('\n').filter(Boolean))
      if (![...documents, ...retired].includes(name))
        throw new Error('公开历史包含其他文件 ' + name)
    if (
      git('ls-tree', '--name-only', commit!, '--', ...retired).trim() ||
      git('show', commit + ':README.md') !== publicReadme(git('show', 'main:README.md')) ||
      git('diff', '--name-only', commit!, 'main', '--', ...assets).trim()
    )
      throw new Error('请先运行 pnpm run public:sync 同步主分支')
  }
}

if (import.meta.main) {
  if (process.argv[2] === 'sync') sync()
  else check()
}
