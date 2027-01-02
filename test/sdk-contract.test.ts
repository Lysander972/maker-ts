import { parse, type Expression } from 'luaparse'
import assert from 'node:assert/strict'
import * as fc from 'fast-check'
import { test } from 'node:test'
import { resolve, relative, basename, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { readFileSync, readdirSync } from 'node:fs'
import ts from 'typescript'
import { StaticResources } from '../src/compiler/StaticResources.ts'
import { AuthorProject } from '../src/compiler/AuthorProject.ts'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'
import { WebEngine } from '../src/infrastructure/WebEngine.ts'
import { MakerAdapter } from '../src/infrastructure/maker/library.ts'
import { RuntimeReport } from '../src/application/RuntimeReport.ts'
import { MakerFacts } from '../src/sdk/maker-facts.ts'
import { TypeScriptDeclarationSerializer } from '../src/sdk/TypeScriptDeclarationSerializer.ts'
import { luaDiagnostics } from './lua-diagnostics.ts'

const facts = new TypeScriptDeclarationSerializer().effective(MakerFacts.data.entries)
const config = resolve('test/games/snake/tsconfig.json')
const root = resolve('src/sdk')
const batch = 180
const url = (file: string) => pathToFileURL(resolve(root, file)).href
const sourceFile = (file: string, text: string) =>
  ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true)

function compileContract(inputs: ReadonlyMap<string, string>) {
  const project = new AuthorProject(config, 'sdk-contract')
  for (const [name, text] of inputs) {
    const file = resolve(project.base, 'test', name + '.ts')
    project.virtualSources.set(file, sourceFile(file, text))
  }
  return { project, result: new TypeScriptToLuaCompiler().compile(config, project) }
}

function compile(inputs: ReadonlyMap<string, string>) {
  const { project, result } = compileContract(inputs)
  assert.deepEqual(result.diagnostics.slice(0, 15), [])
  return new Map(
    result.files.map((f) => [relative(project.scripts, f.path).replaceAll('\\', '/'), f.contents]),
  )
}

function runtimeCalls() {
  const calls: string[] = []
  const globals = new Map(
    facts
      .filter((e) => e.kind === 'value' && !e.owner && e.annotations[0]?.startsWith('@type '))
      .map((e) => [e.annotations[0]!.slice(6), e.name]),
  )
  const files = readdirSync('src/sdk/public').map((p) =>
    sourceFile(p, readFileSync(join('src/sdk/public', p), 'utf8')),
  )
  for (const file of files)
    for (const cls of file.statements) {
      if (!ts.isClassDeclaration(cls) || !cls.name) continue
      const name = cls.name.text
      const singleton = cls.members.some(
        (m) =>
          ts.isPropertyDeclaration(m) &&
          m.name.getText() === 'instance' &&
          m.type?.getText() === name,
      )
      for (const m of cls.members) {
        if (
          !ts.isMethodDeclaration(m) ||
          !ts.isIdentifier(m.name) ||
          m.parameters.length ||
          !m.type ||
          !['number', 'boolean', 'string'].includes(m.type.getText())
        )
          continue
        const member = m.name.text
        if (!['Get', 'Is', 'Has'].some((prefix) => member.startsWith(prefix))) continue
        const isStatic = Boolean(ts.getCombinedModifierFlags(m) & ts.ModifierFlags.Static)
        const fact = facts.find(
          (e) =>
            e.owner === name &&
            e.name === member &&
            e.kind === 'function' &&
            e.invocation === (isStatic ? 'class' : 'instance'),
        )
        if (fact?.annotations.some((a) => a.endsWith(' # Web Runtime: not allowed'))) continue
        if (!fact || (!isStatic && (!singleton || !globals.has(name)))) continue
        const receiver = isStatic ? 'Api.' + name : 'Api.' + name + '.instance'
        const target = receiver + '.' + member + '()'
        const raw = isStatic ? name : globals.get(name)!
        calls.push(
          'if(_G.' +
            raw +
            '!==undefined)check(' +
            JSON.stringify(target) +
            ',()=>' +
            target +
            ');else log("absent ' +
            raw +
            '.' +
            member +
            '")',
        )
      }
    }
  return calls
}

const bindings = readdirSync('src/sdk/public').flatMap((path) => {
  const source = sourceFile(path, readFileSync(join('src/sdk/public', path), 'utf8'))
  return source.statements.filter(ts.isClassDeclaration).flatMap((cls) =>
    cls.members.flatMap((m) => {
      if (
        !ts.isGetAccessorDeclaration(m) ||
        !(ts.getCombinedModifierFlags(m) & ts.ModifierFlags.Static) ||
        m.type?.kind !== ts.SyntaxKind.BooleanKeyword ||
        !cls.name
      )
        return []
      const key = m.name.getText()
      if (!facts.some((f) => f.kind === 'value' && !f.owner && f.name === key)) return []
      return [{ owner: cls.name.text, key }]
    }),
  )
})

const calls = runtimeCalls()

function semantics() {
  class Groups {
    static readonly left = ['10', '2']
    static readonly right = ['30', '4']
    static readonly all = [...Groups.left, '5', ...Groups.right]
  }
  const plain = (x: number, y: number) => x * 10 + y
  const callback: (this: void, x: number, y: number) => number = (x, y) => x * 10 + y
  const invoke = (fn: (this: void, a: number, b: number) => number) => fn(4, 5)
  const apply = (fn: (a: number, b: number) => number) => fn(2, 3)
  return [Groups.all.map(Number).join(','), String(apply(plain)), String(invoke(callback))].join(
    '|',
  )
}
function samples() {
  const values: unknown[] = [
    false,
    0,
    '',
    true,
    null,
    [],
    {},
    { null: [[], {}, null, 'null', 'array', '\\', '[]', '[_]'], empty: '' },
    'array',
    'null',
    '"[]\\é中',
    -0.25,
  ]
  const seed = 0x51da
  const random = new (class {
    state = seed
    next() {
      this.state = (Math.imul(this.state, 1664525) + 1013904223) >>> 0
      return this.state
    }
  })()
  const nested = (depth: number): unknown => {
    if (!depth) return values[random.next() % values.length]
    const items = Array.from({ length: (random.next() >>> 16) % 4 }, () => nested(depth - 1))
    return (random.next() >>> 16) % 2
      ? items
      : Object.fromEntries(items.map((v, i) => [String(i) + '"字段', v]))
  }
  return [...values, ...Array.from({ length: 72 }, () => nested(3))]
}
const inputs = samples()

/**
 * @need verification: ver-lua-types
 */
test('游戏使用 Lua 5.4 全局函数和多返回值', async (t) => {
  const messages: string[] = []
  const report = await executeContract(
    `
declare const log: { Write(level: number, text: string): void }
declare const LOG_INFO: number
export class Game {
  static start() {
    const [integer, fraction] = math.modf(7.25)
    const text = table.concat([string.upper('lua'), tostring(integer), tostring(fraction)], '/')
    if (text === 'LUA/7/0.25' && math.type(integer) === 'integer') log.Write(LOG_INFO, 'PASS_lua_types')
  }
}`,
    t.signal,
    (line) => messages.push(line),
  )
  assert.ok(
    messages.some((line) => line.includes('PASS_lua_types')),
    messages.slice(-14).join('\n'),
  )
  assert.ok(
    RuntimeReport.assessReport(report, 5, true).passed,
    JSON.stringify(report).slice(0, 1500),
  )
})

