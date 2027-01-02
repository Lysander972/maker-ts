import { SdkPatches } from '../src/sdk/SdkPatches.ts'
import { DevKit } from '../src/sdk/DevKit.ts'
import lock from '../src/sdk/maker-sdk.lock.json' with { type: 'json' }
import { MakerVendor } from '../src/infrastructure/maker/vendor.ts'
import { existsSync } from 'node:fs'
import { SdkReturn, SdkReturnTypeError } from '../src/sdk/facade/checkSdkReturn.ts'
import { spawnSync } from 'node:child_process'
import { BuildCommand } from '../src/application/BuildCommand.ts'
import { ESLint } from 'eslint'
import { CheckedException, UncheckedException } from 'static-oop-for-aot'
import type { MakerApiEntry } from '../src/sdk/MakerApiFacts.ts'
import { MakerFacts } from '../src/sdk/maker-facts.ts'
import { LuaDeclarationAnalyzer } from '../src/sdk/LuaDeclarationAnalyzer.ts'
import { TypeScriptDeclarationSerializer } from '../src/sdk/TypeScriptDeclarationSerializer.ts'
import ts from 'typescript'
import { join, resolve, basename } from 'node:path'
import { pathToFileURL } from 'node:url'
import { AuthorWorkspace } from './author-workspace.ts'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'
import { ApiReference } from '../src/sdk/ApiReference.ts'
import assert from 'node:assert/strict'
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { test } from 'node:test'
import { SdkArchitecture, SdkSource } from './sdk-architecture.ts'
import { parse, type CallExpression, type FunctionDeclaration } from 'luaparse'

const vendor = MakerVendor.load()
const request = DevKit.load(vendor)
const concurrent = DevKit.load(vendor)
const kit = await request
const sources = [...kit.declarations.keys()].map((file) => '.emmylua/' + file)

/**
 * @need verification: ver-sdk-upstream
 */
test('SDK 原文按锁校验，同一进程的并发与后续调用复用同一份输入', async () => {
  assert.equal(existsSync('workspaces'), false, 'workspaces')
  assert.equal(existsSync('_build/sdk/upstream'), false, '_build/sdk/upstream')
  assert.equal(request, concurrent)
  assert.equal(await DevKit.load(vendor), kit)
  assert.equal(kit.version, lock.sourceVersion)
  assert.equal(kit.archiveHash, lock.archiveHash)
  assert.equal(kit.files.get('.emmylua/Timer.d.lua'), kit.originals.get('Timer.d.lua'))
  assert.ok(kit.files.has('urhox-libs/UI/init.lua'))
  assert.ok(kit.files.has('engine-docs/recipes/ui-widgets.md'))
})

/**
 * @need verification: ver-sdk-upstream
 */
test('SDK 上游缺失或归档内容错误时不读取本地输出', async () => {
  const error = new Error('开发包不可用')
  const missing = { ...vendor, downloadDevKit: () => Promise.reject<Buffer>(error) }
  const rejected = DevKit.load(missing)
  await assert.rejects(rejected, error)
  const next = DevKit.load(missing)
  assert.notEqual(next, rejected)
  await assert.rejects(next, error)
  const corrupt = { ...vendor, downloadDevKit: () => Promise.resolve(Buffer.from('invalid')) }
  await assert.rejects(DevKit.load(corrupt), (cause) => String(cause).includes(lock.sourceVersion))
})

const moduleSource = ts.createSourceFile(
  'maker-facts.ts',
  SdkSource.read('src/sdk/maker-facts.ts'),
  ts.ScriptTarget.Latest,
  true,
)
const chunks = sources.map((source) => 'src/sdk/facts/' + source.slice(9, -6) + '.ts')
const facts = MakerFacts.data
const declaration = await new TypeScriptDeclarationSerializer().serialize(facts)
const dts = 'src/sdk/raw.d.ts'

/**
 * @need verification: ver-sdk-patches
 */
test('补丁与原版 Lua 的每一行差异一一对应', () => {
  const originals = [...kit.originals.keys()]
  const generated = [...kit.declarations.keys()]
  assert.deepEqual(generated, originals)
  const diff = []
  for (const file of originals) {
    const before = kit.originals.get(file)!.split('\n')
    const after = kit.declarations.get(file)!.split('\n')
    assert.equal(after.length, before.length, file)
    for (const [index, line] of before.entries())
      if (line !== after[index])
        diff.push({ file, line: index + 1, before: line, after: after[index] })
  }
  assert.deepEqual(
    diff,
    SdkPatches.registry.toSorted((a, b) =>
      a.file < b.file ? -1 : a.file > b.file ? 1 : a.line - b.line,
    ),
  )
  const patch = SdkPatches.registry[0]!
  const input = new Map([[patch.file, kit.originals.get(patch.file)!]])
  assert.throws(
    () => SdkPatches.apply(input, [patch, patch]),
    (error) => String(error).includes('重复补丁'),
  )
  assert.throws(
    () => SdkPatches.apply(input, [{ ...patch, before: '' }]),
    (error) => String(error).includes('原文失配'),
  )
  assert.throws(
    () => SdkPatches.apply(new Map(), [patch]),
    (error) => String(error).includes('缺少原文'),
  )
})

test('facts are a typed static literal matching the complete SDK and lock', () => {
  assert.deepEqual(
    (moduleSource as ts.SourceFile & { parseDiagnostics: readonly ts.Diagnostic[] })
      .parseDiagnostics,
    [],
  )
  assert.equal(moduleSource.statements.length, chunks.length + 2)
  const entries = []
  for (const [index, path] of chunks.entries()) {
    const text = SdkSource.read(path)
    const ast = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true)
    assert.deepEqual(
      (ast as ts.SourceFile & { parseDiagnostics: readonly ts.Diagnostic[] }).parseDiagnostics,
      [],
    )
    const group = ast.statements[1]
    assert.ok(group && ts.isClassDeclaration(group))
    const field = group.members[1]
    assert.ok(
      field &&
        ts.isPropertyDeclaration(field) &&
        field.initializer &&
        ts.isArrayLiteralExpression(field.initializer),
    )
    entries.push(...field.initializer.elements.map(SdkSource.literal))
    for (const line of kit.declarations
      .get(sources[index]!.slice(9))!
      .split('\n')
      .filter((l) => l.includes('--')))
      assert.ok(text.includes('// ' + line.trimEnd()), path + ' ' + line)
  }
  assert.deepEqual(entries, facts.entries)
  assert.deepEqual(facts, new LuaDeclarationAnalyzer(kit.version).analyze(kit.declarations))
  for (const [path, text] of declaration)
    assert.equal(text, SdkSource.read('src/sdk/' + path), path)
  assert.deepEqual(JSON.parse(SdkSource.read('src/sdk/maker-sdk.lock.json')), {
    sourceVersion: facts.sourceVersion,
    archiveHash: kit.archiveHash,
    declarationHash: facts.declarationHash,
    generatorVersion: JSON.parse(SdkSource.read('package.json')).version,
  })
})

/**
 * @need verification: verification-sdk-init-maker
 */
test('the epoch millisecond clock on the global Time receiver uses the SDK signature', () => {
  const timer = declaration.get('api/Timer.d.ts')!
  assert.ok(timer.includes('const Time: {'))
  assert.ok(timer.includes('GetTimeSinceEpochMs(): number'))
  assert.ok(timer.includes('const time: Time'))
})

/**
 * @need verification: ver-sdk-jsdoc
 */
