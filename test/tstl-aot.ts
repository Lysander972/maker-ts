import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'
import luaparse from 'luaparse'
import ts from 'typescript'
import { LuaAnnotations } from '../src/compiler/LuaAnnotations.ts'
import { LuaDirectCalls } from '../src/compiler/LuaDirectCalls.ts'
import { LuaDispatch } from '../src/compiler/LuaDispatch.ts'
import { LuaRuntime } from '../src/compiler/LuaRuntime.ts'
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

function verifyDispatch(file: string, direct: string[], dynamic: string[]) {
  if (file.startsWith('receiver_')) {
    const mode = file.split('_')[1]
    assert.deepEqual(direct, mode === 'direct' ? ['read'] : [], file)
    const lookup = mode === 'factory' || mode === 'map'
    assert.equal(dynamic.filter((key) => key === 'read').length, lookup ? 1 : 0, file)
  }
  if (file.startsWith('types_recursive_')) {
    const levels = Number(file.split('_')[2])
    for (const key of ['read', 'score']) {
      assert.equal(direct.includes(key), false, file)
      assert.equal(dynamic.filter((name) => name === key).length, levels, file)
    }
  }
  if (file.startsWith('wide_')) {
    const width = Number(file.split('_')[1])
    assert.equal(direct.filter((key) => key === 'm' + (width - 1)).length, 2, file)
    assert.equal(direct.length === width + 1, width < 200, file)
    assert.equal(direct.length + dynamic.length, width + 1, file)
  }
}

// 共享库单列。游戏模块按语法节点统计注释和原型方法赋值，其余字节含空白和换行。
function luaBytes(files: readonly LuaOutputFile[], optimized: boolean) {
  let total = 0
  let library = 0
  let comments = 0
  let copies = 0
  let assignments = 0
  let directCalls = 0
  let methodCalls = 0
  let typeTests = 0
  let constantRanges = 0
  const callsByFamily = new Map<string, { direct: number; dynamic: number }>()
  for (const { path, contents } of files) {
    const bytes = Buffer.byteLength(contents)
    total += bytes
    if (basename(path) === 'lualib_bundle.lua') {
      library += bytes
      continue
    }
    const file = basename(path)
    const direct: string[] = []
    const dynamic: string[] = []
    const tree = luaparse.parse(contents, {
      luaVersion: '5.3',
      locations: true,
      comments: true,
      onCreateNode(node: luaparse.Node) {
        if (node.type !== 'CallExpression') return
        if (node.base.type === 'MemberExpression' && node.base.indexer === ':') {
          methodCalls++
          dynamic.push(node.base.identifier.name)
        }
        if (node.base.type !== 'Identifier') return
        if (node.base.name.startsWith('____direct_')) {
          directCalls++
          const key = node.base.name.slice('____direct_'.length)
          direct.push(key.slice(0, key.lastIndexOf('_')))
        }
        if (node.base.name === '__TS__InstanceOf') {
          typeTests++
          if (node.arguments.length === 4) constantRanges++
        }
      },
    })
    if (optimized) verifyDispatch(file, direct, dynamic)
    if (direct.length || dynamic.length) {
      const family = file.includes('_') ? file.replace('types_', '').split('_')[0]! : 'harness'
      if (!callsByFamily.has(family)) callsByFamily.set(family, { direct: 0, dynamic: 0 })
      const calls = callsByFamily.get(family)!
      calls.direct += direct.length
      calls.dynamic += dynamic.length
    }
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
        assignments++
        assert.equal(start.line, end.line, path)
        copies += Buffer.byteLength(lines[start.line - 1]!.slice(start.column, end.column))
      }
    }
  }
  return {
    total,
    library,
    comments,
    copies,
    assignments,
    directCalls,
    methodCalls,
    typeTests,
    constantRanges,
    callsByFamily: Object.fromEntries(callsByFamily),
    other: total - library - comments - copies,
  }
}

/**
 * @need verification: verification-tstl-aot
 * @need verification: verification-static-dispatch-optimization
 * @need verification: verification-aot-class-calls
 */
