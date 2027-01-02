import { WebEngine } from '../src/infrastructure/WebEngine.ts'
import { MakerAdapter } from '../src/infrastructure/maker/library.ts'
import { RuntimeReport } from '../src/application/RuntimeReport.ts'
import { BuildCommand } from '../src/application/BuildCommand.ts'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'
import { EventProject, gameEntry } from './event-project.ts'

import assert from 'node:assert/strict'
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  rmSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { join, resolve } from 'node:path'
import { test } from 'node:test'

import luaparse from 'luaparse'
import sharp from 'sharp'

import { AuthorWorkspace } from './author-workspace.ts'

/**
 * @need verification: verification-asset-build
 * @need verification: verification-maker-workspace-commands
 */
test('asset build follows dependencies, converts bound paths and reconciles incremental outputs', async (t) => {
  const { root, view, controller, build: defaults } = EventProject.create(t)
  const compiler = new TypeScriptToLuaCompiler()
  const configured = (options: string) =>
    new BuildCommand(compiler, root, BuildCommand.log, options)
  const input = join(root, 'assets')
  const output = join(root, 'built-assets')
  const cache = join(root, '_build/asset-cache')
  const write = (path: string, content: Parameters<typeof writeFileSync>[1]) => {
    mkdirSync(join(input, path, '..'), { recursive: true })
    writeFileSync(join(input, path), content)
  }
  const raw = Buffer.alloc(128 * 128 * 4)
  for (let i = 0; i < raw.length; i += 4) {
    raw[i] = i / 4
    raw[i + 1] = i / 512
    raw[i + 2] = (i / 4) ** 2
    raw[i + 3] = i % 256
  }
  const image = await sharp(raw, { raw: { width: 128, height: 128, channels: 4 } })
    .png({ compressionLevel: 0 })
    .toBuffer()
  for (const file of ['home.png', 'icon.png', 'fx/page.png', 'skip.png', 'fixed.png'])
    write(file, image)
  write('orphan.png', 'unused')
  write('submission/images/home.png', image)
  write('submission/draft.png', image)
  write('fx/load.jsonc', '{ // "orphan.png"\n "chain": ["motion.fsm", "model.skel"] }')
  write('fx/motion.fsm', '{"more":"tree.blendspace"}')
  write('fx/tree.blendspace', '{"resource":"mat.xml","back":"motion.fsm"}')
  write('fx/mat.xml', '<texture src="../fixed.png"/>')
  write('fx/model.skel', 'skeleton')
  write('fx/model.atlas', '\npage.png\nsize: 128,128\n')
  write('dynamic/one.json', '{"sound":"audio.ogg"}')
  write('dynamic/audio.ogg', 'audio')
  const header = "import {assets} from 'maker/assets'\n"
  writeFileSync(
    controller,
    header +
      'export const list = [assets.home$png, assets.fx.load$jsonc, assets.skip$png]\n' +
      gameEntry,
  )
  writeFileSync(
    view,
    header +
      'export default <Panel backgroundImage={assets.icon$png}><Label text="icon.png"/></Panel>',
  )
  const configure = (quality: number) =>
    configured(
      JSON.stringify({
        prune: { enabled: true, keep: ['dynamic/*.json', 'submission/images/**'] },
        images: {
          enabled: true,
          quality,
          format: 'webp',
          exclude: ['skip.png', 'submission/**'],
          files: [{ path: 'icon.png', format: 'png', quality: 42 }],
        },
      }),
    )
  let build = configure(83)
  // 源目录中的旧旁文件不应被复制到转码结果。
  write('home.png.meta', '{"uuid":"same"}')
  assert.equal(await build.typecheck(), 0)
  assert.equal(existsSync(cache), false)
  assert.equal(await build.build(), 0)
  const lua = () => readFileSync(join(root, 'scripts/main.lua'), 'utf8')
  const layout = 'built-assets/ui/form.ui.json'
  const ui = () => JSON.parse(readFileSync(join(root, layout), 'utf8'))
  assert.ok(lua().includes('home.webp'))
  assert.equal(ui().backgroundImage, 'icon.png')
  assert.equal(ui().children[0].text, 'icon.png')
  const read = (file: string) => readFileSync(join(output, file))
  for (const f of [
    'fx/page.png',
    'fx/model.atlas',
    'fx/model.skel',
    'fx/mat.xml',
    'fixed.png',
    'skip.png',
    'dynamic/audio.ogg',
  ])
    assert.deepEqual(read(f), readFileSync(join(input, f)))
  const submission = join(root, 'built-assets/submission')
  assert.deepEqual(readFileSync(join(submission, 'images/home.png')), image)
  assert.equal(existsSync(join(submission, 'draft.png')), false)
  assert.equal(existsSync(join(output, 'orphan.png')), false)
  assert.equal(existsSync(join(output, 'home.png')), false)
  assert.equal(existsSync(join(output, 'home.webp.meta')), false)
  writeFileSync(join(output, 'home.webp.meta'), '{}')
  assert.deepEqual(
    read('icon.png'),
    await sharp(image).png({ palette: true, quality: 42 }).toBuffer(),
  )
  assert.deepEqual(read('home.webp'), await sharp(image).webp({ quality: 83 }).toBuffer())
  assert.equal((await sharp(read('icon.png')).metadata()).hasAlpha, true)
  const report = JSON.parse(readFileSync(join(root, '_build/asset-report.json'), 'utf8'))
  assert.equal(report.prunedBytes, image.length + 6)
  assert.equal(
    report.compressedBytes,
    image.length * 2 - read('icon.png').length - read('home.webp').length,
  )
  assert.equal(report.outputBytes, report.inputBytes - report.prunedBytes - report.compressedBytes)
  assert.deepEqual(readFileSync(join(input, 'icon.png')), image)
  const group = JSON.parse(readFileSync(join(root, '.project/resources.json'), 'utf8')).groups
    .default
  assert.deepEqual(group, ['**'])
  assert.ok(EventProject.reverse(root, layout).includes('assets.icon$png'))
  const records = report.images
  assert.deepEqual(
    records.map((r: { source: string }) => r.source),
    ['home.png', 'icon.png'],
  )
  const icon = read('icon.png')
  rmSync(cache, { recursive: true })
  writeFileSync(controller, readFileSync(controller, 'utf8') + '\n')
  assert.equal(await build.build(), 0)
  assert.deepEqual(readdirSync(cache), [])
  assert.deepEqual(read('icon.png'), icon)
  writeFileSync(join(output, 'icon.png'), 'broken')
  assert.equal(await build.build(), 0)
  assert.deepEqual(read('icon.png'), icon)
  const times = readdirSync(cache).map((f) => statSync(join(cache, f)).mtimeMs)
  build = configure(60)
  assert.equal(await build.build(), 0)
  assert.deepEqual(read('home.webp'), await sharp(image).webp({ quality: 60 }).toBuffer())
  assert.ok(readdirSync(cache).some((f) => times.includes(statSync(join(cache, f)).mtimeMs)))
  assert.equal(ui().backgroundImage, 'icon.png')
  write('home.webp', 'collision')
  assert.equal(build.read().projection[0]?.rule, 'MKOUTPUT')
  unlinkSync(join(input, 'home.webp'))
  assert.equal(configure(101).read().projection[0]?.rule, 'MKASSET')
  for (const invalid of ['{"prune":', '{"images":{"quality":"invalid"}}', '{"unknown":true}']) {
    const issue = configured(invalid).read().projection[0]
    assert.equal(issue?.rule, 'MKASSET')
    assert.equal(issue.file, '--assets')
  }
  const opaque = await sharp(image).removeAlpha().png({ compressionLevel: 0 }).toBuffer()
  write('home.png', opaque)
  build = configured(
    JSON.stringify({
      prune: { enabled: true },
      images: {
        enabled: true,
        format: 'jpeg',
        quality: 75,
        exclude: ['skip.png'],
        files: [{ path: 'icon.png', enabled: false }],
      },
    }),
  )
  assert.equal(await build.build(), 0)
  assert.deepEqual(read('home.jpg'), await sharp(opaque).jpeg({ quality: 75 }).toBuffer())
  assert.ok(lua().includes('home.jpg'))
  assert.deepEqual(read('icon.png'), image)
  assert.equal(ui().backgroundImage, 'icon.png')
  assert.equal(existsSync(join(output, 'dynamic/audio.ogg')), false)
  assert.equal(existsSync(join(submission, 'images/home.png')), false)
  assert.equal(existsSync(join(output, 'home.webp')), false)
  assert.equal(existsSync(join(output, 'home.webp.meta')), false)
  assert.equal(existsSync(join(output, 'home.jpg.meta')), false)
  write('home.png', image)
  build = defaults
  assert.equal(await build.build(), 0)
  AuthorWorkspace.assertCompiled(root)
  assert.equal(existsSync(join(output, 'home.jpg')), false)
  assert.deepEqual(read('home.png'), image)
  assert.equal(read('orphan.png').toString(), 'unused')
})