const jsonSeed = 0x51da

async function stringifyCases() {
  const text = fc.oneof(
    fc.string({ maxLength: 16 }),
    fc.string({ unit: 'grapheme', maxLength: 8 }),
    fc.string({
      unit: fc.constantFrom('"', '\\', '/', '\t', '\r', '\n', '\b', '\f', '中', '🚀', ' ', '0'),
      maxLength: 8,
    }),
  )
  const key = fc.oneof(
    text,
    fc.constantFrom('x', 'y', '0', '10', '2', '', 'null', 'toJSON', 'constructor', 'a.b'),
  )
  const scalar = fc.oneof(
    fc.constant(null),
    fc.boolean(),
    text,
    fc.integer(),
    fc.integer().map((n) => n / 1024),
    fc.constantFrom(-0, Number.MAX_SAFE_INTEGER, Number.MIN_SAFE_INTEGER, 0.1, 1e-7, 1e21),
  )
  const { value } = fc.letrec<{ value: fc.JsonValue }>((tie) => ({
    value: fc.oneof(
      { maxDepth: 5 },
      scalar,
      fc.array(tie('value'), { maxLength: 4 }),
      fc.dictionary(key, tie('value'), { maxKeys: 4 }),
    ),
  }))
  const data = fc.record({
    input: fc.oneof(
      value,
      fc.record({ x: value, y: value }),
      fc.array(value, { minLength: 1, maxLength: 4 }),
    ),
    fields: fc.array(fc.oneof(key, fc.integer({ min: 0, max: 10 })), { maxLength: 6 }),
    space: fc.oneof(
      fc.integer({ min: -5, max: 15 }),
      fc.constantFrom('', '\t', ' ', '12345678901', 1.5),
    ),
  })
  const base = await fc.sample(data, { seed: jsonSeed, numRuns: 1024 })
  const numbers = await fc.sample(fc.double({ noNaN: true, noDefaultInfinity: true }), {
    seed: jsonSeed,
    numRuns: 512,
  })
  const controls = await fc.sample(
    fc.string({
      unit: fc.integer({ min: 0, max: 31 }).map((n) => String.fromCharCode(n)),
      minLength: 1,
      maxLength: 12,
    }),
    { seed: jsonSeed, numRuns: 128 },
  )
  return [...base, ...[...numbers, ...controls].map((input) => ({ input, fields: [], space: 0 }))]
}

async function dynamicJsonCases() {
  const atoms = [
    { code: 'undefined', value: undefined },
    { code: '() => 1', value: () => 1 },
    { code: 'NaN', value: NaN },
    { code: 'Infinity', value: Infinity },
    { code: '-Infinity', value: -Infinity },
    { code: 'false', value: false },
    { code: '0', value: 0 },
    { code: "''", value: '' },
    { code: 'null', value: null },
    { code: '[]', value: [] },
    { code: '{}', value: {} },
  ]
  const samples = await fc.sample(
    fc.array(fc.constantFrom(...atoms), { minLength: 1, maxLength: 10 }),
    { seed: jsonSeed, numRuns: 256 },
  )
  return samples.map((items, i) => {
    const array = i % 2 === 0
    const literal = array
      ? '[' + items.map((a) => a.code).join(',') + ']'
      : '{' + items.map((a, j) => 'v' + j + ':' + a.code).join(',') + '}'
    const data = array
      ? items.map((a) => a.value)
      : Object.fromEntries(items.map((a, j) => ['v' + j, a.value]))
    return { expression: 'JSON.stringify(' + literal + ')', expected: JSON.stringify(data) }
  })
}

/**
 * @need verification: ver-json-stringify
 */
test('LuaProject 在 Maker Runtime 中对 JSON.stringify 做差分模糊测试', async (t) => {
  const cases = await stringifyCases()
  const generated = cases.map(({ input, fields, space }, index) => {
    const literal = JSON.stringify(input)
    const filter = index % 4
    const replacer = filter === 1 ? fields : filter === 2 ? ['y', 'x', 'x', 0] : null
    const args =
      filter === 3 ? "(key, value) => key === 'x' ? undefined : value" : JSON.stringify(replacer)
    const expected =
      filter === 3
        ? JSON.stringify(input, (key, value: unknown) => (key === 'x' ? undefined : value), space)
        : JSON.stringify(input, replacer, space)
    const expression =
      'JSON.stringify(' + literal + ', ' + args + ', ' + JSON.stringify(space) + ')'
    return { expression, expected }
  })
  const comparisons = [...generated, ...(await dynamicJsonCases())]
  const batches = Array.from(
    { length: Math.ceil(comparisons.length / 32) },
    (_, i) =>
      'function batch' +
      i +
      '(){\n' +
      comparisons
        .slice(i * 32, i * 32 + 32)
        .map(
          ({ expression, expected }, offset) =>
            'compare(' +
            (i * 32 + offset) +
            ', ' +
            expression +
            ', ' +
            JSON.stringify(expected) +
            ')',
        )
        .join('\n') +
      '\n}',
  )
  const source = `
declare const log: { Write(level: number, text: string): void }
declare const LOG_INFO: number
let count = 0
let failures = 0
function compare(index: number, actual: string, expected: string) {
  if (actual !== expected) {
    failures++
    if (failures <= 5) log.Write(LOG_INFO, 'JSON_DIFF ' + index + ' ' + string.format('%q', actual))
  }
  count++
}
${batches.join('\n')}
function verify(actual: unknown, expected: unknown) {
  if (actual !== expected) throw new Error(String(actual) + ' expected ' + String(expected))
}
function local(JSON: {stringify(value: number): number}) { return JSON.stringify(4) }
export class Game {
  static start() {
    ${batches.map((_, i) => 'batch' + i + '()').join('\n')}
    verify(count, ${comparisons.length})
    log.Write(LOG_INFO, 'JSON_FAILURES ' + failures)
    verify(failures, 0)
    ${inputs.map((value) => `verify(JSON.stringify(${JSON.stringify(value)}), ${JSON.stringify(JSON.stringify(value))})`).join('\n')}
    let calls = 0
    function next() { calls++; return {ok: true} }
    verify(JSON.stringify(next()), '{"ok":true}')
    verify(calls, 1)
    const empty: number[] = []
    const payload = {b: false, a: {list: [], item: null}}
    verify(JSON.stringify(payload), '{"b":false,"a":{"list":[],"item":null}}')
    verify(JSON.stringify({9: 'n', 1: 'a', b: 0}), '{"1":"a","9":"n","b":0}')
    verify(JSON.stringify({1: 'a', b: 0}, [1]), '{"1":"a"}')
    const mutable = {initial: 1}
    Object.assign(mutable, {added: 2})
    verify(JSON.stringify(mutable), '{"initial":1,"added":2}')
    verify(JSON.stringify([, 2, ,]), '[null,2,null]')
    verify(JSON.stringify([1,2], null, '  '), ${JSON.stringify(JSON.stringify([1, 2], null, '  '))})
    verify(JSON.stringify({empty, missing: undefined, fn: () => 1}), '{"empty":[]}')
    verify(JSON.stringify([1, undefined, NaN, Infinity, null]), '[1,null,null,null,null]')
    verify(JSON.stringify(undefined), undefined)
    verify(JSON.stringify({x: null, y: null}, (key, value) => key === 'x' ? undefined : value), '{"y":null}')
    verify(JSON.stringify(1e21), '1e+21')
    verify(JSON.stringify(-1960464.2509765625), '-1960464.2509765625')
    ${['\\u001F', '\\' + '\u001f', '\u0000x', 'a\u0000b'].map((value) => `verify(JSON.stringify(${JSON.stringify(value)}), ${JSON.stringify(JSON.stringify(value))})`).join('\n')}
    verify(JSON.stringify({toJSON() {return 'custom'}}), '"custom"')
    verify(JSON.stringify({x: 1, y: 2}, ['y', 'y'], 2), ${JSON.stringify(JSON.stringify({ x: 1, y: 2 }, ['y'], 2))})
    verify(JSON.stringify({x: 1, y: 2}, (key, value) => key === 'x' ? undefined : value), '{"y":2}')
    verify(local({stringify(n: number) {return n + 1}}), 5)
    const circular: {self?: object} = {}
    circular.self = circular
    let rejected = false
    try { JSON.stringify(circular) } catch (error) { rejected = error instanceof TypeError }
    verify(rejected, true)
    const shared = {n: 1}
    verify(JSON.stringify([shared,shared]), '[{"n":1},{"n":1}]')
    let propagated = false
    try { JSON.stringify({key: 1}, () => {throw new Error('replacer')}) }
    catch (error) { propagated = error instanceof Error && error.message === 'replacer' }
    verify(propagated, true)
    log.Write(LOG_INFO, 'PASS_json_stringify')
  }
}`
  const messages: string[] = []
  const report = await executeContract(source, t.signal, (line) => messages.push(line))
  const differences = messages
    .filter((line) => line.includes('JSON_DIFF '))
    .map((line) => {
      const detail = line.split('JSON_DIFF ')[1]!
      const index = Number(detail.split(' ')[0])
      const { expression, expected } = comparisons[index]!
      return {
        seed: jsonSeed,
        index,
        expression,
        expected,
        actual: detail.slice(detail.indexOf(' ') + 1),
      }
    })
  const failureCount = messages
    .find((line) => line.includes('JSON_FAILURES '))
    ?.split('JSON_FAILURES ')[1]
  t.diagnostic(
    'JSON.stringify seed=' +
      jsonSeed +
      ' cases=' +
      comparisons.length +
      ' differences=' +
      String(failureCount),
  )
  assert.deepEqual(differences, [])
  assert.equal(failureCount, '0', messages.slice(-14).join('\n'))
  assert.ok(
    messages.some((line) => line.includes('PASS_json_stringify')),
    messages.slice(-14).join('\n'),
  )
  assert.ok(
    RuntimeReport.assessReport(report, 5, true).passed,
    JSON.stringify(report).slice(0, 1500),
  )
})

