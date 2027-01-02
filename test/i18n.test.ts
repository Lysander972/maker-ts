import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { test } from 'node:test'
import ts from 'typescript'
import { LuaTarget } from 'typescript-to-lua'
import { buildMinimalLualibBundle, findUsedLualibFeatures } from 'typescript-to-lua/dist/LuaLib.js'
import { WebEngine } from '../src/infrastructure/WebEngine.ts'
import { MakerAdapter } from '../src/infrastructure/maker/library.ts'
import { RuntimeReport } from '../src/application/RuntimeReport.ts'
import { BuildCommand } from '../src/application/BuildCommand.ts'
import { AssetBuild } from '../src/compiler/AssetBuild.ts'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'
import { TranslationTable } from '../src/compiler/TranslationTable.ts'

const game = resolve('test/games/snake')
const blocks = resolve('test/games/blocks')

async function assertRuntimeText(
  files: ReadonlyMap<string, Uint8Array>,
  expected: readonly string[],
) {
  const runtime = new WebEngine(MakerAdapter.load)
  const messages: string[] = []
  const report = await runtime.execute(
    runtime.engineFiles(''),
    'test/i18n.lua',
    files,
    480,
    800,
    5,
    new AbortController().signal,
    (line) => messages.push(line),
  )
  assert.ok(RuntimeReport.assessReport(report, 5, true).passed, JSON.stringify(report))
  assert.deepEqual(
    messages
      .filter((line) => line.includes(']INFOI18N_RESULT='))
      .map((line) => line.slice(line.indexOf('I18N_RESULT=') + 'I18N_RESULT='.length)),
    expected,
    messages.filter((line) => line.includes('[i18n]') || line.includes('I18N_RESULT=')).join('\n'),
  )
}
/**
 * @need verification: verification-typed-i18n
 */
test('i18n emits source arguments once without emitting translation tables', async () => {
  const { files } = await new BuildCommand(new TypeScriptToLuaCompiler(), blocks).validation('i18n')
  const script = new TextDecoder().decode(files.get('scripts/test/i18n.lua'))
  assert.ok(script.includes('tostring('), script)
  assert.ok(script.includes(' 关'))
  assert.ok(!script.includes('_tr('))
  assert.ok(!files.has('scripts/src/i18n.lua'))
  assert.ok(!files.has('scripts/test/fixtures/english.lua'))
  assert.ok(!Array.from(files.keys()).some((file) => file.startsWith('built-assets/i18n')))
  await assertRuntimeText(files, ['第 3 关', '1|1'])
})

/**
 * @need verification: verification-typed-i18n
 */
test('i18n rejects duplicate concrete languages, duplicate data and missing slots', async () => {
  const build = new BuildCommand(new TypeScriptToLuaCompiler(), blocks)
  for (const [name, expected] of [
    ['duplicate', '只能有一个具体实现类'],
    ['alias', '只能有一个具体实现类'],
    ['keys', '重复翻译键'],
    ['slots', '占位符'],
    ['generic', '请继承对应的具体语言抽象类'],
  ] as const)
    await assert.rejects(
      build.validation('fixtures/' + name),
      (error: unknown) => error instanceof Error && error.message.includes(expected),
      name,
    )
})

/**
 * @need verification: verification-typed-i18n
 */
test('i18n plans native and explicit variants under pruning and detects conflicts', () => {
  const paths = ['title.png', 'en/art.png', 'voice.ogg', 'voice@en.ogg', 'font.ttf', 'latin.ttf']
  const assets = () => AssetBuild.create(game, paths, [], '{"prune":{"enabled":true}}')
  const build = assets()
  const title = { base: 'title.png', source: 'en/art.png', code: 'en' }
  build.plan(
    ['title.png', 'voice.ogg', 'font.ttf'],
    [title, { base: 'font.ttf', source: 'latin.ttf', code: 'en' }],
    ['en'],
  )
  assert.deepEqual(
    new Map(build.files()),
    new Map([
      ['title.png', 'title.png'],
      ['en/art.png', 'title@en.png'],
      ['voice.ogg', 'voice.ogg'],
      ['voice@en.ogg', 'voice@en.ogg'],
      ['font.ttf', 'font.ttf'],
      ['latin.ttf', 'font@en.ttf'],
    ]),
  )
  const converted = AssetBuild.create(
    game,
    paths,
    [],
    '{"prune":{"enabled":true},"images":{"enabled":true,"format":"jpeg"}}',
  )
  converted.plan(['title.png'], [title], ['en'])
  assert.equal(converted.target('title.png'), 'title.jpg')
  assert.equal(converted.variants.get('title@en.jpg'), 'en/art.png')
  assert.throws(() =>
    assets().plan(
      ['voice.ogg'],
      [{ base: 'voice.ogg', source: 'alternate.ogg', code: 'en' }],
      ['en'],
    ),
  )
})

/**
 * @need verification: verification-typed-i18n
 */
