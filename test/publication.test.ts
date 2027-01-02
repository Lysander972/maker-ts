import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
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
  verify,
  requireOidc,
} from '../src/maintenance/package-npm.ts'
import { AuthorWorkspace } from './author-workspace.ts'
import { Publication } from '../src/maintenance/publication.ts'
const { assets, publicReadme } = Publication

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
    ['npm run test:runtime -- --json', '标准输出', '标准错误'],
    ['npm run test:visual', 'typescript.log', 'runtime.log'],
    ['npm run test:runtime -- --json', 'localBytes'],
  ])
    assert.ok(paragraphs.some((paragraph) => terms.every((term) => paragraph.includes(term))))
})

/**
 * @need verification: verification-public-site
 */
test('npm README links to the public source and leaves maintainer instructions in the repository', () => {
  const text = publicReadme(readFileSync('README.md', 'utf8'))
  assert.ok(text.startsWith('# <img src="docs/maker-ts.svg"'))
  assert.ok(text.split('\n')[0]!.endsWith(' maker-ts'))
  assert.ok(text.includes('https://lysander972.github.io/maker-ts/'))
  for (const term of [
    'EmmyLua',
    'npm run requirements:build',
    'npm run check:architecture',
    'audit = "required"',
    'bdd = true',
    'verify --strict',
    '治理成本',
  ])
    assert.ok(text.includes(term), term)
  for (const link of text.split('](').slice(1)) assert.ok(link.startsWith('https://'))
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
test('npm 安装和发布不准备示例游戏，上传必须使用已有归档', () => {
  const { scripts } = JSON.parse(readFileSync('package.json', 'utf8'))
  for (const name of [
    'preinstall',
    'install',
    'postinstall',
    'prepublish',
    'preprepare',
    'prepare',
    'postprepare',
    'prepublish:npm',
    'postpublish:npm',
  ]) {
    assert.ok(!Object.hasOwn(scripts, name), name)
  }
  assert.equal(scripts['games:prepare'], 'node --import=tsx src/maintenance/prepare-games.ts')
  assert.equal(scripts['build:npm'], 'node src/maintenance/package-npm.ts pack')
  assert.ok(!Object.hasOwn(manifest, 'scripts'))
  assert.ok(!manifest.files.some((path) => path === 'test' || path.startsWith('test/')))
  const result = spawnSync(
    process.execPath,
    [
      '--permission',
      '--allow-fs-read=*',
      '--allow-addons',
      'src/maintenance/package-npm.ts',
      'publish',
    ],
    { encoding: 'utf8', windowsHide: true },
  )
  assert.equal(result.status, 1, result.stderr)
  assert.ok(result.stderr.includes('pnpm run publish:npm --archive'), result.stderr)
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
    (step: { uses?: string; with?: Record<string, string> }) =>
      step.uses === 'actions/download-artifact@v4' && step.with?.['artifact-ids'],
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
      () => {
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
        () => {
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
test('npm 回执跨作业恢复，先保存再核验，重跑仅执行核验', async () => {
  const { jobs, permissions } = parse(readFileSync('.github/workflows/npm.yml', 'utf8'))
  assert.equal(permissions.actions, 'read')
  assert.equal(jobs.publish.permissions.actions, 'read')
  const key = 'npm-receipt-' + manifest.name + '-' + manifest.version
  const run = { id: 42, head_branch: 'main', head_repository_id: 7, repository_id: 7 }
  const artifact = { expired: false, workflow_run: run }
  const source = { path: '.github/workflows/npm.yml', event: 'push' }
  const prior = { name: manifest.name, version: manifest.version }
  const event = { eventName: 'push', payload: { before: 'commit-before-push' } }
  const repos = {
    async getContent(args: { path: string; ref: string }) {
      assert.equal(args.path, 'package.json')
      assert.equal(args.ref, event.payload.before)
      return { data: { content: Buffer.from(JSON.stringify(prior)).toString('base64') } }
    },
  }
  const receipts: (typeof artifact)[] = []
  const actions = {
    async listArtifactsForRepo({ name }: { name: string }) {
      assert.equal(name, key)
      return { data: { total_count: receipts.length, artifacts: receipts } }
    },
    async getWorkflowRun({ run_id }: { run_id: number }) {
      assert.equal(run_id, run.id)
      return { data: source }
    },
  }
  const verifyCommand = 'node src/maintenance/package-npm.ts verify'
  async function plan(job: typeof jobs.publish) {
    const outputs = new Map<string, string>()
    const steps: string[] = []
    for (const step of job.steps) {
      if (step.id === 'receipt') {
        assert.equal(step.uses, 'actions/github-script@v7')
        await runInNewContext('(async () => {' + step.with.script + '})()', {
          github: { rest: { actions, repos } },
          Buffer,
          process: { env: { GITHUB_JOB: job === jobs.prepare ? 'prepare' : 'publish' } },
          core: { setOutput: (field: string, value: string) => outputs.set(field, value) },
          context: { ...event, repo: { owner: 'Lysander972', repo: 'maker-ts' } },
          require: (path: string) => {
            assert.equal(path, './package.json')
            return JSON.parse(readFileSync('package.json', 'utf8'))
          },
        })
        assert.equal(outputs.get('name'), key)
        continue
      }
      if (step.if === "steps.receipt.outputs.run != ''" && !outputs.has('run')) continue
      if (step.if === "steps.receipt.outputs.run == ''" && outputs.has('run')) continue
      if (step.if === "steps.receipt.outputs.mode == 'status'" && outputs.get('mode') !== 'status')
        continue
      if (
        step.if === "steps.receipt.outputs.mode == 'prepare'" &&
        outputs.get('mode') !== 'prepare'
      )
        continue
      if (step.uses === 'actions/download-artifact@v4' && step.with.name) {
        assert.equal(outputs.get('run'), run.id)
        assert.equal(step.with.name, '${{ steps.receipt.outputs.name }}')
        assert.equal(step.with['run-id'], '${{ steps.receipt.outputs.run }}')
        assert.equal(step.with['github-token'], '${{ github.token }}')
        assert.equal(step.with.path, '_build/npm')
        steps.push('restore')
      }
      if (step.uses === 'actions/upload-artifact@v4' && job === jobs.publish) {
        assert.equal(step.with.name, '${{ steps.receipt.outputs.name }}')
        assert.equal(step.with.path, '_build/npm/*.published.json')
        assert.equal(step.with['if-no-files-found'], 'error')
        steps.push('save')
      }
      if (step.run && !step.run.startsWith('pnpm install')) steps.push(step.run)
    }
    return steps
  }
  assert.deepEqual(await plan(jobs.prepare), ['node src/maintenance/package-npm.ts status'])
  event.eventName = 'workflow_dispatch'
  assert.deepEqual(await plan(jobs.prepare), ['node src/maintenance/package-npm.ts prepare'])
  event.eventName = 'push'
  prior.version = '0.0.0'
  assert.deepEqual(await plan(jobs.prepare), ['node src/maintenance/package-npm.ts prepare'])
  assert.deepEqual(await plan(jobs.publish), [
    'pnpm run publish:npm --archive',
    'save',
    verifyCommand,
  ])
  receipts.push(artifact)
  for (const job of [jobs.prepare, jobs.publish])
    assert.deepEqual(await plan(job), ['restore', verifyCommand])
  source.event = 'pull_request'
  await assert.rejects(plan(jobs.prepare), { message: '回执来源工作流错误 ' + key })
  source.event = 'workflow_dispatch'
  source.path = '.github/workflows/other.yml'
  await assert.rejects(plan(jobs.publish), { message: '回执来源工作流错误 ' + key })
  source.path = '.github/workflows/npm.yml'
  run.head_repository_id = 8
  await assert.rejects(plan(jobs.prepare), { message: '回执已过期或来源错误 ' + key })
  run.head_repository_id = 7
  artifact.expired = true
  await assert.rejects(plan(jobs.publish), { message: '回执已过期或来源错误 ' + key })
  receipts.push(artifact)
  await assert.rejects(plan(jobs.prepare), { message: '回执不唯一 ' + key })
})

const receipt = {
  name: manifest.name,
  version: manifest.version,
  registry: manifest.publishConfig.registry,
  integrity: 'sha512-' + createHash('sha512').update(archive).digest('base64'),
}
const release = {
  name: manifest.name,
  version: manifest.version,
  dist: { integrity: receipt.integrity },
}

/**
 * @need verification: verification-npm-publish
 */
test('npm 受理后独立核验，超过原五分钟、限流、超时和服务恢复均只上传一次', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: 0 })
  let uploads = 0
  let checks = 0
  const upload = () => {
    uploads++
  }
  assert.equal(await publishOnce(async () => false, upload), 'accepted')
  const waits: number[] = []
  await verify(
    JSON.stringify(receipt),
    async () => {
      checks++
      if (checks === 1) throw new TypeError('fetch failed')
      if (checks === 2) throw new DOMException('timeout', 'TimeoutError')
      if (checks === 3) return new Response(null, { status: 429 })
      if (checks === 4) return new Response(null, { status: 503 })
      if (Date.now() < 900_000) return new Response(null, { status: 404 })
      return Response.json(release)
    },
    async (ms) => {
      waits.push(ms)
      t.mock.timers.tick(ms)
    },
  )
  assert.deepEqual(waits.slice(0, 4), [10000, 20000, 40000, 60000])
  assert.equal(Math.max(...waits), 60000)
  assert.equal(checks, waits.length + 1)
  assert.equal(await publishOnce(async () => true, upload), 'published')
  assert.equal(uploads, 1)
})

/**
 * @need verification: verification-npm-publish
 */
test('npm 持续不可见保留待核验状态，重跑可凭同一回执完成', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: 0 })
  const saved = JSON.stringify(receipt)
  await assert.rejects(
    verify(
      saved,
      async () => new Response(null, { status: 404 }),
      async (ms) => t.mock.timers.tick(ms),
    ),
    (error: Error) => error.message.includes('已受理，公开状态待核验'),
  )
  assert.equal(Date.now(), 3600000)
  await verify(
    saved,
    async () => Response.json(release),
    async () => assert.fail(),
  )
})

