import { MakerFacts } from '../src/sdk/maker-facts.ts'
import { TypeScriptDeclarationSerializer } from '../src/sdk/TypeScriptDeclarationSerializer.ts'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'
import ts from 'typescript'
import { MakerPublicApi } from './maker-public.ts'
import { UiPatches } from './maker-ui-patches.ts'
import patches from './maker-ui-patches.json' with { type: 'json' }
import { UiContract, input, raw } from './maker-ui-contract.ts'

/**
 * @need verification: verification-author-types
 */
const root = 'workspaces/maker-empty-sdk/'
class UiDeclarationCheck {
  private constructor() {}
  public static differences(edit: (file: string, text: string) => string) {
    const expected = UiContract.expected()
    const lines = [
      'type Equal<A,B> = (<T>()=>T extends A ? 1 : 2) extends (<T>()=>T extends B ? 1 : 2) ? true : false',
      'type Check<T extends true> = T',
    ]
    const labels = new Map<number, string>()
    const check = (label: string, condition: string) => {
      labels.set(lines.length, label)
      lines.push('type Case' + lines.length + ' = Check<' + condition + '>')
    }
    lines.push(
      'declare const page: MakerUiInstance',
      'const glows = page.FindAll("Spine")',
      'const panels = page.FindAll("Panel")',
    )
    check('Spine lookup', 'Equal<typeof glows, readonly MakerRuntimeSpine[]>')
    check('Panel lookup', 'Equal<typeof panels, readonly MakerRuntimeWidget[]>')
    const base = expected.get('Widget')!
    for (const [name, { props, events, required }] of expected) {
      const type = 'ConstructorParameters<typeof ' + name + '>[0]'
      const keys = new Set([...base.props.keys(), ...props.keys()])
      check(
        name + ' keys',
        'Equal<keyof ' + type + ', ' + [...keys].map((k) => JSON.stringify(k)).join('|') + '>',
      )
      for (const [key, shape] of props) {
        const actual = type + '["' + key + '"]'
        check(
          name + '.' + key,
          'Equal<' + actual + ', (' + shape + ')' + (required.has(key) ? '' : ' | undefined') + '>',
        )
        check(
          name + '.' + key + ' required',
          'Equal<{} extends Pick<' + type + ',"' + key + '">?false:true,' + required.has(key) + '>',
        )
      }
      for (const [key, shape] of events)
        check(
          name + '.' + key + ' handler',
          'Equal<MakerEventHandler<"' + name + '","' + key + '">,' + shape + '>',
        )
    }
    const config: ts.CompilerOptions = {
      strict: true,
      types: [],
      noEmit: true,
      skipLibCheck: false,
      target: ts.ScriptTarget.ES2024,
    }
    const host = ts.createCompilerHost(config)
    const load = host.readFile
    const probe = 'maker-ui-probe.ts'
    const get = host.getSourceFile
    host.getSourceFile = (file, version, onError, create) => {
      if (file.endsWith(probe))
        return ts.createSourceFile(file, lines.join('\n'), ts.ScriptTarget.Latest, true)
      if (file.endsWith('.d.ts') && file.includes('src/sdk/'))
        return ts.createSourceFile(file, edit(file, load(file)!), ts.ScriptTarget.Latest, true)
      return get(file, version, onError, create)
    }
    const program = ts.createProgram([probe, 'src/sdk/maker-ui.d.ts'], config, host)
    const names = program
      .getSourceFiles()
      .filter((f) => f.fileName.includes('src/sdk/'))
      .flatMap((f) => f.statements.filter(ts.isClassDeclaration).map((d) => d.name!.text))
    assert.deepEqual(
      names.sort(),
      [...expected.keys(), 'Slot', 'NanoVG', 'MakerUI', 'MakerWidgetComponent'].sort(),
    )
    return ts.getPreEmitDiagnostics(program).map((d) => {
      const file = d.file!,
        line = file.getLineAndCharacterOfPosition(d.start!).line
      return (
        (file.fileName.endsWith(probe) ? labels.get(line) : file.fileName + ':' + (line + 1)) +
        ' ' +
        ts.flattenDiagnosticMessageText(d.messageText, ' ')
      )
    })
  }
}

test('Maker UI declarations match all exported component inputs and event signatures', () => {
  assert.equal(input.version, readFileSync(root + 'version.txt', 'utf8').trim())
  assert.deepEqual(
    UiDeclarationCheck.differences((_, text) => text),
    [],
  )
})
test('Maker UI sync detects lost enum members, fields, wrong types and event signatures', () => {
  const failures = UiDeclarationCheck.differences((file, text) => {
    if (file.endsWith('maker-ui.d.ts'))
      return text.replace('readonly MakerRuntimeSpine[]', 'readonly MakerRuntimeWidget[]')
    if (file.endsWith('Widget.d.ts'))
      return text
        .replace(" | 'sliced'", '')
        .replace('readonly opacity?: number', 'readonly opacity?: string')
    if (file.endsWith('Spine.d.ts'))
      return text.replace('readonly flipX?: boolean', 'readonly bogus?: boolean')
    if (file.endsWith('Toggle.d.ts'))
      return text.replace('    value: boolean,', '    value: number,')
    return text
  })
  for (const key of [
    'Widget.backgroundFit',
    'Widget.opacity',
    'Spine lookup',
    'Spine keys',
    'Spine.flipX',
    'Toggle.onChange handler',
  ])
    assert.ok(
      failures.some((f) => f.startsWith(key + ' ')),
      key + ' ' + failures.join('\n'),
    )
})

