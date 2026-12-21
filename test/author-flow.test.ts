import { environment } from '../templates/game/.maker/environment.ts'
import { createHash } from 'node:crypto'
import { dirname, basename } from 'node:path'
import { spawn, execFileSync } from 'node:child_process'
import { once } from 'node:events'
import { setTimeout as delay } from 'node:timers/promises'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
  existsSync,
  readdirSync,
} from 'node:fs'
import { join, resolve } from 'node:path'
import { homedir } from 'node:os'
import { after, before, test } from 'node:test'
import { MakerPublicApi } from './maker-public.ts'
import { UiPatches } from './maker-ui-patches.ts'
import { MakerUiInput } from './maker-ui.ts'
import luaparse from 'luaparse'
import { AuthorWorkspace } from './author-workspace.ts'


// @need verification: verification-author-types
test('Maker UI input matches the installed Dev Kit', () => {
  const expected = JSON.parse(readFileSync('workspaces/maker-empty-sdk/ui.json', 'utf8'))
  const installed = MakerUiInput.read('workspaces/maker-empty')
  const files = MakerPublicApi.read('workspaces/maker-empty')
  const actual = MakerPublicApi.scan(files)
  UiPatches.verifyInstalled(installed, actual.findings)
  assert.deepEqual(
    MakerPublicApi.scanUiUses(files, installed),
    JSON.parse(readFileSync('workspaces/maker-empty-sdk/ui-uses.json', 'utf8')),
  )
  assert.deepEqual(
    actual,
    JSON.parse(readFileSync('workspaces/maker-empty-sdk/public.json', 'utf8')),
  )
  assert.deepEqual(installed, expected)
})

class AuthorFlow {
  private constructor() {}
  public static installation() {
    const home = homedir()
    const cliRoot = join(home, '.taptap-maker/mcp-runtime')
    const cliPaths = existsSync(cliRoot)
      ? readdirSync(cliRoot, { withFileTypes: true })
          .filter((entry) => entry.isDirectory())
          .map((entry) => join(cliRoot, entry.name, 'dist/maker.js'))
          .sort()
          .reverse()
      : []
    const cli = cliPaths.find((file) => existsSync(file))
    const installation = join(home, '.taptap-maker/runtime/installation.json')
    const runtime = existsSync(installation)
      ? JSON.parse(readFileSync(installation, 'utf8')).executable
      : undefined
    return cli && runtime && existsSync(runtime) ? { cli, runtime } : undefined
  }
  public static create(t: import('node:test').TestContext) {
    mkdirSync('.tmp', { recursive: true })
    const cwd = mkdtempSync(resolve('.tmp/author-flow-'))
    t.after(() => AuthorWorkspace.close(cwd))
    const isolated = join(cwd, '.tmp/isolated.exe')
    mkdirSync(dirname(isolated), { recursive: true })
    execFileSync(
      join(environment.windowsDirectory(), 'Microsoft.NET/Framework64/v4.0.30319/csc.exe'),
      ['/nologo', '/out:' + isolated, resolve('test/fixtures/IsolatedRuntime.cs')],
      { windowsHide: true },
    )
    const invoke = (args: string[], expected = 0) => {
      const result = spawnSync(
        args[1] === 'preview' ? isolated : process.execPath,
        [...(args[1] === 'preview' ? [process.execPath] : []), ...args],
        {
          cwd,
          encoding: 'utf8',
          windowsHide: true,
        },
      )
      assert.equal(result.status, expected, result.stdout + result.stderr)
      return result.stdout + result.stderr
    }
    const command = (args: string[], expected = 0) => invoke(['bin/maker-ts.ts', ...args], expected)
    const read = (file: string) => readFileSync(join(cwd, file), 'utf8')
    invoke([resolve('bin/maker-ts.ts'), 'init'])
    return { cwd, read, command }
  }
  public static async runtimeValidation(
    t: import('node:test').TestContext,
    cwd: string,
    read: (file: string) => string,
    command: ReturnType<typeof AuthorFlow.create>['command'],
  ) {
    const target = join(cwd, 'build-artifacts')
    const maker = AuthorFlow.installation()
    assert.ok(maker, '默认验收需要本机 Maker CLI 与 Runtime')
    const reference = resolve('workspaces/maker-empty')
    AuthorWorkspace.recordMakerLibrary(cwd, reference)
    for (const name of ['.maker-mcp/config.json', 'urhox-libs', '.maker/ai-dev-kit-version.json'])
      cpSync(join(reference, name), join(target, name), { recursive: true })
    const binding = JSON.parse(read('build-artifacts/.maker-mcp/config.json'))
    writeFileSync(
      join(cwd, 'maker.json'),
      JSON.stringify({ cli: maker.cli, appId: String(binding.project_id) }),
    )
    const runtime = join(runtimeDir, basename(maker.runtime))
    const evidence = mkdtempSync(resolve('.tmp/maker-evidence-'))
    t.diagnostic(evidence)
    function validate(args: string[], marker: string, expected = 0) {
      AuthorWorkspace.assertWorkspace(cwd)
      const output = command([...args, '--scenario', marker, '--runtime', runtime], expected)
      const directory = output.trim().split('证据位于 ').at(-1)!.split('\n')[0]!.trim()
      const data = JSON.parse(readFileSync(join(directory, 'maker-evidence.json'), 'utf8'))
      const report = JSON.parse(readFileSync(join(directory, 'result.json'), 'utf8')).report
      assert.equal(report.result, 'PASS')
      for (const phase of ['load', 'init', 'run']) assert.equal(report.phases[phase].result, 'PASS')
      assert.equal(data.scenario, marker)
      assert.equal(data.platform, process.platform)
      assert.equal(data.sourceHash.length, 64)
      assert.equal(data.artifactHash.length, 64)
      assert.ok(data.clientBytes > 0)
      assert.equal(
        data.runtimeVersion,
        JSON.parse(readFileSync(join(runtimeDir, 'build.json'), 'utf8')).version,
      )
      const entries = readFileSync(join(directory, 'runtime.log'), 'utf8')
        .trim()
        .split('\n')
        .map((line) => JSON.parse(line).text)
      assert.ok(entries.includes('[lua] INFO: ' + marker))
      cpSync(directory, join(evidence, basename(directory)), { recursive: true })
      return { data, directory }
    }
    return validate
  }
}

