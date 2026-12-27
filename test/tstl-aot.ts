import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'
import luaparse from 'luaparse'
import ts from 'typescript'
import { LuaLibFeature as Feature, LuaTarget, Transpiler } from 'typescript-to-lua'
import { readLuaLibFeature } from 'typescript-to-lua/dist/LuaLib.js'
import { AuthorProject } from '../src/compiler/AuthorProject.ts'
import { LuaProject } from '../src/compiler/LuaProject.ts'
import { StaticResources } from '../src/compiler/StaticResources.ts'
import {
  TypeScriptToLuaCompiler,
  type LuaOutputFile,
} from '../src/compiler/TypeScriptToLuaCompiler.ts'
import { AuthorWorkspace } from './author-workspace.ts'
import { tstlCases } from './tstl-cases.ts'

// 共享库单列。游戏模块按语法节点统计注释和原型方法赋值，其余字节含空白和换行。
function luaBytes(files: readonly LuaOutputFile[]) {
  let total = 0
  let library = 0
  let comments = 0
  let copies = 0
  for (const { path, contents } of files) {
    const bytes = Buffer.byteLength(contents)
    total += bytes
    if (basename(path) === 'lualib_bundle.lua') {
      library += bytes
      continue
    }
    const tree = luaparse.parse(contents, { luaVersion: '5.3', locations: true, comments: true })
    for (const comment of tree.comments!) comments += Buffer.byteLength(comment.raw)
    const lines = contents.split('\n')
    for (const node of tree.body) {
      if (node.type !== 'AssignmentStatement') continue
      const left = node.variables[0]
      const right = node.init[0]
      if (
        left?.type === 'MemberExpression' &&
        right?.type === 'MemberExpression' &&
        left.base.type === 'MemberExpression' &&
        left.base.identifier.name === 'prototype' &&
        right.base.type === 'MemberExpression' &&
        right.base.identifier.name === 'prototype' &&
        left.identifier.name === right.identifier.name
      ) {
        const { start, end } = node.loc!
        assert.equal(start.line, end.line, path)
        copies += Buffer.byteLength(lines[start.line - 1]!.slice(start.column, end.column))
      }
    }
  }
  return { total, library, comments, copies, other: total - library - comments - copies }
}

/**
 * @need verification: verification-tstl-aot
 */
