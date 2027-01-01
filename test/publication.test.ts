import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'
import ts from 'typescript'
import { PNG } from 'pngjs'
import { parse } from 'yaml'
import {
  manifest,
  platforms,
  archive,
  npmReadme,
  publishOnce,
  requireOidc,
} from '../bin/package-npm.ts'
import { Publication } from '../bin/publication.ts'
const { assets, publicReadme } = Publication
import { Store } from '../templates/game/.maker/examples/store/src/store-state.ts'

/**
 * @need verification: verification-public-site
 */
test('Pages follows the system until a reader chooses a theme for both pages', () => {
  const storage = new Map<string, string>()
  function openPage(file: string, dark: boolean) {
    const html = readFileSync(file, 'utf8')
    const head = html.split('</head>')[0]!
    assert.ok(head.includes('href="./theme.css"'))
    const script = head.split('<script>')[1]!.split('</script>')[0]!
    const button = html.split('<button class="theme-toggle"')[1]!.split('>')[0]!
    assert.ok(button.includes('aria-label="夜间模式"'))
    const preference = { matches: dark, onchange: () => {} }
    const root = { dataset: { theme: '' } }
    const attributes = new Map<string, string>()
    const toggle = { setAttribute: attributes.set.bind(attributes), onclick: () => {} }
    const document = {
      documentElement: root,
      querySelector: (selector: string) => (selector === '.theme-toggle' ? toggle : {}),
      addEventListener(event: string, ready: () => void) {
        assert.equal(event, 'DOMContentLoaded')
        assert.ok(root.dataset.theme)
        ready()
      },
    }
    runInNewContext(script, {
      document,
      matchMedia(query: string) {
        assert.equal(query, '(prefers-color-scheme: dark)')
        return preference
      },
      localStorage: { getItem: storage.get.bind(storage), setItem: storage.set.bind(storage) },
      getComputedStyle: () => ({ backgroundColor: '' }),
    })
    return {
      preference,
      toggle,
      check(theme: string) {
        assert.equal(root.dataset.theme, theme)
        assert.equal(attributes.get('aria-pressed'), String(theme === 'dark'))
      },
    }
  }

  const home = openPage('docs/index.html', true)
  home.check('dark')
  home.preference.matches = false
  home.preference.onchange()
  home.check('light')
  home.toggle.onclick()
  home.check('dark')
  const games = openPage('docs/games.html', false)
  games.check('dark')
  games.preference.onchange()
  games.check('dark')
  games.toggle.onclick()
  openPage('docs/index.html', true).check('light')
})

/**
 * @need verification: verification-public-site
 */
test('guides distinguish validation output from graphical preview logs', () => {
  for (const file of ['README.md', 'CLI.md', 'templates/game/AGENTS.md']) {
    assert.ok(
      readFileSync(file, 'utf8').includes('npm run maker -- runtime install --target web'),
      file,
    )
  }
  const paragraphs = readFileSync('docs/index.html', 'utf8')
    .split('<p>')
    .map((part) => part.split('</p>')[0]!)
  for (const terms of [
    ['npm run verify -- --json', '标准输出', '标准错误'],
    ['npm run preview', 'typescript.log', 'runtime.log'],
    ['npm run verify -- --json', 'localBytes'],
  ])
    assert.ok(paragraphs.some((paragraph) => terms.every((term) => paragraph.includes(term))))
})

/**
 * @need verification: verification-public-site
 */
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

/**
 * @need verification: verification-public-site
 */
test('npm README links to the public source and leaves maintainer instructions in the repository', () => {
  const text = publicReadme(readFileSync('README.md', 'utf8'))
  assert.ok(text.startsWith('# <img src="docs/maker-ts.svg"'))
  assert.ok(text.split('\n')[0]!.endsWith(' maker-ts'))
  assert.ok(text.includes('https://lysander972.github.io/maker-ts/'))
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
  for (const term of [
    'EmmyLua',
    'AOT',
    '原版 TSTL ' + pkg.devDependencies['typescript-to-lua'],
    '耗时中位数',
    'npm run requirements:build',
    'npm run architecture',
    'audit = "required"',
    'bdd = true',
    'verify --strict',
    '治理成本',
  ])
    assert.ok(text.includes(term), term)
  for (const link of text.split('](').slice(1)) assert.ok(link.startsWith('https://'))
  assert.ok(
    text.includes('https://github.com/Lysander972/maker-ts/blob/main/test/author-flow.test.ts'),
  )
  assert.ok(!text.includes('## 构建 maker-ts 可执行文件'))
  assert.throws(() => publicReadme('# maker-ts'))
})