test('official repairs, changed definitions and duplicate patches are identified before applying', () => {
  const repaired = structuredClone(raw)
  const entry = patches.find((p) => p.id === 'Widget.backgroundFit' && p.source === 'inspector')!
  repaired.schema.Widget!.backgroundFit = entry.after
  assert.throws(
    () => UiPatches.apply(repaired),
    (error) => String(error).includes('可淘汰 inspector.Widget.backgroundFit'),
  )
  repaired.schema.Widget!.backgroundFit = ['newMode']
  assert.throws(
    () => UiPatches.apply(repaired),
    (error) => String(error).includes('复核 inspector.Widget.backgroundFit'),
  )
  assert.throws(
    () => UiPatches.apply(raw, [entry, entry]),
    (error) => String(error).includes('重复补丁'),
  )
})

test('all engine parameter annotations agree with the registered exceptions and generated declarations', () => {
  const files = new Map<string, string>()
  for (const name of readdirSync(root + '.emmylua', { recursive: true, encoding: 'utf8' })) {
    if (!name.endsWith('.d.lua')) continue
    const path = '.emmylua/' + name.replaceAll('\\', '/')
    files.set(path, readFileSync(root + path, 'utf8').replaceAll('\r\n', '\n'))
  }
  const result = MakerPublicApi.scan(files)
  UiPatches.checkParameters(result.findings)
  const baseline: ReturnType<typeof MakerPublicApi.scan> = JSON.parse(
    readFileSync(root + 'public.json', 'utf8'),
  )
  for (const [path, hash] of Object.entries(result.hashes))
    assert.equal(hash, baseline.hashes[path], path)
  const actual = new Map<string, Set<string>>()
  for (const path of readdirSync('src/sdk/api').filter((name) => name.endsWith('.d.ts'))) {
    const file = ts.createSourceFile(
      path,
      readFileSync('src/sdk/api/' + path, 'utf8'),
      ts.ScriptTarget.Latest,
      true,
    )
    const visit = (node: ts.Node): void => {
      if (ts.isMethodSignature(node) || ts.isFunctionDeclaration(node)) {
        let parent: ts.Node = node.parent
        while (
          !ts.isInterfaceDeclaration(parent) &&
          !ts.isVariableDeclaration(parent) &&
          !ts.isSourceFile(parent)
        )
          parent = parent.parent
        const owner = ts.isSourceFile(parent) ? '' : parent.name.getText()
        const key =
          owner + '.' + (ts.isStringLiteral(node.name!) ? node.name.text : node.name!.getText())
        if (!actual.has(key)) actual.set(key, new Set())
        actual.get(key)!.add(node.parameters.map((p) => p.name.getText()).join(','))
      }
      ts.forEachChild(node, visit)
    }
    visit(file)
  }
  const wrong: string[] = []
  const active = new Set(
    new TypeScriptDeclarationSerializer()
      .effective(MakerFacts.data.entries)
      .map((entry) => entry.source + ':' + entry.line),
  )
  for (const [path, source] of files) {
    for (const [line, text] of source.split('\n').entries()) {
      if (!text.startsWith('function ') || !active.has(path + ':' + (line + 1))) continue
      const signature = text.slice(9).split('(')
      const name = signature[0]!.replace(':', '.')
      const key = name.includes('.') ? name : '.' + name
      const args = signature[1]!
        .split(')')[0]!
        .split(',')
        .map((a, i) => (a.trim() === '_' ? '_' + i : a.trim().replace('...', 'args')))
        .join(',')
      if (!actual.get(key)?.has(args))
        wrong.push(path + ':' + (line + 1) + ' ' + key + '(' + args + ')')
    }
  }
  assert.deepEqual(wrong, [])
})

test('an upgrade reports retired UI and engine patches together', () => {
  const updated = structuredClone(raw)
  updated.schema.Widget!.backgroundFit = ['fill', 'contain', 'cover', 'none', 'sliced']
  const audit: ReturnType<typeof MakerPublicApi.scan> = JSON.parse(
    readFileSync(root + 'public.json', 'utf8'),
  )
  assert.throws(
    () =>
      UiPatches.verifyInstalled(
        updated,
        audit.findings.filter((line) => !line.includes('AudioBuffer:AddNoise ')),
      ),
    (error) =>
      String(error).includes('可淘汰 inspector.Widget.backgroundFit') &&
      String(error).includes('可淘汰 parameters.AudioBuffer:AddNoise'),
  )
})
