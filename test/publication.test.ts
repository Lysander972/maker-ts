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
test('the research section quotes completion Pass@1 by language and task', () => {
  const page = readFileSync('docs/index.html', 'utf8')
  const section = page.split('id="research">')[1]!.split('</section>')[0]!
  const tables = section
    .split('<tbody>')
    .slice(1)
    .map((table) =>
      table
        .split('</tbody>')[0]!
        .split('<tr>')
        .slice(1)
        .map((row) =>
          row
            .split('<td>')
            .slice(1)
            .map((field) => field.split('</td>')[0]!.trim()),
        ),
    )
  assert.deepEqual(tables, [
    [
      ['CodeLlama-Instruct', '27.5%', '20.0%'],
      ['CodeQwen1.5-Chat', '56.3%', '51.3%'],
      ['Magicoder-S-DS', '62.5%', '57.5%'],
      ['MCoder', '60.0%', '56.3%'],
    ],
    [
      ['DeepSeekCoder 1.3B', '27.4%', '19.2%'],
      ['StableCode 3B', '29.6%', '17.1%'],
      ['StarCoderBase 3B', '22.8%', '18.0%'],
      ['StarCoder2 3B', '34.4%', '28.0%'],
    ],
  ])
  for (const table of section.split('<table').slice(1)) {
    const header = table.split('</thead>')[0]!
    assert.ok(header.includes('Pass@1'))
    assert.ok(header.includes('>TypeScript</th>') && header.includes('>Lua</th>'))
    assert.ok(header.indexOf('>TypeScript</th>') < header.indexOf('>Lua</th>'))
  }
  for (const source of [
    '2406.07436#page=7',
    '2402.19173#page=24',
    '2410.14766#page=12',
    '2402.19173#page=5',
    '2612.22722#page=5',
  ])
    assert.ok(section.includes('https://arxiv.org/pdf/' + source))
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
