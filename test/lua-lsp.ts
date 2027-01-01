import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { SourceMap } from 'node:module'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, symlinkSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'
import * as lsp from 'vscode-languageserver-protocol/node.js'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'
import { AuthorWorkspace } from './author-workspace.ts'

/**
 * @need verification: verification-lua-lsp
 */
const compiler = new TypeScriptToLuaCompiler()
const executable = join(
  homedir(),
  '.taptap-maker/lua-lsp-venv/Lib/site-packages/maker_lua_lsp/bin/emmylua_ls.exe',
)
const settings = {
  runtime: { version: 'Lua5.4', requireLikeFunction: ['tolua'] },
  workspace: {
    library: [resolve('workspaces/maker-empty-sdk/.emmylua')],
    packages: [resolve('workspaces/maker-empty/urhox-libs')],
  },
  diagnostics: { enable: true, globals: ['tolua'] },
}

function syntaxCases() {
  const sources = new Map<string, string>()
  sources.set(
    'model',
    `
export enum Kind { Start, End }
export abstract class Action { abstract readonly label: string }
export class Move extends Action { readonly label = 'go' }
export class Controller {
  get action(): Partial<{current: Action}> { return {current: new Move()} }
  ready(): boolean { return true }
}
export function actions(item: Action) {
  const rows = [item.label]
  rows.push(...rows)
  rows.unshift('start')
  return item instanceof Move ? rows.concat(['end']) : rows
}
export function identity<T>(value: T): T { return value }`,
  )
  for (const [index, expression] of [
    "input.split('_')",
    "input.split('_', 2)",
    "input.split('')",
    "input.split('_').slice(0, 2)",
    "input.split('_').filter(part => part.length > 0)",
    "input.split('_').map(x => x.trim())",
    "['left', 'right']",
    'Array.from(input)',
    'Object.keys({x: 1, y: 2})',
    "identity(input.split('_'))",
    "input.length > 0 ? input.split('_') : []",
    "[...input.split('_')]",
  ].entries()) {
    for (const [mode, annotation] of ['', ': string[]', ': readonly string[]'].entries()) {
      sources.set(
        'sequence' + index + '_' + mode,
        `
import {identity} from './model'
export function read(input: string) {
  const values${annotation} = ${expression}
  const [a, b] = values
  return [values[0], values[1], a, b, values.length]
}`,
      )
    }
  }
  for (const [index, members] of [
    'A, B',
    'A = 3, B = 5',
    "A = 'a', B = 'b'",
    "A = 1, B = 'b'",
    'A = 4, B = A << 1',
  ].entries()) {
    for (const scope of ['local', 'export', 'nested', 'const']) {
      const declaration =
        (scope === 'export' || scope === 'const' ? scope + ' ' : '') +
        'enum State { ' +
        members +
        ' }'
      sources.set(
        scope + index,
        `
${scope === 'nested' ? '' : declaration}
export function read() {
  ${scope === 'nested' ? declaration : ''}
  return [State.A, State.B]
}`,
      )
    }
  }
  for (const [index, expression] of [
    'control.ready() ? control.action.current : undefined',
    'control.action.current',
    'identity(control.action.current)',
    "ok ? {label: 'a'} : undefined",
    "ok ? {label: 'b'} : null",
    "list.find(x => x.label === 'go')",
    'list[0]',
    'list.pop()',
    'ok ? new Move() : undefined',
    'ok ? new Move() : new Move()',
  ].entries()) {
    for (const [mode, access] of [
      'return action?.label',
      "if (action !== undefined && action !== null) return action.label; return ''",
      "return action != null ? action.label : ''",
      "return action?.label ?? 'idle'",
    ].entries()) {
      sources.set(
        'object' + index + '_' + mode,
        `
import {Controller, Move, identity} from './model'
export function read(ok: boolean) {
  const control = new Controller(), list = [new Move()]
  const action = ${expression}
  ${access}
}`,
      )
    }
  }
  sources.set(
    'merged',
    `
enum Color { Red = 1 }
enum Color { Blue = 2 }
export function read() { return [Color.Red, Color.Blue, Color[1]] }`,
  )
  sources.set(
    'collections',
    `
export function read(keys: string[]) {
  const counts = new Map<string, number>(), unique = new Set(keys)
  for (const key of unique) counts.set(key, (counts.get(key) ?? 0) + 1)
  return [...counts.values()].reduce((sum, n) => sum + n, 0)
}`,
  )
  sources.set(
    'receivers',
    `export class Counter {
  value = 4
  read(self2: number) {
    const outer = () => this.value + self2
    function inner(this: {value: number}, n: number) {
      const capture = () => this.value + n
      return capture() + outer()
    }
    const item = { value: 3, inner, read() { return this.inner(2) } }
    return item.read() + this.value
  }
}`,
  )
  sources.set(
    'bindings',
    `export function read(value: number, value2: number, ignored: number) {
  const outer = () => value
  const add = (value: number) => value + value + outer()
  return add(value2) + value
}`,
  )
  sources.set(
    'tuple',
    `
export function read(line: string) {
  const pair: readonly [string, number] = [line, line.length]
  const [key, value] = pair
  return {key, value, text: line.split(':')[0]}
}`,
  )
  sources.set(
    'callbacks',
    `
export function read(input: string, handlers: {emit?(value: string): void} = {}) {
  for (const part of input.split(',')) handlers.emit?.(part)
  return input.split(',').map((text, index) => ({text, index})).map(row => row.text)
}`,
  )
  sources.set(
    'branch',
    `
import { Kind } from './model'
export function read(kind: Kind, input: string) {
  let sum = 0
  switch (kind) {
    case Kind.Start: for (const n of input.split(',')) sum += Number(n) / 2; break
    case Kind.End: sum = Math.floor(input.length); break
  }
  return sum
}`,
  )
  sources.set(
    'mapping',
    `enum Local { One = 1, Two }
export function parse(text: string) {
  const names = text.split('_')
  const value = names[0]
  return [value, Local.One, Local[2]]
}`,
  )
  sources.set(
    'numbers',
    `export function read(text: string) {
  const values = text.replace(':', ',').split(',').map(x => Number.parseInt(x, 10))
  const removed = values.splice(0, 1)
  return [removed[0], values[0]]
}`,
  )
  sources.set(
    'arrow',
    `export function read(input: string) {
  const invoke = () => answer()
  const answer = () => input.length
  return invoke()
}`,
  )
  sources.set(
    'listener',
    `export function register() {
  const notify: (this: void, event: {x:number}, owner: {id:string}) => void = event => { event.x++ }
  notify({x: 1}, {id: 'test'})
}`,
  )
  sources.set(
    'nested',
    `export function read(active: boolean) {
  const model = active ? {node: {text: 'title'}, done: true} : undefined
  return model?.node.text
}`,
  )
  sources.set(
    'shadow',
    `enum Mode { A = 1 }
export function read() {
  const a = Mode.A
  { enum Mode { B = 2 } return a + Mode.B }
}`,
  )
  sources.set(
    'caught',
    `interface Receipt { account: { revision: number } }
export function read(text: string) {
  let receipt: Receipt
  try { receipt = { account: { revision: Number(text) } } }
  catch { return 0 }
  return receipt.account.revision
}`,
  )
  sources.set(
    'fold',
    `export function read(values: number[]) {
  const sum = values.reduce((sum,n) => sum + n, 0)
  const text = values.reduceRight((text,n) => text + String(n), '')
  return [sum / 2, text.length]
}`,
  )
  sources.set(
    'forward',
    `export function read() {
  const run = () => scale(value) + offset()
  let value = 1
  const scale = (n: number) => n * 2
  const offset = () => 2
  value += 1
  return run()
}`,
  )
  sources.set(
    'empty',
    `export function read(text: string) {
  const rows: string[] = []
  for (const part of text.split(':')) rows.push(part)
  return rows[0]
}`,
  )
  sources.set(
    'dictionary',
    `export function read(text: string) {
  const rows: Record<string, number> = {}
  for (const part of text.split(':')) rows[part] = part.length
  return Object.entries(rows).map(([key, value]) => key + String(value))
}`,
  )
  sources.set(
    'coordinates',
    `interface Point {x: number, y: number}
export class Grid {
  distance({x, y: height}: Point) { return x * x + height * height }
}`,
  )
  sources.set(
    'rates',
    `export enum Plan { Free, Standard, Premium }
interface Rate { price: number }
export class Pricing {
  static rate(plan: Plan): Rate {
    switch (plan) {
      case Plan.Free: return {price: 0}
      case Plan.Standard: return {price: 3}
      case Plan.Premium: return {price: 5}
    }
  }
}`,
  )
  sources.set(
    'consumer',
    `import {Pricing, Plan} from './rates'
export function cost(plan: Plan) { return Pricing.rate(plan).price * 2 }`,
  )
  sources.set(
    'nullable',
    `export function read(value: string) {
  const amount = value.length
  return amount + 1
}`,
  )
  sources.set(
    'conditions',
    `export function route(active: boolean, x: number, y: number) {
  if (active ? x > y : y === 1) return 2
  switch (x) {
    case 1:
    case 2: break
    case 3: return 3
    case 4: return 4
    default: throw new Error('invalid')
  }
  return 0
}`,
  )
  sources.set(
    'loopFlags',
    `export function sum(values: number[]) {
  let result = 0
  for (const value of values) {
    try {
      if (value < 0) continue
      if (value === 0) break
      result += value
    } catch { continue }
  }
  return result
}`,
  )
  return sources
}