function executeContract(source: string, signal: AbortSignal, onLine: (line: string) => void) {
  const scripts = compile(new Map([['sdk-contract', source]]))
  const runtime = new WebEngine(MakerAdapter.load)
  const files = new Map([...scripts].map(([name, text]) => ['scripts/' + name, Buffer.from(text)]))
  return runtime.execute(
    runtime.engineFiles(''),
    'test/sdk-contract.lua',
    files,
    480,
    800,
    5,
    signal,
    onLine,
  )
}

const fixture = `
${sourceFile('sdk-contract.test.ts', readFileSync(new URL(import.meta.url), 'utf8'))
  .statements.find((n) => ts.isFunctionDeclaration(n) && n.name?.text === 'semantics')!
  .getText()}
function verify(ok:boolean,label:string){if(!ok)throw new Error(label)}
function behavior(){
 log('semantic '+semantics())
 const {CloudValue,JsonCodec}=Api
 const data=CloudValue.array([CloudValue.flag(false),CloudValue.number(0),CloudValue.text(''),CloudValue.record({x:CloudValue.array([])}),JsonCodec.nullValue()])
 verify(data.at(0).flatMap(v=>v.asFlag()).getOr(true)===false,'flag')
 verify(data.at(2).flatMap(v=>v.asText()).getOr('-')===''&&data.at(5).isNone(),'index')
 for(const [i,text] of (${JSON.stringify(inputs.map((v) => JSON.stringify(v)))}).entries()){
 const value=JsonCodec.decode(text)
 log('json '+i+' '+JsonCodec.encode(value))
 }
 log('constructed '+JsonCodec.encode(data))
 verify(Api.PlatformSdk.isAvailable()===false && Api.PlatformSdk.nativeExitMenuRect().isNone(),'Web host')
 const rect={left:0,top:0,right:1,bottom:1}
 function setHost(key:string,value:unknown){_G[key]=value}
 function checkBinding(key:string,read:()=>boolean){
   const saved=_G[key]
   verify(read()===(saved!==undefined),key+' initial')
   setHost(key,undefined)
   verify(!read(),key+' absent')
   setHost(key,{})
   verify(read(),key+' present')
   setHost(key,saved)
 }
 ${bindings.map(({ owner, key }) => 'checkBinding(' + JSON.stringify(key) + ',()=>Api.' + owner + '.' + key + ')').join('\n')}
 setHost('sdk',{IsAvailable(){return true},GetNativeExitMenuRect(){return rect}})
 verify(Api.PlatformSdk.isAvailable()&&Api.PlatformSdk.nativeExitMenuRect().mapOr(false,r=>r.right===1),'host')
 setHost('sdk',undefined)
 const file=Api.JSONFile.create()
 verify(file.FromString('{"n":3}'),'read')
 const root=file.GetRoot()
 const copy=Api.JSONValue.create(root.Get('n'))
 copy.SetInt(7)
 verify(root.Get('n').GetInt()===3&&copy.GetInt()===7,'const')
 const scene=Api.Scene.create()
 const node=scene.CreateChild('case')
 const camera=node.CreateComponent('Camera')
 verify(camera.base.GetNode().GetID()===node.GetID()&&camera.base.base.base.base.GetTypeName()==='Camera','base')
 Api.ScriptInstance.register('Evidence')
 const script=Api.ScriptInstance.createOnNode(node,'Evidence')
 verify(script.isSome()&&script.value.GetNode().GetID()===node.GetID()&&Api.ScriptInstance.find(node,'Evidence').isSome(),'script')
 const sound=Api.Sound.create()
 sound.SetSize(1024)
 sound.SetFormat(44100,false,false)
 const src=node.CreateComponent('SoundSource')
 verify(src.GetSound().isNone(),'sound empty')
 src.Play(sound)
 verify(src.GetSound().mapOr(false,v=>v===sound)&&src.sound.mapOr(false,v=>v===sound),'identity')
 verify(Api.Graphics.GetFormat('rgba')===Api.Graphics.GetRGBAFormat(),'format')
 UI.Init({theme:'default-dark',scale:1})
 const panel=UI.Panel({width:80,height:60})
 const child=UI.Label({text:'child'})
 panel.AddChild(child)
 Api.UI.SetUpdateCallback(panel,dt=>{if(typeof dt==='number'&&dt>=0)log('panel update')})
 Api.UI.SetCustomRenderChildrenCallback(panel,(ctx,renderChildren)=>{
   Api.NanoVG.Save(ctx)
   log('children begin')
   renderChildren()
   log('children end')
   Api.NanoVG.Restore(ctx)
 })
 Api.UI.SetRenderCallback(child,ctx=>{
   Api.NanoVG.BeginPath(ctx)
   log('child render')
 })
 Api.UI.SetRenderCallback(panel,()=>log('replaced render'))
 Api.UI.SetRenderCallback(panel,ctx=>{
   Api.NanoVG.Save(ctx)
   Api.NanoVG.BeginPath(ctx)
   Api.NanoVG.Rect(ctx,0,0,80,60)
   Api.NanoVG.FillColor(ctx,Api.NanoVG.RGB(40,90,160))
   Api.NanoVG.Fill(ctx)
   Api.NanoVG.Restore(ctx)
   log('panel render')
 })
 UI.SetRoot(panel)
 log('behavior ok')
}
`