test('生成的 TS 程序在 Node、原版 TSTL 和 Maker 优化后逐项一致', async (t) => {
  const cwd = AuthorWorkspace.create(t, 'tstl-aot-')
  const cli = (...args: string[]) =>
    execFileSync(process.execPath, [resolve('src/bootstrap/main.ts'), ...args], {
      cwd,
      windowsHide: true,
      encoding: 'utf8',
      stdio: 'pipe',
    })
  AuthorWorkspace.scaffold(cwd)
  const cases = [...tstlCases()].filter((sample) => !sample.writableView)
  const ids = new Set(cases.map((sample) => sample.id))
  assert.equal(ids.size, cases.length)
  assert.equal(new Set(cases.map((sample) => sample.source)).size, cases.length)
  const counts = Object.groupBy(cases, (sample) => sample.id.split('_')[0]!)
  assert.deepEqual(
    Object.fromEntries(Object.entries(counts).map(([name, items]) => [name, items!.length])),
    {
      dispatch: 180,
      failure: 128,
      calls: 48,
      tree: 27,
      indirect: 12,
      forward: 90,
      recursive: 81,
      capture: 36,
      self: 54,
      field: 24,
      wide: 6,
      array: 112,
      splice: 96,
      collection: 80,
      callback: 48,
      receiver: 24,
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
    for (const { id, source, dependency } of cases.slice(i, i + 24)) {
      if (dependency) writeFileSync(join(src, 'types_' + id + '.ts'), dependency)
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
import { log, LOG_INFO } from 'maker'
function check(id: string, actual: string, expected: string): void {
  if (actual !== expected) {
    log.Write(LOG_INFO, 'FAIL_' + id + ' actual=' + actual + ' expected=' + expected)
    throw new Error(id + ': ' + actual + ' != ' + expected)
  }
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
  const resources = StaticResources.create(project)
  const compiler = new TypeScriptToLuaCompiler()
  const compilation = compiler.prepare(project, resources)
  assert.deepEqual(
    compilation.errors.map((d) => d.messageText),
    [],
  )
  const { program, scripts, host } = compilation
  // 对照组保留每个派生类的赋值，不绑定调用点、不写入类树编号，共用本次运行库插件。
  const checker = program.getTypeChecker()
  function reference(plugins: import('typescript-to-lua').Plugin[]) {
    const files: LuaOutputFile[] = []
    const baseline = new Transpiler().emit({
      program,
      sourceFiles: scripts,
      plugins,
      writeFile(path, contents) {
        if (path.endsWith('.lua')) files.push({ path, contents })
      },
    })
    assert.deepEqual(
      baseline.diagnostics.map((d) => d.messageText),
      [],
    )
    return files
  }
  const stock = reference([new LuaProject(project, resources, host)])
  const previous = reference([
    new LuaAnnotations(checker),
    new LuaDispatch(checker, []),
    new LuaProject(project, resources, host),
    new LuaRuntime(project.scripts),
  ])
  const annotations = new LuaAnnotations(checker)
  const dispatch = new LuaDispatch(checker, scripts)
  const directCalls = new LuaDirectCalls(checker, scripts, dispatch.ranges, annotations.directCalls)
  const modules = new LuaProject(project, resources, host)
  const runtime = new LuaRuntime(project.scripts)
  const optimized = reference([
    { beforeTransform: directCalls.beforeTransform, visitors: directCalls.visitors },
    { printer: annotations.printer, visitors: annotations.visitors },
    { visitors: dispatch.visitors },
    { moduleResolution: modules.moduleResolution, visitors: modules.visitors },
    { beforeEmit: runtime.beforeEmit },
  ])
  const calls = optimized.filter((file) => basename(file.path).startsWith('calls_'))
  assert.equal(calls.length, 48)
  for (const { path, contents } of calls) {
    assert.ok(contents.includes('____direct_calc_'), path)
    assert.ok(contents.includes('____direct_score_'), path)
    assert.ok(contents.includes('(item, n)'), path)
    assert.ok(contents.includes('item:calc(n)'), path)
    assert.ok(contents.includes('kind:score(n)'), path)
    assert.ok(contents.includes('other:calc(4)'), path)
  }
  const indirect = optimized.filter((file) => basename(file.path).startsWith('indirect_'))
  assert.equal(indirect.length, counts.indirect!.length)
  for (const { path, contents } of indirect) {
    const local = basename(path).startsWith('indirect_closure_')
    assert.equal(contents.includes('____direct_calc_'), local, path)
  }
  const forwarded = optimized.filter((file) => basename(file.path).startsWith('forward_'))
  assert.equal(forwarded.length, counts.forward!.length)
  for (const { path, contents } of forwarded) {
    assert.ok(contents.includes('item:read(n)'), path)
    assert.ok(contents.includes('cls:score(n)'), path)
    assert.ok(contents.includes('first:read(1)'), path)
  }
  const recursive = optimized.filter((file) => basename(file.path).startsWith('types_recursive_'))
  assert.equal(recursive.length, counts.recursive!.length)
  // 逐层结构断言与宽类预算检查共用 luaBytes 解析出的调用节点。
  const captures = optimized.filter((file) => basename(file.path).startsWith('capture_'))
  assert.equal(captures.length, counts.capture!.length)
  for (const { path, contents } of captures) {
    assert.ok(contents.includes('____direct_read_'), path)
    assert.ok(contents.includes('____direct_score_'), path)
    assert.ok(contents.includes('item:read(n)'), path)
    assert.ok(contents.includes('cls:score(n)'), path)
  }
  const self = optimized.filter((file) => basename(file.path).startsWith('self_'))
  assert.equal(self.length, counts.self!.length)
  for (const { path, contents } of self) {
    const mode = basename(path).split('_')[2]!
    assert.equal(
      contents.includes('self:read(n)'),
      !['closed', 'static'].includes(mode),
      path + '\\n' + contents,
    )
    assert.equal(
      contents.includes('self:score(n)'),
      ['static', 'export', 'borrow', 'staticBorrow'].includes(mode),
      path + '\\n' + contents,
    )
  }
  const fields = optimized.filter((file) => basename(file.path).startsWith('field_'))
  assert.equal(fields.length, counts.field!.length)
  for (const { path, contents } of fields) {
    assert.ok(contents.includes('____direct_read_'), path)
    assert.ok(!contents.includes('item:read()'), path)
    assert.ok(!contents.includes('____direct_callback_'), path)
  }
  const wide = optimized.filter((file) => basename(file.path).startsWith('wide_'))
  assert.equal(wide.length, counts.wide!.length)
  assert.deepEqual(optimized.map((f) => f.path).sort(), stock.map((f) => f.path).sort())
  mkdirSync(project.scripts, { recursive: true })
  const variants: readonly [string, readonly LuaOutputFile[]][] = [
    ['TSTL', stock],
    ['Maker-unbound', previous],
    ['Maker', optimized],
  ]
  const features = [
    Feature.Class,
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
  const measurements = new Map<string, ReturnType<typeof luaBytes>>()
  for (const [name, files] of variants) {
    const library = files.find((file) => basename(file.path) === 'lualib_bundle.lua')!.contents
    for (const feature of features) {
      const original = readLuaLibFeature(feature, LuaTarget.Lua54, ts.sys)
      // 归约函数只在声明前增加签名，函数体逐字保留。
      if (feature === Feature.ArrayReduce || feature === Feature.ArrayReduceRight) {
        assert.equal(
          library.includes('---@generic T\n---@param ... T\n---@return T\n' + original),
          name !== 'TSTL',
          name + ' ' + feature,
        )
        assert.ok(library.includes(original))
      } else assert.equal(library.includes(original), name === 'TSTL', name + ' ' + feature)
    }
    assert.equal(library.includes('____ranges[c] = (last << 32) | first'), name !== 'TSTL')
    assert.ok(!library.includes('____ancestors'))
    assert.equal(library.includes('table.move(items, 1, count, len + 1, self)'), name !== 'TSTL')
    try {
      for (const { path, contents } of files) {
        mkdirSync(dirname(path), { recursive: true })
        writeFileSync(path, contents)
      }
      const report = JSON.parse(
        cli('verify', '--built', '--json', '--frames', '120', '--expect', marker),
      )
      assert.equal(report.ok, true)
      assert.deepEqual(report.missingMarkers, [])
      const bytes = luaBytes(files, name === 'Maker')
      measurements.set(name, bytes)
      assert.equal(bytes.copies > 0, name !== 'TSTL')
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
  const before = measurements.get('Maker-unbound')!
  const after = measurements.get('Maker')!
  assert.ok(after.assignments < before.assignments)
  assert.ok(after.total < before.total)
  assert.equal(after.library, before.library)
  assert.equal(before.directCalls, 0)
  assert.equal(before.constantRanges, 0)
  assert.ok(after.directCalls >= 48 * 3)
  assert.equal(after.directCalls, before.methodCalls - after.methodCalls)
  assert.equal(after.typeTests, before.typeTests)
  assert.ok(after.constantRanges > 0)
})
