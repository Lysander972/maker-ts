/**
 * @need implementation: impl-public-site
 */
export function publicReadme(source: string): string {
  const end = source.indexOf('<!-- public:end -->')
  if (end < 0) throw new Error('README.md 缺少公开内容结束标记')
  let text = source.slice(0, end).trimEnd()
  for (const dir of ['src/', 'templates/', 'test/']) {
    text = text.replaceAll('](' + dir, '](https://github.com/Lysander972/maker-ts/blob/main/' + dir)
  }
  return text + '\n'
}

/**
 * @need implementation: impl-public-site
 */
export const assets = [
  'docs/index.html',
  'docs/aot.md',
  'docs/theme.css',
  'docs/maker-ts.svg',
  'docs/gpl-3.0.txt',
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