test('source locations and every declaration, receiver and overload agree with the SDK', (t) => {
  const locations = []
  const expected = []
  const origins = new Map<string, MakerApiEntry[]>()
  function expectSignature(key: string, item: MakerApiEntry) {
    if (!origins.has(key)) origins.set(key, [])
    origins.get(key)!.push(item)
  }
  for (const source of sources) {
    const text = kit.declarations.get(source.slice(9))!
    for (const [i, raw] of text.split('\n').entries()) {
      const line = raw.trim()
      const parts = line.split(' ').filter(Boolean)
      const tag = parts[0]
      const name = parts[1]
      if (!tag || !name) continue
      if (
        !['---@class', '---@alias', '---@field', '---@operator', 'function'].includes(tag) &&
        name !== '='
      )
        continue
      locations.push(source + ':' + (i + 1))
    }
  }
  assert.equal(sources.length, 292)
  assert.equal(locations.length, 14261)
  assert.deepEqual(
    facts.entries.map((e) => e.source + ':' + e.line),
    locations,
  )
  const serializer = new TypeScriptDeclarationSerializer()
  const effective = serializer.effective(facts.entries)
  const classes = new Set(
    effective.filter((item) => item.kind === 'class').map((item) => item.name),
  )
  const globals = new Set(
    effective.filter((item) => item.kind === 'value' && !item.owner).map((item) => item.name),
  )
  for (const item of effective) {
    const { owner, kind, name } = item
    if (kind === 'class' || kind === 'alias') {
      const key = kind + ' ' + name.split('<')[0]
      expected.push(key)
      if (item.declaration.includes(' # const members ')) expected.push('alias Const' + name)
      expectSignature(key, item)
      continue
    }
    if (kind === 'operator') {
      expected.push(owner + ' operator ' + item.declaration)
      continue
    }
    if (owner && !classes.has(owner)) globals.add(owner)
    const key = owner
      ? owner +
        (classes.has(owner) && item.invocation === 'instance' ? ':' : '.') +
        name.replace('?', '')
      : name
    for (const line of item.annotations)
      if (line.startsWith('@overload ')) {
        const overload = kind === 'value' ? key + '()' : key
        expected.push(overload)
        expectSignature(overload, item)
      }
    if (kind !== 'function' || serializer.hasPrimary(item)) expectSignature(key, item)
    if (kind === 'function' ? serializer.hasPrimary(item) : kind !== 'value' || owner)
      expected.push(key)
  }
  expected.push(...globals)
  const blocks = []
  for (const path of declaration.keys()) {
    if (!path.startsWith('api/')) continue
    const mod = ts.createSourceFile(
      path,
      SdkSource.read('src/sdk/' + path),
      ts.ScriptTarget.Latest,
      true,
    )
    assert.deepEqual(
      (mod as ts.SourceFile & { parseDiagnostics: readonly ts.Diagnostic[] }).parseDiagnostics,
      [],
    )
    const namespace = mod.statements[0]
    assert.ok(
      namespace &&
        ts.isModuleDeclaration(namespace) &&
        namespace.body &&
        ts.isModuleBlock(namespace.body),
    )
    assert.equal(namespace.name.text, 'maker/internal')
    assert.equal(namespace.body.statements.some(ts.isImportDeclaration), false, path)
    blocks.push(...namespace.body.statements.map((x) => x.getFullText()))
  }
  const ast = ts.createSourceFile(dts, blocks.join('\n'), ts.ScriptTarget.Latest, true)
  assert.deepEqual(
    (ast as ts.SourceFile & { parseDiagnostics: readonly ts.Diagnostic[] }).parseDiagnostics,
    [],
  )
  function memberName(member: ts.TypeElement): string {
    const name = member.name
    assert.ok(name && (ts.isIdentifier(name) || ts.isStringLiteral(name)))
    return name.text
  }
  const actual: string[] = []
  let documented = 0
  function record(key: string, node: ts.Node) {
    actual.push(key)
    const item = origins.get(key)?.shift()
    if (!item) return
    const body = item.declaration.slice(item.name.length).trim()
    const descriptions = item.documentation.split('\n')
    if (item.kind === 'class')
      descriptions.push(body.startsWith(': ') ? serializer.description(body.slice(2)) : body)
    if (item.kind === 'field') descriptions.push(serializer.description(body))
    const callable = ts.isFunctionDeclaration(node) || ts.isMethodSignature(node)
    const location = item.source + ':' + item.line + ' ' + key
    let index = 0
    for (const annotation of item.annotations) {
      if (annotation.startsWith('@type '))
        descriptions.push(serializer.description(annotation.slice(6)))
      if (annotation.startsWith('@return ')) {
        const result = serializer.description(annotation.slice(8))
        if (result) descriptions.push('@returns', result)
      }
      if (callable && annotation.startsWith('@param ')) {
        const parts = annotation.slice(7).split(' ')
        const raw = parts.shift()!.replace('?', '').replace('...', 'args')
        const name = raw === '_' ? '_' + index : raw
        index++
        const text = serializer.description(parts.join(' '))
        if (text && node.parameters.some((p) => p.name.getText() === name))
          descriptions.push('@param ' + name + ' - ' + text)
      }
    }
    const required = descriptions.map((text) => text.trim()).filter(Boolean)
    if (required.length === 0) return
    const jsdoc = ts.getJSDocCommentsAndTags(node).find(ts.isJSDoc)
    assert.ok(jsdoc, location + ' 缺少原版 JSDoc')
    const parts = [ts.getTextOfJSDocComment(jsdoc.comment)]
    for (const tag of ts.getJSDocTags(node)) {
      const prefix = ts.isJSDocParameterTag(tag)
        ? '@param ' + tag.name.getText()
        : '@' + tag.tagName.text
      parts.push(prefix, ts.getTextOfJSDocComment(tag.comment))
    }
    const content = parts.join(' ').replaceAll('&#64;', '@').replaceAll('*&#47;', '*/')
    for (const line of required) assert.ok(content.includes(line), location + ' 丢失说明 ' + line)
    documented++
  }

  for (const statement of ast.statements) {
    if (ts.isInterfaceDeclaration(statement)) {
      const owner = statement.name!.text
      record('class ' + owner, statement)
      for (const line of statement.getText().split('\n'))
        if (line.trim().startsWith('// @operator '))
          actual.push(owner + ' operator ' + line.trim().slice(13))
      for (const member of statement.members)
        record(
          owner + ':' + (ts.isIndexSignatureDeclaration(member) ? '[string]' : memberName(member)),
          member,
        )
    } else if (ts.isTypeAliasDeclaration(statement))
      record('alias ' + statement.name!.text, statement)
    else if (ts.isFunctionDeclaration(statement)) record(statement.name!.text, statement)
    else {
      assert.ok(ts.isVariableStatement(statement))
      for (const variable of statement.declarationList.declarations) {
        const name = variable.name.getText()
        record(name, statement)
        let binding = variable.type!
        if (ts.isUnionTypeNode(binding)) {
          const signature = binding.types.find(ts.isParenthesizedTypeNode)
          if (signature) binding = signature.type
        }
        const type = ts.isIntersectionTypeNode(binding) ? binding.types.at(-1)! : binding
        if (ts.isTypeLiteralNode(type))
          for (const member of type.members)
            record(
              ts.isCallSignatureDeclaration(member) ? name + '()' : name + '.' + memberName(member),
              member,
            )
      }
    }
  }
  assert.deepEqual(actual.sort(), expected.sort())
  for (const [key, remaining] of origins) assert.equal(remaining.length, 0, key)
  assert.ok(documented > 0)
  t.diagnostic('带原版说明的签名逐项核对通过 ' + documented)
})

/**
 * @need verification: verification-scaffold-complete
 */
