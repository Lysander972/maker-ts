import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'
import { ArchitectureReachability } from '../src/inspection/ArchitectureReachability.ts'
import samples from './fixtures/quillkit.json' with { type: 'json' }

const cwd = resolve(process.argv[2])
const revision = execFileSync('git', ['rev-parse', 'HEAD'], {
  cwd,
  windowsHide: true,
  encoding: 'utf8',
}).trim()
const edges = [
  ['entry', 'relay'],
  ['relay', 'cli'],
  ['cli', 'relay'],
]
const original = execFileSync(
  process.execPath,
  [
    '--import=tsx',
    '--input-type=module',
    '-e',
    `
  import { readFileSync } from 'node:fs'
  import ts from 'typescript'
  import { StructuralRules, UnionTypeRules } from './tools/governance/coding/eslint/StructuralRules.ts'
  import { ArchitectureReachability } from './tools/governance/architecture/derive-rules.ts'
  const { sources, edges } = JSON.parse(readFileSync(0, 'utf8'))
  const rules = sources.map(text => {
    const source = ts.createSourceFile('src/sample.ts', text, ts.ScriptTarget.Latest, true)
    return [...StructuralRules.check(source), ...UnionTypeRules.checkUnions(source, ''),...UnionTypeRules.checkBoundaries(source,'')]
      .map(message => message.split(': ')[1].slice(0, 5))
      .filter(id => !['TK037', 'TK053', 'TK055'].includes(id))
      .sort()
  })
  const graph = new ArchitectureReachability()
  for (const [from, to] of edges) graph.connect(from, to)
  console.log(JSON.stringify({rules, reachable: [...graph.expand(new Set(['entry']))]}))
`,
  ],
  {
    cwd,
    windowsHide: true,
    encoding: 'utf8',
    input: JSON.stringify({ sources: samples.map(([text]) => text), edges }),
  },
)
const { rules, reachable } = JSON.parse(original)
assert.deepEqual(
  rules,
  samples.map(([, expected]) => expected),
)
const graph = new ArchitectureReachability()
for (const [from, to] of edges) graph.connect(from, to)
assert.deepEqual([...graph.expand('entry').keys()], reachable)
console.log(`QuillKit ${revision} 与基线一致，核对了 ${rules.length} 个样本及含环依赖图。`)
