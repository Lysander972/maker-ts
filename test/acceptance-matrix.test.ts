import matrix from './acceptance-matrix.json' with { type: 'json' }
import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { parse } from 'yaml'

// @need verification: verification-acceptance-matrix
test('default suites, CI jobs and verification anchors agree', () => {
  const { scripts } = JSON.parse(readFileSync('package.json', 'utf8'))
  const workflow = parse(readFileSync(matrix.ciEntrypoint, 'utf8'))
  const expand = (script: string) =>
    globSync(script.split(' ').slice(3))
      .map((file) => file.replaceAll('\\', '/'))
      .sort()
  assert.equal(matrix.defaultCommand, 'pnpm test')
  assert.deepEqual(expand(scripts.test), matrix.suites.map((suite) => suite.file).sort())
  for (const [job, config] of Object.entries(matrix.jobs)) {
    const entry = workflow.jobs[job]
    assert.equal(entry.if, 'condition' in config ? config.condition : undefined)
    const triggers = workflow.on.filter(
      (event: string) => !entry.if || entry.if.includes("github.event_name == '" + event + "'"),
    )
    assert.deepEqual(triggers, config.trigger)
    assert.deepEqual(entry['runs-on'], config.runner)
    assert.ok(entry.steps.some((step: { run?: string }) => step.run === config.command))
    assert.deepEqual(
      expand(scripts[config.command.slice('pnpm run '.length)]),
      matrix.suites
        .filter((suite) => suite.job === job)
        .map((suite) => suite.file)
        .sort(),
    )
  }
  for (const suite of matrix.suites) {
    const anchors = readFileSync(suite.file, 'utf8')
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.startsWith('// @need verification: '))
      .map((line) => line.split(': ')[1])
    assert.deepEqual([...new Set(anchors)].sort(), suite.needs.sort(), suite.file)
  }
})