/**
 * @need verification: verification-author-projection
 * @need verification: verification-asset-whitelist
 */
test('static members preserve whitelisted paths in Lua, nested UI fields and TSX import', async (t) => {
  const { root, view, controller, build } = EventProject.create(t)
  mkdirSync(join(root, 'assets/icons'), { recursive: true })
  const image = Buffer.from([0, 128, 255])
  writeFileSync(join(root, 'src/background.png'), image)
  assert.ok(build.read().projection[0]!.message.includes('assets/'))
  unlinkSync(join(root, 'src/background.png'))
  writeFileSync(join(root, 'assets/settings.json'), '{"volume":1}')
  writeFileSync(join(root, 'assets/icons/buy.png'), image)
  writeFileSync(join(root, 'assets/icons/2-背景.png'), image)
  writeFileSync(join(root, 'assets/icons/unused.png'), image)
  writeFileSync(
    view,
    `import type { Button } from 'maker/ui'
import { assets as art } from 'maker/assets'
interface Props { purchase: (button: Button) => void }
export default function Shop({purchase}: Props) {
  return <Panel backgroundImage={art.icons.$$32_$$2d_背景$png}>
    <Button id="buy" icon={art.icons.buy$png} hoverBackgroundImage={art.icons.$$32_$$2d_背景$png} variantBackgroundImage={{primary:art.icons.buy$png}} onClick={purchase} text="icons/buy.png"/>
  </Panel>
}`,
  )
  writeFileSync(
    controller,
    `import { UI, type Page } from 'maker/ui'
import Shop from './form'
import { assets as files, type Asset } from 'maker/assets'
export const configPath:Asset = files.settings$json
export const page: Page = UI.LoadJSON(Shop, { purchase: button => button.SetDisabled(true) })
declare const selected:boolean
export const image:Asset = selected ? files.icons.buy$png : files.icons.$$32_$$2d_背景$png
${gameEntry}`,
  )
  assert.equal(await build.build(), 0)
  AuthorWorkspace.assertCompiled(root)
  const output = root
  const layout = 'built-assets/ui/form.ui.json'
  const json = JSON.parse(readFileSync(join(output, layout), 'utf8'))
  assert.equal(json.backgroundImage, 'icons/2-背景.png')
  assert.equal(existsSync(join(output, 'built-assets/background.png')), false)
  assert.deepEqual(json.children[0], {
    type: 'Button',
    id: 'buy',
    icon: 'icons/buy.png',
    hoverBackgroundImage: 'icons/2-背景.png',
    variantBackgroundImage: { primary: 'icons/buy.png' },
    onClick: '$purchase',
    text: 'icons/buy.png',
  })
  for (const name of ['icons/2-背景.png', 'icons/buy.png'])
    assert.deepEqual(readFileSync(join(output, 'built-assets', name)), image)
  const values: string[] = []
  const parameters: string[][] = []
  luaparse.parse(readFileSync(join(output, 'scripts/main.lua')).toString('latin1'), {
    luaVersion: '5.3',
    encodingMode: 'pseudo-latin1',
    onCreateNode(node) {
      if (node.type === 'StringLiteral' && node.value !== null)
        values.push(Buffer.from(node.value, 'latin1').toString('utf8'))
      if (node.type === 'FunctionDeclaration')
        parameters.push(node.parameters.map((p) => (p.type === 'Identifier' ? p.name : '...')))
    },
  })
  assert.ok(values.includes('icons/2-背景.png'))
  assert.ok(values.includes('icons/buy.png'))
  assert.ok(!values.includes('icons/unused.png'))
  assert.ok(!values.includes('maker/assets'))
  assert.ok(values.includes('settings.json'))
  assert.ok(values.includes('ui/form.ui.json'))
  assert.deepEqual(
    parameters.filter((params) => params.includes('button')),
    [['button']],
  )
  const original = readFileSync(view, 'utf8')
  assert.equal(await build.build(), 0)
  assert.deepEqual(JSON.parse(readFileSync(join(output, layout), 'utf8')), json)
  assert.deepEqual(
    JSON.parse(readFileSync(join(root, '_build/ui-references/form.ui.json'), 'utf8')),
    [
      '$.backgroundImage',
      '$.children[0].icon',
      '$.children[0].hoverBackgroundImage',
      '$.children[0].variantBackgroundImage.primary',
    ],
  )
  const restored = EventProject.reverse(root, layout)
  assert.ok(restored.includes('assets.icons.$$32_$$2d_背景$png'))
  assert.ok(restored.includes('assets.icons.buy$png'))
  assert.ok(restored.includes('text={' + JSON.stringify(json.children[0].text) + '}'))
  json.backgroundImage = 'icons/2_背景.png'
  writeFileSync(join(output, layout), JSON.stringify(json))
  assert.throws(() => EventProject.reverse(root, layout), { name: 'LayoutError' })
  assert.equal(readFileSync(view, 'utf8'), original)
})

