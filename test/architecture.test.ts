import { Option } from 'static-oop-for-aot'
import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import ts from 'typescript'
import manifest from '../package.json' with { type: 'json' }
import { Main } from '../src/bootstrap/main.ts'
import { MakerOutput } from '../bin/maker/output.ts'

/**
 * @need verification: verification-maker-c4-architecture
 */
test('architecture is routed through requirements-trace', async () => {
  assert.deepEqual(manifest.bin, { 'maker-ts': 'bin/maker-ts.ts' })
  assert.equal(await Main.run(['architecture']), 0)
})

/**
 * @need verification: verification-cli-error-stack
 */
test('caught errors keep the full stack', () => {
  const inner: Error = new Error('inner-stack')
  const outer: Error = new Error('outer-stack', { cause: inner })
  const text: string = MakerOutput.errorText(outer)
  assert.equal(text.includes('outer-stack'), true)
  assert.equal(text.includes('inner-stack'), true)
  assert.ok(text.includes('architecture.test.ts:'), text)
  const files: string[] = globSync(['bin/**/*.ts', 'src/**/*.ts', 'templates/game/.maker/**/*.ts'])
  const findings: string[] = []
  for (const file of files) {
    const source: ts.SourceFile = ts.createSourceFile(
      file,
      readFileSync(file, 'utf8'),
      ts.ScriptTarget.Latest,
      true,
    )
    const visit = (node: ts.Node): void => {
      if (ts.isCatchClause(node)) {
        const binding: Option<string> = Option.fromUndefined(node.variableDeclaration).flatMap(
          (declaration: ts.VariableDeclaration): Option<string> =>
            ts.isIdentifier(declaration.name) ? Option.Some(declaration.name.text) : Option.None(),
        )
        if (binding.isSome() && dropsStack(node.block, binding.value))
          findings.push(file.replaceAll('\\', '/') + ' catch (' + binding.value + ')')
      }
      ts.forEachChild(node, visit)
    }
    visit(source)
  }
  assert.deepEqual(findings, [])
})

function dropsStack(block: ts.Block, name: string): boolean {
  const text: string = block.getText()
  const readsMessage: boolean =
    text.includes(name + '.message') || text.includes('String(' + name + ')')
  if (!readsMessage) return false
  return !(
    text.includes(name + '.stack') ||
    text.includes('MakerOutput.errorText(' + name + ')') ||
    text.includes('errorText(' + name + ')') ||
    text.includes('console.error(' + name + ')') ||
    text.includes('cause: ' + name)
  )
}