/**
 * @need verification: verification-public-site
 */
test('public documents include Maker CLI and TSTL licenses with UrhoX installation requirements', () => {
  const upstream = 'node_modules/@taptap/maker-mcp/'
  const { name, version, license } = JSON.parse(readFileSync(upstream + 'package.json', 'utf8'))
  assert.equal(license, 'MIT')
  const notice = readFileSync(upstream + 'LICENSE', 'utf8').replaceAll('\r\n', '\n')
  assert.equal(readFileSync('docs/maker-cli-license.txt', 'utf8').replaceAll('\r\n', '\n'), notice)
  const skills = 'templates/game/.agents/skills/'
  for (const [file, source] of [
    ['maker-cli-third-party-notices.txt', upstream + 'THIRD_PARTY_NOTICES.md'],
    ['typescript-to-lua-license.txt', 'node_modules/typescript-to-lua/LICENSE'],
    ['maker-skills-license.txt', skills + 'LICENSE'],
    ['lua-ui-to-json-license.txt', skills + 'lua-ui-to-json/LICENSE'],
  ] as const) {
    assert.equal(
      readFileSync('docs/' + file, 'utf8').replaceAll('\r\n', '\n'),
      readFileSync(source, 'utf8').replaceAll('\r\n', '\n'),
      file,
    )
  }
  const libraries = readFileSync('docs/urhox-libs-license.txt', 'utf8').replaceAll('\r\n', '\n')
  assert.ok(libraries.startsWith('MIT License\n\nCopyright (c) 2026 TapTap\n'))
  assert.equal(
    libraries.slice(libraries.indexOf('Permission is hereby granted')),
    notice.slice(notice.indexOf('Permission is hereby granted')),
  )
  const pages = assets.filter((file) => file.endsWith('.html'))
  const footers = new Set<string>()
  for (const file of ['README.md', ...pages]) {
    const text = readFileSync(file, 'utf8')
    const published = file === 'README.md' ? publicReadme(text) : text
    assert.ok(published.includes('#source-map'), file)
    let section: string
    if (file === 'README.md') {
      section = published.split('## 合规说明')[1]!.split('\n## ')[0]!
    } else {
      const footer = published.split('<footer>')[1]!.split('</footer>')[0]!.trim()
      section = footer.split('<div class="compliance">')[1]!.trim()
      assert.ok(section.startsWith('<h2>合规说明</h2>'), file)
      assert.equal(section.indexOf('</div>'), section.length - '</div>'.length, file)
      footers.add(section)
    }
    const content = section
      .split('\n')
      .map((line) => line.trim())
      .join(' ')
    const prefix = file === 'README.md' ? 'https://lysander972.github.io/maker-ts/' : './'
    for (const asset of assets.filter((name) => name.endsWith('.txt'))) {
      const url = prefix + asset.slice('docs/'.length)
      assert.ok(
        content.includes(file === 'README.md' ? '](' + url + ')' : 'href="' + url + '"'),
        url,
      )
    }
    for (const value of [
      'LGPL-3.0-only',
      'https://github.com/Lysander972/maker-ts/blob/main/LICENSE',
      name + ' ' + version,
      'https://www.npmjs.com/package/' + name + '/v/' + version,
      'github.com/taptap/instant-games-open-mcp/tree/main/packages/maker',
      notice.split('\n')[2]!,
      'MIT 许可',
      '并非完全自包含',
      '官方 UrhoX 运行时',
      'npm run maker -- runtime install' + (file === 'README.md' ? '`' : '</code>'),
      'npm run maker -- runtime install --target web',
    ])
      assert.ok(content.includes(value), file + ' ' + value)
  }
  assert.equal(footers.size, 1)
})

/**
 * @need verification: verification-public-site
 */
