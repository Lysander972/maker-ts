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
test('CI 恢复 Web 引擎后始终校验安装，首次安装成功即保存再运行验收', () => {
  const { steps } = parse(readFileSync(matrix.workflows.check, 'utf8')).jobs.check
  const index = steps.findIndex(
    (step: { run?: string }) =>
      step.run === 'node src/bootstrap/main.ts maker runtime install --target web',
  )
  assert.ok(index > 0)
  const restore = steps[index - 1]
  const install = steps[index]
  const save = steps[index + 1]
  assert.equal(restore.uses.split('@')[0], 'actions/cache/restore')
  assert.deepEqual(restore.with.path.trim().split('\n'), [
    '~/.taptap-maker/web-runtime/installation.json',
    '~/.taptap-maker/web-runtime/runtime-*',
  ])
  assert.ok(restore.with.key.includes('hashFiles('))
  assert.equal(install.if, undefined)
  assert.equal(install['continue-on-error'], undefined)
  assert.equal(save.uses.split('@')[0], 'actions/cache/save')
  assert.equal(save.if, 'steps.' + restore.id + ".outputs.cache-hit != 'true'")
  assert.equal(save.with.key, '${{ steps.' + restore.id + '.outputs.cache-primary-key }}')
  assert.equal(save.with.path, restore.with.path)
  assert.equal(steps[index + 2].run, matrix.jobs.check.command)
})
