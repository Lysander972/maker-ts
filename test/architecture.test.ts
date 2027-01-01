import { Option } from 'static-oop-for-aot'
import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { relative } from 'node:path'
import { test } from 'node:test'
import ts from 'typescript'
import manifest from '../package.json' with { type: 'json' }
import { Main } from '../src/bootstrap/main.ts'
import { ProjectCommand } from '../src/bootstrap/ProjectCommand.ts'
import { MakerOutput } from '../src/cli/maker/output.ts'
import { DirectedGraph } from 'graphology'
import { subgraph } from 'graphology-operators'
import { dependencies, inspectCli } from './cli-architecture.ts'
import {
  architectureReport,
  distribution,
  moduleMetrics,
  moduleOwners,
} from './module-architecture.ts'

/**
 * @need verification: verification-maker-c4-architecture
 */
test('architecture is routed through requirements-trace', async () => {
  assert.deepEqual(manifest.bin, { 'maker-ts': 'src/bootstrap/main.ts' })
  assert.equal(await Main.run(['architecture']), 0)
})

/**
 * @need verification: verification-maker-c4-architecture
 */
test('Main 使用同一份登记处理构建、帮助和未知命令', async (t) => {
  const build = t.mock.method(ProjectCommand, 'buildWorkspace', async () => 0)
  const check = t.mock.method(ProjectCommand, 'check', async () => 0)
  const output = t.mock.method(console, 'log', () => {})
  const error = t.mock.method(console, 'error', () => {})
  assert.equal(await Main.run(['help', 'build']), 0)
  assert.equal(await Main.run(['build', '--help']), 0)
  assert.deepEqual(output.mock.calls[0]!.arguments, output.mock.calls[1]!.arguments)
  const usage: string = output.mock.calls[0]!.arguments[0]
  assert.ok(usage.startsWith('maker-ts build '))
  assert.equal(await Main.run(['build', '--invalid']), 2)
  assert.equal(await Main.run(['unknown']), 2)
  assert.equal(error.mock.callCount(), 2)
  assert.equal(build.mock.callCount(), 0)
  assert.equal(check.mock.callCount(), 0)
  assert.equal(await Main.run(['build']), 0)
  assert.equal(build.mock.callCount(), 1)
  assert.equal(await Main.run(['check', '--json']), 0)
  assert.deepEqual(check.mock.calls[0]!.arguments, [['--json']])
})

/**
 * @need verification: verification-maker-c4-architecture
 */
test('CLI 分发和装配边界', async (context) => {
  const files = globSync(['src/**/*.ts', '.githooks/**/*.ts'])
  const config = ts.readConfigFile('tsconfig.json', ts.sys.readFile)
  const { options } = ts.parseJsonConfigFileContent(config.config, ts.sys, '.')
  const program = ts.createProgram(files, options)
  const sources = program.getSourceFiles().filter((file) => {
    const path = relative('.', file.fileName).replaceAll('\\', '/')
    return !file.isDeclarationFile && (path.startsWith('src/') || path.startsWith('.githooks/'))
  })
  const { findings, graph } = inspectCli(
    sources,
    program.getTypeChecker(),
    manifest.bin['maker-ts'],
    await dependencies(sources.map((file) => file.fileName)),
  )
  await context.test('模块依赖方向、扇入扇出、内聚度和职责边界', async (report) => {
    const owners = await moduleOwners(graph.nodes())
    const metrics = moduleMetrics(owners, subgraph(graph, [...owners.keys()]))
    report.diagnostic(architectureReport(metrics))
    assert.deepEqual(metrics.files.nodes().sort(), [...owners.keys()].sort())
    assert.equal(
      metrics.files.size,
      metrics.files.reduceNodes((n, file) => n + metrics.files.inDegree(file), 0),
    )
  })
  for (const [rule, violations] of findings) {
    await context.test(rule, () => {
      assert.deepEqual(violations, [])
    })
  }
})

/**
 * @need verification: verification-maker-c4-architecture
 */
