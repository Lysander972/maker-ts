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
  const workflows = Object.fromEntries(
    Object.entries(matrix.workflows).map(([name, path]) => [
      name,
      parse(readFileSync(path, 'utf8')),
    ]),
  )
  const expand = (script: string) =>
    globSync(script.split(' ').slice(3))
      .map((file) => file.replaceAll('\\', '/'))
      .sort()
  assert.equal(matrix.defaultCommand, 'pnpm test')
  assert.deepEqual(expand(scripts.test), matrix.suites.map((suite) => suite.file).sort())
  for (const [job, config] of Object.entries(matrix.jobs)) {
    const workflow = workflows[config.workflow as keyof typeof workflows]
    const entry = workflow.jobs[job]
    assert.equal(entry.if, 'condition' in config ? config.condition : undefined)
    const triggers = Array.isArray(workflow.on) ? workflow.on : Object.keys(workflow.on)
    assert.deepEqual(triggers, config.trigger)
    assert.deepEqual(entry['runs-on'], config.runner)
    assert.ok(entry.steps.some((step: { run?: string }) => step.run === config.command))
    const suites = matrix.suites.filter((suite) => suite.job === job)
    if (suites.length)
      assert.deepEqual(
        expand(scripts[config.command.slice('pnpm run '.length)]),
        suites.map((suite) => suite.file).sort(),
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

/**
 * @need verification: verification-acceptance-matrix
 */
test('静态 CI 不下载 Web Runtime', () => {
  const { steps } = parse(readFileSync(matrix.workflows.check, 'utf8')).jobs.check
  assert.ok(steps.some((step: { run?: string }) => step.run === 'pnpm run test:static'))
  assert.ok(
    steps.every(
      (step: { run?: string; uses?: string }) =>
        !step.run?.includes('maker runtime install') && !step.uses?.startsWith('actions/cache/'),
    ),
  )
  assert.equal(steps.at(-1)!.run, matrix.jobs.check.command)
})