test('the selectable Source Map frames point to the displayed blocks source lines', () => {
  const html = readFileSync('docs/index.html', 'utf8')
  const guide = readFileSync('README.md', 'utf8').replaceAll('\r\n', '\n')
  assert.ok(publicReadme(guide).includes('https://lysander972.github.io/maker-ts/#source-map'))
  const diagnostics = readFileSync(
    'templates/game/.agents/skills/taptap-maker-local/references/diagnostics.md',
    'utf8',
  ).replaceAll('\r\n', '\n')
  for (const text of [guide, diagnostics, html]) {
    assert.ok(text.includes('自动映射'))
    assert.ok(!text.includes('maker trace ') && !text.includes('maker-ts.ts trace '))
  }
  const ids = html
    .split(' id="')
    .slice(1)
    .map((value) => value.split('"')[0]!)
  const targets = html
    .split('href="#')
    .slice(1)
    .map((value) => value.split('"')[0]!)
  assert.deepEqual(
    targets.filter((target) => !ids.includes(target)),
    [],
  )
  const frames = html.split('name="frame"').slice(1)
  assert.equal(frames.length, 4)
  assert.equal(frames.filter((frame) => frame.split('/>')[0]!.includes('checked')).length, 1)
  for (const [i, frame] of frames.entries()) {
    assert.ok(frame.includes('id="frame-' + i + '" aria-describedby="source-' + i + '"'))
    const lua = frame.split('<label for="frame-' + i + '">')[1]!.split('</label>')[0]!
    const panel = frame.split('<div id="source-' + i + '">')[1]!.split('</div>')[0]!
    const ts = panel.split('<b>')[1]!.split('</b')[0]!
    assert.ok(diagnostics.includes(ts === lua ? lua : ts + ' [' + lua + ']'), lua)
    if (lua === 'engine.lua:3') {
      assert.equal(ts, lua)
      continue
    }
    const [file, row] = ts.split(':')
    const line = readFileSync('test/games/blocks/' + file, 'utf8').split('\n')[Number(row) - 1]!
    assert.ok(panel.includes('<code>' + line.trim() + '</code>'), ts)
  }
})

/**
 * @need verification: verification-npm-publish
 */
test('npm 只使用发布作业的 OIDC，拒绝上传时立即停止', async () => {
  const workflow = parse(readFileSync('.github/workflows/npm.yml', 'utf8'))
  const job = workflow.jobs.publish
  assert.deepEqual(workflow.on.push.branches, ['main'])
  assert.deepEqual(workflow.on.push.paths, ['package.json', '.github/workflows/npm.yml'])
  assert.equal(job.needs, 'prepare')
  assert.equal(workflow.jobs.prepare.outputs.archive, '${{ steps.save.outputs.artifact-id }}')
  const download = job.steps.find(
    (step: { uses?: string }) => step.uses === 'actions/download-artifact@v4',
  )
  assert.equal(download.with['artifact-ids'], '${{ needs.prepare.outputs.archive }}')
  assert.equal(job.permissions['id-token'], 'write')
  assert.equal(job.environment, 'npm')
  assert.ok(!JSON.stringify(job).includes('NPM_TOKEN'))
  const failure = new Error('ENEEDAUTH')
  let uploads = 0
  await assert.rejects(
    publishOnce(
      async () => false,
      () => false,
      async () => {
        uploads++
        throw failure
      },
    ),
    failure,
  )
  assert.equal(uploads, 1)
})

/**
 * @need verification: verification-npm-publish
 */
test('npm dry-run 需明确确认 OIDC，缺少身份或交换失败时不上传', async () => {
  const success = 'npm verbose oidc Successfully retrieved and set token'
  requireOidc(true, success)
  const rejected =
    'npm verbose oidc Failed token exchange request with body message: Publisher mismatch'
  for (const [status, log, reason] of [
    [0, 'npm warn publish This command requires you to be logged in (dry-run)', '未确认 OIDC'],
    [0, rejected, 'Publisher mismatch'],
    [1, success + '\nnpm error code E404', 'E404'],
    [0, '', '未确认 OIDC'],
  ] as const) {
    let uploads = 0
    await assert.rejects(
      publishOnce(
        async () => false,
        () => false,
        async () => {
          requireOidc(status === 0, log)
          uploads++
        },
      ),
      (error: Error) => error.message.includes(reason),
    )
    assert.equal(uploads, 0)
  }
})

/**
 * @need verification: verification-npm-publish
 */
test('npm repeats only the registry lookup after an accepted upload', async () => {
  let uploads = 0
  let visible = false
  const run = () =>
    publishOnce(
      async () => visible,
      () => uploads > 0,
      async () => {
        uploads++
      },
      async () => {},
    )
  await assert.rejects(run(), {
    message:
      'npm 已接受发布，官方版本仍不可查。再次运行只会查询状态。https://registry.npmjs.org/' +
      manifest.name +
      '/' +
      manifest.version,
  })
  await assert.rejects(run(), {
    message:
      'npm 已接受发布，官方版本仍不可查。再次运行只会查询状态。https://registry.npmjs.org/' +
      manifest.name +
      '/' +
      manifest.version,
  })
  visible = true
  await run()
  await publishOnce(
    async () => true,
    () => false,
    async () => {
      uploads++
    },
  )
  assert.equal(uploads, 1)
})

/**
 * @need verification: verification-npm-publish
 */
