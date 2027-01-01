import assert from 'node:assert/strict'
import { relative, resolve } from 'node:path'
import { WebEngine } from '../src/infrastructure/WebEngine.ts'
import { MakerAdapter } from '../src/infrastructure/maker/library.ts'
import { RuntimeReport } from '../src/application/RuntimeReport.ts'
import { test } from 'node:test'
import { MakerConfiguration } from '../src/compiler/MakerConfiguration.ts'
import ts from 'typescript'
import { AuthorProject } from '../src/compiler/AuthorProject.ts'
import { StaticResources } from '../src/compiler/StaticResources.ts'
import { AssetBuild } from '../src/compiler/AssetBuild.ts'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'
import { UiTsxCompiler } from '../src/compiler/UiTsxCompiler.ts'
import { TranslationTable } from '../src/compiler/TranslationTable.ts'

const game = resolve('test/games/snake')
const language = "import {Language_en} from 'maker'\nimport type {source} from './i18n'\n"
const english =
  language +
  `abstract class Base extends Language_en<typeof source>{}
export class English extends Base {
 public override readonly text={start:'Start',level:'Level {0}'}
 public override readonly resources={}
}`

function prepare(implementation: string, call: string, enabled = false) {
  const project = new AuthorProject(resolve(game, 'tsconfig.json'))
  if (!enabled)
    project.virtualSources.set(
      project.entry,
      ts.createSourceFile(
        project.entry,
        "import {Log,LogLevel} from 'maker'\nimport {result} from './translated'\nexport class Game {public static start():void{Log.instance.Write(LogLevel.LOG_INFO,result)}}",
        ts.ScriptTarget.Latest,
        true,
      ),
    )
  const input = (name: string, code: string) => {
    const path = resolve(project.root, name + '.ts')
    project.virtualSources.set(path, ts.createSourceFile(path, code, ts.ScriptTarget.Latest, true))
  }
  if (enabled) {
    const screen = resolve(project.root, 'screen.tsx')
    project.virtualSources.set(
      screen,
      ts.createSourceFile(
        screen,
        "import {I18n} from 'maker'\nexport default <Panel backgroundImage={I18n.resource('title')}><Label text={I18n.text('start')} /></Panel>",
        ts.ScriptTarget.Latest,
        true,
        ts.ScriptKind.TSX,
      ),
    )
    input('main', 'export class Game{public static start():void{}}')
  }
  input(
    'i18n',
    enabled
      ? "import {assets} from 'maker/assets'\nexport const source={text:{start:'开始',level:'第 {0} 关'},resources:{title:assets.title$png}} as const"
      : "export const source={text:{start:'开始',level:'第 {0} 关'},resources:{}} as const",
  )
  input('english', implementation)
  input('translated', "import {I18n} from 'maker'\nexport const result=I18n.text(" + call + ')')
  if (enabled) {
    input(
      'japanese',
      "import {Language_ja} from 'maker'\nimport type {source} from './i18n'\nexport class Japanese extends Language_ja<typeof source>{override readonly text={start:'開始'};override readonly resources={}}",
    )
    input('part', "export const menu = { start: 'Start' } as const")
  }
  const configuration = MakerConfiguration.load(project.base)
  if (enabled)
    configuration.documents.set(
      'i18n.json',
      JSON.stringify({ source_lang: 'zh_CN', target_langs: ['en', 'ja'], enabled: true }),
    )
  const resources = StaticResources.create(
    project,
    configuration,
    enabled ? ['title.png', 'en/art.png'] : [],
  )

  resources.synchronize(false)
  const compiler = new TypeScriptToLuaCompiler()
  const compilation = compiler.prepare(project, resources)
  return { project, resources, compiler, compilation }
}

/**
 * @need verification: verification-typed-i18n
 */