test('游戏保留 SDK 原始说明和运算符签名，省去重复 API 手册', async () => {
  assert.ok(SdkSource.read('src/sdk/facts/Achievement.ts').includes('控制宿主原生成就解锁提示。'))
  const types = SdkSource.read('src/sdk/maker-operators.d.ts')
  assert.equal(types, await new ApiReference(facts).operators())
  const ast = ts.createSourceFile('maker-operators.d.ts', types, ts.ScriptTarget.Latest, true)
  const operators = ast.statements[1]
  assert.ok(operators && ts.isInterfaceDeclaration(operators))
  const actual = operators.members.map((m) => {
    assert.ok(ts.isMethodSignature(m))
    return [m.name.getText(), ...m.parameters.map((p) => p.type!.getText()), m.type!.getText()]
      .map((t) => t.replaceAll('SDK.', '').replaceAll(' ', ''))
      .join(':')
  })
  const expected = new TypeScriptDeclarationSerializer()
    .effective(facts.entries)
    .filter((e) => e.kind === 'operator')
    .map((e) =>
      [
        e.name.split('(')[0]!,
        e.owner,
        ...(e.name.includes('(') ? [e.name.split('(')[1]!.slice(0, -1)] : []),
        e.declaration.split(': ')[1],
      ]
        .join(':')
        .replaceAll('integer', 'number'),
    )
  assert.deepEqual(actual, expected)
})

const raw = `declare module 'maker/internal' {
  interface Texture {
    load(id: number): boolean
    load(path: string): boolean
    width: number
  }
  const texture: Texture
}`
const luaTexture = `---@class Texture
---@field load fun(self: Texture,id: number): boolean
---@field load fun(self: Texture,path: string): boolean
---@field width number
---@type Texture
texture = nil`
const sample = (api: string, implementation: string) =>
  SdkArchitecture.sample(api, implementation, luaTexture)
const complete = `import { texture } from 'maker/internal'
import {SdkReturn} from './checkSdkReturn.js'
export function loadId(id: number): boolean { return SdkReturn.check(texture.load(id),'Texture:load .emmylua/Texture.d.lua:2 #1',{kind:'boolean'}) }
export function loadPath(path: string): boolean { return SdkReturn.check(texture.load(path),'Texture:load .emmylua/Texture.d.lua:3 #1',{kind:'boolean'}) }
export function width(): number { return texture.width }
`

/**
 * @need verification: ver-sdk-option-boundary
 */
test('覆盖检查区分重载、同名成员和未导出实现', () => {
  assert.deepEqual(sample(raw, complete).missing, [])
  const incomplete = complete.replace('export function loadPath', 'function loadPath')
  const report = sample(
    raw,
    incomplete + 'export function other() { return {load(path:string){return path}}.load("x") }',
  )
  assert.deepEqual(
    report.missing.map((item) => item.signature),
    ['load(path: string): boolean'],
  )
  assert.equal(report.missing[0]!.output, 'src/sdk/facade/Texture.ts')
  const withoutField = sample(raw, complete.replace('return texture.width', 'return 0'))
  assert.deepEqual(
    withoutField.missing.map((item) => item.name),
    ['Texture.width'],
  )
})

/**
 * @need verification: ver-sdk-option-boundary
 * @need verification: ver-sdk-return-contract
 */
test('按名称选择的联合函数只覆盖经过返回检查的对应分支', () => {
  const api = `declare module 'maker/internal' {
    type Width = (this:void, type:'width')=>number
    type Height = (this:void, type:'height')=>number
    type __union_func__Size = Width | Height
    interface Texture {
      size<K extends Parameters<__union_func__Size>[0],F extends Extract<__union_func__Size,(type:K)=>unknown> = Extract<__union_func__Size,(type:K)=>unknown>>(type:K):ReturnType<F>
    }
    const texture:Texture
  }`
  const lua = `---@class Texture
---@field size __union_func__Size
---@type Texture
texture = nil`
  const code = `import { texture } from 'maker/internal'
  import { SdkReturn } from './checkSdkReturn.js'
  export function width():number{return SdkReturn.check(texture.size('width'),'Texture:size .emmylua/Texture.d.lua:2 #1',{kind:'number'})}`
  const inspect = (src: string) => SdkArchitecture.sample(api, src, lua)
  const one = inspect(code)
  assert.deepEqual(one.issues, [])
  assert.deepEqual(
    one.missing.map((x) => x.name),
    ['Height'],
  )
  const bad = inspect(code.replace("kind:'number'", "kind:'string'"))
  assert.ok(bad.missing.some((x) => x.name === 'Width'))
  assert.ok(bad.issues.some((x) => x.includes('checkSdkReturn')))
  const both = inspect(
    code +
      "\nexport function height():number{return SdkReturn.check(texture.size('height'),'Texture:size .emmylua/Texture.d.lua:2 #1',{kind:'number'})}",
  )
  assert.deepEqual(both.issues, [])
  assert.deepEqual(both.missing, [])
  const repeated = inspect(
    code +
      "\nexport function again():number{return SdkReturn.check(texture.size('width'),'Texture:size .emmylua/Texture.d.lua:2 #1',{kind:'number'})}",
  )
  assert.equal(repeated.redundant.length, 1)
  assert.deepEqual(
    repeated.missing.map((item) => item.name),
    ['Height'],
  )
})

/**
 * @need verification: ver-sdk-return-contract
 */
test('返回值检查拒绝声明范围外的值，保留合法假值，异常不属于受检异常', () => {
  const source = 'Texture:load .emmylua/Texture.d.lua:2 #1'
  const number = { kind: 'number' }
  const bool = { kind: 'boolean' }
  const integer = { kind: 'integer' }
  const nullable = { kind: 'union', alternatives: [bool, { kind: 'nil' }] }
  const enumeration = {
    kind: 'union',
    alternatives: [
      { kind: 'literal', literal: 'on' },
      { kind: 'literal', literal: 'off' },
    ],
  }
  const structure = { kind: 'table', fields: { unit: integer, value: number } }
  const array = { kind: 'array', element: integer }
  const dictionary = { kind: 'table', dictionary: { key: { kind: 'string' }, value: integer } }
  const record = { unit: 1, value: 0.5 }
  for (const [value, range] of [
    [false, bool],
    [0, integer],
    ['', { kind: 'string' }],
    [null, nullable],
    [undefined, nullable],
    ['on', enumeration],
    [record, structure],
    [[0, 1], array],
    [{ a: 2 }, dictionary],
  ] as const)
    assert.equal(SdkReturn.check(value, source, range), value)
  for (const [value, range] of [
    [null, bool],
    [undefined, bool],
    [1, bool],
    [true, number],
    ['false', nullable],
    [1.5, integer],
    ['bad', enumeration],
    [{ unit: 1 }, structure],
    [[1, '2'], array],
    [{ a: '2' }, dictionary],
  ] as const)
    assert.throws(
      () => SdkReturn.check(value, source, range),
      (error: unknown) => {
        assert.ok(error instanceof SdkReturnTypeError)
        assert.ok(error instanceof UncheckedException)
        assert.ok(!(error instanceof CheckedException))
        assert.equal(error.name, 'SdkReturnTypeError')
        assert.ok(error.message.includes(source))
        assert.ok(error.message.includes('预期') && error.message.includes('实际'))
        return true
      },
    )
})

