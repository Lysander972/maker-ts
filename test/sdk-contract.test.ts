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
  return samples.flatMap((items, i) => {
    const array = i % 2 === 0
    const literal = array
      ? '[' + items.map((a) => a.code).join(',') + ']'
      : '{' + items.map((a, j) => 'v' + j + ':' + a.code).join(',') + '}'
    const data = array
      ? items.map((a) => a.value)
      : Object.fromEntries(items.map((a, j) => ['v' + j, a.value]))
    const expected = JSON.stringify(data)
    return [literal, 'pass(' + literal + ')'].map((expr) => ({
      expression: 'JSON.stringify(' + expr + ')',
      expected,
    }))
  })
}

async function storageCases() {
  const list = fc.array(fc.integer(), { maxLength: 4 })
  const samples = await fc.sample(
    fc.record({
      skinShards: fc.oneof(fc.constant([]), list),
      queues: fc.array(fc.oneof(fc.constant([]), list), { maxLength: 4 }),
      daily: fc.boolean(),
      timestamp: fc.integer(),
    }),
    { seed: jsonSeed, numRuns: 256 },
  )
  return samples.flatMap(({ skinShards, queues, daily, timestamp }) => {
    const save = { skinShards }
    const runs = daily ? { daily: { queues } } : {}
    const fields = { save, runs }
    const payload = { ...fields, timestamp }
    const args = [skinShards, queues, daily, timestamp].map((v) => JSON.stringify(v)).join(',')
    return [
      { expression: 'JSON.stringify(makeFields(' + args + '))', expected: JSON.stringify(fields) },
      { expression: 'writePayload(' + args + ')', expected: JSON.stringify(payload) },
      {
        expression: 'JSON.stringify(pass(' + JSON.stringify(payload) + '))',
        expected: JSON.stringify(payload),
      },
      {
        expression: 'JSON.stringify(clearList(' + JSON.stringify(skinShards) + '))',
        expected: '[]',
      },
    ]
  })
}

const storageSource = `
interface Cosmetics {skinShards: number[]}
interface Save extends Cosmetics {}
export interface Fields {
  save: Save
  runs: { daily?: { queues: readonly number[][] } }
}
export function pass(value: object): object { return value }
export function clearList(values: number[]): object {
  values.push(1)
  values.length = 0
  return values
}
export function makeFields(skinShards: number[], queues: number[][], daily: boolean, timestamp: number): Fields {
  return {save: {skinShards}, runs: daily ? {daily: {queues}} : {}}
}
`

const storageWriter = `
import { pass,clearList,makeFields,type Fields } from './storage-source.js'
interface Payload extends Fields { timestamp: number }
function writePayload(skinShards: number[], queues: number[][], daily: boolean, timestamp: number) {
  const fields: Fields = makeFields(skinShards, queues, daily, timestamp)
  const payload: Payload = {...fields, timestamp}
  return JSON.stringify(payload)
}
`

