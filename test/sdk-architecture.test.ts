import { checkSdkReturn, SdkReturnTypeError } from '../src/sdk/facade/checkSdkReturn.ts'
import { spawnSync } from 'node:child_process'
import { BuildCommand } from '../src/cli/BuildCommand.ts'
import { ESLint } from 'eslint'
import { CheckedException } from 'static-oop-for-aot'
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

const root = 'workspaces/maker-empty-sdk'
const sources = readdirSync(join(root, '.emmylua'), { recursive: true, encoding: 'utf8' })
  .filter((p) => p.endsWith('.d.lua'))
  .map((p) => '.emmylua/' + p.replaceAll('\\', '/'))
  .sort()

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
    for (const line of SdkSource.read(join(root, sources[index]!))
      .split('\n')
      .filter((l) => l.includes('--')))
      assert.ok(text.includes('// ' + line.trimEnd()), path + ' ' + line)
  }
  assert.deepEqual(entries, facts.entries)
  assert.deepEqual(facts, new LuaDeclarationAnalyzer().analyze())
  for (const [path, text] of declaration)
    assert.equal(text, SdkSource.read('src/sdk/' + path), path)
  assert.deepEqual(JSON.parse(SdkSource.read('src/sdk/maker-sdk.lock.json')), {
    sourceVersion: facts.sourceVersion,
    declarationHash: facts.declarationHash,
    generatorVersion: JSON.parse(SdkSource.read('package.json')).version,
  })
})

/**
 * @need verification: verification-sdk-init-maker
 */
test('the epoch millisecond clock on the global Time receiver uses the SDK signature', () => {
  const timer = declaration.get('api/Timer.d.ts')!
  assert.ok(timer.includes("const Time: Pick<Time, 'GetTimeSinceEpochMs'>"))
  assert.ok(timer.includes('GetTimeSinceEpochMs(): number'))
  assert.ok(timer.includes('const time: Time'))
})