const entry = `import * as Api from 'maker'
import {UI} from 'maker/ui'
declare const _G:Record<string,unknown>
function log(text:string){Api.Log.instance.Write(Api.LogLevel.LOG_INFO,'SDK_TEST '+text)}
function check(label:string,fn:()=>unknown){try{fn();log('ok '+label)}catch(error){log('fail '+label+' '+String(error))}}
${fixture}
export class Game{static start(){

${calls.join('\n')}
check('behavior',behavior)
}}
`

/**
 * @need verification: ver-sdk-probe
 * @need verification: ver-sdk-option-boundary
 */
test('SDK Runtime 按有效签名执行服务查询', { timeout: 180000 }, async (t) => {
  assert.ok(bindings.length > 0)
  const messages: string[] = []
  const report = await executeContract(entry, t.signal, (line) => {
    if (line.includes(']INFOSDK_TEST ')) messages.push(line.split(']INFOSDK_TEST ')[1]!)
  })

  const failed = messages.filter((s) => s.startsWith('fail '))
  const absent = messages.filter((s) => s.startsWith('absent '))
  const verified = messages.filter((s) => s.startsWith('ok Api.'))
  const restricted = facts
    .filter((e) => e.annotations.some((a) => a.endsWith(' # Web Runtime: not allowed')))
    .map((e) => e.owner + '.' + e.name)
  t.diagnostic(
    'SDK runtime ' +
      JSON.stringify(
        {
          candidates: calls.length + restricted.length,
          verified: verified.length,
          failed,
          absent,
          restricted,
          seed: 0x51da,
          bindings: bindings.length,
          roundTrips: inputs.length,
          queries: verified,
        },
        null,
        2,
      ),
  )
  t.diagnostic(
    '服务查询 ' +
      verified.length +
      '，宿主缺失 ' +
      absent.length +
      '，Web 禁止 ' +
      restricted.length +
      '，能力查询 ' +
      bindings.length +
      '，JSON 往返 ' +
      inputs.length,
  )
  assert.ok(
    RuntimeReport.assessReport(report, 5, true).passed,
    JSON.stringify(report).slice(0, 1500),
  )
  const observations = messages.filter((s) => s.startsWith('json '))
  assert.equal(observations.length, inputs.length, messages.slice(-6).join('\n'))
  for (const [i, line] of observations.entries()) {
    const prefix = 'json ' + i + ' '
    assert.ok(line.startsWith(prefix), line)
    assert.deepEqual(
      JSON.parse(line.slice(prefix.length)),
      inputs[i],
      '输入 ' + JSON.stringify(inputs[i]),
    )
  }
  assert.ok(messages.includes('semantic ' + semantics()), messages.slice(-6).join('\n'))
  assert.deepEqual(
    JSON.parse(messages.find((line) => line.startsWith('constructed '))!.slice(12)),
    [false, 0, '', { x: [] }, null],
  )
  assert.ok(messages.includes('behavior ok'), messages.slice(-6).join('\n'))
  assert.ok(messages.includes('panel render'), messages.slice(-6).join('\n'))
  assert.ok(!messages.includes('replaced render'))
  assert.ok(messages.includes('panel update'), messages.slice(-10).join('\n'))
  const frame = messages.indexOf('panel render')
  assert.deepEqual(messages.slice(frame, frame + 4), [
    'panel render',
    'children begin',
    'child render',
    'children end',
  ])
  assert.equal(
    messages.filter((line) => line.startsWith('ok ')).length + absent.length,
    calls.length + 1,
  )
  assert.deepEqual(failed, [])
})

function invocationIssues(cases: CallCase[], scripts: ReadonlyMap<string, string>, layer: string) {
  const issues: string[] = []
  const observed = new Set<number>()
  for (const [file, code] of scripts) {
    if (!file.startsWith('test/' + layer)) continue
    parse(code, {
      luaVersion: '5.3',
      comments: false,
      ranges: true,
      onCreateNode(node) {
        if (node.type !== 'FunctionDeclaration' || node.identifier?.type !== 'MemberExpression')
          return
        const name = node.identifier.identifier.name
        if (!name.startsWith('probe')) return
        const index = Number(name.slice(5))
        assert.ok(!observed.has(index), name)
        observed.add(index)
        const c = cases[index]!
        const ret = node.body[0]
        assert.ok(ret?.type === 'ReturnStatement', c.origin)
        const outer = ret.arguments[0]
        assert.ok(outer?.type === 'CallExpression', c.origin)
        const inner = outer.arguments[0]
        assert.ok(inner?.type === 'CallExpression', c.origin)
        const source = (expression: Expression) =>
          code.slice(...(expression as Expression & { range: [number, number] }).range)
        const nativeName = (expression: Expression): string =>
          expression.type === 'MemberExpression'
            ? nativeName(expression.base) + expression.indexer + expression.identifier.name
            : source(expression)
        const actual = nativeName(inner.base)
        const target = c.target.replace('!', '')
        const dot = target.lastIndexOf('.')
        const expected = target.slice(0, dot) + c.separator + target.slice(dot + 1)
        const args = inner.arguments.map((arg) => {
          if (
            arg.type === 'CallExpression' &&
            ['____makerStack.guard', '____makerStack.handlers'].includes(source(arg.base))
          )
            return source(arg.arguments[0]!)
          return source(arg)
        })
        const names = c.names.map((n) => (n.startsWith('assets.') ? '"image/title.png"' : n))
        if (actual !== expected || args.join(',') !== names.join(','))
          issues.push(
            c.origin +
              ' ' +
              expected +
              '(' +
              names.join(',') +
              ') -> ' +
              actual +
              '(' +
              args.join(',') +
              ')',
          )
      },
    })
  }
  assert.equal(observed.size, cases.length, layer + ' 编译调用数量')
  return issues
}

interface CallCase {
  target: string
  args: string[]
  names: string[]
  receiver: string
  origin: string
  separator: string
}

function probe(c: CallCase, index: number) {
  const params = [
    c.receiver,
    ...c.names.map((name, k) => (name.startsWith('assets.') ? '' : name + ': ' + c.args[k])),
  ].filter(Boolean)
  return (
    'export function probe' +
    index +
    '(' +
    params.join(',') +
    '){return ' +
    c.target +
    '(' +
    c.names.join(',') +
    ')}'
  )
}