test('npm waits for the accepted version to become visible without uploading twice', async () => {
  let uploads = 0
  let waits = 0
  const result = await publishOnce(
    async () => waits === 2,
    () => false,
    async () => {
      uploads++
    },
    async () => {
      waits++
    },
  )
  assert.equal(result, 'published')
  assert.equal(uploads, 1)
  assert.equal(waits, 2)
})
/**
 * @need verification: verification-npm-publish
 */
test('npm ships the licensed workspace CLI with three compiled targets', () => {
  assert.equal(manifest.name, 'maker-ts')
  assert.equal(manifest.license, 'LGPL-3.0-only')
  const license = readFileSync('LICENSE', 'utf8')
  assert.ok(license.includes('GNU LESSER GENERAL PUBLIC LICENSE'))
  assert.ok(readFileSync('docs/gpl-3.0.txt', 'utf8').includes('GNU GENERAL PUBLIC LICENSE'))
  assert.ok(Object.hasOwn(manifest.dependencies, '@lilysandros/requirements-trace'))
  const lock = JSON.parse(readFileSync('templates/game/package-lock.json', 'utf8'))
  const cli = lock.packages['node_modules/maker-ts']
  assert.equal(cli.version, manifest.version)
  assert.equal(cli.resolved, manifest.publishConfig.registry + 'maker-ts/-/' + archive)
  assert.deepEqual(cli.dependencies, manifest.dependencies)
  const project = JSON.parse(readFileSync('package.json', 'utf8'))
  const expected = new Map<string, string>(Object.entries(project.dependencies))
  expected.delete('@taptap/maker-mcp')
  expected.delete('@types/esquery')
  for (const name of ['typescript', 'typescript-to-lua', 'luaparse'])
    expected.set(name, project.devDependencies[name])
  assert.deepEqual(manifest.dependencies, Object.fromEntries(expected))
  assert.equal(Object.hasOwn(manifest.dependencies, 'effect'), false)
  assert.equal(Object.hasOwn(manifest.dependencies, '@bloodyowl/boxed'), false)
  assert.equal(Object.hasOwn(manifest.dependencies, '@lilysandros/checked-exceptions'), false)
  const rules = 'static-oop-for-aot'
  assert.equal(manifest.dependencies[rules], lock.packages[''].devDependencies[rules])
  assert.equal(lock.packages['node_modules/maker-ts/node_modules/' + rules], undefined)
  assert.deepEqual(platforms, ['win32-x64', 'linux-x64', 'darwin-arm64'])
  assert.equal(archive, 'maker-ts-' + manifest.version + '.tgz')
  assert.equal(manifest.publishConfig.registry, 'https://registry.npmjs.org/')
  assert.deepEqual(manifest.bin, { 'maker-ts': 'npm-cli.mjs' })
  for (const file of [
    'LICENSE',
    'gpl-3.0.txt',
    'README.md',
    'npm-cli.mjs',
    ...platforms.map((target) => target + '.mjs'),
    ...platforms.map((target) => target + '.mjs.map'),
    'chunks',
    'templates/game',
    'bin/validation-worker.ts',
    'src/compiler/runtime/stack.ts',
    'src/compiler/runtime/lua.d.ts',
    'src/sdk/api',
    'src/sdk/raw.d.ts',
    'src/sdk/facade',
    'src/sdk/public',
    'src/sdk/maker-sdk.d.ts',
    'src/sdk/maker-operators.d.ts',
    'src/sdk/facts',
    'static-oop-for-aot-license.txt',
    'maker-cli-license.txt',
    'typescript-to-lua-license.txt',
    'THIRD_PARTY_NOTICES.md',
  ])
    assert.ok(manifest.files.includes(file))
  const readme = npmReadme()
  const logo = 'https://lysander972.github.io/maker-ts/maker-ts.svg'
  assert.ok(readme.includes('src="' + logo + '"'))
  assert.equal(
    readme.replace(logo, 'docs/maker-ts.svg'),
    publicReadme(readFileSync('README.md', 'utf8')),
  )
  for (const text of [readme, readFileSync('CLI.md', 'utf8')]) {
    assert.ok(text.includes('npm ci --include=dev'))
    assert.ok(text.includes('npm run help'))
    assert.ok(text.includes('npx --yes maker-ts@latest init'))
    assert.ok(text.includes('npm install --save-dev --include=dev maker-ts@latest'))
    assert.ok(!text.includes('npm install maker-ts'))
    assert.ok(!text.includes('npm install -g ' + manifest.name))
  }
  assert.ok(existsSync('.github/workflows/npm.yml'))
  assert.equal(
    JSON.parse(readFileSync('package.json', 'utf8')).scripts['publish:npm'],
    'node bin/package-npm.ts publish',
  )
})