// @need verification: verification-author-flow
// @need verification: verification-maker-store-sample
// @need verification: verification-cli-runtime-workflows
test('new author project keeps typed references across check, build, import and runtime', async (t) => {
  const { cwd, read, command } = AuthorFlow.create(t)
  cpSync(join(cwd, 'examples/store/src'), join(cwd, 'src'), { recursive: true })
  cpSync(join(cwd, 'examples/store/assets'), join(cwd, 'assets'), { recursive: true })
  const page = readFileSync(join(cwd, 'src/shop.tsx'), 'utf8')
  const game = readFileSync(join(cwd, 'src/main.ts'), 'utf8')
  const main = join(cwd, 'src/main.ts')
  const view = join(cwd, 'src/shop.tsx')
  AuthorWorkspace.assertWorkspace(cwd)
  command(['typecheck'])
  command(['check'])
  command(['build'])
  const target = join(cwd, 'build-artifacts')
  AuthorWorkspace.assertCompiled(cwd)
  assert.ok(read('build-artifacts/scripts/store-state.lua').length > 0)
  const lua = read('build-artifacts/scripts/main.lua')
  luaparse.parse(lua, { luaVersion: '5.3' })
  const layout = () => JSON.parse(read('build-artifacts/assets/ui/shop.ui.json'))
  const first = layout()
  assert.equal(first.children[3].onClick, '$purchase')
  assert.equal(first.children[3].text, 'data/price.txt')
  assert.equal(first.children[4].text, 'data/price.txt')
  command(['import', 'assets/ui/shop.ui.json'])
  command(['build'])
  assert.deepEqual(layout(), first)
  assert.deepEqual(JSON.parse(read('.maker/ui-references/shop.ui.json')), ['$.children[3].text'])
  assert.equal(read('build-artifacts/scripts/main.lua'), lua)
  const edited = structuredClone(first)
  edited.children[1].fontSize = 25
  writeFileSync(join(target, 'assets/ui/shop.ui.json'), JSON.stringify(edited))
  command(['import', 'assets/ui/shop.ui.json'])
  command(['build'])
  assert.deepEqual(layout(), edited)
  writeFileSync(view, page)
  command(['build'])
  const second = mkdtempSync(resolve('.tmp/store-rebuild-'))
  t.after(() => AuthorWorkspace.close(second))
  const runSecond = (...args: string[]) =>
    execFileSync(process.execPath, [...args], { cwd: second, windowsHide: true })
  runSecond(resolve('bin/maker-ts.ts'), 'init')
  for (const folder of ['src', 'assets'])
    cpSync(join(second, 'examples/store', folder), join(second, folder), { recursive: true })
  AuthorWorkspace.assertWorkspace(second)
  runSecond('bin/maker-ts.ts', 'build')
  AuthorWorkspace.assertCompiled(second)
  function digest(root: string) {
    const hash = createHash('sha256')
    for (const dir of ['scripts', 'assets', '.project']) {
      const base = join(root, 'build-artifacts', dir)
      for (const file of readdirSync(base, { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile())
        .map((f) => join(f.parentPath, f.name))
        .sort())
        hash.update(file.slice(root.length)).update(readFileSync(file))
    }
    return hash.digest('hex')
  }
  assert.equal(digest(cwd), digest(second))
  const other = join(cwd, 'src/other.tsx')
  writeFileSync(other, 'export default <Panel><Button id="buy" /></Panel>\n')
  for (const [file, original, token, invalid, reason] of [
    [main, game, 'Vector3(3, 4, 0)', "Vector3('bad', 4, 0)", 'number'],
    [main, game, '(sender) =>', '(sender: number) =>', 'MakerRuntimeButton'],
    [view, page, 'onClick={purchase}', 'onChange={purchase}', 'onChange'],
    [view, page, 'onClick={purchase}', 'onClick="purchase"', '事件须使用 JSX 引用表达式'],
    [main, game, 'purchase: (sender)', 'unknown: (sender)', 'unknown'],
    [view, page, 'width="100%"', 'misspelled="100%"', 'misspelled'],
    [view, page, 'id="buy"', 'id="renamed"', '不存在节点 buy'],
  ] as const) {
    const changed = original.replace(token, invalid)
    assert.notEqual(changed, original)
    writeFileSync(file, changed)
    const report = JSON.parse(command(['check', '--json'], 1))
    const issue = report.diagnostics.find(
      (item: import('../src/inspection/Diagnostic.ts').Diagnostic) => item.message.includes(reason),
    )
    assert.ok(issue, JSON.stringify(report))
    const location = basename(issue.file) + ':' + issue.line + ':' + issue.column
    for (const action of ['typecheck', 'build']) {
      const output = command([action], 1)
      assert.ok(output.includes(location) && output.includes(reason), output)
    }
    writeFileSync(file, original)
  }
  rmSync(other)
  const watcher = spawn(process.execPath, ['bin/maker-ts.ts', 'dev'], { cwd, windowsHide: true })
  let messages = ''
  watcher.stdout.on('data', (data) => {
    messages += data
  })
  watcher.stderr.on('data', (data) => {
    messages += data
  })
  async function waitForBuild(predicate: () => boolean) {
    for (let attempt = 0; attempt < 300; attempt++) {
      if (predicate()) return
      await delay(100)
    }
    assert.fail(messages)
  }
  try {
    await waitForBuild(() => messages.includes('已生成'))
    writeFileSync(view, page.replace('width="100%"', 'misspelled="100%"'))
    await waitForBuild(() => messages.includes('misspelled'))
    writeFileSync(view, page.replace('fontSize={24}', 'fontSize={26}'))
    await waitForBuild(() => messages.split('已生成').length >= 3)
    assert.equal(layout().children[1].fontSize, 26)
  } finally {
    const stopped = once(watcher, 'exit')
    watcher.kill()
    await stopped
  }
  writeFileSync(view, page)
  const price = join(cwd, 'assets/data/price.txt')
  rmSync(price)
  const missing = command(['build'], 1)
  assert.ok(missing.includes('shop.tsx:') && missing.includes('price$txt'), missing)
  writeFileSync(join(cwd, 'assets/data/cost.txt'), '30')
  writeFileSync(view, page.replace('assets.data.price$txt', 'assets.data.cost$txt'))
  writeFileSync(main, game.replace('assets.data.price$txt', 'assets.data.cost$txt'))
  command(['build'])
  assert.equal(existsSync(join(target, 'assets/data/price.txt')), false)
  assert.equal(layout().children[3].text, 'data/cost.txt')
  assert.equal(layout().children[4].text, 'data/price.txt')
  rmSync(join(cwd, 'assets/data/cost.txt'))
  writeFileSync(price, '30')
  writeFileSync(main, game)
  writeFileSync(view, page)
  command(['build'])
  AuthorWorkspace.assertCompiled(cwd)
  const validate = await AuthorFlow.runtimeValidation(t, cwd, read, command)
  const hashes = new Set()
  for (const [amount, marker] of [
    ['20', 'STORE_ASSERT_INSUFFICIENT'],
    ['100', 'STORE_ASSERT_PURCHASED'],
  ] as const) {
    writeFileSync(join(cwd, 'assets/data/balance.txt'), amount)
    const check = validate(['verify', '--expect', marker], marker)
    assert.deepEqual(check.data.missingMarkers, [])
    for (const [width, height] of [
      [390, 844],
      [320, 568],
    ] as const) {
      const { data, directory } = validate(
        [
          'preview',
          '--expect',
          marker,
          '--mode',
          'both',
          '--width',
          String(width),
          '--height',
          String(height),
          '--screenshot-frame',
          '60',
        ],
        marker,
      )
      assert.equal(data.sourceHash, check.data.sourceHash)
      assert.equal(data.artifactHash, check.data.artifactHash)
      assert.equal(data.screenshots.length, 1)
      const png = readFileSync(join(directory, data.screenshots[0]))
      assert.equal(png.toString('hex', 0, 8), '89504e470d0a1a0a')
      assert.equal(png.readUInt32BE(16), width)
      assert.equal(png.readUInt32BE(20), height)
      hashes.add(createHash('sha256').update(png).digest('hex'))
    }
  }
  assert.equal(hashes.size, 4)
  assert.equal(read('build-artifacts/scripts/main.lua'), lua)
  assert.deepEqual(
    validate(['verify', '--expect', 'STORE_ASSERT_INSUFFICIENT'], 'STORE_ASSERT_PURCHASED', 1).data
      .missingMarkers,
    ['STORE_ASSERT_INSUFFICIENT'],
  )
})

// @need verification: verification-ts-game-cases
let runtimeDir: string
before(async () => {
  mkdirSync('.tmp', { recursive: true })
  const maker = AuthorFlow.installation()
  assert.ok(maker)
  runtimeDir = mkdtempSync(resolve('.tmp/maker-runtime-'))
  cpSync(dirname(maker.runtime), runtimeDir, {
    recursive: true,
    filter: (file) => !['User', 'logs'].includes(basename(file)),
  })
  const logo = join(runtimeDir, 'Res/Textures/LogoLarge.png')
  if (!existsSync(logo)) {
    const response = await fetch('https://tapcode-sce.spark.xd.com/src/web/src/LogoLarge.png')
    const bytes = Buffer.from(await response.arrayBuffer())
    assert.equal(
      createHash('sha256').update(bytes).digest('hex'),
      '5175132af157047ea5506640037754a468c686cf3909ea1bc04108a747594ec6',
    )
    mkdirSync(dirname(logo), { recursive: true })
    writeFileSync(logo, bytes)
  }
})
after(() => rmSync(runtimeDir, { recursive: true, force: true }))
for (const name of ['merge', 'snake', 'blocks', 'sudoku']) {
  test('Maker mini game ' + name, async (t) => {
    const { cwd, read, command } = AuthorFlow.create(t)
    const game = resolve('test/games', name)
    cpSync(join(game, 'src'), join(cwd, 'src'), { recursive: true })
    cpSync(join(game, 'assets'), join(cwd, 'assets'), { recursive: true })
    AuthorWorkspace.assertWorkspace(cwd)
    command(['check'])
    command(['build'])
    AuthorWorkspace.assertCompiled(cwd)
    for (const file of ['maker-resources.d.ts', 'maker-registry.json']) {
      const relative = join('.maker/types', file)
      assert.equal(
        read(relative),
        readFileSync(join(game, relative), 'utf8').replaceAll('\r\n', '\n'),
      )
    }
    const main = read('build-artifacts/scripts/main.lua')
    assert.ok(main.includes('function Start()'))
    luaparse.parse(main, { luaVersion: '5.3' })
    const calls = ['UI.LoadJSON(', 'UI.SetRoot(', ':AddChild(', ':SetBackgroundColor(']
    calls.push('SubscribeToEvent(', 'input:GetKeyPress(')
    if (name === 'snake' || name === 'blocks') calls.push('time:GetTimeStep()')
    if (name === 'sudoku') calls.push(':OnEvent(')
    for (const call of calls) assert.ok(main.includes(call), call)
    cpSync(join(game, 'src/main.ts'), join(cwd, 'src/demo.ts'))
    const verification = readFileSync(join(game, 'test/verify.ts'), 'utf8')
    writeFileSync(join(cwd, 'src/main.ts'), verification.replace('../src/main.js', './demo.js'))
    command(['build'])
    AuthorWorkspace.assertCompiled(cwd)
    const validate = await AuthorFlow.runtimeValidation(t, cwd, read, command)
    const marker = 'PASS_' + name
    const { data } = validate(
      [
        'preview',
        '--expect',
        marker,
        '--width',
        '320',
        '--height',
        '568',
        '--screenshot-frame',
        '110',
      ],
      marker,
    )
    assert.deepEqual(data.missingMarkers, [])
    assert.equal(data.screenshots.length, 1)
  })
}