function generateCalls(layer: string) {
  const calls: CallCase[] = []

  const dir = 'src/sdk/' + layer
  const raw = layer === 'api'
  const exported = readFileSync('src/sdk/public/index.d.ts', 'utf8')
  const sources = readdirSync(dir)
    .filter((file) => raw || exported.includes("'./" + basename(file, '.d.ts') + ".js'"))
    .map((p) => sourceFile(resolve(dir, p), readFileSync(join(dir, p), 'utf8')))
  const declarations = sources.flatMap((file) =>
    file.statements.flatMap((statement) =>
      ts.isModuleDeclaration(statement) && statement.body && ts.isModuleBlock(statement.body)
        ? [...statement.body.statements]
        : [statement],
    ),
  )
  const types = new Set(
    declarations.flatMap((d) =>
      (ts.isInterfaceDeclaration(d) || ts.isTypeAliasDeclaration(d) || ts.isClassDeclaration(d)) &&
      d.name &&
      (raw || ts.getCombinedModifierFlags(d) & ts.ModifierFlags.Export)
        ? [d.name.text]
        : [],
    ),
  )
  if (raw) types.add('LuaMultiReturn')
  const aliases = new Map(
    declarations.filter(ts.isTypeAliasDeclaration).map((d) => [d.name.text, d.type]),
  )
  const interfaces = new Map(
    declarations.filter(ts.isInterfaceDeclaration).map((d) => [d.name.text, d]),
  )
  function paramType(node: ts.TypeNode): string {
    if (ts.isTypeReferenceNode(node) && !types.has(node.typeName.getText())) {
      const alias = aliases.get(node.typeName.getText())
      if (alias && ts.isFunctionTypeNode(alias))
        return alias.typeParameters?.length || node.typeArguments?.length
          ? '(this:void)=>void'
          : paramType(alias)
    }
    const text = node.getText()
    const edits: { start: number; end: number; name: string }[] = []
    function visit(n: ts.Node) {
      if (ts.isTypeReferenceNode(n)) {
        const name = n.typeName.getText().split('.').at(-1)!
        if (types.has(name))
          edits.push({
            start: n.typeName.getStart() - node.getStart(),
            end: n.typeName.end - node.getStart(),
            name: 'Api.' + name,
          })
      }
      ts.forEachChild(n, visit)
    }
    visit(node)
    return edits.reverse().reduce((s, e) => s.slice(0, e.start) + e.name + s.slice(e.end), text)
  }
  function add(
    node: ts.SignatureDeclaration,
    owner: string,
    member: string,
    instance: boolean,
    optional = false,
  ) {
    const origin =
      basename(node.getSourceFile().fileName) +
      ':' +
      (node.getSourceFile().getLineAndCharacterOfPosition(node.getStart()).line + 1) +
      ' ' +
      owner +
      '.' +
      member
    const generic = node.typeParameters?.[0]
    let keys: string[] = ['']
    if (generic) {
      const constraint = generic.constraint!
      if (ts.isIndexedAccessTypeNode(constraint) && ts.isTypeReferenceNode(constraint.objectType)) {
        const union = aliases.get(constraint.objectType.typeArguments![0]!.getText())
        assert.ok(union && ts.isUnionTypeNode(union), origin)
        for (const ref of union.types) {
          const fn = aliases.get(ref.getText())
          assert.ok(fn && ts.isFunctionTypeNode(fn), origin)
          add(fn, owner, member, instance)
        }
        return
      }
      assert.ok(
        ts.isTypeOperatorNode(constraint) && constraint.operator === ts.SyntaxKind.KeyOfKeyword,
        origin,
      )
      const data = interfaces.get(constraint.type.getText())!
      keys = data.members.map((m) => {
        assert.ok(m.name && (ts.isIdentifier(m.name) || ts.isStringLiteral(m.name)))
        return JSON.stringify(m.name.text)
      })
      assert.ok(keys.length > 0, origin)
    }
    const receiver = instance ? 'receiver' : 'Api.' + owner + (optional ? '!' : '')
    const target = receiver + (member ? '.' + member : '')
    const args: string[] = []
    let required = 0
    for (const param of node.parameters) {
      if (param.name.getText() === 'this') continue
      const type = param.type!
      if (param.dotDotDotToken && ts.isTupleTypeNode(type)) {
        for (const slot of type.elements) {
          const item = ts.isNamedTupleMember(slot) || ts.isOptionalTypeNode(slot) ? slot.type : slot
          args.push(paramType(item))
          if (!(ts.isNamedTupleMember(slot) && slot.questionToken) && !ts.isOptionalTypeNode(slot))
            required = args.length
        }
      } else {
        args.push(
          param.dotDotDotToken && ts.isArrayTypeNode(type)
            ? paramType(type.elementType)
            : paramType(type),
        )
        if (!param.questionToken && !param.dotDotDotToken) required = args.length
      }
    }
    for (const key of keys)
      for (let count = required; count <= args.length; count++) {
        const asset = StaticResources.assetArgument(node)
        const names = args
          .slice(0, count)
          .map((_, i) =>
            asset.isSome() && i === asset.value ? 'assets.image.title$png' : 'arg' + i,
          )
        const declared =
          raw && member && !instance
            ? facts.find((e) => e.owner === owner && e.name === member && e.kind === 'function')
            : undefined
        const sep =
          member &&
          (!raw ||
            instance ||
            declared?.invocation === 'class' ||
            declared?.invocation === 'instance')
            ? ':'
            : '.'
        calls.push({
          target,
          args: args.slice(0, count).map((a) => (generic && a === generic.name.text ? key : a)),
          names,
          receiver: instance ? 'receiver: Api.' + owner : '',
          origin,
          separator: sep,
        })
      }
  }
  function members(owner: string, items: readonly ts.Node[], instance: boolean, optional = false) {
    for (const item of items) {
      if (ts.isCallSignatureDeclaration(item)) add(item, owner, '', false)
      if (!ts.isMethodDeclaration(item) && !ts.isMethodSignature(item)) continue
      const flags = ts.getCombinedModifierFlags(item)
      if (flags & (ts.ModifierFlags.Private | ts.ModifierFlags.Protected)) continue
      if (!ts.isIdentifier(item.name) && !ts.isStringLiteral(item.name)) continue
      add(item, owner, item.name.text, instance && !(flags & ts.ModifierFlags.Static), optional)
    }
  }
  for (const d of declarations) {
    if (raw && ts.isInterfaceDeclaration(d)) members(d.name.text, d.members, true)
    if (raw && ts.isFunctionDeclaration(d)) add(d, d.name!.text, '', false)
    if (!raw && ts.isClassDeclaration(d) && d.name && types.has(d.name.text))
      members(d.name.text, d.members, true)
    if (raw && ts.isVariableStatement(d))
      for (const v of d.declarationList.declarations) {
        function visitType(t: ts.TypeNode, optional: boolean) {
          if (ts.isTypeLiteralNode(t)) members(v.name.getText(), t.members, false, optional)
          if (ts.isUnionTypeNode(t) || ts.isIntersectionTypeNode(t))
            for (const part of t.types) visitType(part, optional || ts.isUnionTypeNode(t))
          if (ts.isParenthesizedTypeNode(t)) visitType(t.type, optional)
        }
        visitType(v.type!, false)
      }
  }
  const inputs = new Map<string, string>()
  for (let i = 0; i < calls.length; i += batch) {
    const lines = calls.slice(i, i + batch).map((c, j) => probe(c, i + j))
    inputs.set(
      layer + i,
      "import * as Api from '" +
        (raw ? 'maker/internal' : 'maker') +
        "'\nimport type {Option} from 'static-oop-for-aot'\nimport {assets} from 'maker/assets'\n" +
        lines.join('\n'),
    )
  }
  return { inputs, calls }
}