async function diagnose(project: string, name: string, signal: AbortSignal) {
  const config = join(project, 'tsconfig.json')
  const result = compiler.compile(config)
  assert.deepEqual(result.diagnostics, [])
  assert.ok(result.files.length > 0)
  if (name === 'syntax') {
    assert.equal(
      result.files.filter(
        (file) => !['lualib_bundle.lua', '__maker_stack.lua'].includes(basename(file.path)),
      ).length,
      result.program.getRootFileNames().filter((f) => f.endsWith('.ts') && !f.endsWith('.d.ts'))
        .length,
    )
    const code = result.files.find((file) => basename(file.path) === 'mapping.lua')!.contents
    assert.ok(code.includes('local Local = {}'))
    assert.ok(code.includes('Local[Local.One] = "One"'))
    const library = result.files.find((file) => basename(file.path) === 'lualib_bundle.lua')!
    assert.ok(
      code.includes('---@type fun(value: string, separator?: string, limit?: integer): string[]'),
    )
    assert.ok(!library.contents.includes('---@return string[]'))
    assert.ok(code.includes('---@type string[]'))
    const map = new SourceMap(JSON.parse(result.sourceMaps.get('scripts/mapping.lua')!))
    const lines = code.split('\n')
    const line = lines.findIndex((text) => text.includes('local value = names[1]'))
    assert.ok(line > 0)
    const entry = map.findEntry(line, lines[line]!.indexOf('names'))
    assert.ok('originalLine' in entry)
    assert.equal(entry.originalLine + 1, 4)
    const receivers = result.files.find((file) => basename(file.path) === 'receivers.lua')!.contents
    assert.ok(receivers.includes('return self.value + self2'))
    assert.ok(receivers.includes('local function inner(self3, n)'))
    assert.ok(receivers.includes('return self3.value + n'))
    assert.ok(receivers.includes('return item:read() + self.value'))
    const sources = syntaxCases()
    for (const [module, generated, token, original, row, originalColumns] of [
      ['receivers', 'local function inner(self3, n)', 'self3', 'this', 4, [19]],
      ['receivers', 'return self3.value + n', 'self3', 'this', 5, [28]],
      [
        'bindings',
        'function ____exports.read',
        '_ignored',
        'ignored',
        0,
        [sources.get('bindings')!.indexOf('ignored')],
      ],
      ['bindings', 'function add(____, value3)', 'value3', 'value', 2, [15]],
      ['bindings', 'return value3 + value3', 'value3', 'value', 2, [33, 41]],
      ['shadow', 'local Mode2 = {}', 'Mode2', 'Mode', 3, [9]],
      ['shadow', 'return a + Mode2.B', 'Mode2', 'Mode', 3, [35]],
      ['fold', 'function(____, sum2, n)', 'sum2', 'sum', 1, [29, 39]],
      ['model', 'return {current = __TS__New(Move)}', 'Move', 'Move', 5, [66]],
    ] as const) {
      const path = module + '.lua'
      const contents = result.files.find((file) => basename(file.path) === path)!.contents
      if (token !== original)
        assert.ok(contents.includes('-- TS ' + original + ' -> ' + token), module)
      const output = contents.split('\n')
      const index = output.findIndex((line) => line.includes(generated))
      assert.ok(index >= 0, generated)
      const sourceMap = new SourceMap(JSON.parse(result.sourceMaps.get('scripts/' + path)!))
      let column = -1
      for (const originalColumn of originalColumns) {
        column = output[index]!.indexOf(token, column + 1)
        assert.ok(column >= 0, output[index])
        const point = sourceMap.findEntry(index, column)
        assert.ok('originalSource' in point)
        assert.equal(basename(point.originalSource), module + '.ts')
        assert.deepEqual(
          point,
          {
            generatedLine: index,
            generatedColumn: column,
            originalSource: point.originalSource,
            originalLine: row,
            originalColumn,
            name: original,
          },
          output[index],
        )
        assert.equal(
          sources
            .get(module)!
            .split('\n')
            [row]!.slice(originalColumn, originalColumn + original.length),
          original,
        )
      }
    }
  }
  const root = mkdtempSync(join(tmpdir(), 'maker-lsp-'))
  const files = new Map<string, string>()
  try {
    if (name !== 'syntax')
      symlinkSync(
        resolve('workspaces/maker-empty/urhox-libs'),
        join(root, 'urhox-libs'),
        'junction',
      )
    for (const file of result.files) {
      const path = join(root, relative(resolve(project, 'scripts'), file.path))
      mkdirSync(dirname(path), { recursive: true })
      writeFileSync(path, file.contents)
      files.set(pathToFileURL(path).href, file.contents)
    }
    const server = spawn(executable, ['--resources-path', 'none', '--log-level', 'error'], {
      cwd: root,
      windowsHide: true,
      signal,
    })
    await once(server, 'spawn')
    const closed = once(server, 'close')
    const reader = new lsp.StreamMessageReader(server.stdout)
    // node:test 已限制整轮耗时，流关闭后不再为半截的工作区通知启动重复计时器。
    reader.partialMessageTimeout = 0
    const client = lsp.createProtocolConnection(reader, new lsp.StreamMessageWriter(server.stdin))
    const ready = Promise.withResolvers<void>()
    client.onClose(() => ready.reject(new Error('Lua LSP exited during initialization')))
    client.onRequest(lsp.ConfigurationRequest.type, ({ items }) => items.map(() => settings))
    client.onRequest(lsp.RegistrationRequest.type, () => {})
    const checked = new Set<string>()
    const changed = Promise.withResolvers<void>()
    const control = pathToFileURL(join(root, 'object0_1.lua')).href
    const arrayControl = pathToFileURL(join(root, 'mapping.lua')).href
    const indexed = Promise.withResolvers<void>()
    const nullable = pathToFileURL(join(root, 'nullable.lua')).href
    const nilDetected = Promise.withResolvers<void>()
    client.onNotification(lsp.PublishDiagnosticsNotification.type, ({ uri, diagnostics }) => {
      if (uri === control && diagnostics.some((d) => d.message.includes('MissingGlobal')))
        changed.resolve()
      if (uri === arrayControl && diagnostics.some((d) => d.message.includes('missingIndex')))
        indexed.resolve()
      if (uri === nullable && diagnostics.some((d) => d.code === 'need-check-nil'))
        nilDetected.resolve()
      if (files.has(uri)) checked.add(uri)
      if (checked.size === files.size) ready.resolve()
    })
    client.listen()
    try {
      const rootUri = pathToFileURL(root).href
      const init = await client.sendRequest(lsp.InitializeRequest.type, {
        processId: process.pid,
        rootUri,
        workspaceFolders: [{ name, uri: rootUri }],
        capabilities: {
          workspace: { configuration: true, didChangeWatchedFiles: { dynamicRegistration: true } },
          textDocument: { publishDiagnostics: {} },
        },
      })
      await client.sendNotification(lsp.InitializedNotification.type, {})
      await ready.promise
      const pull = async (uri: string) => {
        const report = await client.sendRequest(lsp.DocumentDiagnosticRequest.type, {
          textDocument: { uri },
        })
        assert.equal(report.kind, 'full')
        return report.items
      }
      const problems: string[] = []
      for (const [uri, source] of files) {
        const lines = source.split('\n')
        for (const d of await pull(uri)) {
          const code = String(d.code)
          const { start } = d.range
          problems.push(
            `${basename(uri)}:${start.line + 1} ${code} ${d.message} ${lines[start.line]!.trim()}`,
          )
        }
      }
      console.log(name, init.serverInfo, files.size, 'files', problems.length, 'problems')
      if (name === 'syntax') {
        const original = files.get(control)
        assert.ok(original && original.includes('action.label'))
        const text = original.replace('action.label', 'action.misspelled + MissingGlobal')
        await client.sendNotification(lsp.DidOpenTextDocumentNotification.type, {
          textDocument: { uri: control, languageId: 'lua', version: 1, text },
        })
        await changed.promise
        const diagnostics = await pull(control)
        assert.ok(
          diagnostics.some(
            (d) => d.code === 'undefined-global' && d.message.includes('MissingGlobal'),
          ),
        )
        assert.ok(
          diagnostics.some((d) => d.code === 'undefined-field' && d.message.includes('misspelled')),
        )
        const invalid = files.get(arrayControl)!.replace('names[1]', 'names.missingIndex')
        await client.sendNotification(lsp.DidOpenTextDocumentNotification.type, {
          textDocument: { uri: arrayControl, languageId: 'lua', version: 1, text: invalid },
        })
        await indexed.promise
        assert.ok(
          (await pull(arrayControl)).some(
            (d) => d.code === 'undefined-field' && d.message.includes('missingIndex'),
          ),
        )
        // 仅在 LSP 内存文档中改用可能返回 nil 的 Lua tonumber，验证真实空值仍会报警。
        const unsafe = files.get(nullable)!.replace('#value', 'tonumber(value)')
        assert.ok(unsafe.includes('tonumber(value)'))
        await client.sendNotification(lsp.DidOpenTextDocumentNotification.type, {
          textDocument: { uri: nullable, languageId: 'lua', version: 1, text: unsafe },
        })
        await nilDetected.promise
        assert.ok((await pull(nullable)).some((d) => d.code === 'need-check-nil'))
      }
      await client.sendRequest(lsp.ShutdownRequest.type)
      await client.sendNotification(lsp.ExitNotification.type)
      await closed
      assert.deepEqual(problems, [])
    } finally {
      client.dispose()
      server.kill()
      await closed
    }
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}

test('generated TypeScript syntax matrix', { timeout: 60000 }, async (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-syntax-'))
  t.after(() => AuthorWorkspace.close(root))
  AuthorWorkspace.configuration(root)
  writeFileSync(join(root, 'main.ts'), 'export class Game { static start(): void {} }')
  writeFileSync(
    join(root, 'tsconfig.json'),
    JSON.stringify({
      compilerOptions: {
        strict: true,
        target: 'ES2022',
        module: 'ESNext',
        moduleResolution: 'Bundler',
        types: [],
      },
      include: ['*.ts'],
    }),
  )
  for (const [name, source] of syntaxCases()) writeFileSync(join(root, name + '.ts'), source)
  await diagnose(root, 'syntax', t.signal)
})
for (const name of ['blocks', 'merge', 'snake', 'sudoku']) {
  test(name + ' generated Lua', { timeout: 60000 }, async (t) =>
    diagnose(resolve('test/games', name), name, t.signal),
  )
}
