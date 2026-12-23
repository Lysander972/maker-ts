import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'
import prettier from 'prettier'
import assert from 'node:assert/strict'
import { UiContract } from '../test/maker-ui-contract.ts'
import { MakerUiInput } from '../test/maker-ui.ts'
import { UiPatches } from '../test/maker-ui-patches.ts'
import { MakerPublicApi } from '../test/maker-public.ts'
import manifest from '../package.json' with { type: 'json' }
import patches from '../test/maker-ui-patches.json' with { type: 'json' }

/**
 * @need implementation: impl-author-types
 */
const root = 'workspaces/maker-empty'
const installed = MakerUiInput.read(root)
const files = MakerPublicApi.read(root)
const audit = MakerPublicApi.scan(files)
const uses = MakerPublicApi.scanUiUses(files, installed)
UiPatches.verifyInstalled(installed, audit.findings)
for (const [name, value] of Object.entries({
  'ui.json': installed,
  'public.json': audit,
  'ui-uses.json': uses,
})) {
  assert.deepEqual(
    value,
    JSON.parse(readFileSync('workspaces/maker-empty-sdk/' + name, 'utf8')),
    name,
  )
}
const contract = UiContract.expected()
const keys = new Map<string, Set<string>>()
for (const patch of patches) {
  if (patch.source === 'parameters') continue
  const [owner, key] = patch.id.split('.') as [string, string]
  if (!keys.has(owner)) keys.set(owner, new Set())
  keys.get(owner)!.add(key)
}
for (const [name, members] of keys) {
  const path = join('templates/game/.maker/types/ui', name + '.d.ts')
  const text = readFileSync(path, 'utf8')
  const file = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true)
  const spec = contract.get(name)!
  const edits: { start: number; end: number; value: string }[] = []
  for (const key of members) {
    const event = spec.events.has(key)
    const iface = file.statements
      .filter(ts.isInterfaceDeclaration)
      .find((s) => s.name.text === 'Maker' + name + (event ? 'Events' : 'Props'))!
    const member = iface.members.find((m) => m.name?.getText(file) === key)
    const shape = event ? spec.events.get(key)! : spec.props.get(key)!
    const value = 'readonly ' + key + (event || spec.required.has(key) ? '' : '?') + ': ' + shape
    if (member) edits.push({ start: member.getStart(file), end: member.end, value })
    else
      edits.push({ start: iface.members.end, end: iface.members.end, value: '\n' + value + '\n' })
  }
  let output = text
  for (const edit of edits.sort((a, b) => b.start - a.start))
    output = output.slice(0, edit.start) + edit.value + output.slice(edit.end)
  const formatted = await prettier.format(output, {
    ...manifest.prettier,
    filepath: path,
  } as prettier.Options)
  if (formatted !== text) writeFileSync(path, formatted)
}
console.log(
  'Maker UI ' +
    installed.version +
    ' · ' +
    contract.size +
    ' 个组件 · ' +
    patches.length +
    ' 条登记',
)