test('i18n plans the standard translation table and rejects conflicting originals', () => {
  const directory = resolve(blocks, 'i18n')
  const table = new TranslationTable(directory, 'en', blocks)
  table.add('开始', 'Start', 'menu')
  const files = table.plan()
  assert.equal(files.get(resolve(directory, 'en.json'))?.toString(), '{\n  "开始": "Start"\n}\n')
  const current = new Map([
    ['保留', 'Manual'],
    ['开始', 'Play'],
    ['旧键', 'Old'],
    ['用户修改', 'Changed'],
  ])
  const owned = new Map([
    ['开始', 'Play'],
    ['旧键', 'Old'],
    ['用户修改', 'Original'],
  ])
  table.merge({ current, owned })
  assert.deepEqual(
    current,
    new Map([
      ['保留', 'Manual'],
      ['开始', 'Start'],
      ['用户修改', 'Changed'],
    ]),
  )
  assert.deepEqual(owned, new Map([['开始', 'Start']]))
  current.set('开始', 'External')
  assert.throws(() => table.merge({ current, owned }))
  assert.equal(current.get('开始'), 'External')
  assert.throws(() => table.add('开始', 'Begin', 'title'))
})

/**
 * @need verification: verification-typed-i18n
 */
test('i18n accepts different languages, split data and preserves gameplay in the same module', async () => {
  const { files } = await new BuildCommand(new TypeScriptToLuaCompiler(), game).validation('i18n')
  const text = (path: string) => {
    const bytes = files.get(path)
    assert.ok(bytes, path)
    return new TextDecoder().decode(bytes)
  }
  assert.ok(text('scripts/test/i18n.lua').includes('_tr("第 {0} 关", 3)'))
  const ui = JSON.parse(text('built-assets/ui/screen.ui.json'))
  assert.equal(ui.backgroundImage, 'image/title.png')
  assert.ok(text('built-assets/ui/screen.ui.json').includes('开始'))
  for (const [output, source] of [
    ['title', 'title'],
    ['title@en', 'english'],
  ] as const)
    assert.deepEqual(
      files.get('built-assets/image/' + output + '.png'),
      readFileSync(resolve(game, 'assets/image/' + source + '.png')),
    )
  assert.deepEqual(JSON.parse(text('built-assets/i18n.json')).support_langs, ['zh_CN', 'en', 'ja'])
  assert.deepEqual(JSON.parse(text('built-assets/i18n/en.json')), {
    开始: 'Start',
    '第 {0} 关': 'Level {0}',
    '{0} 得分 {1}，{0}': '{1} points for {0}, {0}',
  })
  assert.deepEqual(JSON.parse(text('built-assets/i18n/ja.json')), { 开始: '開始' })
  for (const name of ['screen', 'i18n/menu', 'i18n'])
    assert.ok(!files.has('scripts/src/' + name + '.lua'))
  const main = text('scripts/src/main.lua')
  assert.ok(main.includes('ui/screen.ui.json') && main.includes('urhox-libs/UI'), main)
  assert.ok(main.includes('assert(') && main.includes('LoadJSON'), main)
  assert.ok(!main.includes('.I18n'))
  const implementation = text('scripts/src/i18n/english.lua')
  assert.ok(implementation.includes('"Sam"'), implementation)
  assert.ok(!implementation.includes('Level {0}'))
  assert.ok(!implementation.includes('.Language_en'))
  assert.ok(!implementation.includes('require("__maker_sdk.index")'))
  assert.ok(!implementation.includes('require("src.i18n.menu")'))
  const library = 'scripts/lualib_bundle.lua'
  const scripts = Array.from(files.keys())
    .filter((path) => path.endsWith('.lua') && path !== library)
    .map(text)
  const features = findUsedLualibFeatures(LuaTarget.Lua54, ts.sys, scripts)
  // 与 TSTL 的完整最小库逐字比对，只应用 Lua 5.4 已确定的三个差异。
  const original = buildMinimalLualibBundle(features, LuaTarget.Lua54, ts.sys)
  const expected = original
    .replaceAll('local _unpack = unpack or table.unpack', 'local _unpack = table.unpack')
    .replace(
      'elseif _VERSION == "Lua 5.1" then\n            return string.sub(\n                debug.traceback("", level),\n                2\n            )',
      '',
    )
  let output = expected
  for (const name of [
    'getErrorStack',
    'wrapErrorToString',
    'initErrorClass',
    'createErrorClass',
    '__TS__Class',
  ]) {
    output = output.replace('local function ' + name + '(self', 'local function ' + name + '(_self')
  }
  assert.equal(text(library), output.replaceAll('next = function(self)', 'next = function(_self)'))
  await assertRuntimeText(files, [
    '第 3 关|Sam 得分 9，Sam|开始',
    'Level 3|9 points for Sam, Sam|Start',
    '第 3 关|Sam 得分 9，Sam|開始',
  ])
})
