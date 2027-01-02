import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Board as Merge } from './games/merge/src/board.ts'
import { Board as Snake } from './games/snake/src/board.ts'
import { Board as Blocks } from './games/blocks/src/board.ts'
import { Board as Sudoku } from './games/sudoku/src/board.ts'
import { AuthorWorkspace } from './author-workspace.ts'
import ts from 'typescript'
import { resolve } from 'node:path'
import { existsSync, readFileSync, realpathSync } from 'node:fs'
import manifest from '../package.json' with { type: 'json' }
import { GameCommands } from '../src/workspace/GameCommands.ts'
import { ESLint } from 'eslint'

/**
 * @need verification: verification-ts-game-cases
 * @need verification: ver-lua-types
 * @need verification: verification-check-diagnostics
 * @need verification: verification-build-artifact-agents
 */
for (const name of ['merge', 'snake', 'blocks', 'sudoku']) {
  test(name + ' 的 CLI、锁文件和各 TypeScript 配置只解析当前 SDK', () => {
    const root = resolve('test/games', name)
    const game = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))
    const lock = JSON.parse(readFileSync(resolve(root, 'package-lock.json'), 'utf8'))
    const installed = resolve(root, 'node_modules/maker-ts')
    assert.deepEqual(game.scripts, GameCommands.scripts(), root)
    assert.equal(game.devDependencies['maker-ts'], 'file:../../..', root)
    assert.equal(lock.packages[''].devDependencies['maker-ts'], 'file:../../..', root)
    assert.equal(lock.packages['../../..'].version, manifest.version, root)
    for (const dependency of ['lua-types', '@typescript-to-lua/language-extensions'] as const) {
      const expected = manifest.devDependencies[dependency]
      assert.equal(game.devDependencies[dependency], expected, root)
      assert.equal(lock.packages['node_modules/' + dependency].version, expected, root)
    }
    const rules = 'static-oop-for-aot'
    const version = manifest.dependencies[rules]
    assert.equal(game.devDependencies[rules], version, root)
    assert.equal(lock.packages['node_modules/' + rules].version, version, root)
    assert.equal(
      JSON.parse(readFileSync(resolve(root, 'node_modules', rules, 'package.json'), 'utf8'))
        .version,
      version,
      root,
    )
    assert.deepEqual(
      lock.packages['node_modules/maker-ts'],
      { resolved: '../../..', link: true },
      root,
    )
    assert.equal(realpathSync(installed), realpathSync('.'), installed)
    assert.equal(
      realpathSync(resolve(installed, manifest.bin['maker-ts'])),
      realpathSync(manifest.bin['maker-ts']),
    )
    assert.equal(existsSync(resolve(root, '.maker/sdk')), false, root)
    assert.equal(existsSync(resolve(root, '../node_modules/maker-ts')), false, root)
    assert.equal(
      readFileSync(resolve(root, 'AGENTS.md'), 'utf8'),
      readFileSync('templates/game/AGENTS.md', 'utf8'),
      root,
    )
    for (const path of [
      'tsconfig.json',
      'tsconfig.node.json',
      'test/tsconfig.json',
      '.githooks/tsconfig.json',
    ]) {
      const project = resolve(root, path)
      const config = ts.getParsedCommandLineOfConfigFile(
        project,
        {},
        {
          ...ts.sys,
          onUnRecoverableConfigFileDiagnostic: (d) =>
            assert.fail(ts.flattenDiagnosticMessageText(d.messageText, ' ')),
        },
      )
      assert.ok(config, project)
      if (path === '.githooks/tsconfig.json' || path === 'tsconfig.node.json') {
        assert.ok(config.options.types?.includes('node'), project)
        assert.ok(
          config.raw.include.some((pattern: string) => pattern.endsWith('.githooks/**/*.ts')),
          project,
        )
      }
      assert.equal(config.options.noUnusedLocals, undefined, project)
      assert.equal(config.options.noUnusedParameters, undefined, project)
      assert.ok(config.options.types?.includes('maker-ts'), project)
      assert.deepEqual(
        config.options.types?.filter((type) => type.startsWith('lua-types')),
        ['lua-types/5.4'],
        project,
      )
      for (const [type, entry] of [
        ['lua-types/5.4', 'lua-types/5.4.d.ts'],
        [
          '@typescript-to-lua/language-extensions',
          '@typescript-to-lua/language-extensions/index.d.ts',
        ],
      ] as const) {
        const resolution: ts.ResolvedTypeReferenceDirectiveWithFailedLookupLocations =
          ts.resolveTypeReferenceDirective(type, project, config.options, ts.sys)
        const declaration = resolution.resolvedTypeReferenceDirective
        assert.ok(declaration?.resolvedFileName, project)
        assert.equal(
          realpathSync(declaration.resolvedFileName),
          realpathSync(resolve(root, 'node_modules', entry)),
          project,
        )
      }
      const resolveSdk = (host: ts.ModuleResolutionHost) =>
        ts.resolveTypeReferenceDirective('maker-ts', project, config.options, host)
          .resolvedTypeReferenceDirective
      const sdk = resolveSdk(ts.sys)
      assert.ok(sdk?.resolvedFileName, project)
      assert.equal(sdk.packageId?.version, manifest.version, project)
      assert.equal(realpathSync(sdk.resolvedFileName), realpathSync(manifest.types), project)
      // 在 TypeScript 的文件系统中隐藏当前包，任何其他来源都意味着存在回退。
      const missing = resolveSdk({
        ...ts.sys,
        directoryExists: (path) => resolve(path) !== installed && ts.sys.directoryExists(path),
      })
      assert.equal(missing, undefined, project)
    }
  })
  test(name + ' 的 TS 和 TSX 只报告同一导入中未被引用的名称', async () => {
    const eslint = new ESLint({ cwd: resolve('test/games', name) })
    const [lua] = await eslint.lintText(
      'export class Game { private constructor() {} public static start(): string { return JSON.stringify(math.floor(2.5)) } }',
      { filePath: 'src/main.ts' },
    )
    assert.deepEqual(lua!.messages, [])
    const source = [
      "import type { CheckedException, UncheckedException } from 'static-oop-for-aot'",
      'export interface Port {',
      '  /** @throws {CheckedException} */',
      '  read(): void',
      '}',
    ].join('\n')
    for (const filePath of ['src/main.ts', 'src/screen.tsx']) {
      const [result] = await eslint.lintText(source, { filePath })
      assert.ok(result, filePath)
      assert.deepEqual(
        result.messages.map((m) => [
          m.ruleId,
          m.severity,
          source.slice(m.column - 1, m.endColumn! - 1),
        ]),
        [['@typescript-eslint/no-unused-vars', 2, 'UncheckedException']],
        filePath,
      )
    }
  })
  test(name + ' resolves Maker types in place and contains no independent Lua', () => {
    const root = resolve('test/games', name)
    AuthorWorkspace.assertCompiled(root, false)
    const config = ts.getParsedCommandLineOfConfigFile(
      resolve(root, 'test/tsconfig.json'),
      {},
      {
        ...ts.sys,
        onUnRecoverableConfigFileDiagnostic: (issue) =>
          assert.fail(ts.flattenDiagnosticMessageText(issue.messageText, ' ')),
      },
    )
    assert.ok(config)
    assert.equal(config.options.jsx, ts.JsxEmit.Preserve)
    assert.ok(!config.options.types?.includes('node'))
    assert.ok(!config.options.skipLibCheck)
    const program = ts.createProgram(config.fileNames, config.options)
    for (const file of [
      'src/main.ts',
      'src/screen.tsx',
      'test/verify.ts',
      '_build/types/maker-resources.d.ts',
    ])
      assert.ok(program.getSourceFile(resolve(root, file)), file)
    const nodeConfig = ts.getParsedCommandLineOfConfigFile(
      resolve(root, 'tsconfig.node.json'),
      {},
      {
        ...ts.sys,
        onUnRecoverableConfigFileDiagnostic: (issue) =>
          assert.fail(ts.flattenDiagnosticMessageText(issue.messageText, ' ')),
      },
    )
    assert.ok(nodeConfig)
    const node = ts.createProgram(nodeConfig.fileNames, nodeConfig.options)
    assert.ok(node.getSourceFile(resolve(root, 'test/main.test.ts')))
    const issues = [
      ...config.errors,
      ...ts.getPreEmitDiagnostics(program),
      ...nodeConfig.errors,
      ...ts.getPreEmitDiagnostics(node),
    ]
    assert.deepEqual(
      issues.map((issue) => ts.flattenDiagnosticMessageText(issue.messageText, ' ')),
      [],
    )
  })
}