/**
 * @need verification: verification-asset-whitelist
 */
test('file and directory members remain distinct across replacement and incremental builds', async (t) => {
  const { root, controller, view, build } = EventProject.create(t)
  const input = join(root, 'assets')
  const output = join(root, 'built-assets')
  const index = () =>
    JSON.parse(readFileSync(join(root, '_build/types/maker-registry.json'), 'utf8')).members
  mkdirSync(input)
  const names = {
    '金币图标.png': '金币图标$png',
    金币图标_png: '金币图标_png$',
    金币图标$png: '金币图标$$24_png$',
    'a.b.png': 'a$$2e_b$png',
    'a_b.png': 'a_b$png',
    'a-b.png': 'a$$2d_b$png',
    'a$$2d_b.png': 'a$$24_$$24_2d_b$png',
    '1.png': '$$31_$png',
    '_1.png': '_1$png',
    '.hidden': '$$2e_hidden$',
    'a b.png': 'a$$20_b$png',
    'a.💰': 'a$$$1f4b0_',
  }
  for (const name of Object.keys(names)) writeFileSync(join(input, name), name)
  const file = join(input, '金币图标.png')
  assert.throws(() => mkdirSync(file), { code: 'EEXIST' })
  const header = "import {assets} from 'maker/assets'\n"
  const bindings = Object.values(names).map((key) => 'assets.' + key)
  writeFileSync(
    controller,
    header + 'export const refs = [' + bindings.join(',') + ']\n' + gameEntry,
  )
  writeFileSync(view, header + 'export default <Panel backgroundImage={assets.金币图标$png}/>')
  assert.equal(await build.build(), 0)
  AuthorWorkspace.assertCompiled(root)
  const original = index()
  assert.deepEqual(
    original,
    Object.fromEntries(Object.entries(names).map(([name, key]) => [key, name])),
  )
  for (const name of Object.keys(names))
    assert.equal(readFileSync(join(output, name), 'utf8'), name)
  const target = join(output, '金币图标.png')
  unlinkSync(file)
  mkdirSync(join(file, '图标'), { recursive: true })
  writeFileSync(join(file, '图标/小.png'), 'small')
  const report = build.read()
  for (const source of [controller, view])
    assert.ok(
      report.errors.some(
        (issue) => issue.file && resolve(issue.file.fileName) === source && issue.code === 9002,
      ),
    )
  assert.deepEqual(index(), original)
  writeFileSync(controller, header + 'export const ref = assets.金币图标_png$\n' + gameEntry)
  writeFileSync(
    view,
    header + 'export default <Panel backgroundImage={assets.金币图标$$2e_png.图标.小$png}/>',
  )
  assert.equal(await build.build(), 0)
  AuthorWorkspace.assertCompiled(root)
  assert.equal(index().金币图标_png$, '金币图标_png')
  assert.equal(index().金币图标$$2e_png.图标.小$png, '金币图标.png/图标/小.png')
  assert.equal(readFileSync(join(target, '图标/小.png'), 'utf8'), 'small')
  const restored = EventProject.reverse(root, 'built-assets/ui/form.ui.json')
  assert.ok(restored.includes('assets.金币图标$$2e_png.图标.小$png'))
  rmSync(file, { recursive: true })
  writeFileSync(file, 'restored')
  assert.ok(
    build
      .read()
      .errors.some(
        (issue) => issue.file && resolve(issue.file.fileName) === view && issue.code === 9002,
      ),
  )
  writeFileSync(view, header + 'export default <Panel backgroundImage={assets.金币图标$png}/>')
  assert.equal(await build.build(), 0)
  AuthorWorkspace.assertCompiled(root)
  assert.equal(readFileSync(target, 'utf8'), 'restored')
  assert.deepEqual(index(), original)
})