test('返回值检查按每次调用核对真实函数、重载位置与返回值', () => {
  const checked =
    "SdkReturn.check(texture.load(id),'Texture:load .emmylua/Texture.d.lua:2 #1',{kind:'boolean'})"
  const missing = complete.replace(checked, 'texture.load(id)')
  for (const invalid of [
    missing,
    complete.replace("{kind:'boolean'}", "{kind:'any'}"),
    complete.replace('d.lua:2', 'd.lua:3'),
    complete.replace(
      checked,
      "SdkReturn.check(!texture.load(id),'Texture:load .emmylua/Texture.d.lua:2 #1',{kind:'boolean'})",
    ),
    complete.replace(
      "import {SdkReturn} from './checkSdkReturn.js'",
      'class SdkReturn { static check(value:boolean,place:string,range:object){return value} }',
    ),
    complete + 'export function another(){return texture.load(1)}',
    complete.replace(
      'return ' + checked,
      "const x=texture.load(id);SdkReturn.check(x,'Texture:load .emmylua/Texture.d.lua:2 #1',{kind:'boolean'});return x",
    ),
  ]) {
    const result = sample(raw, invalid)
    assert.ok(
      result.issues.some(
        (issue) => issue.includes('Texture.load') && issue.includes('checkSdkReturn'),
      ),
      invalid,
    )
    assert.ok(
      result.missing.some((gap) =>
        gap.requiredChecks?.some(
          (check) => check.location === 'Texture:load .emmylua/Texture.d.lua:2 #1',
        ),
      ),
      invalid,
    )
  }
})

test('返回值检查区分多返回、无返回、明确可空和允许省略参数', () => {
  const api = `declare module 'maker/internal' {
    type LuaMultiReturn<T extends unknown[]> = T & { readonly __tstlMultiReturn:true }
    function read(id?:number): LuaMultiReturn<[boolean,string|undefined,number]>
    function find(): string | undefined
    function stop(): void
    function clear():LuaMultiReturn<[undefined]>
  }`
  const lua = `---@param id? number
---@return boolean
---@return string|nil
---@return number
function read(id) end
---@return string?
function find() end
function stop() end
---@return nil
function clear() end`
  const code = `import {read,find,stop,clear} from 'maker/internal'
    import {SdkReturn} from './checkSdkReturn.js'
    export function run():number{
      stop()
      const [cleared]=clear()
      SdkReturn.check(cleared,'clear .emmylua/Texture.d.lua:9 #1',{kind:'nil'})
      const [ready,label,count]=read()
      SdkReturn.check(label,'read .emmylua/Texture.d.lua:3 #2',{kind:'union',alternatives:[{kind:'string'},{kind:'nil'}]})
      const ok=SdkReturn.check(ready,'read .emmylua/Texture.d.lua:2 #1',{kind:'boolean'})
      const n=SdkReturn.check(count,'read .emmylua/Texture.d.lua:4 #3',{kind:'number'})
      const name=SdkReturn.check(find(),'find .emmylua/Texture.d.lua:6 #1',{kind:'union',alternatives:[{kind:'string'},{kind:'nil'}]})
      return ok&&name!==undefined?n:0
    }`
  const result = SdkArchitecture.sample(api, code, lua)
  assert.deepEqual(result.issues, [])
  assert.deepEqual(
    result.missing.map((item) => item.name),
    [],
  )
  const missing = SdkArchitecture.sample(
    api,
    code.replace(
      "SdkReturn.check(count,'read .emmylua/Texture.d.lua:4 #3',{kind:'number'})",
      'count',
    ),
    lua,
  )
  assert.equal(missing.missing.length, 1)
  assert.ok(missing.issues[0]!.includes('read .emmylua/Texture.d.lua:4 #3'))
})

/**
 * @need verification: ver-sdk-return-contract
 */
test('UncheckedException 子类的抛出与跨层调用不产生受检异常诊断', async () => {
  const eslint = new ESLint({ cwd: resolve('.') })
  const [result] = await eslint.lintText(
    `import {UncheckedException} from 'static-oop-for-aot'
export class InvalidResult extends UncheckedException {}
export class Boundary{
  public static read():number {throw new InvalidResult('invalid')}
  public static run():number{return Boundary.read()}
}`,
    { filePath: resolve('src/sdk/TypeScriptDeclarationSerializer.ts') },
  )
  assert.deepEqual(
    result!.messages.filter((message) => message.ruleId === 'static-oop/checked-exceptions'),
    [],
  )
})

/**
 * @need verification: ver-sdk-option-boundary
 * @need verification: ver-sdk-return-contract
 */
test('SDK 生成声明和手写第二层排除静态 OOP，生成器继续受检', async () => {
  const eslint = new ESLint({ cwd: resolve('.') })
  const outputs = ['facts', 'api', 'ui', 'public'].flatMap((dir) =>
    readdirSync('src/sdk/' + dir).map((name) => dir + '/' + name),
  )
  const facade = readdirSync('src/sdk/facade').map((name) => 'facade/' + name)
  for (const file of [
    ...outputs,
    'maker-facts.ts',
    'raw.d.ts',
    'maker-operators.d.ts',
    ...facade,
  ]) {
    const config = await eslint.calculateConfigForFile(resolve('src/sdk', file))
    assert.ok(config, file)
    const rules: Record<string, [number, ...unknown[]]> = config.rules
    assert.deepEqual(
      Object.keys(rules).filter((name) => name.startsWith('static-oop/') && rules[name]![0] !== 0),
      [],
      file,
    )
    assert.equal(config.rules['@typescript-eslint/no-unused-vars'][0], 2, file)
    if (file.startsWith('facade/')) {
      assert.equal(
        config.rules['@typescript-eslint/no-invalid-void-type'][1].allowAsThisParameter,
        true,
      )
      assert.equal(config.rules['@typescript-eslint/no-confusing-void-expression'][0], 2)
    }
    for (const rule of ['unified-signatures', 'no-invalid-void-type']) {
      const level = config.rules['@typescript-eslint/' + rule]?.[0]
      assert.equal(Boolean(level), file.startsWith('facade/'), file + ' ' + rule)
    }
  }
  for (const file of [
    'TypeScriptDeclarationSerializer.ts',
    'LuaDeclarationAnalyzer.ts',
    'MakerApiFacts.ts',
    'ApiReference.ts',
    'maker-ui.d.ts',
  ]) {
    const config = await eslint.calculateConfigForFile(resolve('src/sdk', file))
    assert.ok(config, file)
    assert.equal(config.rules['@typescript-eslint/unified-signatures'][0], 2, file)
    for (const rule of ['checked-exceptions', 'no-union', 'require-fallback-reason'])
      assert.equal(config.rules['static-oop/' + rule][0], 2, file + ' ' + rule)
  }
})

test('空导出、纯类型引用和直接转发不算手写封装', () => {
  for (const source of [
    'export {}',
    "export type { Texture } from 'maker/internal'",
    "export * from 'maker/internal'",
    "import { texture } from 'maker/internal'; export const other = texture",
  ]) {
    const report = sample(raw, source)
    assert.ok(
      report.missing.some((item) => item.name === 'Texture.load'),
      source,
    )
    assert.ok(report.issues.length > 0, source)
  }
})

test('公开签名检查返回值、嵌套字段、回调及推断出来的原始类型', () => {
  for (const source of [
    "import { texture } from 'maker/internal'; export function get() {return texture}",
    'export interface Result { value: number | undefined }',
    'export function read(fn: (v: number | string) => void): void {}',
    'export interface Result { value?: number }',
    'export type Pair = [boolean, string | undefined]',
    'export function invalid(...args:[name?:string | null]):void {}',
    "import type { Texture } from 'maker/internal'; export class Visible { public constructor(t: Texture) {} }",
    'export type Ref = { nested: { value: null | number } }',
    'export function unsafe(value: any): unknown {return value}',
  ]) {
    assert.ok(sample(raw, source).issues.length > 0, source)
  }
  assert.deepEqual(sample(raw, complete).issues, [])
  assert.deepEqual(
    sample(
      raw,
      "import type {Texture} from 'maker/internal';export class Handle {private constructor(t:Texture) {}} export type Pair = [boolean,string]",
    ).issues,
    [],
  )
})

