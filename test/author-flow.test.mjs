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
} from 'node:fs'
import { join, resolve } from 'node:path'
import { test } from 'node:test'
import luaparse from 'luaparse'

// @need verification: verification-author-flow
test('new author project keeps typed references across check, build, import and runtime', (t) => {
  mkdirSync('.tmp', { recursive: true })
  const cwd = mkdtempSync(resolve('.tmp/author-flow-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  const invoke = (args, expected = 0) => {
    const result = spawnSync(process.execPath, [...args], {
      cwd,
      encoding: 'utf8',
      windowsHide: true,
    })
    assert.equal(result.status, expected, result.stdout + result.stderr)
    return result.stdout + result.stderr
  }
  const command = (args, expected) => invoke(['bin/maker-tool.mjs', ...args], expected)
  const read = (file) => readFileSync(join(cwd, file), 'utf8')
  invoke([resolve('bin/maker-tool.mjs'), 'init'])
  mkdirSync(join(cwd, 'src/components'))
  mkdirSync(join(cwd, 'assets/data'), { recursive: true })
  writeFileSync(join(cwd, 'assets/data/price.txt'), '30')
  writeFileSync(join(cwd, 'src/components/Caption.tsx'), 'export default <Label text="Store" />\n')
  const page = `import { assets } from 'maker/assets'
export default (
  <Panel width={320} height={200}>
    <Caption id="title" />
    <Label id="balance" text="100" />
    <Button id="buy" text={assets['data/price.txt']} />
    <Label text="data/price.txt" />
  </Panel>
)
`
  const game = `import { cache, type File, LOG_INFO, log, Vector3 } from 'maker'
import { UI } from 'maker/ui'
import shop from './shop.jsx'

export class Game {
  private constructor() {}
  public static start(): void {
    UI.Init({ theme: 'default-dark' })
    const page: MakerUiInstance = UI.LoadJSON(shop)
    UI.SetRoot(page.GetRoot())
    const button: MakerRuntimeButton = page.Find('buy')
    const balance: MakerRuntimeLabel = page.Find('balance')
    const file: File = cache.GetFile(String(button.props.text))
    const price: number = Number(file.ReadString())
    file.Close()
    button.OnEvent('click', (): void => {
      const amount: number = Number(balance.GetText())
      if (amount >= price) balance.SetText(String(amount - price))
    })
    button.OnClick()
    const title: boolean = page.Find('title').props.id === 'title'
    if (balance.GetText() === '70' && title && Vector3(3, 4, 0).Length() === 5)
      log.Write(LOG_INFO, 'AUTHOR_FLOW_OK_70')
  }
}
`
  const main = join(cwd, 'src/main.ts')
  const view = join(cwd, 'src/shop.tsx')
  writeFileSync(main, game)
  writeFileSync(view, page)
  command(['typecheck'])
  command(['check'])
  command(['build'])
  const target = join(cwd, 'build-artifacts')
  const lua = read('build-artifacts/scripts/main.lua')
  luaparse.parse(lua, { luaVersion: '5.1' })
  const layout = () => JSON.parse(read('build-artifacts/assets/ui/shop.ui.json'))
  const first = layout()
  assert.equal(first.children[2].text, 'data/price.txt')
  command(['import', 'assets/ui/shop.ui.json'])
  command(['build'])
  assert.deepEqual(layout(), first)
  assert.deepEqual(JSON.parse(read('.maker/ui-references/shop.ui.json')), ['$.children[2].text'])
  assert.equal(read('build-artifacts/scripts/main.lua'), lua)
  if (process.env.MAKER_FLOW_CLI) {
    for (const name of ['.maker-mcp/config.json', 'urhox-libs', '.maker/ai-dev-kit-version.json'])
      cpSync(resolve('workspaces/maker-empty', name), join(target, name), { recursive: true })
    const result = invoke([
      process.env.MAKER_FLOW_CLI,
      'preview',
      'validate',
      '--target-dir',
      target,
      '--runtime',
      process.env.MAKER_FLOW_RUNTIME,
      '--entry',
      'main.lua',
      '--mode',
      'validate',
      '--validate-frames',
      '12',
      '--nosound',
      '--json',
    ])
    const report = JSON.parse(
      result
        .trim()
        .split('\n')
        .filter((line) => line.startsWith('{'))
        .at(-1),
    )
    t.diagnostic(report.evidence_directory)
    const validation = JSON.parse(
      readFileSync(join(report.evidence_directory, 'result.json'), 'utf8'),
    ).report
    assert.equal(validation.result, 'PASS', JSON.stringify(validation.phases))
    const events = readFileSync(join(report.evidence_directory, 'runtime.log'), 'utf8')
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line).text)
    assert.ok(events.some((text) => text.trim().endsWith('AUTHOR_FLOW_OK_70')))
    assert.equal(read('build-artifacts/scripts/main.lua'), lua)
  }
  writeFileSync(main, game.replace('Vector3(3,', 'Vector3("bad",'))
  assert.notEqual(command(['build'], 1).indexOf('main.ts:'), -1)
  writeFileSync(main, game)
  writeFileSync(
    join(cwd, 'src/other.tsx'),
    'export default <Panel><Button id="buy" /><Label id="otherOnly" /></Panel>\n',
  )
  writeFileSync(view, page.replace('id="buy"', 'id="renamed"'))
  assert.notEqual(command(['build'], 1).indexOf('buy'), -1)
  writeFileSync(view, page.replace('width={320}', 'misspelled={320}'))
  assert.notEqual(command(['build'], 1).indexOf('misspelled'), -1)
  writeFileSync(view, page)
  command(['import', 'assets/ui/shop.ui.json'])
  rmSync(join(cwd, 'assets/data/price.txt'))
  assert.notEqual(command(['build'], 1).indexOf('shop.tsx:'), -1)
  writeFileSync(
    view,
    page
      .replace("import { assets } from 'maker/assets'\n", '')
      .replace("{assets['data/price.txt']}", '"empty"'),
  )
  command(['build'])
  assert.equal(existsSync(join(target, 'assets/data/price.txt')), false)
})
