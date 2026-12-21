import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { test } from 'node:test'
import ts from 'typescript'
import { PNG } from 'pngjs'
import { assets, publicReadme } from '../.githooks/publication.ts'
import { Store } from '../templates/game/examples/store/src/store-state.ts'

// @need verification: verification-public-site
test('store example reports the result and remaining balance after each purchase', () => {
  const transactions = [20, 30, 100].map((initial) => {
    const store = new Store(initial)
    return [30, 30].map((price) => [store.purchase(price), store.getBalance()])
  })
  assert.deepEqual(transactions, [
    [
      [false, 20],
      [false, 20],
    ],
    [
      [true, 0],
      [false, 0],
    ],
    [
      [true, 70],
      [true, 40],
    ],
  ])
})

// @need verification: verification-public-site
test('public README keeps the site and papers but excludes private instructions and file links', () => {
  const text = publicReadme(readFileSync('README.md', 'utf8'))
  assert.ok(text.startsWith('# <img src="docs/maker-ts.svg"'))
  assert.ok(text.split('\n')[0]!.endsWith(' maker-ts'))
  assert.ok(text.includes('https://lysander972.github.io/maker-ts/'))
  assert.ok(text.includes('https://arxiv.org/'))
  assert.ok(text.includes('商店界面'))
  for (const link of text.split('](').slice(1)) assert.ok(link.startsWith('https://'))
  assert.ok(!text.includes('maker-ts-private'))
  assert.ok(!text.includes('## 快速开始'))
  assert.throws(() => publicReadme('# maker-ts'))
})

// @need verification: verification-public-site
test('the showcase publishes only the four example games and the displayed artwork', () => {
  const page = readFileSync('docs/games.html', 'utf8')
  const expected = [
    'docs/index.html',
    'docs/games.html',
    'docs/maker-ts.svg',
    'test/games/README.md',
  ]
  const sources = page
    .split('href="https://github.com/Lysander972/maker-ts/tree/public/test/games/')
    .slice(1)
    .map((part) => part.split('"')[0])
  assert.deepEqual(sources.sort(), ['blocks/src', 'merge/src', 'snake/src', 'sudoku/src'])
  for (const game of ['blocks', 'merge', 'snake', 'sudoku']) {
    for (const name of [
      'src/main.ts',
      'src/board.ts',
      'src/screen.tsx',
      'test/main.test.ts',
      'test/verify.ts',
    ]) {
      const path = 'test/games/' + game + '/' + name
      assert.ok(readFileSync(path).length > 0)
      expected.push(path)
    }
  }
  assert.deepEqual(assets.slice().sort(), expected.sort())
})

// @need verification: verification-public-site
test('roblox-ts and maker-ts show the source example and each platform output', () => {
  const html = readFileSync('docs/index.html', 'utf8')
  const example = html.split('id="roblox-ts"')[1]!.split('</dl>')[0]!
  for (const text of ['https://roblox-ts.com/', 'Touched', 'Luau', 'maker-ts', 'Lua', '.ui.json'])
    assert.ok(example.includes(text), text)
})

// @need verification: verification-public-site
test('the research section dates the study and model and labels the relative Pass@1 figures', () => {
  const page = readFileSync('docs/index.html', 'utf8')
  const section = page.split('id="research">')[1]!.split('</section>')[0]!
  const text = section
    .split('\n')
    .map((line) => line.trim())
    .join(' ')
  for (const label of [
    '2026 年 12 月 14 日',
    '2026 年 3 月 2 日发布的 Qwen3.5-9B',
    '151 道 HumanEval',
    'Pass@1',
    'Python',
    '估读',
  ])
    assert.ok(text.includes(label), label)
  const columns = section
    .split('<th scope="col">')
    .slice(1)
    .map((part) => part.split('</th>')[0])
  const values = section
    .split('<td>')
    .slice(1)
    .map((part) => part.split('</td>')[0])
  assert.deepEqual(columns, ['任务', 'TypeScript', 'Lua'])
  assert.deepEqual(values, ['补全函数体', '约 1.06 倍', '约 0.73 倍'])
  for (const source of [
    'html/2612.22722v1#S4.F1',
    'html/2612.22722v1#S4.F2',
    'pdf/2610.22019v1#page=15',
  ])
    assert.ok(section.includes('https://arxiv.org/' + source))
})

