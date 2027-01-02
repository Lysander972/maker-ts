import matrix from './acceptance-matrix.json' with { type: 'json' }
import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import ts from 'typescript'
import { TypeScriptSource } from '../src/inspection/rules/TypeScriptSource.ts'
import { parse } from 'yaml'

/**
 * @need verification: verification-acceptance-matrix
 */
test('default suites, CI jobs and verification anchors agree', () => {
  const { scripts } = JSON.parse(readFileSync('package.json', 'utf8'))
  const workflow = parse(readFileSync(matrix.workflow, 'utf8'))
  assert.deepEqual(
    globSync('.github/workflows/*.{yml,yaml}').map((file) => file.replaceAll('\\', '/')),
    ['.github/workflows/npm.yml'],
  )
  assert.equal(matrix.workflow, '.github/workflows/npm.yml')
  assert.deepEqual(Object.keys(workflow.jobs).sort(), ['prepare', 'publish'])
  assert.deepEqual(Object.keys(matrix.jobs).sort(), ['prepare', 'publish'])
  const expand = (script: string) =>
    globSync(script.split(' ').slice(3))
      .map((file) => file.replaceAll('\\', '/'))
      .sort()
  assert.equal(matrix.defaultCommand, 'pnpm test')
  assert.deepEqual(expand(scripts.test), matrix.suites.map((suite) => suite.file).sort())
  for (const [job, config] of Object.entries(matrix.jobs)) {
    const entry = workflow.jobs[job]
    assert.equal(entry.if, config.condition)
    assert.deepEqual(Object.keys(workflow.on), config.trigger)
    assert.equal(entry['runs-on'], config.runner)
    assert.deepEqual(
      entry.steps.flatMap((step: { run?: string }) => (step.run ? [step.run] : [])),
      ['pnpm install --frozen-lockfile', ...config.commands],
    )
  }
  for (const suite of matrix.suites) {
    const source = TypeScriptSource.parse(readFileSync(suite.file, 'utf8'), suite.file)
    const anchors = new Set<string>()
    function collect(node: ts.Node): void {
      for (const tag of ts.getJSDocTags(node)) {
        if (tag.tagName.text !== 'need') continue
        const line = source.getLineAndCharacterOfPosition(tag.getStart(source)).line
        assert.ok(source.getLineAndCharacterOfPosition(tag.parent.pos).line < line, suite.file)
        assert.ok(line < source.getLineAndCharacterOfPosition(tag.parent.end).line, suite.file)
        const label = ts.getTextOfJSDocComment(tag.comment)
        assert.ok(label, suite.file)
        if (label.startsWith('verification: ')) anchors.add(label.slice('verification: '.length))
      }
      ts.forEachChild(node, collect)
    }
    collect(source)
    assert.deepEqual([...anchors].sort(), suite.needs.sort(), suite.file)
  }
})
