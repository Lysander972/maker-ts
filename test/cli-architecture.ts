import assert from 'node:assert/strict'
import { relative } from 'node:path'
import ts from 'typescript'
import { cruise } from 'dependency-cruiser'
import extractTSConfig from 'dependency-cruiser/config-utl/extract-ts-config'
import { DirectedGraph } from 'graphology'
import { bfsFromNode } from 'graphology-traversal'

function pathOf(source: ts.SourceFile): string {
  return relative('.', source.fileName).replaceAll('\\', '/')
}

function location(node: ts.Node): string {
  const file = node.getSourceFile()
  const { line, character } = file.getLineAndCharacterOfPosition(node.getStart())
  return `${pathOf(file)}:${line + 1}:${character + 1}`
}

/**
 * @need verification: verification-maker-c4-architecture
 */
export async function dependencies(files: string[]) {
  const config = 'tsconfig.json'
  const { output, exitCode } = await cruise(
    files,
    {
      tsConfig: { fileName: config },
      tsPreCompilationDeps: true,
      doNotFollow: { path: 'node_modules' },
    },
    { exportsFields: ['exports'], conditionNames: ['import', 'node', 'default'] },
    { tsConfig: extractTSConfig(config) },
  )
  assert.equal(exitCode, 0)
  assert.ok(typeof output !== 'string')
  return output.modules
}

type ModuleReferences = {
  source: string
  dependencies: { module: string; resolved: string }[]
}

/**
 * @need verification: verification-maker-c4-architecture
 */
export function inspectCli(
  sources: readonly ts.SourceFile[],
  checker: ts.TypeChecker,
  entry: string,
  modules: readonly ModuleReferences[],
) {
  const dispatch: string[] = []
  const construction: string[] = []
  const processes: string[] = []
  const workers = new Set(['child_process', 'worker_threads', 'vm'])
  const outside: string[] = []
  const graph = new DirectedGraph()
  for (const source of sources) graph.addNode(pathOf(source))
  const refs = new Map(modules.map((m) => [m.source, m.dependencies]))
  for (const source of sources) {
    const file = pathOf(source)
    const dependencies = refs.get(file)
    assert.ok(dependencies, file)
    const commandLayer =
      file.startsWith('src/bootstrap/') ||
      file.startsWith('src/cli/') ||
      file.startsWith('src/application/')
    if (commandLayer) {
      for (const dependency of dependencies) {
        if (workers.has(dependency.module.replace('node:', '')))
          processes.push(file + ' 直接引用 ' + dependency.module)
      }
    }
    const targets = new Map(
      dependencies.filter((d) => graph.hasNode(d.resolved)).map((d) => [d.module, d.resolved]),
    )
    function visit(node: ts.Node): void {
      if (
        ts.isStringLiteralLike(node) &&
        targets.has(node.text) &&
        checker.getSymbolAtLocation(node)
      ) {
        const target = targets.get(node.text)!
        if (file !== target && !graph.hasEdge(file, target))
          graph.addEdge(file, target, { location: location(node) })
      }
      if (
        file !== entry &&
        ts.isPropertyAccessExpression(node) &&
        node.expression.getText() === 'process' &&
        node.name.text === 'argv' &&
        commandLayer
      )
        dispatch.push(location(node) + ' 读取 process.argv')
      if (ts.isNewExpression(node) && !file.startsWith('src/bootstrap/')) {
        const owner = checker.getTypeAtLocation(node).symbol?.valueDeclaration
        if (owner && ts.isClassDeclaration(owner) && owner.name) {
          const path = pathOf(owner.getSourceFile())
          if (
            (path.startsWith('src/infrastructure/') &&
              owner.heritageClauses?.some(
                (clause) => clause.token === ts.SyntaxKind.ImplementsKeyword,
              )) ||
            ((path.startsWith('src/cli/') || path.startsWith('src/application/')) &&
              owner.name.text.endsWith('Command'))
          )
            construction.push(location(node) + ' 装配 ' + owner.name.text)
        }
      }
      ts.forEachChild(node, visit)
    }
    visit(source)
    for (const target of new Set(targets.values())) {
      if (file === target) continue
      assert.ok(graph.hasEdge(file, target), file + ' → ' + target)
    }
  }
  bfsFromNode(graph, entry, (file) => {
    for (const target of graph.outNeighbors(file)) {
      if (!target.startsWith('src/'))
        outside.push(graph.getEdgeAttribute(file, target, 'location') + ' 引用 ' + target)
    }
  })
  const findings = new Map([
    ['命令参数只由清单入口读取', dispatch],
    ['启动、展示和应用层通过基础设施执行外部进程和引擎脚本', processes],
    ['CLI 依赖的工具模块归入 src 源码容器', outside],
    ['具体命令与基础设施适配器由 bootstrap 装配', construction],
  ])
  return { findings, graph }
}