test('merge only once per move, spawn only on change, win and deadlock', () => {
  const row = [2, 2, 4, 4, ...Array(12).fill(0)]
  const board = new Merge(row)
  board.move(1)
  assert.deepEqual(row.slice(0, 2), [4, 8])
  assert.equal(board.stats(), '得分  12')
  assert.equal(row.filter(Boolean).length, 3)
  const still = [2, 4, ...Array(14).fill(0)]
  new Merge(still).move(1)
  assert.equal(still.filter(Boolean).length, 2)
  const win = new Merge([1024, 1024, ...Array(14).fill(0)])
  win.move(-1)
  assert.equal(win.value(3), 2048)
  assert.ok(win.message().includes('成功'))
  const lost = new Merge([2, 4, 2, 4, 4, 2, 4, 2, 2, 4, 2, 4, 4, 2, 4, 2])
  lost.move(4)
  assert.ok(lost.message().includes('没有空位'))
})
test('snake grows, ignores reversal, pauses and stops at walls or its body', () => {
  const snake = new Snake()
  snake.toggle()
  snake.turn(-1)
  for (let i = 0; i < 3; i++) snake.tick()
  assert.equal(snake.stats(), '长度  5')
  snake.toggle()
  snake.tick()
  assert.equal(snake.color(79), '#e5fa85')
  snake.toggle()
  for (let i = 0; i < 5; i++) snake.tick()
  assert.equal(snake.playing(), false)
  const loop = new Snake([14, 13, 25, 26, 27], 50)
  loop.turn(12)
  loop.tick()
  assert.ok(loop.message().includes('撞'))
  const full = new Snake([142, ...Array.from({ length: 142 }, (_, i) => 141 - i)], 143)
  full.toggle()
  full.tick()
  assert.ok(full.message().includes('成功'))
})
test('blocks rotate, stop at walls, clear rows and end on blocked spawn', () => {
  const field = Array(96).fill(0)
  field.fill(1, 88)
  field[91] = 0
  field[92] = 0
  field[80] = 3
  const blocks = new Blocks(field)
  blocks.toggle()
  blocks.drop()
  assert.equal(blocks.stats(), '消行  1')
  assert.equal(field[88], 3)
  assert.equal(field[91], 2)
  const game = new Blocks()
  game.toggle()
  game.rotate()
  assert.equal(game.color(4), '#64e1e3')
  for (let i = 0; i < 6; i++) game.slide(-1)
  assert.equal(game.color(0), '#64e1e3')
  game.toggle()
  game.drop()
  assert.equal(game.color(0), '#64e1e3')
  const high = Array(96).fill(0)
  high.fill(1, 16, 22)
  const top = new Blocks(high)
  top.toggle()
  top.drop()
  assert.ok(top.message().includes('堆到顶'))
})
test('sudoku protects clues, rejects conflicts, erases and finishes a full solution', () => {
  const board = new Sudoku()
  board.step(1, 0)
  board.enter(6)
  assert.equal(board.value(3), 6)
  board.enter(0)
  assert.equal(board.value(3), 0)
  board.select(0)
  board.enter(0)
  assert.equal(board.value(0), 5)
  board.select(2)
  for (const n of [7, 8, 6]) {
    board.enter(n)
    assert.equal(board.value(2), 0)
  }
  board.enter(4)
  assert.equal(board.value(2), 4)
  board.enter(0)
  assert.equal(board.value(2), 0)
  const answer = '534678912672195348198342567859761423426853791713924856961537284287419635345286179'
  for (let i = 0; i < 81; i++) {
    if (board.value(i) === 0) {
      board.select(i)
      board.enter(Number(answer[i]))
    }
  }
  assert.equal(board.stats(), '剩余  0')
  assert.ok(board.message().includes('成功'))
  board.enter(0)
  assert.equal(board.stats(), '剩余  0')
})