test('覆盖检查跟踪具名转发和实际调用的内部函数', () => {
  const report = sample(
    raw,
    complete.replace('export function loadId', 'function loadId') +
      'function call(id:number):boolean {return loadId(id)}; export {call as byId}',
  )
  assert.deepEqual(report.missing, [])
  assert.deepEqual(report.issues, [])
})

test('SDK 生成器只管理原始声明，手写目录由 ESM 入口导出', () => {
  assert.deepEqual(
    [...declaration.keys()].filter((path) => !path.startsWith('api/')),
    ['raw.d.ts'],
  )
  const source = SdkSource.read('src/compiler/TypeScriptToLuaCompiler.ts')
  assert.ok(!source.includes('LuaSdk'))
  const expected = [...declaration.keys()].filter((path) => path.startsWith('api/')).sort()
  assert.deepEqual(
    readdirSync('src/sdk/api')
      .map((name) => 'api/' + name)
      .sort(),
    expected,
  )
})

/**
 * @need verification: ver-sdk-option-boundary
 * @need verification: ver-lua-runtime-stack
 */
test('模拟 SDK 的 ESM 导出、相对导入和异步回调随游戏进入 Lua', (t) => {
  const game = AuthorWorkspace.create(t, 'sdk-esm-')
  AuthorWorkspace.configuration(game)
  AuthorWorkspace.sdkConfiguration(game)
  const sdk = resolve(game, '../sdk')
  mkdirSync(join(sdk, 'facade'), { recursive: true })
  mkdirSync(join(game, 'src'))
  writeFileSync(
    join(sdk, 'raw.d.ts'),
    raw.replace(
      'width: number',
      'width:number; ready(fn:(this:void,n:number)=>void):void; copy(source:Omit<Texture,"width">):void',
    ),
  )
  writeFileSync(
    join(sdk, 'facade/checkSdkReturn.ts'),
    SdkSource.read('src/sdk/facade/checkSdkReturn.ts'),
  )
  writeFileSync(join(sdk, 'facade/index.ts'), "export {loadId,listen} from './Texture.js'")
  writeFileSync(
    join(sdk, 'facade/Texture.ts'),
    complete +
      'export function listen(fn:(this:void,n:number)=>void):void{const source:Omit<typeof texture,"width">=texture;texture.copy(source);texture.ready(fn)}',
  )
  writeFileSync(
    join(game, 'src/test.d.ts'),
    "declare module 'maker' { export function loadId(id:number):boolean;export function listen(fn:(this:void,n:number)=>void):void }",
  )
  writeFileSync(
    join(game, 'src/main.ts'),
    "import {listen,loadId} from 'maker';export class Game{static start(){listen(id=>{loadId(id)})}}",
  )
  const compiler = new TypeScriptToLuaCompiler(pathToFileURL(sdk + '/'))
  const result = compiler.compile(join(game, 'tsconfig.json'))
  assert.deepEqual(result.diagnostics, [])
  const output = new Map(result.files.map((f) => [basename(f.path), f.contents]))
  const main = output.get('main.lua')!
  assert.ok(main.includes('__maker_sdk.index'), main)
  assert.ok(!main.includes('_G.texture'))
  const texture = output.get('Texture.lua')!
  assert.ok(texture.includes('_G.texture'), texture)
  assert.ok(texture.includes(':load(id)'), texture)
  assert.ok(texture.includes(':ready(____makerStack.guard(fn))'), texture)
  assert.ok(texture.includes(':copy(source)'), texture)
  assert.ok(output.get('index.lua')!.includes('__maker_sdk.Texture'))
  assert.ok(!output.get('__maker_stack.lua')!.includes('____makerStack.register'))
  assert.ok(!result.sourceMaps.has('scripts/__maker_stack.lua'))
  writeFileSync(
    join(game, 'src/main.ts'),
    "import {texture} from 'maker/internal';import {loadId} from 'maker';export class Game{static start(){loadId(texture.width)}}",
  )
  const rejected = compiler.compile(join(game, 'tsconfig.json'))
  assert.ok(rejected.issues.some((issue) => issue.code === 9010))
  assert.deepEqual(rejected.files, [])
})

/**
 * @need verification: ver-sdk-option-boundary
 * @need verification: ver-sdk-return-contract
 */