/**
 * @need verification: verification-asset-whitelist
 */
test('output conflicts name both inputs, explain the collision and preserve earlier outputs', async (t) => {
  const { root, build } = EventProject.create(t)
  const errors = t.mock.method(console, 'error', () => {})
  const ui = join(root, 'assets/ui')
  mkdirSync(ui, { recursive: true })
  const prior = join(root, 'built-assets/ui/form.ui.json')
  mkdirSync(join(root, 'built-assets/ui'), { recursive: true })
  writeFileSync(prior, 'previous')
  for (const [name, reason] of [
    ['form.ui.json', '目标路径相同'],
    ['FORM.ui.json', '仅大小写不同'],
    ['form.ui.json/icon.png', '文件与目录同名'],
  ] as const) {
    const file = join(ui, name)
    if (name.includes('/')) mkdirSync(join(ui, 'form.ui.json'))
    writeFileSync(file, 'resource')
    const projection = build.read().projection
    assert.equal(projection.length, 1)
    const diagnostic = projection[0]!
    assert.equal(diagnostic.file, 'assets/ui/' + name)
    assert.equal(diagnostic.rule, 'MKOUTPUT')
    for (const part of [
      reason,
      'src/form.tsx',
      'assets/ui/' + name,
      'built-assets/ui/form.ui.json',
      '重命名',
      '更新引用',
    ])
      assert.ok(diagnostic.message.includes(part), diagnostic.message)
    if (name.endsWith('.ui.json')) assert.ok(diagnostic.message.includes('避免使用 .ui.json 后缀'))
    assert.equal(await build.build(), 1)
    assert.equal(await build.typecheck(), 1)
    const calls = errors.mock.calls.slice(-2)
    assert.equal(calls.length, 2)
    for (const call of calls) {
      assert.equal(call.arguments.length, 1)
      const [message, ...frames] = String(call.arguments[0]).split('\n')
      assert.equal(message, 'MKOUTPUT ' + diagnostic.message.split('\n')[0])
      assert.ok(frames.some((frame) => frame.includes('BuildCommand.run')))
    }
    assert.equal(readFileSync(prior, 'utf8'), 'previous')
    assert.equal(readFileSync(file, 'utf8'), 'resource')
    assert.equal(existsSync(join(root, 'scripts/main.lua')), false)
    rmSync(join(ui, name.split('/')[0]!), { recursive: true })
  }
  writeFileSync(join(ui, 'other.ui.json'), 'reserved')
  assert.ok(build.read().projection[0]!.message.includes('TSX 页面保留路径'))
  unlinkSync(join(ui, 'other.ui.json'))
  writeFileSync(join(ui, 'form-data.json'), 'resource')
  assert.equal(await build.build(), 0)
  AuthorWorkspace.assertCompiled(root)
  assert.equal(JSON.parse(readFileSync(prior, 'utf8')).type, 'Panel')
  assert.equal(readFileSync(join(root, 'built-assets/ui/form-data.json'), 'utf8'), 'resource')
})