test('i18n emits source arguments once without emitting translation tables', async () => {
  const { compiler, project, resources, compilation } = prepare(english, "'level',3")
  const result = compiler.emit(compilation, project, resources)
  assert.deepEqual(result.diagnostics, [])
  const script = result.files.find((f) => f.path.endsWith('translated.lua'))
  assert.ok(script)
  assert.ok(script.contents.includes('tostring('), script.contents)
  assert.ok(script.contents.includes(' 关'))
  assert.equal(
    result.files.some((f) => f.path.endsWith('english.lua') || f.path.endsWith('i18n.lua')),
    false,
  )
  const ui = new UiTsxCompiler().compileProgram(project, result.program, resources)
  assert.deepEqual(ui.diagnostics, [])
  const files = new Map<string, Uint8Array>()
  for (const output of [...result.files, ...ui.files])
    files.set(
      relative(project.base, output.path).replaceAll('\\', '/'),
      Buffer.from(output.contents),
    )
  for (const [file, contents] of resources.configuration.documents)
    files.set('.project/' + file, Buffer.from(contents))
  const runtime = new WebEngine(MakerAdapter.load)
  const messages: string[] = []
  const report = await runtime.execute(
    runtime.engineFiles(''),
    'main.lua',
    files,
    480,
    800,
    5,
    new AbortController().signal,
    (line) => messages.push(line),
  )
  assert.ok(RuntimeReport.assessReport(report, 5, true).passed, JSON.stringify(report))
  assert.ok(
    messages.some((line) => line.includes('第 3 关')),
    messages.slice(-8).join('\n'),
  )
})

/**
 * @need verification: verification-typed-i18n
 */
test('i18n rejects duplicate concrete languages, duplicate data and missing slots', () => {
  const fails = (code: string, expected: string) =>
    assert.throws(
      () => prepare(code, "'start'"),
      (error: unknown) => error instanceof Error && error.message.includes(expected),
    )
  fails(
    english +
      '\nexport class Other extends Base {override readonly text={};override readonly resources={}}',
    '只能有一个具体实现类',
  )
  fails(english.replace("start:'Start'", "...{start:'A'}, ...{start:'B'}"), '重复翻译键')
  fails(
    english +
      '\nconst Alias=Base\nexport class AliasChild extends Alias {override readonly text={};override readonly resources={}}',
    '只能有一个具体实现类',
  )
  fails(english.replace('Level {0}', 'Level'), '占位符')
  fails(
    english
      .replace('Language_en}', 'Language}')
      .replace('Language_en<typeof source>', "Language<'en', typeof source>"),
    '请继承对应的具体语言抽象类',
  )
  const { compilation } = prepare(english, "'level'")
  assert.ok(compilation.errors.some((d) => d.code === 2554))
})

/**
 * @need verification: verification-typed-i18n
 */
test('i18n plans native and explicit variants under pruning and detects conflicts', () => {
  const paths = ['title.png', 'en/art.png', 'voice.ogg', 'voice@en.ogg', 'font.ttf', 'latin.ttf']
  const prune = { enabled: true, keep: [] }
  const images = { enabled: false, format: 'original', quality: 80, files: [], exclude: [] } as const
  const assets = () => AssetBuild.create(game, paths, [], { prune, images })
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
  const converted = AssetBuild.create(game, paths, [], {
    prune,
    images: { ...images, enabled: true, format: 'jpeg' },
  })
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
  const directory = resolve(game, 'i18n')
  const table = new TranslationTable(directory, 'en', game)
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
test('i18n accepts different languages, split data and preserves gameplay in the same module', () => {
  const code =
    "import {menu} from './part'\nimport {assets} from 'maker/assets'\n" +
    english
      .replace("start:'Start'", '...menu')
      .replace('resources={}', 'resources={title:assets.en.art$png}') +
    '\nexport const count=123'
  const { compiler, project, resources, compilation } = prepare(code, "'level',3", true)
  const result = compiler.emit(compilation, project, resources)
  assert.deepEqual(result.diagnostics, [])
  const text = result.files.find((f) => f.path.endsWith('translated.lua'))?.contents
  assert.ok(text?.includes('_tr("第 {0} 关", 3)'), text)
  const ui = new UiTsxCompiler().compileProgram(project, result.program, resources)
  assert.deepEqual(ui.diagnostics, [])
  assert.ok(ui.files.some((file) => file.contents.includes('开始')))
  assert.ok(ui.files.some((file) => file.contents.includes('title.png')))
  assert.equal(resources.build.variants.get('title@en.png'), 'en/art.png')
  const implementation = result.files.find((f) => f.path.endsWith('english.lua'))?.contents
  assert.ok(implementation?.includes('123'), implementation)
  assert.equal(implementation?.includes('Level {0}'), false)
  assert.equal(implementation?.includes('require("part")'), false)
})