test('真实 SDK 保留省略参数、场景对象接收者和 Update 事件数据', async (t) => {
  const game = AuthorWorkspace.create(t, 'sdk-scene-')
  AuthorWorkspace.configuration(game)
  AuthorWorkspace.sdkConfiguration(game)
  mkdirSync(join(game, 'src'))
  writeFileSync(
    join(game, 'src/main.ts'),
    `import {Ray,JSONValue,Spline,ScoreValue,Vector3,Vector2,VectorMath,Color,Quaternion,BoundingBox,Events,CloudValue,Variant,UI,UIElement,Yoga,NanoVG,Viewport,Renderer,Scene,Vector4,Log,LogLevel,Time,Input,Key} from 'maker'
export class Game {
 static start():void {
 const cloud=CloudValue.record({active:CloudValue.flag(false),count:CloudValue.number(0)})
 if(cloud.field('active').flatMap(v=>v.asFlag()).getOr(true)) throw new Error('cloud false')
 if(cloud.field('count').flatMap(v=>v.asNumber()).getOr(1)!==0) throw new Error('cloud zero')
 const base=Vector2.create(3,4)
 const lifted=Vector3.create(base,5)
 const copied=Vector3.create(lifted)
 if(Vector3.construct(1,2,3).z!==3)throw new Error('vector new')
 if(copied.z!==5||Vector3.create().Length()!==0)throw new Error('vector constructors')
 if(VectorMath.Floor(Vector2.create(1.5,2.75)).x!==1)throw new Error('vector floor')
 const ray=Ray.create(Vector3.create(0,0,0),Vector3.create(0,0,1))
 if(ray.direction.z!==1)throw new Error('ray direction')
 const bounds=BoundingBox.create(Vector3.create(-1,-2,-3),lifted)
 if(bounds.max.z!==5||Color.create(1,0,0).a!==1||Quaternion.create().w!==1)throw new Error('math')

 const spline=Spline.create()
 if(Spline.create(spline)===spline)throw new Error('spline copy')
 if(JSONValue.create('typed').GetString()!=='typed')throw new Error('JSON string')
 if(ScoreValue.number(0).read().asNumber().getOr(1)!==0)throw new Error('score zero')
 if(ScoreValue.record({active:CloudValue.flag(false)}).read().field('active').flatMap(v=>v.asFlag()).getOr(true))throw new Error('score record')
 const panel=UIElement.create()
 const button=UI.CreateChild(panel,'Button','button')
 button.SetRepeatRate(4)
 if(button.GetRepeatRate()!==4)throw new Error('button')
 if(Variant.create('no map').GetVariantMap().isSome())throw new Error('Variant.manual GetVariantMap')
 if(Variant.create(false).GetBool()||Variant.create('hello').GetString()!=='hello')throw new Error('variant')
 const layout=Yoga.NodeNew()
 Yoga.NodeStyleSetWidth(layout,48)
 Yoga.NodeCalculateLayout(layout,100,100)
 if(Yoga.NodeStyleGetWidth(layout).value!==48||Yoga.NodeLayoutGetWidth(layout)!==48)throw new Error('layout')
 Yoga.NodeFree(layout)
 if(NanoVG.RGBA(255,0,0,255).r!==1)throw new Error('color')
 const scene=Scene.create()
 let added=-1
 Events.SubscribeToEvent('NodeAdded',(_event,data)=>{added=data.Node.GetID()},scene)
 if(!Events.HasSubscribedToEvent('NodeAdded',scene))throw new Error('subscribe')
 const node=scene.CreateChild('eye')
 Events.UnsubscribeFromEvent('NodeAdded',scene)
 if(Events.HasSubscribedToEvent('NodeAdded',scene)||added!==node.GetID())throw new Error('NodeAdded '+added+' expected '+node.GetID())
 let secondId=-1
 Events.SubscribeToEventFields('NodeAdded',(_event,fields)=>{secondId=fields.Node.GetPtr().GetID()},scene)
 const second=scene.CreateChild('second')
 Events.UnsubscribeFromEvent('NodeAdded',scene)
 if(secondId!==second.GetID())throw new Error('NodeAdded field '+secondId)
 node.SetVar('title',Variant.create('north'))
 if(node.GetVar('title').GetString()!=='north')throw new Error('node var')
 node.SetPosition(Vector3.create(3,4,0))
 if(node.GetPosition().Length()!==5)throw new Error('position')
 node.CreateComponent('Camera').SetFov(45)
 if(node.GetComponent('Camera').GetFov()!==45)throw new Error('camera')
 const zone=node.CreateComponent('Zone')
 zone.SetDepthFogStart(8)
 if(node.GetComponent('Zone').GetDepthFogStart()!==8)throw new Error('zone')
 const viewport=Viewport.create(scene,node.GetComponent('Camera'))
 Renderer.instance.SetViewport(0,viewport)
 if(Renderer.instance.GetViewport(0).GetCamera().GetFov()!==45)throw new Error('viewport')
 if(Vector4.create(1,2,3,4).w!==4)throw new Error('vector')
 if(Input.instance.GetKeyPress(Key.KEY_SPACE)||Time.instance.GetTimeStep()<0) throw new Error('Input.instance')
 let frameTime=-1
 Events.SubscribeToEventFields('BeginFrame',(_event,fields)=>{frameTime=fields.TimeStep.GetFloat()})
 Events.SubscribeToEvent('Update',(event,data)=>{
 if(frameTime<0||data.TimeStep<0)throw new Error('Time.instance')
 Events.UnsubscribeFromEvent(event)
 Log.instance.Write(LogLevel.LOG_INFO,'PASS_sdk_facade')
 })
 }
}`,
  )
  const compiler = new TypeScriptToLuaCompiler()
  const build = new BuildCommand(compiler, game)
  assert.equal(await build.build(), 0)
  AuthorWorkspace.assertCompiled(game, true, compiler)
  const result = spawnSync(
    process.execPath,
    [
      resolve('src/bootstrap/main.ts'),
      'test:runtime',
      '--built',
      '--json',
      '--frames',
      '30',
      '--expect',
      'PASS_sdk_facade',
    ],
    { cwd: game, encoding: 'utf8', windowsHide: true },
  )
  assert.equal(result.status, 0, result.stderr)
  assert.equal(JSON.parse(result.stdout).ok, true)
})

/**
 * @need verification: ver-sdk-option-boundary
 */
test('公开声明保留精确重载、事件参数和手工修正后的返回类型', () => {
  const filename = resolve('test/sdk-public-usage.ts')
  const options: ts.CompilerOptions = {
    strict: true,
    noEmit: true,
    types: [],
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.NodeNext,
    skipLibCheck: true,
  }
  const host = ts.createCompilerHost(options)
  const read = host.readFile
  host.readFile = (path) =>
    resolve(path) === filename
      ? [
          "import {Material,Vector2,Vector3,VectorMath,Score,ScoreValue,Variant,VariantMap,TileMap2D,Coroutine,CloudValue,Events,Model} from 'maker'",
          'const a=Vector2.create(1,2), b=Vector3.create(a,3)',
          'const v:Vector3=VectorMath.Min(b,b)',
          "Score.get_commit().score_set(1,'points',ScoreValue.number(0))",
          'VectorMath.Min(a,b)',
          'VectorMath.Lerp(b,b,a)',
          'const wrong:Vector2=v',
          'declare const map:TileMap2D,model:Model',
          'const tile:[boolean,number,number]=map.PositionToTileIndex(a)',
          'const buffers:boolean=model.SetVertexBuffers([],[],[])',
          'const task:[boolean,CloudValue]=Coroutine.start(()=>{})',
          "const none:boolean=Variant.create('a').GetVariantMap().isNone()",
          "Events.SubscribeToEvent('AppDidEnterBackground',event=>{const key:'AppDidEnterBackground'=event})",
          "Events.SubscribeToEvent('Update',(_event,data)=>{const step:number=data.TimeStep})",
          'map.PositionToTileIndex(a,0,0)',
          "const old:VariantMap=Variant.create('a').GetVariantMap()",
          "Events.SubscribeToEvent('AppDidEnterBackground',(_event:string,data:number)=>{})",
          'const material:Material=Material.create()',
          'const secondMaterial:Material=Material.construct()',
          'Material()',
        ].join('\n')
      : read(path)
  const program = ts.createProgram([resolve('src/sdk/index.d.ts'), filename], options, host)
  const diagnostics = ts.getPreEmitDiagnostics(program)
  assert.deepEqual(
    diagnostics.map((d) => [
      d.file?.fileName === program.getSourceFile(filename)?.fileName,
      d.file?.getLineAndCharacterOfPosition(d.start!).line,
      d.code,
    ]),
    [
      [true, 4, 2769],
      [true, 5, 2769],
      [true, 6, 2322],
      [true, 14, 2554],
      [true, 15, 2322],
      [true, 16, 2345],
      [true, 19, 2348],
    ],
    diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')).join('\n'),
  )
})

/**
 * @need verification: ver-sdk-option-boundary
 * @need verification: ver-sdk-return-contract
 */
test('覆盖检查拒绝重复实现、重复导出、失效成员和重复字段读取', () => {
  const extra = complete.split('\n')[2]!.replace('loadId(', 'loadAgain(')
  for (const code of [
    extra,
    'export function again(){return texture.width}',
    'export {loadId as oldLoad}',
    'export const getters={again:()=>texture.width}',
  ]) {
    const report = sample(raw, complete + code)
    assert.equal(report.redundant.length, 1, report.issues.join('\n'))
  }
  const repeats = sample(
    raw,
    complete + 'export const copy={one:()=>texture.width,two:()=>texture.width}',
  )
  assert.equal(repeats.redundant.length, 2)
  const indexApi = raw.replace('width: number', 'width: number; [key:string]:unknown')
  const indexed = sample(
    indexApi,
    complete +
      'export function one(key:string){return typeof texture[key]}export function two(key:string){return typeof texture[key]}',
  )
  assert.equal(indexed.redundant.length, 1)
  const stale = sample(raw, complete + 'export function obsolete(){return texture.removed()}')
  assert.ok(stale.issues.some((issue) => issue.includes('removed')))
  const broken = sample(raw, complete + extra.replace('lua:2', 'lua:3'))
  assert.ok(broken.missing.some((gap) => gap.name === 'Texture.load'))
  assert.ok(broken.issues.some((issue) => issue.includes('冗余')))
  const reused = sample(raw, complete + 'export function twice(){return loadId(1)&&loadId(2)}')
  assert.deepEqual(reused.issues, [])
})