// @need verification: verification-public-site
test('both chapter menus end with the asset optimization chapter', () => {
  const html = readFileSync('docs/index.html', 'utf8')
  const chapters = ['binding', 'store', 'benefits', 'research', 'extensions']
  const menus = html
    .split('<nav ')
    .slice(1)
    .map((part) => part.split('</nav>')[0]!)
  assert.equal(menus.length, 2)
  for (const menu of menus)
    assert.deepEqual(
      menu
        .split('<a href="#')
        .slice(1)
        .map((item) => item.split('"')[0]),
      chapters,
    )
  const stories = html
    .split('<section ')
    .slice(1)
    .map((section) => section.split('</section>')[0]!)
  assert.deepEqual(
    stories
      .filter((section) => section.includes('class="chapter-title"'))
      .map((section) => section.split('id="')[1]!.split('"')[0]),
    chapters,
  )
  const last = stories.at(-1)!
  for (const label of [
    '更多的扩展',
    '资源裁剪',
    '图片压缩',
    'Maker Lua 工作区',
    'localBytes',
    '临时内存',
    '纹理格式',
  ])
    assert.ok(last.includes(label), label)
})

// @need verification: verification-public-site
test('before, failed click and fixed click have distinct Runtime captures', () => {
  const html = readFileSync('docs/index.html', 'utf8')
  const frames = html
    .split('data:image/png;base64,')
    .slice(1)
    .map((data) => PNG.sync.read(Buffer.from(data.slice(0, data.indexOf('"')), 'base64')))
  assert.deepEqual(
    frames.map(({ width, height }) => [width, height]),
    [
      [480, 280],
      [480, 280],
      [480, 280],
    ],
  )
  assert.ok(!frames[0]!.data.equals(frames[1]!.data))
  assert.ok(!frames[1]!.data.equals(frames[2]!.data))
})

// @need verification: verification-public-site
test('the language service locates the misspelled TSX reference and suggests purchase', () => {
  const config = ts.getParsedCommandLineOfConfigFile(
    resolve('templates/game/examples/store/tsconfig.json'),
    {},
    { ...ts.sys, onUnRecoverableConfigFileDiagnostic: (d) => assert.fail(String(d.messageText)) },
  )!
  const view = resolve('templates/game/examples/store/src/shop.tsx')
  const example = readFileSync('test/fixtures/author-comparison/shop.tsx', 'utf8')
  const service = ts.createLanguageService({
    ...ts.sys,
    useCaseSensitiveFileNames: () => ts.sys.useCaseSensitiveFileNames,
    getCompilationSettings: () => config.options,
    getScriptFileNames: () => config.fileNames,
    getScriptVersion: () => '1',
    getDefaultLibFileName: ts.getDefaultLibFilePath,
    getCurrentDirectory: () => resolve('templates/game/examples/store'),
    getScriptSnapshot(path) {
      const source =
        resolve(path) === view
          ? example.replace('onClick={purchase}', 'onClick={purchsae}')
          : ts.sys.readFile(path)
      if (source !== undefined) return ts.ScriptSnapshot.fromString(source)
    },
  })
  assert.deepEqual(service.getSyntacticDiagnostics(view), [])
  const diagnostics = service.getSemanticDiagnostics(view)
  service.dispose()
  const issue = diagnostics.find((d) => d.code === 2552)
  assert.ok(issue)
  assert.ok(ts.flattenDiagnosticMessageText(issue.messageText, ' ').includes("'purchase'"))
  assert.equal(issue.file!.text.slice(issue.start!, issue.start! + issue.length!), 'purchsae')
})