/**
 * @need verification: ver-sdk-probe
 * @need verification: ver-sdk-clean-lua
 */
test('SDK 第一层和公开层按签名级联转译并检查 Lua', { timeout: 300000 }, async (t) => {
  const direct = generateCalls('api')
  const facade = generateCalls('public')
  const scripts = compile(new Map([['sdk-contract', entry], ...direct.inputs, ...facade.inputs]))
  const documents = new Map(
    [...scripts]
      .filter(([p]) => p.startsWith('test/') || p.includes('__maker_') || p === 'lualib_bundle.lua')
      .map(([p, s]) => [url(p), s]),
  )
  const control = 'invalid-sdk.lua'
  const first = direct.calls.findIndex((c) => c.receiver !== '' && c.names.length > 0)
  const sample = direct.calls[first]!
  const valid = scripts.get('test/api' + (first - (first % batch)) + '.lua')!
  const call = sample.target.replace('.', ':') + '('
  assert.ok(valid.includes(call), sample.origin)
  documents.set(url(control), valid.replace(call, 'receiver:MissingSdkMember(') + '\n')
  const results = await luaDiagnostics(root, 'sdk', documents, t.signal)
  assert.ok(
    results.some(
      (item) =>
        item.file === control &&
        item.code === 'undefined-field' &&
        item.message.includes('MissingSdkMember'),
    ),
    'LSP 未发现原始接收者的错误方法',
  )
  assert.deepEqual(
    results.filter((item) => item.file === control).map((item) => item.code),
    ['undefined-field'],
  )
  const problems = results.filter((item) => item.file !== control)
  const inspect = (layer: string, cases: CallCase[]) => {
    const mismatches = invocationIssues(cases, scripts, layer)
    const diagnostics = problems.filter((d) => d.file.startsWith(layer))
    return {
      total: cases.length,
      signatures: new Set(cases.map((c) => c.origin)).size,
      failed: mismatches.length + diagnostics.length,
      mismatches,
      diagnostics,
    }
  }
  const api = inspect('api', direct.calls)
  const publicCalls = inspect('public', facade.calls)
  const compiled = problems.filter((d) => !d.file.startsWith('api') && !d.file.startsWith('public'))
  const errors = problems.filter((d) => d.severity === 1)
  const report = {
    api,
    publicCalls,
    compiled,
    errors,
    files: documents.size - 1,
    failed: api.mismatches.length + publicCalls.mismatches.length + problems.length,
    diagnostics: problems.length,
    negativeControl: results.filter((item) => item.file === control).map((item) => item.code),
  }
  t.diagnostic('SDK Lua ' + JSON.stringify(report, null, 2))
  t.diagnostic(
    '原始调用 ' +
      api.total +
      '，公开调用 ' +
      publicCalls.total +
      '，接收者或参数错位 ' +
      (api.mismatches.length + publicCalls.mismatches.length) +
      '，LSP 错误 ' +
      errors.length +
      '，警告 ' +
      problems.filter((p) => p.severity === 2).length +
      '，其他提示 ' +
      problems.filter((p) => p.severity !== 2 && p.severity !== 1).length +
      '，详见 _build/sdk/lua-contracts.json',
  )
  assert.ok(api.total > 0 && publicCalls.total > 0)
  assert.deepEqual([...api.mismatches, ...publicCalls.mismatches, ...errors].slice(0, 10), [])
  assert.deepEqual(problems.slice(0, 10), [])
})

const boundarySeed = 0x5d4b

/**
 * 只通过游戏的公开导入组合构造、传参和回读。通过引擎值、独立计算和控件回调核对结果。
 * @need verification: ver-sdk-option-boundary
 * @need verification: ver-sdk-probe
 */
test('公开 SDK 随机组合在 Maker Runtime 中完成读写和绘制', async (t) => {
  const coordinate = fc.integer({ min: -4096, max: 4096 })
  const samples = await fc.sample(
    fc.record({
      x: coordinate,
      y: coordinate,
      z: coordinate,
      frequency: fc.integer({ min: 20, max: 3500 }),
      flag: fc.boolean(),
      text: fc.string({
        unit: fc.constantFrom('a', '中', '0', ' ', '🚀', '"', '\\'),
        maxLength: 10,
      }),
      size: fc.integer({ min: 1, max: 160 }),
      nested: fc.boolean(),
    }),
    { seed: boundarySeed, numRuns: 192 },
  )
  const cases = samples.map((sample, index) => ({
    ...sample,
    index,
    first: 1 - Math.exp((-2 * Math.PI * sample.frequency) / 8000),
  }))
  const source = `
import {AudioBuffer,AudioLevel,CloudTarget,CloudValue,InstanceShaderValue,JsonCodec,Log,LogLevel,NanoVG,Scene,ScoreValue,UI,Vector3,Yoga} from 'maker'
import {UI as Widgets} from 'maker/ui'
function log(message:string){Log.instance.Write(LogLevel.LOG_INFO,'BOUNDARY '+message)}
export class Game {
 static start(){
  const rows=${JSON.stringify(cases)}
  const scene=Scene.create()
  const parent=scene.CreateChild('parent')
  const drawable=parent.CreateComponent('StaticModel').base
  const layout=Yoga.NodeNew()
  const audio=AudioBuffer.create(8000,0.01)
  const frequencies=AudioBuffer.create(8000,0.01)
  for(const row of rows){
   function check(ok:boolean,label:string){
     if(!ok) throw new Error('seed=${boundarySeed} case='+row.index+' '+label)
   }
   const name='item'+row.index
   const owner=row.nested?parent:scene
   const node=owner.CreateChild(name)
   const point=Vector3.create(row.x,row.y,row.z)
   node.SetPosition(point)
   const position=owner.GetChild(name).GetPosition()
   check(position.x===row.x && position.y===row.y && position.z===row.z,'position')
   drawable.SetInstanceShaderParameter('offset',InstanceShaderValue.Vector3(point))
   const offset=drawable.GetInstanceShaderParameter('offset').GetVector3()
   check(offset.x===row.x && offset.y===row.y && offset.z===row.z,'shader')
   Yoga.NodeStyleSetWidth(layout,row.size)
   check(Yoga.NodeStyleGetWidth(layout).value===row.size,'layout')
   const level=row.flag?AudioLevel.constant(row.frequency):AudioLevel.samples(frequencies.Fill(row.frequency))
   const sample=audio.Fill(1).OnePole(level).GetSample(0)
   check(Math.abs(sample-row.first)<0.00001,'audio '+sample+' vs '+row.first)
   const target=CloudTarget.world(row.size,row.index+1)
   check(target.playerId.isNone()&&target.ownerId.mapOr(false,id=>id===row.size)&&target.worldId.mapOr(false,id=>id===row.index+1),'target')
   const values=CloudValue.array([ScoreValue.number(row.x).read(),ScoreValue.text(row.text).read(),CloudValue.flag(row.flag)])
   const record=ScoreValue.record({values}).read()
   const copy=JsonCodec.decode(JsonCodec.encode(record)).field('values')
   check(copy.mapOr(false,list=>
     list.at(0).flatMap(v=>v.asNumber()).mapOr(false,n=>n===row.x)&&
     list.at(1).flatMap(v=>v.asText()).mapOr(false,s=>s===row.text)&&
     list.at(2).flatMap(v=>v.asFlag()).mapOr(false,b=>b===row.flag)&&
     list.at(3).isNone()),'cloud')
  }
  frequencies.Release()
  audio.Release()
  Yoga.NodeFree(layout)
  scene.Clear()
  Widgets.Init({theme:'default-dark',scale:1})
  const root=Widgets.Panel({width:200,height:200})
  for(const row of rows.slice(0,12)){
   const props={width:row.size,height:row.size}
   const item=row.flag?Widgets.Label(props):Widgets.Panel(props)
   root.AddChild(item)
   UI.SetRenderCallback(item,ctx=>{
     NanoVG.Save(ctx)
     NanoVG.BeginPath(ctx)
     NanoVG.Rect(ctx,0,0,row.size,row.size)
     NanoVG.FillColor(ctx,NanoVG.RGB(row.size,10,20))
     NanoVG.Fill(ctx)
     NanoVG.Restore(ctx)
     log('draw '+row.index)
   })
  }
  Widgets.SetRoot(root)
  log('verified '+rows.length)
 }
}`
  const messages: string[] = []
  const report = await executeContract(source, t.signal, (line) => messages.push(line))
  const context = 'seed=' + boundarySeed + ' ' + messages.slice(-18).join('\n')
  assert.ok(
    messages.some((line) => line.endsWith('BOUNDARY verified ' + cases.length)),
    context,
  )
  for (const row of cases.slice(0, 12))
    assert.ok(
      messages.some((line) => line.endsWith('BOUNDARY draw ' + row.index)),
      context,
    )
  assert.ok(RuntimeReport.assessReport(report, 5, true).passed, context)
  t.diagnostic('随机组合 ' + cases.length + '，种子 ' + boundarySeed)
})