/**
 * @need verification: verification-public-site
 */
test('the site manifest lists the four example games and their sources', () => {
  const page = readFileSync('docs/games.html', 'utf8')
  const expected = [
    'docs/index.html',
    'docs/aot.md',
    'docs/games.html',
    'docs/theme.css',
    'docs/maker-ts.svg',
    'docs/gpl-3.0.txt',
    'docs/maker-cli-license.txt',
    'docs/maker-cli-third-party-notices.txt',
    'docs/typescript-to-lua-license.txt',
    'docs/maker-skills-license.txt',
    'docs/lua-ui-to-json-license.txt',
    'docs/urhox-libs-license.txt',
    'test/games/README.md',
  ]
  const sources = page
    .split('href="https://github.com/Lysander972/maker-ts/tree/main/test/games/')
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

/**
 * @need verification: verification-public-site
 */
test('roblox-ts and maker-ts show the source example and each platform output', () => {
  const html = readFileSync('docs/index.html', 'utf8')
  const example = html.split('id="roblox-ts"')[1]!.split('</dl>')[0]!
  for (const text of ['https://roblox-ts.com/', 'Touched', 'Luau', 'maker-ts', 'Lua', '.ui.json'])
    assert.ok(example.includes(text), text)
})

/**
 * @need verification: verification-public-site
 */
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

/**
 * @need verification: verification-public-site
 */
test('both chapter menus follow the stories from checkout through AOT and asset optimization', () => {
  const html = readFileSync('docs/index.html', 'utf8')
  const chapters = ['binding', 'store', 'benefits', 'research', 'aot', 'extensions']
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

/**
 * @need verification: verification-public-site
 */
test('the README and Pages match the AOT report and inheritance benchmark', () => {
  const guide = publicReadme(readFileSync('README.md', 'utf8')).replaceAll('**', '')
  const report = readFileSync('docs/aot.md', 'utf8')
  assert.ok(guide.includes('https://lysander972.github.io/maker-ts/#aot'))
  const section = readFileSync('docs/index.html', 'utf8')
    .split('id="aot">')[1]!
    .split('</section>')[0]!
  for (const link of [
    'https://github.com/Lysander972/maker-ts/blob/main/docs/aot.md',
    'https://github.com/Lysander972/maker-ts/blob/main/test/author-flow.test.ts',
  ]) {
    assert.ok(guide.includes(link), link)
    assert.ok(section.includes(link), link)
  }
  const stock = 44
  const optimized = 25
  for (const label of [
    '1,022',
    '4,019',
    '1,501',
    '1,003',
    '848',
    'table.move',
    '26.7%',
    '3.5%',
    'Maker Web Runtime',
    '8 层',
    '50 万次',
    '6 轮',
    '耗时中位数',
    '约 ' + Math.round(((stock - optimized) / stock) * 100) + '%',
  ]) {
    assert.ok(report.includes(label), label)
    assert.ok(guide.includes(label), label)
    assert.ok(section.includes(label), label)
  }
  for (const [name, ms] of [
    ['原版 TSTL 1.37.5', stock],
    ['maker-ts 0.1.18', optimized],
  ] as const) {
    assert.ok(report.includes(name) && report.includes(ms + ' ms'))
    assert.ok(guide.includes(name) && guide.includes(ms + ' ms'))
    const row = section.split('<dt>' + name + '</dt>')[1]!.split('</dd>')[0]!
    assert.ok(row.includes('<dd style="--ms: ' + ms + '">' + ms + ' ms'))
  }
})

/**
 * @need verification: verification-public-site
 */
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

/**
 * @need verification: verification-public-site
 */
test('the language service locates the misspelled TSX reference and suggests purchase', () => {
  const config = ts.getParsedCommandLineOfConfigFile(
    resolve('templates/game/.maker/examples/store/tsconfig.json'),
    {},
    { ...ts.sys, onUnRecoverableConfigFileDiagnostic: (d) => assert.fail(String(d.messageText)) },
  )!
  const view = resolve('templates/game/.maker/examples/store/src/shop.tsx')
  const example = readFileSync('test/fixtures/author-comparison/shop.tsx', 'utf8')
  const service = ts.createLanguageService({
    ...ts.sys,
    useCaseSensitiveFileNames: () => ts.sys.useCaseSensitiveFileNames,
    getCompilationSettings: () => config.options,
    getScriptFileNames: () => config.fileNames,
    getScriptVersion: () => '1',
    getDefaultLibFileName: ts.getDefaultLibFilePath,
    getCurrentDirectory: () => resolve('templates/game/.maker/examples/store'),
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