test('source locations and every declaration, receiver and overload agree with the SDK', () => {
  const locations = []
  const expected = []
  const globals = new Set()
  const classes = new Set()
  const methods = []
  for (const source of sources) {
    const text = SdkSource.read(join(root, source))
    let owner = ''
    let overloads = 0
    for (const [i, raw] of text.split('\n').entries()) {
      const line = raw.trim()
      if (line.startsWith('---@overload ')) overloads++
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
      if (tag === '---@class') {
        owner = name
        classes.add(owner)
        expected.push('class ' + name)
      } else if (tag === '---@alias') expected.push('alias ' + name.split('<')[0])
      else if (tag === '---@field') expected.push(owner + ':' + name.replace('?', ''))
      else if (tag === '---@operator') expected.push(owner + ' operator ' + line.slice(13))
      else if (tag === 'function') {
        const path = name.split('(')[0]!
        for (let count = 0; count <= overloads; count++) methods.push(path)
        overloads = 0
      } else {
        if (tag.includes('.')) expected.push(tag)
        else globals.add(tag)
        for (let count = 0; count < overloads; count++) expected.push(tag + '()')
        overloads = 0
      }
    }
  }
  assert.equal(sources.length, 292)
  assert.equal(locations.length, 14261)
  assert.deepEqual(
    facts.entries.map((e) => e.source + ':' + e.line),
    locations,
  )
  for (const path of methods) {
    const [receiver, member] = path.split(':')
    if (path.includes('.')) globals.add(path.split('.')[0])
    expected.push(member && !classes.has(receiver) ? receiver + '.' + member : path)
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
  const actual = []
  for (const statement of ast.statements) {
    if (ts.isInterfaceDeclaration(statement)) {
      const owner = statement.name!.text
      actual.push('class ' + owner)
      for (const line of statement.getText().split('\n'))
        if (line.trim().startsWith('// @operator '))
          actual.push(owner + ' operator ' + line.trim().slice(13))
      for (const member of statement.members)
        actual.push(
          owner + ':' + (ts.isIndexSignatureDeclaration(member) ? '[string]' : memberName(member)),
        )
    } else if (ts.isTypeAliasDeclaration(statement)) actual.push('alias ' + statement.name!.text)
    else if (ts.isFunctionDeclaration(statement)) actual.push(statement.name!.text)
    else {
      assert.ok(ts.isVariableStatement(statement))
      for (const variable of statement.declarationList.declarations) {
        const name = variable.name.getText()
        actual.push(name)
        const type = ts.isIntersectionTypeNode(variable.type!)
          ? variable.type!.types.at(-1)!
          : variable.type!
        if (ts.isTypeLiteralNode(type))
          for (const member of type.members)
            actual.push(
              ts.isCallSignatureDeclaration(member) ? name + '()' : name + '.' + memberName(member),
            )
      }
    }
  }
  assert.deepEqual(actual.sort(), expected.sort())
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
  const expected = facts.entries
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
import {checkSdkReturn as check} from './checkSdkReturn.js'
export function loadId(id: number): boolean { return check(texture.load(id),'Texture:load .emmylua/Texture.d.lua:2 #1',{kind:'boolean'}) }
export function loadPath(path: string): boolean { return check(texture.load(path),'Texture:load .emmylua/Texture.d.lua:3 #1',{kind:'boolean'}) }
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
    assert.equal(checkSdkReturn(value, source, range), value)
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
      () => checkSdkReturn(value, source, range),
      (error: unknown) => {
        assert.ok(error instanceof SdkReturnTypeError)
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
    "check(texture.load(id),'Texture:load .emmylua/Texture.d.lua:2 #1',{kind:'boolean'})"
  const missing = complete.replace(checked, 'texture.load(id)')
  for (const invalid of [
    missing,
    complete.replace("{kind:'boolean'}", "{kind:'any'}"),
    complete.replace('d.lua:2', 'd.lua:3'),
    complete.replace(
      checked,
      "check(!texture.load(id),'Texture:load .emmylua/Texture.d.lua:2 #1',{kind:'boolean'})",
    ),
    complete.replace(
      "import {checkSdkReturn as check} from './checkSdkReturn.js'",
      'function check(value:boolean,place:string,range:object){return value}',
    ),
    complete + 'export function another(){return texture.load(1)}',
    complete.replace(
      'return ' + checked,
      "const x=texture.load(id);check(x,'Texture:load .emmylua/Texture.d.lua:2 #1',{kind:'boolean'});return x",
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
    function clear():undefined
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
    import {checkSdkReturn} from './checkSdkReturn.js'
    export function run():number{
      stop()
      checkSdkReturn(clear(),'clear .emmylua/Texture.d.lua:9 #1',{kind:'nil'})
      const [ready,label,count]=read()
      checkSdkReturn(label,'read .emmylua/Texture.d.lua:3 #2',{kind:'union',alternatives:[{kind:'string'},{kind:'nil'}]})
      const ok=checkSdkReturn(ready,'read .emmylua/Texture.d.lua:2 #1',{kind:'boolean'})
      const n=checkSdkReturn(count,'read .emmylua/Texture.d.lua:4 #3',{kind:'number'})
      const name=checkSdkReturn(find(),'find .emmylua/Texture.d.lua:6 #1',{kind:'union',alternatives:[{kind:'string'},{kind:'nil'}]})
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
      "checkSdkReturn(count,'read .emmylua/Texture.d.lua:4 #3',{kind:'number'})",
      'count',
    ),
    lua,
  )
  assert.equal(missing.missing.length, 1)
  assert.ok(missing.issues[0]!.includes('read .emmylua/Texture.d.lua:4 #3'))
})

test('只对返回值检查文件豁免静态 OOP 规则', async () => {
  const eslint = new ESLint({ cwd: resolve('.') })
  const probe = await eslint.calculateConfigForFile(resolve('src/sdk/facade/checkSdkReturn.ts'))
  const facade = await eslint.calculateConfigForFile(resolve('src/sdk/facade/index.ts'))
  assert.ok(probe && facade)
  assert.deepEqual(
    Object.keys(probe.rules).filter(
      (name) => name.startsWith('static-oop/') && probe.rules[name][0] !== 0,
    ),
    [],
  )
  assert.equal(probe.rules['@typescript-eslint/no-unused-vars'][0], 2)
  assert.equal(facade.rules['static-oop/checked-exceptions'][0], 2)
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
    'export type Ref = { nested: { value: null | number } }',
    'export function unsafe(value: any): unknown {return value}',
  ]) {
    assert.ok(sample(raw, source).issues.length > 0, source)
  }
  assert.deepEqual(sample(raw, complete).issues, [])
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
    raw.replace('width: number', 'width:number; ready(fn:(this:void,n:number)=>void):void'),
  )
  writeFileSync(
    join(sdk, 'facade/checkSdkReturn.ts'),
    SdkSource.read('src/sdk/facade/checkSdkReturn.ts'),
  )
  writeFileSync(join(sdk, 'facade/index.ts'), "export {loadId,listen} from './Texture.js'")
  writeFileSync(
    join(sdk, 'facade/Texture.ts'),
    complete + 'export function listen(fn:(this:void,n:number)=>void):void{texture.ready(fn)}',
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
 * @need verification: ver-sdk-return-contract
 */
test('Maker Runtime 将 nil 和错误类型定位到 Lua 声明并保留 TS 调用位置', async (t) => {
  const game = AuthorWorkspace.create(t, 'sdk-nil-')
  AuthorWorkspace.configuration(game)
  AuthorWorkspace.sdkConfiguration(game)
  const sdk = resolve(game, '../sdk')
  mkdirSync(join(sdk, 'facade'), { recursive: true })
  mkdirSync(join(game, 'src'))
  const lua =
    '---@return string\nfunction string.match(text,pattern) end\n---@return boolean\nfunction string.len(text) end'
  const declaration =
    "declare module 'maker/internal' { const string:{match(this:void,text:string,pattern:string):string;len(this:void,text:string):boolean} }"
  const place = 'string.match .emmylua/Texture.d.lua:1 #1'
  // Lua 的 string.match 无匹配时返回 nil。模拟原文故意把它标成必有字符串。
  const source = `import {string as text} from 'maker/internal'
import {checkSdkReturn} from './checkSdkReturn.js'
export function find():string{
  try{
    checkSdkReturn(text.len('xyz'),'string.len .emmylua/Texture.d.lua:3 #1',{kind:'boolean'})
    throw new Error('漏掉 number 与 boolean 不匹配')
  }catch(error){
    if(!(error instanceof Error)||!error.message.includes('预期 boolean，实际 number 3'))throw error
  }
  return checkSdkReturn(text.match('x','y'),'${place}',{kind:'string'})
}`
  const coverage = SdkArchitecture.sample(declaration, source, lua)
  assert.deepEqual(coverage.issues, [])
  assert.deepEqual(coverage.missing, [])
  writeFileSync(join(sdk, 'raw.d.ts'), declaration)
  writeFileSync(join(sdk, 'facade/index.ts'), source)
  writeFileSync(
    join(sdk, 'facade/checkSdkReturn.ts'),
    SdkSource.read('src/sdk/facade/checkSdkReturn.ts'),
  )
  writeFileSync(
    join(game, 'src/test.d.ts'),
    "declare module 'maker' {export function find():string}",
  )
  writeFileSync(
    join(game, 'src/main.ts'),
    "import {find} from 'maker';export class Game{static start():void{find()}}",
  )
  const compiler = new TypeScriptToLuaCompiler(pathToFileURL(sdk + '/'))
  const build = new BuildCommand(compiler, game)
  assert.equal(await build.run(['build']), 0)
  AuthorWorkspace.assertCompiled(game, true, compiler)
  const result = spawnSync(
    process.execPath,
    [resolve('bin/maker-ts.ts'), 'verify', '--built', '--json', '--frames', '30'],
    { cwd: game, encoding: 'utf8', windowsHide: true },
  )
  assert.equal(result.status, 1, result.stderr)
  for (const fragment of [
    'SdkReturnTypeError',
    '预期 string，实际 nil',
    place,
    'TypeScript stack:',
    'src/main.ts:1:',
  ])
    assert.ok(result.stderr.includes(fragment), result.stderr)
})

test('SDK 公开入口只导出手写 ESM，所有平台签名都有实现', () => {
  const report = SdkArchitecture.inspect(facts.entries)
  mkdirSync('_build/sdk', { recursive: true })
  const file = '_build/sdk/coverage.json'
  writeFileSync(file, JSON.stringify(report, null, 2) + '\n')
  const summary = [
    'SDK 覆盖 ' +
      report.covered +
      ' / ' +
      report.total +
      '，缺失 ' +
      report.missing.length +
      '，详见 ' +
      file,
    ...report.issues.slice(0, 10),
    ...report.missing
      .slice(0, 5)
      .map((item) => item.source + ' ' + item.name + ' ' + item.signature + ' → ' + item.output),
  ].join('\n')
  assert.ok(report.total > 0 && report.missing.length === 0 && report.issues.length === 0, summary)
})