/**
 * 用相同的游戏编译入口验证每条反例，防止缺少导入、语法错误等无关诊断替代类型错误。
 * @need verification: ver-sdk-option-boundary
 */
async function rejectInvalidCalls(
  instances: ReadonlyMap<string, ts.Type>,
  checker: ts.TypeChecker,
) {
  const lines = [
    "import * as Api from 'maker'",
    "import { UI } from 'maker/ui'",
    "import {assets} from 'maker/assets'",
    "import type {Option} from 'static-oop-for-aot'",
    'declare function accept<T>(value:T):void',
    'declare function shape<T>():Pick<T,keyof T>',
    'declare const drawable: Api.Drawable, audio: Api.AudioBuffer, compute: Api.ComputeDispatch',
    'const widget = UI.Panel({})',
    'export class Game { static start() {} }',
  ]
  const expected = new Map<number, number>()
  const reject = (text: string, code = 2345) => {
    expected.set(lines.length, code)
    lines.push(text)
  }
  for (const name of instances.keys()) {
    reject('accept<Api.' + name + '>(shape<Api.' + name + '>())')
  }
  const inputs = await fc.sample(
    fc.record({
      type: fc.constantFrom(...instances.keys()),
      value: fc.oneof(fc.integer(), fc.boolean(), fc.string({ maxLength: 12 }), fc.constant(null)),
    }),
    { seed: boundarySeed, numRuns: 512 },
  )
  for (const { type, value } of inputs)
    reject('accept<Api.' + type + '>(' + JSON.stringify(value) + ')')
  // 对同一个入口的各重载，只有参数类型一致的位置才可确定替换后不会命中另一条合法签名。
  const groups = Map.groupBy(generateCalls('public').calls, (c) => c.receiver + ' ' + c.target)
  const names = [...instances.keys()]
  const slots = [...groups.values()].flatMap((group) => {
    const call = group.reduce((a, b) => (a.args.length >= b.args.length ? a : b))
    return call.args.flatMap((arg, k) => {
      if (
        !arg.startsWith('Api.') ||
        !instances.has(arg.slice(4)) ||
        !group.every((c) => c.args[k] === arg || k >= c.args.length)
      )
        return []
      const candidates = new Set(
        group.filter((c) => c.args.length === call.args.length).map((c) => c.origin),
      )
      return [
        { call, k, type: instances.get(arg.slice(4))!, code: candidates.size > 1 ? 2769 : 2345 },
      ]
    })
  })
  assert.ok(slots.length > 0)
  const offsets = await fc.sample(fc.integer({ min: 0, max: names.length - 1 }), {
    seed: boundarySeed,
    numRuns: slots.length,
  })
  for (const [i, { call, k, type, code }] of slots.entries()) {
    const start = offsets[i]!
    const other = names
      .slice(start)
      .concat(names.slice(0, start))
      .find((name) => !checker.isTypeAssignableTo(instances.get(name)!, type))!
    const args = call.args.with(k, 'Api.' + other)
    lines.push(probe(call, 2 * i).replaceAll('\n', ' '))
    reject(probe({ ...call, args }, 2 * i + 1).replaceAll('\n', ' '), code)
  }
  reject('Api.NanoVG.Save(Api.Engine.instance)')
  reject('Api.NanoVG.Save({base: Api.Engine.instance.base})')
  reject('drawable.SetInstanceShaderParameter("color","red")')
  reject('audio.OnePole(440)')
  reject('compute.SetShaderParameter("value",false)')
  reject('compute.SetShaderParameter("value",Api.InstanceShaderValue.number(1))')
  reject('Api.Yoga.NodeReset(Api.Yoga.ConfigGetDefault())')
  reject('Api.UI.SetRenderCallback(widget,(ctx:number)=>{})')
  reject('Api.UI.SetUpdateCallback(widget,(dt:string)=>{})')
  reject('Api.UI.SetCustomRenderChildrenCallback(widget,(_ctx,draw)=>draw("invalid"))', 2554)
  reject('Api.UI.SetCustomRenderChildrenCallback(widget,(_ctx,draw:()=>number)=>{})')
  reject('Api.UI.SetRenderCallback(widget,ctx=>ctx.native)', 2339)
  reject('widget.Render=()=>{}', 2339)
  const { result } = compileContract(new Map([['sdk-contract', lines.join('\n')]]))
  for (const issue of result.issues) {
    const file = issue.file!
    const line = file.getLineAndCharacterOfPosition(issue.start!).line
    const label =
      'seed=' +
      boundarySeed +
      ' 行 ' +
      (line + 1) +
      ' ' +
      lines[line] +
      ' ' +
      ts.flattenDiagnosticMessageText(issue.messageText, ' ')
    assert.equal(basename(file.fileName), 'sdk-contract.ts', label)
    assert.equal(issue.code, expected.get(line), label)
    expected.delete(line)
  }
  assert.deepEqual(
    [...expected.keys()].slice(0, 10).map((i) => lines[i]),
    [],
    'seed=' + boundarySeed + ' 以下反例未被拒绝',
  )
  assert.equal(result.files.length, 0)
  return result.issues.length
}