/**
 * @need verification: verification-npm-publish
 */
test('npm 拒绝损坏或错配的回执、非临时 HTTP 错误和公开内容冲突', async () => {
  const unexpected = async (): Promise<never> => assert.fail('不应发起请求或继续轮询')
  for (const bad of [
    { name: 'other' },
    { version: '0.0.0' },
    { registry: 'other' },
    { integrity: 'bad' },
  ])
    await assert.rejects(verify(JSON.stringify({ ...receipt, ...bad }), unexpected, unexpected), {
      name: 'ZodError',
    })
  for (const status of [400, 401, 403])
    await assert.rejects(
      verify(JSON.stringify(receipt), async () => new Response(null, { status }), unexpected),
      { message: 'npm 版本查询失败 HTTP ' + status },
    )
  for (const bad of [{ name: 'other' }, { version: '0.0.0' }, { dist: {} }])
    await assert.rejects(
      verify(
        JSON.stringify(receipt),
        async () => Response.json({ ...release, ...bad }),
        unexpected,
      ),
      { name: 'ZodError' },
    )
  const integrity = 'sha512-' + createHash('sha512').update('other').digest('base64')
  await assert.rejects(
    verify(
      JSON.stringify(receipt),
      async () => Response.json({ ...release, dist: { integrity } }),
      unexpected,
    ),
    { message: 'npm 公开的压缩包与本次上传不一致' },
  )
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
  const project = JSON.parse(readFileSync('package.json', 'utf8'))
  const expected = new Map<string, string>(Object.entries(project.dependencies))
  expected.delete('@taptap/maker-mcp')
  for (const name of ['typescript', 'typescript-to-lua', 'luaparse'])
    expected.set(name, project.devDependencies[name])
  assert.deepEqual(manifest.dependencies, Object.fromEntries(expected))
  for (const name of [
    '@types/esquery',
    'eslint-plugin-jsdoc',
    'eslint-plugin-sonarjs',
    'jscpd',
    'ts-api-utils',
    'typescript-eslint',
  ])
    assert.equal(Object.hasOwn(manifest.dependencies, name), false, name)
  assert.equal(Object.hasOwn(manifest.dependencies, 'effect'), false)
  assert.equal(Object.hasOwn(manifest.dependencies, '@bloodyowl/boxed'), false)
  assert.equal(Object.hasOwn(manifest.dependencies, '@lilysandros/checked-exceptions'), false)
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
    ...AuthorWorkspace.templates.map(
      (path) => 'templates/game/' + (path === '.gitignore' ? 'gitignore.txt' : path),
    ),
    'src/infrastructure/maker/maker.bundle',
    'src/infrastructure/validation-worker.ts',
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
    assert.ok(manifest.files.includes(file), file)
  const readme = npmReadme()
  const logo = 'https://lysander972.github.io/maker-ts/maker-ts.svg'
  assert.ok(readme.includes('src="' + logo + '"'))
  assert.equal(
    readme.replace(logo, 'docs/maker-ts.svg'),
    publicReadme(readFileSync('README.md', 'utf8')),
  )
  for (const text of [readme, readFileSync('CLI.md', 'utf8')]) {
    assert.ok(text.includes('npm ci --include=dev'))
    assert.ok(text.includes('npm run check'))
    assert.ok(text.includes('npx --yes maker-ts@latest init'))
    assert.ok(!text.includes('npm install --save-dev --include=dev maker-ts@latest'))
    assert.ok(!text.includes('npm install maker-ts'))
    assert.ok(!text.includes('npm install -g ' + manifest.name))
  }
  assert.ok(existsSync('.github/workflows/npm.yml'))
  assert.equal(
    JSON.parse(readFileSync('package.json', 'utf8')).scripts['publish:npm'],
    'node src/maintenance/package-npm.ts publish',
  )
})