/**
 * @need verification: ver-sdk-option-boundary
 * @need verification: ver-sdk-return-contract
 */
test('手工修正覆盖原方法，保留同名静态方法和新增重载，只检查生效的返回位置', async () => {
  const original = `---@class Texture
---@field width number
Texture = {}
---@param id integer
---@return boolean
function Texture:load(id) end
function Texture.load() end
---@type Texture
texture = nil`
  const manual = `---@class Texture
---@field load fun(self: Texture,id: integer): integer
---@field load fun(self: Texture,path: string): boolean
---@field height number`
  const sources = new Map([
    ['.emmylua/Texture.d.lua', original],
    ['.emmylua/Texture.manual.d.lua', manual],
  ])
  const entries = [...sources].flatMap(([file, text]) => LuaDeclarationAnalyzer.parse(file, text))
  const serializer = new TypeScriptDeclarationSerializer()
  const generated = await serializer.serialize({
    sourceVersion: 'sample',
    declarationHash: 'sample',
    entries,
  })
  const api = [...generated]
    .filter(([k]) => k.startsWith('api/'))
    .map(([, v]) => v)
    .join('\n')
  assert.equal(api.split('interface Texture {').length - 1, 1)
  assert.ok(!api.includes('load(id: number): boolean'))
  const code =
    complete
      .replace('Texture.d.lua:2', 'Texture.manual.d.lua:2')
      .replace('Texture.d.lua:3', 'Texture.manual.d.lua:3')
      .replace('id: number): boolean', 'id: number): number')
      .replace("kind:'boolean'", "kind:'integer'") +
    "import {Texture} from 'maker/internal';export function reset(){Texture.load()}export function height(){return texture.height}"
  const report = SdkArchitecture.sampleSources(api, code, sources)
  assert.deepEqual(report.issues, [])
  assert.deepEqual(report.missing, [])
  const stale = SdkArchitecture.sampleSources(
    api,
    code.replace('Texture.manual.d.lua:2', 'Texture.d.lua:5'),
    sources,
  )
  assert.deepEqual(
    stale.missing.map((g) => g.name),
    ['Texture.load'],
  )
  assert.deepEqual(
    serializer.effective(entries.toReversed()),
    serializer.effective(entries).toReversed(),
  )
})

/**
 * @need verification: ver-sdk-option-boundary
 * @need verification: ver-sdk-return-contract
 */
test('修正声明的单个 nil 返回槽与无返回值、可空返回、重载严格区分', async () => {
  const sources = new Map([
    [
      '.emmylua/Texture.d.lua',
      `---@class Texture
---@return boolean
function Texture:clear() end
function Texture:stop() end
---@type Texture
texture = nil`,
    ],
    [
      '.emmylua/Texture.manual.d.lua',
      `---@class Texture
---@field clear fun(self: Texture): nil
---@field find fun(self: Texture): string|nil
---@overload fun(id: number): nil
---@param path string
---@return nil
function Texture:reset(path) end`,
    ],
  ])
  const entries = [...sources].flatMap(([file, text]) => LuaDeclarationAnalyzer.parse(file, text))
  const generated = await new TypeScriptDeclarationSerializer().serialize({
    sourceVersion: 'sample',
    declarationHash: 'sample',
    entries,
  })
  const api = [...generated.values()].join('\n')
  assert.equal(api.split('clear(): LuaMultiReturn<[undefined]>').length, 2)
  assert.ok(!api.includes('clear(): boolean'))
  assert.ok(api.includes('stop(): void'))
  assert.ok(api.includes('find(): string | undefined'))
  assert.ok(api.includes('reset(id: number): LuaMultiReturn<[undefined]>'))
  assert.ok(api.includes('reset(path: string): LuaMultiReturn<[undefined]>'))
  const code = `import {texture} from 'maker/internal'
 import {SdkReturn} from './checkSdkReturn.js'
 export function apply():void{
 texture.stop()
 const [cleared]=texture.clear()
 SdkReturn.check(cleared,'Texture:clear .emmylua/Texture.manual.d.lua:2 #1',{kind:'nil'})
 const [byId]=texture.reset(3)
 SdkReturn.check(byId,'Texture:reset .emmylua/Texture.manual.d.lua:4 #1',{kind:'nil'})
 const [byPath]=texture.reset('file')
 SdkReturn.check(byPath,'Texture:reset .emmylua/Texture.manual.d.lua:6 #1',{kind:'nil'})
 SdkReturn.check(texture.find(),'Texture:find .emmylua/Texture.manual.d.lua:3 #1',{kind:'union',alternatives:[{kind:'string'},{kind:'nil'}]})
 }`
  const audit = SdkArchitecture.sampleSources(api, code, sources)
  assert.deepEqual(audit.issues, [])
  assert.deepEqual(audit.missing, [])
  const unwrapped = SdkArchitecture.sampleSources(
    api,
    code.replace('const [cleared]=texture.clear()', 'const cleared=texture.clear()'),
    sources,
  )
  assert.deepEqual(
    unwrapped.missing.map((gap) => gap.name),
    ['Texture.clear'],
  )
  const stale = SdkArchitecture.sampleSources(
    api,
    code.replace('Texture.manual.d.lua:2', 'Texture.d.lua:2'),
    sources,
  )
  assert.deepEqual(
    stale.missing.map((gap) => gap.name),
    ['Texture.clear'],
  )
})

/**
 * @need verification: ver-sdk-jsdoc
 */
test('SDK 文档保留原始说明、字段、参数范围和各个重载的返回语义', async () => {
  const source = `---@class Texture 纹理
---@field width number # 像素宽度
--- 读取纹理
---@param id integer 资源编号
---@param scale? number 缩放比例
---@return boolean # 是否成功
---@overload fun(self: Texture, id: integer): boolean
function Texture:load(id, scale) end`
  const files = await new TypeScriptDeclarationSerializer().serialize({
    ...facts,
    entries: LuaDeclarationAnalyzer.parse('.emmylua/Texture.d.lua', source),
  })
  const text = files.get('api/Texture.d.ts')!
  assert.ok(text.includes('/** 纹理 */\n  interface Texture'))
  assert.ok(text.includes('/** 像素宽度 */\n    width: number'))
  assert.equal(text.split('读取纹理').length, 3)
  assert.equal(text.split('@param id - 资源编号').length, 3)
  assert.equal(text.split('@param scale - 缩放比例').length, 2)
  assert.equal(text.split('@returns 是否成功').length, 3)
  const platform = SdkSource.read('src/sdk/public/platform.d.ts')
  assert.ok(platform.includes('@param steps - 本次增加步数'))
  assert.ok(platform.includes('result.success'))
})

/**
 * @need verification: ver-sdk-jsdoc
 */
test('SDK 静态检查独立检查每个重载、访问器和事件字段的说明正文', () => {
  const file = ts.createSourceFile(
    'public.d.ts',
    `/** 纹理对象。 */
export declare class Texture {
  /** 按资源编号加载。 */
  load(id: number): boolean
  /** @need verification: ver-sdk-jsdoc */
  load(path: string): boolean
  /** 像素宽度。 */
  get width(): number
  set width(value: number)
  private constructor()
}
/** 更新事件。 */
export interface Events {
  /** 每帧触发。 */
  Update: {
    // 帧间隔
    readonly TimeStep: number
  }
}
export declare const cache: Texture`,
    ts.ScriptTarget.Latest,
    true,
  )
  const coverage = SdkArchitecture.documentation([file])
  assert.equal(coverage.total, 9)
  assert.equal(coverage.covered, 5)
  assert.deepEqual(coverage.issues, [
    'public.d.ts:6 load 缺少 JSDoc 说明',
    'public.d.ts:9 width 缺少 JSDoc 说明',
    'public.d.ts:17 TimeStep 缺少 JSDoc 说明',
    'public.d.ts:20 cache 缺少 JSDoc 说明',
  ])
})