/**
 * @need verification: ver-sdk-probe
 * @need verification: ver-sdk-option-boundary
 */
test('逐项核对原始继承图、父类视图和只读引用', async (t) => {
  const roots = ['src/sdk/raw.d.ts', 'src/sdk/index.d.ts']
  const program = ts.createProgram(roots, {
    module: ts.ModuleKind.NodeNext,
    target: ts.ScriptTarget.ES2024,
    strict: true,
    types: [],
    noEmit: true,
    skipLibCheck: false,
  })
  const checker = program.getTypeChecker()
  const module = checker.getAmbientModules().find((s) => s.name === '"maker/internal"')!
  const raw = new Map(
    checker.getExportsOfModule(module).map((s) => [s.name, checker.getDeclaredTypeOfSymbol(s)]),
  )
  const index = program.getSourceFile(roots[1]!)!
  const published = new Map(
    checker
      .getExportsOfModule(checker.getSymbolAtLocation(index)!)
      .map((s) => [
        s.name,
        checker.getDeclaredTypeOfSymbol(
          s.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s,
        ),
      ]),
  )
  const classes = new Map<string, string>()
  const instances = new Map<string, ts.Type>()
  for (const file of readdirSync('src/sdk/facade')) {
    const ast = sourceFile(file, readFileSync(join('src/sdk/facade', file), 'utf8'))
    for (const cls of ast.statements) {
      if (!ts.isClassDeclaration(cls) || !cls.name || !published.has(cls.name.text)) continue
      if (
        cls.members.some(
          (member) =>
            !ts.isConstructorDeclaration(member) &&
            !(ts.getCombinedModifierFlags(member) & ts.ModifierFlags.Static),
        )
      ) {
        instances.set(cls.name.text, published.get(cls.name.text)!)
      }
      const handle = cls.members.find((m) => m.name?.getText() === 'native')
      if (
        !handle ||
        !ts.isPropertyDeclaration(handle) ||
        !handle.type ||
        !ts.isTypeReferenceNode(handle.type)
      )
        continue
      const type = handle.type.typeName.getText()
      if (type.startsWith('Raw.')) classes.set(type.slice(4), cls.name.text)
    }
  }
  // 以公开声明的显式继承为准。引擎继承通过 base 暴露，不允许把包装类结构相似当作继承。
  let pairs = 0
  for (const [name, source] of instances) {
    const parents = new Set<ts.Type>()
    const collect = (type: ts.Type): void => {
      parents.add(type)
      for (const parent of type.getBaseTypes()!) collect(parent)
    }
    collect(source)
    for (const [other, target] of instances) {
      assert.equal(
        checker.isTypeAssignableTo(source, target),
        parents.has(target),
        name + ' → ' + other,
      )
      pairs++
    }
  }
  assert.ok(instances.size >= classes.size)
  t.diagnostic('公开实例类型 ' + instances.size + '，赋值关系 ' + pairs)
  t.diagnostic(
    '拒绝无效调用 ' + (await rejectInvalidCalls(instances, checker)) + '，种子 ' + boundarySeed,
  )
  let edges = 0,
    members = 0
  for (const e of facts) {
    if (e.kind !== 'class' || !e.declaration.startsWith(e.name + ' : ')) continue
    const parent = e.declaration.slice(e.name.length + 3).split(' ')[0]!
    if (parent === 'table') continue
    const child = raw.get(e.name)!
    const own = new Set(
      facts
        .filter((item) => item.owner === e.name && item.invocation === 'instance')
        .map((item) => item.name),
    )
    for (const field of raw.get(parent)!.getProperties()) {
      if (own.has(field.name)) continue
      const actual = child.getProperty(field.name)
      assert.ok(actual, e.name + '.' + field.name)
      assert.ok(
        checker
          .getRootSymbols(actual)
          .every((symbol) => checker.getRootSymbols(field).includes(symbol)) &&
          checker
            .getRootSymbols(field)
            .every((symbol) => checker.getRootSymbols(actual).includes(symbol)),
        e.name + '.' + field.name + ' 来源不同',
      )
      members++
    }
    const wrapper = published.get(classes.get(e.name)!)!
    const base = wrapper?.getProperty('base')
    assert.ok(base, e.name + ' -> ' + parent)
    const view = checker.getTypeOfSymbolAtLocation(base, index)
    const expected = published.get(classes.get(parent)!)!
    const actual = view.aliasSymbol?.name === 'Omit' ? view.aliasTypeArguments![0] : view
    assert.ok(
      actual?.getSymbol() === expected.getSymbol(),
      e.name + ' -> ' + parent + ' 实际 ' + checker.typeToString(view),
    )
    for (const field of expected.getProperties()) {
      const method = field.valueDeclaration
      // Omit 只保留 keyof 可见的成员，私有身份由上面的赋值关系单独验证。
      if (method && ts.getCombinedModifierFlags(method) & ts.ModifierFlags.Private) {
        if (view.aliasSymbol?.name === 'Omit') assert.ok(!view.getProperty(field.name))
        continue
      }
      const implementation =
        method && ts.isMethodDeclaration(method) ? method.name.getText() : field.name
      if (own.has(implementation)) continue
      if (!view.getProperty(field.name)) {
        const original = classes.get(parent)!
        const file = method!
          .getSourceFile()
          .fileName.replace('/public/', '/facade/')
          .replace('.d.ts', '.ts')
        const ast = sourceFile(file, readFileSync(file, 'utf8'))
        const cls = ast.statements.find(
          (d) => ts.isClassDeclaration(d) && d.name?.text === original,
        )
        assert.ok(cls && ts.isClassDeclaration(cls))
        const source = cls.members.find(
          (m) => m.name?.getText() === field.name && ts.isMethodDeclaration(m) && m.body,
        )
        assert.ok(
          source && [...own].some((name) => source.getText().includes('.native.' + name + '(')),
          e.name + '.base.' + field.name + ' 未在子类重写',
        )
        continue
      }
      assert.ok(view.getProperty(field.name), e.name + '.base.' + field.name)
    }
    edges++
  }
  assert.ok(edges > 0 && members > 0)
  const root = published.get('JSONFile')!.getProperty('GetRoot')!
  const value = checker
    .getTypeOfSymbolAtLocation(root, index)
    .getCallSignatures()[0]!
    .getReturnType()
  const read = value.getProperty('Get')!
  const child = checker
    .getTypeOfSymbolAtLocation(read, index)
    .getCallSignatures()[0]!
    .getReturnType()
  for (const view of [value, child]) {
    assert.ok(!view.getProperty('SetInt'))
    assert.ok(!view.getProperty('Clear'))
    assert.equal(checker.isTypeAssignableTo(view, published.get('JSONValue')!), false)
  }
  assert.ok(published.get('JSONValue')!.getProperty('SetInt'))
  t.diagnostic('原生继承关系 ' + edges + '，继承成员 ' + members)
})