test('Unicode-equivalent outputs and Lua module names cannot alias another source', async (t) => {
  const { root, build } = EventProject.create(t)
  const log = t.mock.method(console, 'error', () => {})
  mkdirSync(join(root, 'assets/ui'), { recursive: true })
  const page = join(root, 'src/café.tsx')
  writeFileSync(page, 'export default <Panel />')
  const asset = join(root, 'assets/ui/cafe\u0301.ui.json')
  writeFileSync(asset, 'resource')
  assert.equal(await build.build(), 1)
  const unicode = String(log.mock.calls[0]!.arguments[0])
  for (const part of [
    'Unicode 规范化后相同',
    'src/café.tsx',
    'assets/ui/cafe\u0301.ui.json',
    '重命名',
  ])
    assert.ok(unicode.includes(part), unicode)
  unlinkSync(asset)
  for (const name of ['a.b', 'a_b'])
    writeFileSync(join(root, 'src', name + '.ts'), 'export const key = 1')
  assert.equal(await build.build(), 1)
  const lua = String(log.mock.calls[1]!.arguments[0])
  for (const part of ['src/a.b.ts', 'src/a_b.ts', 'scripts/a_b.lua', '重命名'])
    assert.ok(lua.includes(part), lua)
  assert.equal(existsSync(join(root, 'build-artifacts')), false)
})