test('生成的 TS 程序在 Node、原版 TSTL 和 Maker 优化后逐项一致', async (t) => {
  const cwd = AuthorWorkspace.create(t, 'tstl-aot-')
  const cli = (...args: string[]) =>
    execFileSync(process.execPath, [resolve('bin/maker-ts.ts'), ...args], {
      cwd,
      windowsHide: true,
      encoding: 'utf8',
      stdio: 'pipe',
    })
  cli('init')
  const cases = [...tstlCases()]
  const ids = new Set(cases.map((sample) => sample.id))
  assert.equal(ids.size, cases.length)
  assert.equal(new Set(cases.map((sample) => sample.source)).size, cases.length)
  const counts = Object.groupBy(cases, (sample) => sample.id.split('_')[0]!)
  assert.deepEqual(
    Object.fromEntries(Object.entries(counts).map(([name, items]) => [name, items!.length])),
    {
      dispatch: 180,
      array: 112,
      splice: 96,
      collection: 80,
      callback: 48,
    },
  )
  const src = join(cwd, 'src')
  const marker = 'PASS_tstl_' + cases.length
  const groups: string[] = []
  // 每组单独导入，避免把所有模块绑定塞进同一个 Lua 函数的局部变量表。
  for (let i = 0; i < cases.length; i += 24) {
    const imports: string[] = []
    const checks: string[] = []
    const group = 'group' + groups.length
    for (const { id, source } of cases.slice(i, i + 24)) {
      const file = join(src, id + '.ts')
      writeFileSync(file, source)
      const { run } = await import(pathToFileURL(file).href)
      const expected: string = run()
      assert.equal(typeof expected, 'string', id)
      imports.push(`import { run as ${id} } from './${id}.js'`)
      checks.push(`check('${id}', ${id}(), ${JSON.stringify(expected)})`)
    }
    writeFileSync(
      join(src, group + '.ts'),
      `${imports.join('\n')}
function check(id: string, actual: string, expected: string): void {
  if (actual !== expected) throw new Error(id + ': ' + actual + ' != ' + expected)
}
export function verify(): void {
  ${checks.join('\n  ')}
}`,
    )
    groups.push(group)
  }
  writeFileSync(
    join(src, 'main.ts'),
    `import { log, LOG_INFO } from 'maker'
${groups.map((name) => `import { verify as ${name} } from './${name}.js'`).join('\n')}
export class Game {
  static start(): void {
    ${groups.map((name) => name + '()').join('\n    ')}
    log.Write(LOG_INFO, '${marker}')
  }
}`,
  )
  const project = new AuthorProject(join(cwd, 'tsconfig.json'))
  const resources = new StaticResources(project)
  const compiler = new TypeScriptToLuaCompiler()
  const compilation = compiler.prepare(project, resources)
  assert.deepEqual(
    compilation.errors.map((d) => d.messageText),
    [],
  )
  const { program, scripts, host } = compilation
  // 两组共用同一 Program 和 Maker 入口、模块解析。对照组保留原版派发、打印器和共享运行库。
  const stock: LuaOutputFile[] = []
  const baseline = new Transpiler().emit({
    program,
    sourceFiles: scripts,
    plugins: [new LuaProject(project, resources, host)],
    writeFile(path, contents) {
      if (path.endsWith('.lua')) stock.push({ path, contents })
    },
  })
  assert.deepEqual(
    baseline.diagnostics.map((d) => d.messageText),
    [],
  )
  const optimized = compiler.emit(compilation, project, resources)
  assert.deepEqual(optimized.diagnostics, [])
  assert.deepEqual(optimized.files.map((f) => f.path).sort(), stock.map((f) => f.path).sort())
  mkdirSync(project.scripts, { recursive: true })
  const variants: readonly [string, readonly LuaOutputFile[]][] = [
    ['TSTL', stock],
    ['Maker', optimized.files],
  ]
  const features = [
    Feature.ClassExtends,
    Feature.InstanceOf,
    Feature.Error,
    Feature.ArrayReduce,
    Feature.ArrayReduceRight,
    Feature.Unpack,
    Feature.SparseArraySpread,
    Feature.ArrayPushArray,
    Feature.ArrayUnshift,
    Feature.ArrayConcat,
    Feature.ArraySplice,
    Feature.ParseInt,
    Feature.StringReplace,
    Feature.StringSplit,
    Feature.Map,
    Feature.Set,
  ]
  for (const [name, files] of variants) {
    const library = files.find((file) => basename(file.path) === 'lualib_bundle.lua')!.contents
    for (const feature of features) {
      const original = readLuaLibFeature(feature, LuaTarget.Lua54, ts.sys)
      // 归约函数只在声明前增加签名，函数体逐字保留。
      if (feature === Feature.ArrayReduce || feature === Feature.ArrayReduceRight) {
        assert.equal(
          library.includes('---@generic T\n---@param ... T\n---@return T\n' + original),
          name === 'Maker',
          name + ' ' + feature,
        )
        assert.ok(library.includes(original))
      } else assert.equal(library.includes(original), name === 'TSTL', name + ' ' + feature)
    }
    assert.equal(library.includes('____ancestors[target] = bases'), name === 'Maker')
    assert.equal(library.includes('table.move(items, 1, count, len + 1, self)'), name === 'Maker')
    try {
      for (const { path, contents } of files) writeFileSync(path, contents)
      const report = JSON.parse(
        cli('verify', '--built', '--json', '--frames', '120', '--expect', marker),
      )
      assert.equal(report.ok, true)
      assert.deepEqual(report.missingMarkers, [])
      const bytes = luaBytes(files)
      assert.equal(bytes.copies > 0, name === 'Maker')
      t.diagnostic(
        `${name} 在 Maker Runtime ${report.runtimeVersion} 通过 ${cases.length} 项，Lua 字节数 ${JSON.stringify(bytes)}`,
      )
    } finally {
      for (const { path, contents } of files) {
        assert.equal(readFileSync(path, 'utf8'), contents)
        rmSync(path)
      }
    }
  }
})
