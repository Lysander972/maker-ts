import { Dict, Option } from 'static-oop-for-aot'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'
import { z } from 'zod'
import prettier from 'prettier'
import assert from 'node:assert/strict'
import { UiContract } from '../../test/maker-ui-contract.ts'
import { MakerUiInput } from '../../test/maker-ui.ts'
import { UiPatches } from '../../test/maker-ui-patches.ts'
import { MakerPublicApi } from '../../test/maker-public.ts'
import patches from '../../test/maker-ui-patches.json' with { type: 'json' }

/**
 * @need implementation: impl-author-types
 */
interface Component {
  props: ReadonlyMap<string, string>
  events: ReadonlyMap<string, string>
  required: ReadonlySet<string>
}
interface Edit {
  start: number
  end: number
  value: string
}
class UiSync {
  private constructor() {}
  public static async run(): Promise<void> {
    const root: string = 'workspaces/maker-empty'
    const installed: ReturnType<typeof MakerUiInput.read> = MakerUiInput.read(root)
    const files: Map<string, string> = MakerPublicApi.read(root)
    const audit: ReturnType<typeof MakerPublicApi.scan> = MakerPublicApi.scan(files)
    const uses: ReturnType<typeof MakerPublicApi.scanUiUses> = MakerPublicApi.scanUiUses(
      files,
      installed,
    )
    UiPatches.verifyInstalled(installed, audit.findings)
    const snapshot: z.ZodType<object> = z.looseObject({})
    for (const [name, value] of Dict.entries({
      'ui.json': installed,
      'public.json': audit,
      'ui-uses.json': uses,
    })) {
      assert.deepEqual(
        value,
        snapshot.parse(JSON.parse(readFileSync('workspaces/maker-empty-sdk/' + name, 'utf8'))),
        name,
      )
    }
    const contract: ReturnType<typeof UiContract.expected> = UiContract.expected()
    const keys: Map<string, Set<string>> = new Map<string, Set<string>>()
    for (const patch of patches) {
      if (patch.source === 'parameters') continue
      const split: number = patch.id.indexOf('.')
      assert.ok(split > 0, patch.id)
      const owner: string = patch.id.slice(0, split)
      const key: string = patch.id.slice(split + 1)
      const current: Option<Set<string>> = Option.fromUndefined(keys.get(owner))
      if (current.isNone()) keys.set(owner, new Set([key]))
      else current.get().add(key)
    }
    for (const [name, members] of keys) await UiSync.apply(name, members, contract)
    console.log(
      'Maker UI ' +
        installed.version +
        ' · ' +
        String(contract.size) +
        ' 个组件 · ' +
        String(patches.length) +
        ' 条登记',
    )
  }

  private static async apply(
    name: string,
    members: ReadonlySet<string>,
    contract: ReadonlyMap<string, Component>,
  ): Promise<void> {
    const path: string = join('src/sdk/ui', name + '.d.ts')
    const text: string = readFileSync(path, 'utf8')
    const file: ts.SourceFile = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true)
    const component: Option<Component> = Option.fromUndefined(contract.get(name))
    assert.ok(component.isSome(), name)
    const spec: Component = component.get()
    const edits: Edit[] = []
    for (const key of members) {
      const event: boolean = spec.events.has(key)
      const declaration: Option<ts.InterfaceDeclaration> = Option.fromUndefined(
        file.statements
          .filter(ts.isInterfaceDeclaration)
          .find(
            (s: ts.InterfaceDeclaration): boolean =>
              s.name.text === 'Maker' + name + (event ? 'Events' : 'Props'),
          ),
      )
      assert.ok(declaration.isSome(), name)
      const iface: ts.InterfaceDeclaration = declaration.get()
      const member: Option<ts.TypeElement> = Option.fromUndefined(
        iface.members.find((m: ts.TypeElement): boolean =>
          Option.fromUndefined(m.name).mapOr(
            false,
            (n: ts.PropertyName): boolean => n.getText(file) === key,
          ),
        ),
      )
      const shape: Option<string> = Option.fromUndefined(
        (event ? spec.events : spec.props).get(key),
      )
      assert.ok(shape.isSome() && shape.get().length > 0, name + '.' + key)
      const value: string =
        'readonly ' + key + (event || spec.required.has(key) ? '' : '?') + ': ' + shape.get()
      if (member.isSome())
        edits.push({ start: member.get().getStart(file), end: member.get().end, value })
      else
        edits.push({
          start: iface.members.end,
          end: iface.members.end,
          value: '\n' + value + '\n',
        })
    }
    let output: string = text
    for (const edit of edits.sort((a: Edit, b: Edit): number => b.start - a.start))
      output = output.slice(0, edit.start) + edit.value + output.slice(edit.end)
    const formatted: string = await prettier.format(output, {
      ...Option.fromNullable(await prettier.resolveConfig(path)).getOr({}),
      filepath: path,
    })
    if (formatted !== text) writeFileSync(path, formatted)
  }
}

await UiSync.run()