/**
 * @need verification: verification-asset-whitelist
 */
test('relative imports, path subscripts and raw file names cannot expand or bypass the whitelist', (t) => {
  const { root, view, controller, build } = EventProject.create(t)
  mkdirSync(join(root, 'assets'))
  writeFileSync(join(root, 'assets/valid.png'), 'registered')
  writeFileSync(view, 'export default <Panel backgroundImage="valid.png" />')
  const source = [
    "import {assets, type Asset} from 'maker/assets'",
    "import {ResourceCache} from 'maker'",
    "import local from './local.png'",
    "import valid from '../assets/valid.png'",
    'export const paths = [local,valid]',
    "export const raw = assets['valid.png']",
    "export const subscript = assets['valid$png']",
    "ResourceCache.instance.GetFile('valid.png')",
    "ResourceCache.instance.GetResource('Texture2D', 'valid' + '.png')",
    "export const fake = 'valid.png' as Asset",
    'ResourceCache.instance.GetFile(assets.valid$png)',
    'const other = {GetFile(name:string) {return name}}',
    "other.GetFile('business text')",
    "import * as files from 'maker/assets'",
    'export const invalid = files.assets.valid$png',
  ]
  writeFileSync(controller, source.join('\n'))
  const report = build.read()
  const issues = report.errors
  const positions = issues
    .filter((issue) => issue.code === 9002)
    .map((issue) => issue.file!.getLineAndCharacterOfPosition(issue.start!).line)
  assert.deepEqual(positions, [2, 3, 5, 6, 7, 8, 9, 13])
  assert.ok(issues.some((issue) => issue.code === 2322 && resolve(issue.file!.fileName) === view))
  const file = join(root, '_build/types/maker-resources.d.ts')
  assert.ok(report.virtualSources.get(file)!.text.includes('valid$png'))
  assert.equal(existsSync(file), false)
  assert.equal(existsSync(join(root, '_build/types/maker-registry.json')), false)
  assert.equal(existsSync(join(root, 'build-artifacts')), false)
})