/**
 * @need verification: ver-sdk-typed-facade
 */
test('SDK 类型化检查拒绝独立函数、常量和模块内的顶层值', () => {
  const file = ts.createSourceFile(
    'typed.d.ts',
    `export declare class Material {
    static create(): Material
  }
  export declare function Material(): Material
  export declare const cache: Material
  declare module 'maker/ui' {
    export function load(): void
  }`,
    ts.ScriptTarget.Latest,
    true,
  )
  assert.deepEqual(SdkArchitecture.topLevelIssues(file), [
    'typed.d.ts:4 顶层入口必须归入类型 Material',
    'typed.d.ts:5 顶层入口必须归入类型 cache',
    'typed.d.ts:7 顶层入口必须归入类型 load',
  ])
  const implementation = ts.createSourceFile(
    'facade.ts',
    'function localOperation() {}\nconst value = 42\nclass Service { static run() {} }',
    ts.ScriptTarget.Latest,
    true,
  )
  assert.deepEqual(SdkArchitecture.topLevelIssues(implementation), [
    'facade.ts:1 顶层入口必须归入类型 localOperation',
    'facade.ts:2 顶层入口必须归入类型 value',
  ])
})

/**
 * @need verification: ver-sdk-option-boundary
 */
test('SDK 扩展按公开成员登记，不能替代底层覆盖或掩盖编译错误', () => {
  const api =
    complete +
    `
    class Operations {
      private static scale(n: number) { return n * 2 }
      static size() { return Operations.scale(width()) }
      size() { return Operations.size() }
      get value() { return this.size() }
      static readonly unit = 1
    }
    export { Operations as Layout }
  `
  const keys = ['Layout.size', 'Layout#size', 'Layout#get value', 'Layout.unit']
  const check = (source: string, keys: string[]) =>
    SdkArchitecture.sample(raw, source, luaTexture, keys)
  const valid = check(api, keys)
  assert.deepEqual(valid.issues, [])
  assert.deepEqual(valid.extensions, [...keys].sort())
  const invalid = check(api, ['Layout.size', 'Layout.size', 'Operations#size', 'Layout.*'])
  assert.ok(invalid.issues.includes('重复登记的 SDK 扩展 Layout.size'))
  assert.ok(invalid.issues.includes('失效的 SDK 扩展 Operations#size'))
  assert.ok(invalid.issues.includes('失效的 SDK 扩展 Layout.*'))
  for (const key of keys.slice(1))
    assert.ok(
      invalid.issues.some((issue) => issue.startsWith('未登记的 SDK 扩展 ' + key + ' ')),
      key,
    )
  const missing = check(api.replace('return texture.width', 'return 0'), keys)
  assert.deepEqual(
    missing.missing.map((item) => item.name),
    ['Texture.width'],
  )
  const duplicate = check(
    api.replace('return Operations.scale(width())', 'return texture.width'),
    keys,
  )
  assert.equal(duplicate.redundant.length, 1)
  assert.ok(duplicate.issues.includes('失效的 SDK 扩展 Layout.size'))
  const broken = check(api.replace('Operations.scale(width())', 'Operations.unknown()'), keys)
  assert.ok(broken.issues.some((issue) => issue.includes('unknown')))
})

/**
 * UI.lua 从根控件进入树遍历。收集遍历函数内以控件为接收者的独立方法调用，
 * 读取布局、可见性等表达式不属于生命周期回调。
 * @need verification: ver-sdk-option-boundary
 */
function widgetCallbacks(source: string): string[] {
  const roots = new Set<FunctionDeclaration>()
  const scopes: Map<string, FunctionDeclaration>[] = []
  const calls: CallExpression[] = []
  parse(source, {
    luaVersion: '5.3',
    locations: true,
    scope: true,
    onCreateScope() {
      scopes.push(new Map())
    },
    onDestroyScope() {
      scopes.pop()
    },
    onCreateNode(node) {
      if (
        node.type === 'FunctionDeclaration' &&
        node.isLocal &&
        node.identifier?.type === 'Identifier'
      )
        scopes.at(-1)!.set(node.identifier.name, node)
      if (node.type !== 'CallStatement' || node.expression.type !== 'CallExpression') return
      const call = node.expression
      const first = call.arguments[0]
      if (
        call.base.type === 'Identifier' &&
        first?.type === 'Identifier' &&
        first.name === 'root_'
      ) {
        const name = call.base.name
        const fn = scopes.findLast((scope) => scope.has(name))?.get(name)
        if (fn) roots.add(fn)
      }
      if (call.base.type === 'MemberExpression' && call.base.indexer === ':') calls.push(call)
    },
  })
  const methods = new Set<string>()
  for (const fn of roots) {
    const widget = fn.parameters[0]
    assert.ok(widget?.type === 'Identifier')
    for (const call of calls) {
      if (call.loc!.start.line < fn.loc!.start.line || call.loc!.end.line > fn.loc!.end.line)
        continue
      if (
        call.base.type === 'MemberExpression' &&
        call.base.base.type === 'Identifier' &&
        call.base.base.name === widget.name
      )
        methods.add('UI.Set' + call.base.identifier.name + 'Callback')
    }
  }
  assert.ok(methods.size > 0, '未识别到 UI 根控件的逐帧调用')
  return [...methods].sort()
}

/**
 * @need verification: ver-sdk-option-boundary
 */
test('控件树按实际作用域识别新增回调，区分同名局部函数与普通取值', () => {
  assert.deepEqual(
    widgetCallbacks(`
    function first()
      local function visit(item) item:Draw(context) end
      visit(other)
    end
    function second()
      local function visit(item)
        if item:IsVisible() then item:Animate(dt) end
      end
      visit(root_)
    end
  `),
    ['UI.SetAnimateCallback'],
  )
})

/**
 * @need verification: ver-sdk-option-boundary
 */
test('SDK 公开入口只导出手写 ESM，所有平台签名都有实现', (t) => {
  const report = SdkArchitecture.inspect(facts.entries, kit.declarations)
  for (const [name, docs] of Object.entries(report.documentation)) {
    t.diagnostic(name + ' JSDoc ' + docs.covered + ' / ' + docs.total)
  }
  const file = '_build/sdk/coverage.json'
  t.diagnostic('SDK coverage ' + JSON.stringify(report, null, 2))
  t.diagnostic('已核对 SDK 扩展 ' + report.extensions.length)
  const hooks = widgetCallbacks(kit.files.get('urhox-libs/UI/Core/UI.lua')!)
  for (const hook of hooks)
    assert.ok(report.extensions.includes(hook), '控件树缺少公开回调 ' + hook)
  const summary = [
    'SDK 覆盖 ' +
      report.covered +
      ' / ' +
      report.total +
      '，缺失 ' +
      report.missing.length +
      '，冗余 ' +
      report.redundant.length +
      '，详见 ' +
      file,
    ...report.issues.slice(0, 10),
    ...report.missing
      .slice(0, 5)
      .map((item) => item.source + ' ' + item.name + ' ' + item.signature + ' → ' + item.output),
  ].join('\n')
  assert.ok(
    report.total > 0 &&
      report.missing.length === 0 &&
      report.redundant.length === 0 &&
      report.issues.length === 0,
    summary,
  )
})
