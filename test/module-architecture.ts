import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { ArchitectureRules } from '@lilysandros/requirements-trace/ArchitectureRules'
import { ArchitectureFiles } from '@lilysandros/requirements-trace/ArchitectureFiles'
import { DirectedGraph } from 'graphology'
import { modularity } from 'graphology-metrics/graph/index.js'
import { subgraph } from 'graphology-operators'
import { quantileRankSorted, sum } from 'simple-statistics'

/**
 * @need verification: verification-maker-c4-architecture
 */
export async function moduleOwners(files: string[]) {
  // 覆盖工作树中新建、尚未登记到 Git 索引的容器，和本次扫描的源码保持一致。
  const root = 'docs/architecture/model.c4'
  const modules = new Map<string, string>()
  for (const file of globSync('docs/architecture/**/*.c4')) {
    const path = file.replaceAll('\\', '/')
    if (path !== root) modules.set(path, readFileSync(path, 'utf8'))
  }
  const model = await ArchitectureRules.declarations(readFileSync(root, 'utf8'), modules, root)
  const owners = new Map<string, string>()
  for (const file of files) {
    const matches = model.containers.filter((container) =>
      container.files.some((pattern) => ArchitectureFiles.matches(file, pattern)),
    )
    assert.equal(matches.length, 1, file + ' 必须归属唯一 C4 源码容器')
    // 生成的 SDK 事实分片与索引共享同一生成器，不能作为独立手写样本。
    if (file.startsWith('src/sdk/facts/') || file === 'src/sdk/maker-facts.ts') continue
    owners.set(file, matches[0]!.id)
  }
  return owners
}

/**
 * simple-statistics 返回从 1 开始的平均名次比例，移到对应经验分布区间的中点。
 * @need verification: verification-maker-c4-architecture
 */
export function distribution(values: readonly number[]) {
  const sorted = values.toSorted((a, b) => a - b)
  return new Map(
    [...new Set(sorted)].map((value) => [
      value,
      quantileRankSorted(sorted, value) - 0.5 / sorted.length,
    ]),
  )
}

/**
 * @need verification: verification-maker-c4-architecture
 */
export function moduleMetrics(owners: ReadonlyMap<string, string>, files: DirectedGraph) {
  const groups = new DirectedGraph()
  const members = Map.groupBy([...owners.keys()], (file) => owners.get(file)!)
  for (const id of members.keys()) groups.addNode(id)
  files.forEachEdge((_edge, _attrs, source, target) => {
    const from = owners.get(source)!
    const to = owners.get(target)!
    if (from !== to) groups.mergeEdge(from, to)
  })
  const cohesion = new Map<string, number>()
  const boundaries = new Map<string, string[]>()
  for (const [id, group] of members) {
    const inputs = sum(group.map((file) => files.inDegree(file)))
    const outputs = sum(group.map((file) => files.outDegree(file)))
    const internal = subgraph(files, group).size
    if (inputs + outputs) cohesion.set(id, (2 * internal) / (inputs + outputs))
    for (const file of group) {
      const adjacent = [...files.inNeighbors(file), ...files.outNeighbors(file)]
      if (!adjacent.length) continue
      const delta = (candidate: string) => {
        const others = members.get(candidate)!.filter((other) => other !== file)
        return modularity.directedDelta(
          files.size,
          sum(others.map((other) => files.inDegree(other))),
          sum(others.map((other) => files.outDegree(other))),
          files.inDegree(file),
          files.outDegree(file),
          adjacent.filter((other) => owners.get(other) === candidate).length,
        )
      }
      const current = delta(id)
      const stronger = [...new Set(adjacent.map((other) => owners.get(other)!))]
        .filter((other) => other !== id && delta(other) > current)
        .sort()
      if (stronger.length) boundaries.set(file, stronger)
    }
  }
  return { groups, files, members, cohesion, boundaries }
}

function fanRanks(graph: DirectedGraph, nodes: string[]) {
  const incoming = distribution(nodes.map((node) => graph.inDegree(node)))
  const outgoing = distribution(nodes.map((node) => graph.outDegree(node)))
  return (node: string) =>
    '入 ' + rank(graph.inDegree(node), incoming) + ' 出 ' + rank(graph.outDegree(node), outgoing)
}

function rank(value: number, ranks: ReadonlyMap<number, number>) {
  return String(Number(value.toFixed(3))) + ' (' + (ranks.get(value)! * 100).toFixed(1) + '%)'
}

/**
 * @need verification: verification-maker-c4-architecture
 */
export function architectureReport({
  groups,
  files,
  members,
  cohesion,
  boundaries,
}: ReturnType<typeof moduleMetrics>) {
  const rows = [
    `手写模块 ${files.order}，有向依赖 ${files.size}。括号内为经验分布中秩，文件按组内比较，容器按组间比较。`,
  ]
  const groupFan = fanRanks(groups, groups.nodes())
  const tightness = distribution([...cohesion.values()])
  for (const id of groups.nodes().sort()) {
    const value = cohesion.get(id)
    rows.push(
      id +
        ' ' +
        groupFan(id) +
        ' 内聚 ' +
        (value === undefined ? '无依赖' : rank(value, tightness)) +
        ' 依赖 [' +
        groups.outNeighbors(id).sort().join(', ') +
        ']',
    )
    const group = members.get(id)!
    const fileFan = fanRanks(files, group)
    for (const file of group.toSorted()) {
      rows.push('  ' + file + ' ' + fileFan(file))
      const stronger = boundaries.get(file)
      if (stronger)
        rows.push(
          '    关联强于本组 [' +
            stronger.join(', ') +
            '] ← [' +
            files.inNeighbors(file).sort().join(', ') +
            '] → [' +
            files.outNeighbors(file).sort().join(', ') +
            ']',
        )
    }
  }
  return rows.join('\n')
}