async function typedJsonCases() {
  const data = await fc.sample(
    fc.record({
      items: fc.array(fc.oneof(fc.constant([]), fc.array(fc.integer(), { maxLength: 4 })), {
        maxLength: 4,
      }),
      detail: fc.oneof(
        fc.constant(null),
        fc.constant({}),
        fc.record({ enabled: fc.boolean(), more: fc.jsonValue({ maxDepth: 2 }) }),
      ),
      kind: fc.constantFrom('main', 'daily'),
    }),
    { seed: jsonSeed, numRuns: 64 },
  )
  const types = [
    'Entry',
    'Alias',
    'Readonly<Entry>',
    'Envelope<number[][]>',
    'Main | Daily',
    'object',
  ]
  const expressions = [
    'source',
    'identity(source)',
    '{...source}',
    'new Holder(source).value',
    '[source][0]!',
    'source.kind === "main" ? source : {...source}',
  ]
  const functions: string[] = []
  const cases: { expression: string; expected: string }[] = []
  for (const type of types)
    for (const expression of expressions) {
      const name = 'typed' + functions.length
      functions.push(
        'function ' +
          name +
          '(source: Main | Daily) { const value: ' +
          type +
          ' = ' +
          expression +
          '; return JSON.stringify(value) }',
      )
      for (const value of data)
        cases.push({
          expression: name + '(' + JSON.stringify(value) + ')',
          expected: JSON.stringify(value),
        })
    }
  assert.equal(functions.length, 36)
  assert.equal(cases.length, 2304)
  const source = `
interface Envelope<T> { kind: 'main'|'daily'; detail: unknown; items:T }
interface Entry extends Envelope<number[][]> {}
type Alias = Entry
interface Main extends Entry {kind:'main'}
interface Daily extends Entry {kind:'daily'}
class Holder<T> {constructor(readonly value:T){}}
function identity<T>(value:T):T {return value}
${functions.join('\n')}
`
  return { cases, source }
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
  const typed = await typedJsonCases()
  const comparisons = [
    ...generated,
    ...(await dynamicJsonCases()),
    ...(await storageCases()),
    ...typed.cases,
  ]
  // 每个批次会占用一个 Lua 局部变量，与矩阵里的类型用例函数共享 200 个槽位。
  const batchSize = 64
  const batches = Array.from(
    { length: Math.ceil(comparisons.length / batchSize) },
    (_, i) =>
      'function batch' +
      i +
      '(){\n' +
      comparisons
        .slice(i * batchSize, (i + 1) * batchSize)
        .map(
          ({ expression, expected }, offset) =>
            'compare(' +
            (i * batchSize + offset) +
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
${storageWriter}
${typed.source}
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
    const missing = (): unknown => undefined
    verify(JSON.stringify(pass([1,missing()])), '[1,null]')
    const mutableSparse: unknown[] = [missing()]
    mutableSparse.push(2)
    verify(JSON.stringify(mutableSparse), '[null,2]')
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
    verify(JSON.stringify(pass([])), '[]')
    verify(JSON.stringify(pass({})), '{}')
    verify(JSON.stringify({values: [1,2].filter(() => false)}), '{"values":[]}')
    verify(JSON.stringify({toJSON() {return []}}), '[]')
    verify(JSON.stringify({x: 1}, (k,v)=>k === 'x' ? [] : v), '{"x":[]}')
    verify(JSON.stringify({x: null, y: undefined}, (k,v)=>v === null ? 'null' : v), '{"x":"null"}')
    verify(JSON.stringify({x: 1}, (k,v)=>k === 'x' ? null : v), '{"x":null}')
    const patch = {b: [], t: {}, a: null}
    verify(JSON.stringify({...patch, t: [1], y: false}), '{"b":[],"t":[1],"a":null,"y":false}')
    const mutableList: number[] = []
    mutableList.push(9)
    verify(JSON.stringify(mutableList), '[9]')
    mutableList.pop()
    verify(JSON.stringify(mutableList), '[]')
    verify(JSON.stringify([...mutableList]), '[]')
    verify(JSON.stringify({a: 1, b: 2}, []), '{}')
    let propagated = false
    try { JSON.stringify({key: 1}, () => {throw new Error('replacer')}) }
    catch (error) { propagated = error instanceof Error && error.message === 'replacer' }
    verify(propagated, true)
    log.Write(LOG_INFO, 'PASS_json_stringify')
  }
}`
  const messages: string[] = []
  const report = await executeContract(
    source,
    t.signal,
    (line) => messages.push(line),
    new Map([['storage-source', storageSource]]),
  )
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
      ' typed=' +
      typed.cases.length +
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

async function jsonSyntax(seed: number) {
  const space = fc.constantFrom('', ' ', '\n', '\r\n\t', '\t ')
  const key = fc.constantFrom(
    'x',
    '0',
    '2',
    '10',
    '01',
    'a',
    '',
    'constructor',
    '4294967294',
    '4294967295',
    '\\u0078',
    'a\\"b',
    '\\\\',
  )
  const atom = fc.oneof(
    fc.constantFrom(
      'true',
      'false',
      'null',
      '{}',
      '[]',
      '""',
      '"\\u0000"',
      '"\\uD83D\\uDE80"',
      '"\\u4e2d"',
      '"\\n\\t\\r\\b\\f\\/\\\\\\""',
    ),
    fc
      .tuple(
        fc.integer(),
        fc.nat(999),
        fc.constantFrom('e', 'E'),
        fc.constantFrom('+', '-'),
        fc.nat(270),
      )
      .map(([whole, frac, e, sign, power]) => String(whole) + '.' + frac + e + sign + power),
  )
  const samples = await fc.sample(
    fc.record({
      key,
      atom,
      space,
      other: atom,
      position: fc.nat(128),
      token: fc.constantFrom(
        '',
        '-',
        ']',
        '[',
        '{',
        '}',
        ':',
        ',',
        '"',
        '\\',
        '0',
        'e',
        '\n',
        '\t',
        'x',
        '?',
      ),
    }),
    { seed, numRuns: 192 },
  )
  const valid: string[] = []
  const invalid: string[] = []
  for (const { key, atom, other, space, position, token } of samples) {
    const name = '"' + key + '"'
    const text =
      space +
      '{' +
      name +
      ':' +
      space +
      atom +
      ',"z":[' +
      other +
      ',' +
      space +
      atom +
      '],' +
      name +
      ':' +
      other +
      '}' +
      space
    JSON.parse(text)
    valid.push(text)
    const pos = position % text.length
    for (const edited of [
      text.slice(0, pos),
      text.slice(0, pos) + token + text.slice(pos + 1),
      text.slice(0, pos) + token + text.slice(pos),
    ]) {
      try {
        JSON.parse(edited)
        valid.push(edited)
      } catch (error) {
        assert.ok(error instanceof SyntaxError)
        invalid.push(edited)
      }
    }
  }
  assert.ok(valid.length > samples.length && invalid.length > samples.length)
  return { valid, invalid }
}

/**
 * @need verification: ver-json-stringify
 */
test('JSON.parse 在 Maker Runtime 中与 Node 对照解析、还原函数及双向往返', async (t) => {
  const seeds = [jsonSeed, 0xa1b2c3]
  const syntax = await Promise.all(seeds.map(jsonSyntax))
  const samples = (
    await Promise.all(
      seeds.map(async (seed) => fc.sample(fc.jsonValue({ maxDepth: 4 }), { seed, numRuns: 384 })),
    )
  ).flat()
  const texts = [
    ...syntax.flatMap((group) => group.valid),
    ...samples.map((value, i) => JSON.stringify(value, null, i % 3)),
    ...inputs.map((value) => JSON.stringify(value)),
    '{"z":0,"2":[],"a":null,"1":{},"z":3}',
    '{"__proto__":{},"constructor":[null],"null":"array","array":"null"}',
    ' [ null, [], {}, [ [], null ], false, 0, "" ] ',
    '1e-7',
    '-0',
    '1e21',
    '9007199254740993',
    '2.918147319276732e-92',
    '5e-324',
    '1.7976931348623157e308',
    '{"z":null,"a":[],"b":{"a":null},"k":[{}],"x":1}',
  ]
  const cases = texts.map((text) => {
    const order: string[] = []
    const revived: unknown = JSON.parse(text, (key, value: unknown) => {
      order.push(key)
      return key === '0' || key === 'x' ? undefined : value
    })
    const parsed: unknown = JSON.parse(text)
    return [text, JSON.stringify(parsed), JSON.stringify(revived), JSON.stringify(order)]
  })
  const invalid = [
    ...syntax.flatMap((group) => group.invalid),
    '',
    'undefined',
    'NaN',
    'Infinity',
    '[1,]',
    '{x:1}',
    '{"a":}',
    'true false',
    '01',
    '"unterminated',
    '[',
    'null x',
    ...samples
      .slice(0, 96)
      .flatMap((value) => [JSON.stringify(value) + '?', '[' + JSON.stringify(value) + ',]']),
  ]
  for (const text of invalid) assert.throws(() => JSON.parse(text), SyntaxError)
  const source = `
declare const log: { Write(level: number, text: string): void }
declare const LOG_INFO: number
function check(ok: boolean, label: string) {
  if (!ok) throw new Error('JSON_PARSE_DIFF ' + label)
}
function local(JSON: {parse(s: string): number}) { return JSON.parse('xyz') }
function same(actual: unknown, expected: unknown, label: string): void {
  if (expected === null || typeof expected !== 'object') {
    check(actual === expected, label)
    return
  }
  if (Array.isArray(expected)) {
    if (!Array.isArray(actual)) throw new Error('JSON_PARSE_DIFF ' + label)
    check(actual.length === expected.length, label)
    for(let j=0;j<expected.length;j++) same(actual[j], expected[j], label+'['+j+']')
    return
  }
  if (actual === null || typeof actual !== 'object' || Array.isArray(actual))
    throw new Error('JSON_PARSE_DIFF ' + label)
  const names = Object.keys(expected)
  const keys = Object.keys(actual)
  check(keys.length === names.length, label)
  for(const [j,key] of names.entries()) {
    check(keys[j] === key, label)
    same((actual as Record<string,unknown>)[key], (expected as Record<string,unknown>)[key], label+'.'+key)
  }
}
function compare(i: number, text: string, expected: string, revived: string, order: string, reference: unknown) {
  const value: unknown = JSON.parse(text)
  same(value,reference,'value '+i+' root')
  const encoded = JSON.stringify(value)
  check(encoded === expected, 'encode ' + i + ' ' + encoded)
  const copy: unknown = JSON.parse(encoded)
  same(copy,reference,'copy '+i+' root')
  check(JSON.stringify(copy) === expected, 'copy ' + i)
  const fromValue: unknown = JSON.parse(JSON.stringify(reference))
  same(fromValue,reference,'roundtrip '+i+' root')
  const keys: string[] = []
  const result: unknown = JSON.parse(text, (key, item) => {
    keys.push(key)
    return key === '0' || key === 'x' ? undefined : item
  })
  check(JSON.stringify(result) === revived, 'revived ' + i + ' ' + JSON.stringify(result))
  check(JSON.stringify(keys) === order, 'order ' + i + ' ' + JSON.stringify(keys))
}
export class Game {
  static start() {
    check(local({ parse(s: string) {return s.length} }) === 3, 'local')
    const item: {list: unknown[], record: object, empty: null, flags: boolean[]} =
      JSON.parse('{"list":[],"record":{},"empty":null,"flags":[false,true]}')
    check(Array.isArray(item.list) && !Array.isArray(item.record), 'container')
    check(item.empty === null && 'empty' in item && !('absent' in item), 'null')
    check(item.flags[0] === false && item.flags[1] === true, 'flags')
    const negativeZero: number = JSON.parse('-0')
    check(1 / negativeZero === -Infinity, 'negative zero')
    check(JSON.parse('null') === null && JSON.parse('null') !== undefined, 'null identity')
    const rec: {z: number, a: null, x: unknown[]} = JSON.parse('{"z":1,"a":null,"x":[]}')
    check(Object.keys(rec).join(',') === 'z,a,x', 'keys')
    rec.x.push([])
    check(JSON.stringify(rec) === '{"z":1,"a":null,"x":[[]]}', 'mutation')
    const dropped: unknown = JSON.parse('null', () => undefined)
    check(dropped === undefined, 'root deletion')
    const nullValue: unknown = null
    const absent: undefined = undefined
    check(absent == null, 'undefined remains nullish with JSON enabled')
    check(nullValue === null, 'local null identity')
    check(JSON.stringify(nullValue) === 'null', 'local null serialization')
    check(JSON.stringify(absent) === undefined, 'undefined serialization')
    check((nullValue ?? 7) === 7 && (absent ?? 8) === 8, 'nullish fallback')
    check((nullValue || 9) === 9 && (nullValue && 11) === nullValue, 'null short circuit')
    check(!nullValue && !!nullValue === false, 'null truthiness')
    let selected = 0
    if (nullValue) selected = 1
    check(selected === 0 && (nullValue ? 2 : 3) === 3, 'null condition')
    let fallbacks = 0
    const fallback = nullValue ?? (++fallbacks)
    check(fallback === 1 && fallbacks === 1, 'lazy nullish fallback')
    let propagated = false
    try {JSON.parse('[]', () => {throw new Error('callback')})}
    catch(error) {propagated = error instanceof Error && error.message === 'callback'}
    check(propagated, 'callback error')
    const [a,b] = string.find('abc','b')
    check(a === 2 && b === 2, 'Lua multiple returns')
    ${cases.map((row, i) => 'compare(' + i + ',' + row.map((v) => JSON.stringify(v)).join(',') + ',' + row[1] + ')').join('\n')}
    for (const [i,text] of ${JSON.stringify(invalid)}.entries()) {
      let rejected = false
      try {JSON.parse(text)} catch (error) {rejected = error instanceof SyntaxError}
      check(rejected, 'invalid ' + i)
    }
    log.Write(LOG_INFO, 'PASS_json_parse')
  }
}`
  const messages: string[] = []
  const report = await executeContract(source, t.signal, (line) => messages.push(line))
  const failed = messages
    .find((line) => line.includes('JSON_PARSE_DIFF '))
    ?.split('JSON_PARSE_DIFF ')[1]
  t.diagnostic(
    'JSON.parse seeds=' + seeds.join(',') + ' cases=' + cases.length + ' invalid=' + invalid.length,
  )
  assert.ok(
    messages.some((line) => line.includes('PASS_json_parse')),
    JSON.stringify(
      failed && (failed.startsWith('invalid ') ? invalid : cases)[Number(failed.split(' ')[1])],
    ) +
      '\n' +
      messages.slice(-16).join('\n'),
  )
  assert.ok(
    RuntimeReport.assessReport(report, 5, true).passed,
    JSON.stringify(report).slice(0, 1500),
  )
})

/**
 * @need verification: ver-json-stringify
 */
test('仅有局部 JSON 对象的脚本保持 TSTL 原生转换', () => {
  const files = compile(
    new Map([
      [
        'sdk-contract',
        `
    function local(JSON: {parse(input: string): number; stringify(input:number):number}, value: unknown) {
      if (value) return JSON.parse("a")
      return !value ? JSON.stringify(2) : 3
    }
    export class Game {
      static start() {
        const result = local({parse(text:string) {return text.length}, stringify(n:number){return n}}, null)
        if (result !== 2) throw new Error("local JSON")
      }
    }
  `,
      ],
    ]),
  )
  const entry = files.get('test/sdk-contract.lua')
  assert.ok(entry)
  assert.ok(!entry.includes('____makerJson'))
})

interface JsonAction {
  op: string
  key: string
  index: number
  value: unknown
  mode: number
}

/**
 * 此函数同时交给 Node 和正式游戏编译链。每一步都读取实际容器，避免后续清空掩盖先前差异。
 * @fallback pop 取到 undefined 时用同名字符串记录，避免结果数组序列化时将它与 null 混淆。
 * @fallback shift 取到 undefined 时同样保留字符串标记，区分空位与显式 null。
 */
function jsonSteps(steps: JsonAction[]): string[] {
  const fields: Record<string, unknown> = { z: 1, a: null }
  const list: unknown[] = [1, 2]
  const results: string[] = []
  for (const step of steps) {
    const { op, key, index, value, mode } = step
    const trace: string[] = []
    const change = (name: string, item: unknown): unknown => {
      trace.push(name)
      if (name !== 'entry') return item
      if (mode === 1) return undefined
      if (mode === 2) return null
      if (mode === 3) return []
      if (mode === 4) throw new Error('callback')
      return item
    }
    let output = ''
    try {
      switch (op) {
        case 'set':
          fields[key] = value
          break
        case 'exprSet': {
          const assigned = (fields[key] = value)
          output = JSON.stringify(assigned)
          break
        }
        case 'delete':
          delete fields[key]
          break
        case 'deleteExpr':
          output = JSON.stringify(delete fields[key])
          break
        case 'assign': {
          const assigned = Object.assign(fields, { [key]: value })
          output = JSON.stringify(assigned)
          break
        }
        case 'write':
          list[index] = value
          break
        case 'exprWrite': {
          const assigned = (list[index] = value)
          output = JSON.stringify(assigned)
          break
        }
        case 'hole':
          delete list[index]
          break
        case 'resize':
          output = JSON.stringify((list.length = index))
          break
        case 'push':
          output = JSON.stringify(list.push(value))
          break
        case 'pop':
          output = JSON.stringify(list.pop()) ?? 'undefined'
          break
        case 'shift':
          output = JSON.stringify(list.shift()) ?? 'undefined'
          break
        case 'unshift':
          output = JSON.stringify(list.unshift(value))
          break
        case 'splice':
          output = JSON.stringify(list.splice(index, mode, value))
          break
        case 'reverse':
          output = JSON.stringify(list.reverse())
          break
        case 'fill':
          output = JSON.stringify(list.fill(value, index, index + mode))
          break
        case 'sort':
          output = JSON.stringify(
            list.sort((a, b) => {
              const left = JSON.stringify(a)
              const right = JSON.stringify(b)
              return left < right ? -1 : left > right ? 1 : 0
            }),
          )
          break
        case 'sparseSort':
          list.length = 0
          list.length = 4
          list[0] = 3
          list[2] = 1
          list.sort((a, b) => Number(a) - Number(b))
          break
        case 'replace':
          output = JSON.stringify({ entry: value, tail: false }, change, index)
          break
        case 'revive':
          output = JSON.stringify(JSON.parse(JSON.stringify({ entry: value, tail: false }), change))
          break
        case 'custom':
          output = JSON.stringify(
            {
              entry: {
                toJSON(name: string) {
                  trace.push(name)
                  return value
                },
              },
            },
            change,
          )
          break
        case 'cycle': {
          const root: { entry: unknown; child?: object } = { entry: value }
          const child = { parent: root }
          root.child = child
          output = JSON.stringify(root)
          break
        }
        default:
          throw new Error('unhandled operation')
      }
    } catch (error) {
      if (error instanceof TypeError && op === 'cycle') output = 'TypeError'
      else if (error instanceof Error && error.message === 'callback') output = 'callback'
      else throw error
    }
    results.push(
      JSON.stringify([
        fields,
        Object.keys(fields),
        list,
        list.length,
        Object.keys(list),
        output,
        trace,
      ]),
    )
  }
  return results
}

/**
 * @need verification: ver-json-stringify
 */
test('JSON 连续操作差分模糊测试覆盖字段、稀疏数组、回调和异常', async (t) => {
  const seeds = [0x9137, 0x7a84, 0xef31, 0x4109]
  const operations = [
    'set',
    'delete',
    'deleteExpr',
    'assign',
    'write',
    'exprSet',
    'exprWrite',
    'hole',
    'resize',
    'push',
    'pop',
    'shift',
    'unshift',
    'splice',
    'fill',
    'sort',
    'sparseSort',
    'reverse',
    'replace',
    'revive',
    'custom',
    'cycle',
  ]
  const action = (values: fc.Arbitrary<unknown>) =>
    fc.record({
      op: fc.constantFrom(...operations),
      key: fc.constantFrom('a', 'z', 'b', 'x', '10', '2', '01', '', 'constructor', '中文', 'x.y'),
      index: fc.integer({ min: 0, max: 9 }),
      value: values,
      mode: fc.integer({ min: 0, max: 4 }),
    })
  const atoms = fc.oneof(
    fc.constant(null),
    fc.boolean(),
    fc.integer(),
    fc.string({ maxLength: 8 }),
    fc.constant([]),
    fc.constant({}),
    fc.record({ items: fc.array(fc.integer(), { maxLength: 3 }) }),
  )
  const runs: { seed: number; index: number; steps: JsonAction[]; expected: string[] }[] = []
  const pairs = new Set<string>()
  const callbacks = new Set<string>()
  for (const seed of seeds) {
    const samples = (
      await Promise.all(
        [atoms, fc.jsonValue({ maxDepth: 3 })].map(async (values) =>
          fc.sample(fc.array(action(values), { minLength: 18, maxLength: 26 }), {
            seed,
            numRuns: 64,
          }),
        ),
      )
    ).flat()
    for (const [index, steps] of samples.entries()) {
      for (const [i, step] of steps.entries()) {
        if (i > 0) pairs.add(steps[i - 1]!.op + ' ' + step.op)
        callbacks.add(step.op + ' ' + step.mode)
      }
      runs.push({ seed, index, steps, expected: jsonSteps(steps) })
    }
  }
  for (const left of operations)
    for (const right of operations) assert.ok(pairs.has(left + ' ' + right), left + ' ' + right)
  for (const op of ['revive', 'replace', 'custom'])
    for (let mode = 0; mode <= 4; mode++) assert.ok(callbacks.has(op + ' ' + mode))
  const count = runs.reduce((total, r) => total + r.steps.length, 0)
  const declarations = sourceFile(
    'sdk-contract.test.ts',
    readFileSync(new URL(import.meta.url), 'utf8'),
  )
    .statements.filter(
      (n) =>
        (ts.isFunctionDeclaration(n) || ts.isInterfaceDeclaration(n)) &&
        (n.name?.text === 'jsonSteps' || n.name?.text === 'JsonAction'),
    )
    .map((n) => n.getText())
    .join('\n')
  const source = `
declare const log: { Write(level: number, text: string): void }
declare const LOG_INFO: number
${declarations}
let count = 0
let differences = 0
function compare(id: number, steps: JsonAction[], expected: string[]) {
  const actual = jsonSteps(steps)
  if(actual.length !== expected.length || actual.length !== steps.length) throw new Error('step count '+id)
  for(const [i,item] of expected.entries()){
    count++
    if (item !== actual[i]) {
      differences++
      if (differences <= 6) log.Write(LOG_INFO, 'STEP_DIFF '+id+' '+i+' '+String(actual[i]))
    }
  }
}
export class Game {
  static start() {
    ${runs.map(({ steps, expected }, id) => 'compare(' + id + ',' + JSON.stringify(steps) + ',' + JSON.stringify(expected) + ')').join('\n')}
    log.Write(LOG_INFO,'JSON_STEPS '+count+' '+differences)
  }
}`
  const messages: string[] = []
  const report = await executeContract(source, t.signal, (line) => messages.push(line))
  const differences = messages
    .filter((line) => line.includes('STEP_DIFF '))
    .map((line) => {
      const [id, position, ...actual] = line.split('STEP_DIFF ')[1]!.split(' ')
      const { seed, index, steps, expected } = runs[Number(id)]!
      return {
        seed,
        index,
        position,
        steps: JSON.stringify(steps.slice(0, Number(position) + 1)),
        expected: expected[Number(position)],
        actual: actual.join(' '),
      }
    })
  const summary = messages.find((line) => line.includes('JSON_STEPS '))?.split('JSON_STEPS ')[1]
  t.diagnostic(
    'JSON seeds=' +
      seeds.join(',') +
      ' runs=' +
      runs.length +
      ' pairs=' +
      pairs.size +
      ' steps/differences=' +
      String(summary),
  )
  assert.deepEqual(differences, [])
  assert.equal(summary, count + ' 0', messages.slice(-14).join('\n'))
  assert.ok(
    RuntimeReport.assessReport(report, 5, true).passed,
    JSON.stringify(report).slice(0, 1500),
  )
})

function executeContract(
  source: string,
  signal: AbortSignal,
  onLine: (line: string) => void,
  modules: ReadonlyMap<string, string> = new Map(),
) {
  const scripts = compile(new Map([...modules, ['sdk-contract', source]]))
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
