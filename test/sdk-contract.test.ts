import { parse, type Expression } from 'luaparse'
import assert from 'node:assert/strict'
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

function compile(inputs: ReadonlyMap<string, string>) {
  const project = new AuthorProject(config, 'sdk-contract')
  for (const [name, text] of inputs) {
    const file = resolve(project.base, 'test', name + '.ts')
    project.virtualSources.set(file, sourceFile(file, text))
  }
  const result = new TypeScriptToLuaCompiler().compile(config, project)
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
 log('behavior ok')
}
`

const entry = `import * as Api from 'maker'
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
 */
test('SDK Runtime 按有效签名执行服务查询', { timeout: 180000 }, async (t) => {
  assert.ok(bindings.length > 0)
  const scripts = compile(new Map([['sdk-contract', entry]]))
  const runtime = new WebEngine(MakerAdapter.load)
  const messages: string[] = []
  const files = new Map([...scripts].map(([name, text]) => ['scripts/' + name, Buffer.from(text)]))
  const report = await runtime.execute(
    runtime.engineFiles(''),
    'test/sdk-contract.lua',
    files,
    480,
    800,
    5,
    t.signal,
    (line) => {
      if (line.includes(']INFOSDK_TEST ')) messages.push(line.split(']INFOSDK_TEST ')[1]!)
    },
  )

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
        const asset = StaticResources.assetArgument(node).getOr(-1)
        const names = args
          .slice(0, count)
          .map((_, i) => (i === asset ? 'assets.image.title$png' : 'arg' + i))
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
    const lines = calls.slice(i, i + batch).map((c, j) => {
      const params = [
        c.receiver,
        ...c.names.map((name, k) => (name.startsWith('assets.') ? '' : name + ': ' + c.args[k])),
      ].filter(Boolean)
      return (
        'export function probe' +
        (i + j) +
        '(' +
        params.join(',') +
        '){return ' +
        c.target +
        '(' +
        c.names.join(',') +
        ')}'
      )
    })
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

/**
 * @need verification: ver-sdk-probe
 */
test('逐项核对原始继承图、父类视图和只读引用', (t) => {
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
  for (const file of readdirSync('src/sdk/facade')) {
    const ast = sourceFile(file, readFileSync(join('src/sdk/facade', file), 'utf8'))
    for (const cls of ast.statements) {
      if (!ts.isClassDeclaration(cls) || !cls.name || !published.has(cls.name.text)) continue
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