/**
 * @need verification: verification-public-site
 */
test('the site manifest lists the four example games and their sources', () => {
  const page = readFileSync('docs/games.html', 'utf8')
  const expected = [
    'docs/index.html',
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
test('both chapter menus follow the stories from checkout through asset optimization', () => {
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

/**
 * @need verification: verification-public-site
 */
test('公开资料只介绍正式转译行为', () => {
  const guide = publicReadme(readFileSync('README.md', 'utf8'))
  const page = readFileSync('docs/index.html', 'utf8')
  for (const text of [guide, page]) {
    for (const term of ['AOT 优化', '#aot', 'docs/aot.md', '继承方法调用实测'])
      assert.ok(!text.includes(term), term)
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
    resolve('test/fixtures/author-comparison/tsconfig.json'),
    {},
    { ...ts.sys, onUnRecoverableConfigFileDiagnostic: (d) => assert.fail(String(d.messageText)) },
  )!
  const view = resolve('test/fixtures/author-comparison/shop.tsx')
  const example = readFileSync(view, 'utf8')
  const service = ts.createLanguageService({
    ...ts.sys,
    useCaseSensitiveFileNames: () => ts.sys.useCaseSensitiveFileNames,
    getCompilationSettings: () => config.options,
    getScriptFileNames: () => config.fileNames,
    getScriptVersion: () => '1',
    getDefaultLibFileName: ts.getDefaultLibFilePath,
    getCurrentDirectory: () => resolve('test/fixtures/author-comparison'),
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