test('分布保留并列，整体缩放、平移和样本重复不改变相对位置', () => {
  const samples = [1, 1, 3, 7]
  const ranks = distribution(samples)
  assert.deepEqual(
    [...ranks],
    [
      [1, 1 / 4],
      [3, 5 / 8],
      [7, 7 / 8],
    ],
  )
  const transformed = samples.flatMap((n) => [n * 10 + 5, n * 10 + 5]).reverse()
  assert.deepEqual([...distribution(transformed).values()], [...ranks.values()])
  assert.deepEqual([...distribution([8, 8, 8])], [[8, 1 / 2]])
})

/**
 * @need verification: verification-maker-c4-architecture
 */
test('有向边去重，内聚按端点计，职责关联排除自身并保留并列', () => {
  const owners = new Map([
    ['a', 'A'],
    ['b', 'A'],
    ['c', 'B'],
    ['d', 'B'],
    ['e', 'C'],
  ])
  const graph = new DirectedGraph()
  for (const file of owners.keys()) graph.addNode(file)
  graph.mergeEdge('a', 'b')
  graph.mergeEdge('a', 'b')
  graph.mergeEdge('b', 'c')
  graph.mergeEdge('b', 'd')
  graph.mergeEdge('c', 'b')
  const metrics = moduleMetrics(owners, graph)
  assert.equal(metrics.files.size, 4)
  assert.deepEqual(graph.inNeighbors('b').sort(), ['a', 'c'])
  assert.deepEqual(graph.outNeighbors('b').sort(), ['c', 'd'])
  assert.deepEqual(metrics.groups.outNeighbors('A'), ['B'])
  assert.deepEqual(
    metrics.cohesion,
    new Map([
      ['A', 2 / 5],
      ['B', 0],
    ]),
  )
  assert.deepEqual(metrics.boundaries.get('b'), ['B'])
  assert.deepEqual(
    moduleMetrics(new Map([...owners].reverse()), graph).boundaries,
    metrics.boundaries,
  )
  graph.clearEdges()
  graph.addEdge('b', 'a')
  graph.addEdge('b', 'c')
  const tie = moduleMetrics(owners, graph)
  assert.equal(tie.boundaries.has('b'), false)
  assert.equal(tie.groups.inDegree('A'), 0)
  assert.deepEqual(tie.groups.inNeighbors('B'), ['A'])
  assert.equal(tie.groups.outDegree('B'), 0)
})

/**
 * @need verification: verification-maker-c4-architecture
 */
test('定位动态导入、类型回引、二次读取参数和别名装配', () => {
  const entry = manifest.bin['maker-ts']
  const sources = new Map([
    [entry, "await import('../cli/preview.ts')"],
    [
      'src/cli/preview.ts',
      `import { InitCommand as Start } from './InitCommand.ts'
new Start()
const args = process.argv
type Outside = typeof import('../../outside.ts')`,
    ],
    ['src/cli/InitCommand.ts', 'export class InitCommand {}'],
    ['outside.ts', 'export class Outside {}'],
  ])
  const options: ts.CompilerOptions = { noLib: true, types: [], module: ts.ModuleKind.NodeNext }
  const host = ts.createCompilerHost(options)
  delete host.directoryExists
  const path = (name: string) => relative('.', name).replaceAll('\\', '/')
  host.fileExists = (name) => sources.has(path(name))
  host.readFile = (name) => sources.get(path(name))
  const program = ts.createProgram([...sources.keys()], options, host)
  const { findings } = inspectCli(program.getSourceFiles(), program.getTypeChecker(), entry, [
    {
      source: entry,
      dependencies: [{ module: '../cli/preview.ts', resolved: 'src/cli/preview.ts' }],
    },
    {
      source: 'src/cli/preview.ts',
      dependencies: [
        { module: './InitCommand.ts', resolved: 'src/cli/InitCommand.ts' },
        { module: '../../outside.ts', resolved: 'outside.ts' },
      ],
    },
    { source: 'src/cli/InitCommand.ts', dependencies: [] },
    { source: 'outside.ts', dependencies: [] },
  ])
  assert.deepEqual([...findings.values()].flat().sort(), [
    'src/cli/preview.ts:2:1 装配 InitCommand',
    'src/cli/preview.ts:3:14 读取 process.argv',
    'src/cli/preview.ts:4:30 引用 outside.ts',
  ])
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
  const files: string[] = globSync(['src/**/*.ts', 'templates/game/.maker/**/*.ts'])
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