/**
 * @need verification: verification-text-overflow-lint
 */
test('textures reject explicitly retained SVG and WebP while Svg and raw file access remain available', async (t) => {
  const { root, view, controller, build } = EventProject.create(t)
  mkdirSync(join(root, 'assets'))
  writeFileSync(
    join(root, '.project/assets.json'),
    JSON.stringify({ images: { enabled: true, format: 'original' } }),
  )
  for (const file of ['icon.svg', 'bad.webp', 'good.png'])
    writeFileSync(join(root, 'assets', file), file)
  const header = "import {assets} from 'maker/assets'\n"
  const calls =
    header +
    "import {ResourceCache} from 'maker'\nconst file=assets.icon$svg\nResourceCache.instance.GetFile(file)\n"
  writeFileSync(controller, calls + "ResourceCache.instance.GetResource('Texture2D',file)")
  writeFileSync(
    view,
    header +
      'export default <Panel backgroundImage={assets.icon$svg}><Button hoverBackgroundImage={assets.bad$webp}/><Svg src={assets.icon$svg}/></Panel>',
  )
  const issues = build
    .read()
    .errors.filter((x) => String(x.messageText).includes('Texture2D 无法加载'))
  assert.equal(issues.length, 3)
  assert.equal(await build.build(), 1)
  assert.ok(!existsSync(join(root, 'build-artifacts')))
  writeFileSync(controller, calls + gameEntry)
  writeFileSync(
    view,
    header +
      'export default <Panel backgroundImage={assets.good$png}><Svg src={assets.icon$svg}/></Panel>',
  )
  assert.equal(await build.typecheck(), 0)
  const webp = new BuildCommand(
    new TypeScriptToLuaCompiler(),
    root,
    BuildCommand.log,
    JSON.stringify({ images: { enabled: true, format: 'webp' } }),
  )
  assert.ok(webp.read().errors.some((x) => String(x.messageText).includes('good.webp')))
})

/**
 * @need verification: verification-asset-build
 * @need verification: verification-text-overflow-lint
 */
