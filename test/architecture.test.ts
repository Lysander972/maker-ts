import { Option } from 'static-oop-for-aot'
import { ArchitectureFiles } from '@lilysandros/requirements-trace/ArchitectureFiles'
import { ArchitectureRules } from '@lilysandros/requirements-trace/ArchitectureRules'
import assert from 'node:assert/strict'
import { existsSync, globSync, readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { MakerAdapter } from '../src/infrastructure/maker/library.ts'
import { extname, relative } from 'node:path'
import { test } from 'node:test'
import ts from 'typescript'
import manifest from '../package.json' with { type: 'json' }
import { AuthorWorkspace } from './author-workspace.ts'
import { ProjectScaffolder } from '../src/workspace/ProjectScaffolder.ts'
import { GameCommands } from '../src/workspace/GameCommands.ts'
import { NpmInstall } from '../src/infrastructure/NpmInstall.ts'
import { Main } from '../src/bootstrap/main.ts'
import { RuntimeReport } from '../src/application/RuntimeReport.ts'
import { MakerWorkflow } from '../src/application/maker/MakerWorkflow.ts'
import { CheckService } from '../src/inspection/CheckService.ts'
import { CheckCommand } from '../src/cli/CheckCommand.ts'
import { ProjectCommand } from '../src/bootstrap/ProjectCommand.ts'
import { MakerOutput } from '../src/application/maker/output.ts'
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
 * @need verification: verification-scaffold-complete
 * @need verification: verification-maker-c4-architecture
 */
test('模板源目录与所有初始化交付项严格遵守需求白名单', () => {
  const source = AuthorWorkspace.inventory('templates/game', [
    'node_modules',
    'tsconfig.tsbuildinfo',
    'tsconfig.node.tsbuildinfo',
  ])
  AuthorWorkspace.assertTree(source, AuthorWorkspace.templates)
  const files = new ProjectScaffolder().create()
  AuthorWorkspace.assertDelivery(files)
  for (const path of [
    'examples/store/main.ts',
    'config/run-coverage.ts',
    '.project/assets.ts',
    'test/extra.ts',
    '.githooks/check-index.ts',
    '.hidden/tool',
    'src/extra.json',
  ]) {
    const unexpected = new Map(files).set(path, '')
    assert.throws(() => AuthorWorkspace.assertDelivery(unexpected), assert.AssertionError)
  }
  const missing = new Map(files)
  missing.delete('.jscpd.json')
  assert.throws(() => AuthorWorkspace.assertDelivery(missing), assert.AssertionError)
  const manifest = JSON.parse(files.get('package.json')!)
  manifest.scripts.build += ' && node test/extra.ts'
  assert.throws(
    () =>
      AuthorWorkspace.assertDelivery(new Map(files).set('package.json', JSON.stringify(manifest))),
    assert.AssertionError,
  )
})

/**
 * @need verification: verification-maker-c4-architecture
 */
test('游戏脚本、CLI 帮助和工具分发共用分层命令，旧入口不再执行', async (t) => {
  const files = new ProjectScaffolder().create()
  const model = await ArchitectureRules.declarations(files.get('docs/architecture/model.c4')!)
  const { violations } = ArchitectureFiles.inspect(model, 'templates/game', [...files.keys()])
  assert.deepEqual(violations, [])
  const { scripts } = JSON.parse(files.get('package.json')!)
  assert.equal(scripts['check:duplicates'], 'jscpd --config .jscpd.json src')
  assert.equal(
    files.get('.jscpd.json'),
    readFileSync('templates/game/.jscpd.json', 'utf8').replaceAll('\r\n', '\n'),
  )
  assert.equal(manifest.scripts.jscpd, 'jscpd --config templates/game/.jscpd.json src')
  const output: string[] = []
  t.mock.method(console, 'log', (line: string) => output.push(line))
  t.mock.method(console, 'error', () => {})
  const script = t.mock.method(NpmInstall, 'script', () => 7)
  assert.equal(await Main.run(['--help']), 0)
  const names = output.map((line) => line.split(' ')[1]!)
  assert.deepEqual(names, [
    '--version',
    ...Object.keys(scripts),
    ...(existsSync('workspaces/maker-empty-sdk/.emmylua') ? ['sync-sdk'] : []),
  ])
  assert.equal(new Set(names).size, names.length)
  assert.equal(new Set(Object.values(scripts)).size, Object.keys(scripts).length)
  for (const [name, target] of Object.entries<string>(scripts)) {
    if (target.startsWith('maker-ts ')) {
      assert.equal(target, 'maker-ts ' + name)
      continue
    }
    assert.equal(await Main.run([name, '--version']), 7, name)
    assert.deepEqual(script.mock.calls.at(-1)!.arguments, [name, ['--version']])
  }
  for (const name of [
    'typecheck',
    'lint',
    'jscpd',
    'architecture',
    'dev',
    'verify',
    'preview',
    'doctor',
    'submit',
    'requirements:check',
  ])
    assert.equal(await Main.run([name, '--help']), 2, name)
})

/**
 * @need verification: verification-maker-c4-architecture
 */
test('工程默认检查遵循项目保留的脚本和开发依赖，显式参数可以选择阶段', async (t) => {
  const game = JSON.parse(new ProjectScaffolder().create().get('package.json')!)
  const scripts = new Map(Object.entries<string>(game.scripts))
  const deps = new Map(Object.entries<string>(game.devDependencies))
  const check = t.mock.method(CheckService.prototype, 'check', async () => ({
    files: 1,
    diagnostics: [],
  }))
  t.mock.method(console, 'log', () => {})
  t.mock.method(ProjectScaffolder, 'checkStages', () => GameCommands.stages(scripts, deps))
  const stages = async (...args: string[]) => {
    assert.equal(await Main.run(['check', ...args]), 0)
    return check.mock.calls.at(-1)!.arguments[2]
  }
  const defaults = await stages()
  assert.deepEqual(defaults, { eslint: true, prettier: true })
  assert.equal(await ProjectCommand.check(process.cwd()), 0)
  assert.deepEqual(check.mock.calls.at(-1)!.arguments[2], defaults)
  assert.deepEqual(await stages('--stages', 'none'), { eslint: false, prettier: false })
  assert.deepEqual(await stages('--stages', 'eslint'), { eslint: true, prettier: false })
  assert.deepEqual(await stages('--stages', 'prettier'), { eslint: false, prettier: true })
  scripts.delete('check:eslint')
  assert.deepEqual(await stages(), { eslint: false, prettier: true })
  scripts.set('check:eslint', 'eslint test')
  deps.delete('prettier')
  assert.deepEqual(await stages(), { eslint: false, prettier: false })
})

/**
 * @need verification: verification-maker-c4-architecture
 */
test('手册命令表、公开页面、指南和技能示例与游戏 CLI 一致', async (t) => {
  const files = new ProjectScaffolder().create()
  const help = new Map<string, string>()
  t.mock.method(console, 'log', (line: string) => help.set(line.split(' ')[1]!, line))
  assert.equal(await Main.run(['--help']), 0)
  const manual = readFileSync('CLI.md', 'utf8').replaceAll('\r\n', '\n')
  const table = manual
    .split('<!-- game-commands:begin -->')[1]!
    .split('<!-- game-commands:end -->')[0]!
  assert.equal(table.trim(), GameCommands.table())
  const section = '## 硬性禁令：禁止擅自兼容、回退和版本分叉'
  const policies = [readFileSync('AGENTS.md', 'utf8'), files.get('AGENTS.md')!].map((guide) => {
    const block = guide.replaceAll('\r\n', '\n').split(section)
    assert.equal(block.length, 2)
    return block[1]!.split('\n\n')[1]
  })
  assert.ok(policies[0]?.includes('禁止以兼容为由添加或保留 fallback'))
  assert.equal(policies[0], policies[1])
  const documents = new Map(files)
  for (const path of [
    'README.md',
    'AGENTS.md',
    'CLI.md',
    'test/games/README.md',
    ...globSync(['docs/*.html', 'docs/requirements/sources/*.rst']),
  ])
    documents.set(path, readFileSync(path, 'utf8'))
  const scripts = new Set(Object.keys(JSON.parse(files.get('package.json')!).scripts))
  const errors: string[] = []
  const makerExamples = new Map<string, string>()
  for (const [path, text] of documents) {
    if (!['.md', '.html', '.rst'].includes(extname(path))) continue
    for (const [index, line] of text.split('\n').entries()) {
      const examples =
        // eslint-disable-next-line maker-test-regex/usage -- 每条命令独立取参，遇到下一条命令或 Markdown 分隔符时停止。
        /(?<![\w-])(npm run|maker-ts) ([a-z][\w:-]*)([^`。<，]*?)(?=npm run |maker-ts |[`。<，]|$)/g
      for (const [, prefix, name, args] of line.matchAll(examples)) {
        const location = path + ':' + (index + 1) + ' ' + name
        if (!(prefix === 'npm run' ? scripts.has(name!) : help.has(name!))) errors.push(location)
        if (name === 'maker') {
          // eslint-disable-next-line maker-test-regex/usage -- 提取 Maker 子命令，省略 npm 参数分隔符及后面的选项。
          const action = args!.match(/^(?: --)? ([a-z][a-z-]*(?: [a-z][a-z-]*)*)/)
          if (action) makerExamples.set(action[1]!, location)
          continue
        }
        // eslint-disable-next-line maker-test-regex/usage -- 将文档与帮助中的完整选项名逐项比对。
        const flags = /--[a-z][a-z-]*/g
        const allowed = new Set(help.get(name!)?.match(flags))
        allowed.add('--help')
        for (const [flag] of args!.matchAll(flags))
          if (!allowed.has(flag)) errors.push(location + ' ' + flag)
      }
    }
  }
  assert.deepEqual(errors, [])
  assert.ok(makerExamples.has('image generate'))
  for (const [action, location] of makerExamples)
    assert.equal(
      await Main.run(['maker', 'help', ...action.split(' ')]),
      0,
      location + ' ' + action,
    )
})

/**
 * @need verification: verification-maker-c4-architecture
 */
test('architecture is routed through requirements-trace', async () => {
  assert.deepEqual(manifest.bin, { 'maker-ts': 'src/bootstrap/main.ts' })
  assert.equal(await Main.run(['check:architecture']), 0)
})

/**
 * @need verification: verification-maker-c4-architecture
 */
test('Main 使用同一份登记处理构建、帮助和未知命令', async (t) => {
  const build = t.mock.method(ProjectCommand, 'buildWorkspace', async () => 0)
  const check = t.mock.method(CheckCommand.prototype, 'run', async () => 0)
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
  const assets = JSON.stringify({ prune: { enabled: true } })
  assert.equal(await Main.run(['build', '--assets', assets]), 0)
  assert.deepEqual(build.mock.calls[1]!.arguments, [assets])
  assert.equal(await Main.run(['check', '--json']), 0)
  assert.deepEqual(check.mock.calls[0]!.arguments, [['--json']])
})

/**
 * @need verification: verification-maker-c4-architecture
 */
test('工作台直接检查目标目录，构建失败后停止 Maker 操作', async (t) => {
  const check = t.mock.method(CheckService.prototype, 'check', async () => ({
    files: 1,
    diagnostics: [],
  }))
  t.mock.method(console, 'log', () => {})
  const cli = t.mock.method(CheckCommand.prototype, 'run', async () =>
    assert.fail('工作台重新解析 CLI 参数'),
  )
  const workflow = new MakerWorkflow(
    ProjectCommand,
    () => assert.fail('加载了 Maker'),
    () => false,
  )
  const root = process.cwd()
  assert.deepEqual(await workflow.check(root), { ok: true, code: 0 })
  assert.equal(cli.mock.callCount(), 0)
  const [directory, entry, stages] = check.mock.calls[0]!.arguments
  assert.equal(directory, root)
  assert.ok(entry?.isNone())
  assert.deepEqual(stages, { eslint: false, prettier: false })
  const build = t.mock.method(ProjectCommand, 'build', async () => 1)
  const outcome = await workflow.dispatch(
    {
      bound: false,
      build: true,
      configuration: false,
      workbench: 'preview.start',
      async execute() {
        return assert.fail('编译失败后启动了引擎')
      },
    },
    {
      root,
      payload: {},
      target: '',
      task: Option.None(),
      owner: Option.None(),
      stack: Option.None(),
    },
  )
  assert.equal(build.mock.callCount(), 1)
  assert.equal(outcome.ok, false)
  assert.equal(outcome.code, 1)
})

/**
 * @need verification: verification-maker-c4-architecture
 */
test('JSON 预览的构建日志写入标准错误，构建失败只输出一份 JSON', async (t) => {
  const messages: string[] = []
  const errors: string[] = []
  t.mock.method(console, 'log', (text: string) => messages.push(text))
  t.mock.method(console, 'error', (text: string) => errors.push(text))
  t.mock.method(
    ProjectCommand,
    'build',
    async (_root: string, _receive: unknown, log: (message: string) => void) => {
      log('编译诊断')
      return 1
    },
  )
  assert.equal(await Main.run(['test:visual', '--json']), 1)
  assert.deepEqual(errors, ['编译诊断'])
  assert.equal(messages.length, 1)
  assert.deepEqual(JSON.parse(messages[0]!), {
    ok: false,
    errors: ['项目构建失败，详见标准错误输出'],
  })
})

/**
 * @need verification: verification-maker-c4-architecture
 */
test('图形预览和内存验收使用相同的客户端、单端和用例入口', () => {
  assert.equal(
    RuntimeReport.script('{"entry":"main.lua","entry@client":"client.lua"}', ''),
    'client.lua',
  )
  assert.equal(RuntimeReport.script('{"entry":"main.lua","entry@client":""}', ''), 'main.lua')
  assert.equal(RuntimeReport.script('{}', 'scene/first'), 'test/scene/first.lua')
  assert.throws(() => RuntimeReport.script('{"entry@server":"server.lua"}', ''), {
    message: '验收工程缺少客户端脚本入口',
  })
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
type Outside = typeof import('../../outside.ts')
await import('node:child_process')
import { Adapter } from '../infrastructure/Adapter.ts'
new Adapter()`,
    ],
    ['src/cli/InitCommand.ts', 'export class InitCommand {}'],
    [
      'src/infrastructure/Adapter.ts',
      `interface Port {run(): void}
class Failure extends Error {}
export class Adapter implements Port { run() { throw new Failure() } }`,
    ],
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
        { module: 'node:child_process', resolved: 'node:child_process' },
        { module: '../infrastructure/Adapter.ts', resolved: 'src/infrastructure/Adapter.ts' },
      ],
    },
    { source: 'src/cli/InitCommand.ts', dependencies: [] },
    { source: 'src/infrastructure/Adapter.ts', dependencies: [] },
    { source: 'outside.ts', dependencies: [] },
  ])
  assert.deepEqual([...findings.values()].flat().sort(), [
    'src/cli/preview.ts 直接引用 node:child_process',
    'src/cli/preview.ts:2:1 装配 InitCommand',
    'src/cli/preview.ts:3:14 读取 process.argv',
    'src/cli/preview.ts:4:30 引用 outside.ts',
    'src/cli/preview.ts:7:1 装配 Adapter',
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
  const files: string[] = globSync('src/**/*.ts')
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

/**
 * @need verification: verification-game-install
 */
test('安装检查先于命令模块和 TypeScript 加载器', () => {
  const result = spawnSync(
    process.execPath,
    [
      '--input-type=module',
      '--eval',
      `import { registerHooks } from 'node:module'
       registerHooks({
         resolve(specifier, context, next) {
           if (specifier === 'static-oop-for-aot' || specifier === 'tsx/esm/api')
             throw new Error('提前加载 ' + specifier)
           return next(specifier, context)
         }
       })
       const { Main } = await import('./src/bootstrap/main.ts')
       await Main.start(() => { throw new Error('安装检查已执行') })`,
      'maker-ts',
      'check',
    ],
    { windowsHide: true, encoding: 'utf8' },
  )
  assert.equal(result.status, 1, result.stderr)
  assert.ok(result.stderr.includes('Error: 安装检查已执行'), result.stderr)
})

/**
 * @need verification: verification-maker-workspace-commands
 */
test('首次绑定走同一初始化入口，远端失败时不写绑定', async () => {
  const previous = process.cwd()
  const binding = new Error('绑定请求失败')
  const init = ProjectCommand.initializer(
    () => ({
      ...MakerAdapter.load(),
      async runInit() {
        throw binding
      },
    }),
    () => assert.fail('绑定失败后安装了依赖'),
    () => false,
  )
  process.chdir('test')
  try {
    assert.equal(existsSync('.maker'), false)
    assert.equal(existsSync('maker.json'), false)
    assert.equal(existsSync('.maker-mcp/config.json'), false)
    assert.equal(await init.run(['extra']), 2)
    await assert.rejects(init.run(['--app-id', 'example']), (error) => error === binding)
    await assert.rejects(init.run(['--create', '--name', 'Example']), (error) => error === binding)
    assert.equal(existsSync('maker.json'), false)
  } finally {
    process.chdir(previous)
  }
})