test('Maker loads converted textures and the original SVG from the same compilation', async (t) => {
  const { root, controller, view, build } = EventProject.create(t)
  const input = join(root, 'assets')
  mkdirSync(input)
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="16"><rect width="16" height="16" fill="red"/></svg>'
  const webp = await sharp({
    create: { width: 64, height: 64, channels: 3, background: '#297cd0' },
  })
    .webp({ lossless: true })
    .toBuffer()
  writeFileSync(join(input, 'logo.svg'), svg)
  writeFileSync(join(input, 'tile.webp'), webp)
  const header = "import {assets} from 'maker/assets'\n"
  writeFileSync(
    controller,
    header +
      `import {ResourceCache,Log,LogLevel} from 'maker'
export class Game {
  static start(): void {
    const icon = assets.logo$svg
    ResourceCache.instance.GetFile(icon)
    const first = ResourceCache.instance.GetResource('Texture2D', icon)
    const second = ResourceCache.instance.GetResource('Texture2D', assets.tile$webp)
    if (first.base.width !== 32 || first.base.height !== 16 || second.base.width !== 64 || second.base.height !== 64)
      throw new Error('Texture2D dimensions')
    Log.instance.Write(LogLevel.LOG_INFO,'TEXTURES_LOADED')
  }
}`,
  )
  writeFileSync(
    view,
    header +
      'export default <Panel backgroundImage={assets.logo$svg}><Svg src={assets.logo$svg}/><Button icon={assets.tile$webp}/></Panel>',
  )
  assert.deepEqual(build.read().errors, [])
  assert.equal(await build.typecheck(), 0)
  const { files } = await build.validation('')
  const layout = 'built-assets/ui/form.ui.json'
  const text = (key: string) => new TextDecoder().decode(files.get(key))
  const ui = JSON.parse(text(layout))
  assert.equal(ui.backgroundImage, 'logo.png')
  assert.equal(ui.children[0].src, 'logo.svg')
  assert.equal(ui.children[1].icon, 'tile.png')
  assert.equal(text('built-assets/logo.svg'), svg)
  assert.ok(text('scripts/main.lua').includes('logo.svg'))
  assert.ok(text('scripts/main.lua').includes('logo.png'))
  assert.ok(files.get('built-assets/tile.png')!.length > webp.length)
  assert.equal(files.has('built-assets/tile.webp'), false)
  const runtime = new WebEngine(MakerAdapter.load)
  const messages: string[] = []
  const report = await runtime.execute(
    runtime.engineFiles(''),
    'main.lua',
    files,
    480,
    800,
    5,
    t.signal,
    (line) => messages.push(line),
  )
  assert.ok(
    messages.some((line) => line.includes(']INFOTEXTURES_LOADED')),
    messages.join('\n'),
  )
  assert.ok(RuntimeReport.assessReport(report, 5, true).passed, JSON.stringify(report))
  assert.equal(await build.build(), 0)
  for (const file of [
    layout,
    'built-assets/logo.svg',
    'built-assets/logo.png',
    'built-assets/tile.png',
  ]) {
    assert.deepEqual(readFileSync(join(root, file)), Buffer.from(files.get(file)!))
  }
  assert.ok(EventProject.reverse(root, layout).includes('assets.logo$svg'))
  assert.equal(await build.build(), 0)
  assert.deepEqual(
    readFileSync(join(root, 'built-assets/tile.png')),
    Buffer.from(files.get('built-assets/tile.png')!),
  )
  const config = join(root, '.project/assets.json')
  writeFileSync(
    config,
    JSON.stringify({
      images: { enabled: true, format: 'jpeg', files: [{ path: 'logo.svg', format: 'png' }] },
    }),
  )
  assert.equal(await build.build(), 0)
  assert.equal(JSON.parse(readFileSync(join(root, layout), 'utf8')).children[1].icon, 'tile.jpg')
  assert.equal((await sharp(join(root, 'built-assets/tile.jpg')).metadata()).format, 'jpeg')
  assert.ok(!existsSync(join(root, 'built-assets/tile.png')))
  writeFileSync(config, JSON.stringify({ images: { enabled: true, format: 'jpeg' } }))
  await assert.rejects(
    build.validation(''),
    (error: unknown) =>
      error instanceof Error &&
      error.message.includes('logo.svg') &&
      error.message.includes('透明通道'),
  )
  writeFileSync(config, '{}')
  writeFileSync(join(input, 'logo.png'), webp)
  assert.equal(build.read().projection[0]?.rule, 'MKOUTPUT')
  unlinkSync(join(input, 'logo.png'))
  writeFileSync(join(input, 'logo.svg'), 'broken')
  await assert.rejects(
    build.validation(''),
    (error: unknown) => error instanceof Error && error.message.includes('logo.svg'),
  )
  assert.deepEqual(readFileSync(join(root, 'built-assets/logo.svg'), 'utf8'), svg)
  writeFileSync(join(input, 'logo.svg'), svg)
  writeFileSync(config, JSON.stringify({ images: { quality: 101 } }))
  assert.equal(build.read().projection[0]?.file, '.project/assets.json')
  writeFileSync(config, '{}')
  assert.equal(await build.build(), 0)
  AuthorWorkspace.assertCompiled(root)
})
