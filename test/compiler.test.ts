import { Option } from 'static-oop-for-aot'
import { AuthorWorkspace } from './author-workspace.ts'
import assert from 'node:assert/strict'
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { execFileSync, spawnSync } from 'node:child_process'
import { SourceMap } from 'node:module'
import { pathToFileURL } from 'node:url'
import { BuildCommand } from '../src/cli/BuildCommand.ts'
import { MakerCommand } from '../bin/maker/maker.ts'
import { MakerAdapter } from '../bin/maker/library.ts'
const makerLibrary = MakerAdapter.load
import { RuntimeStack } from '../bin/maker/stack.ts'
import { tmpdir } from 'node:os'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { test } from 'node:test'
import luaparse from 'luaparse'
import { Main } from '../src/bootstrap/main.ts'
import { UiTsxCompiler } from '../src/compiler/UiTsxCompiler.ts'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'

/**
 * @need verification: verification-typescript-lua-translation
 */
const compiler = new TypeScriptToLuaCompiler()

/**
 * @need verification: verification-game-install
 */
test('游戏依赖在 Maker Runtime 保留受检异常和 Option 的行为', (t) => {
  const cwd = AuthorWorkspace.create(t, 'library-')
  const cli = (...args: string[]) =>
    execFileSync(process.execPath, [resolve('bin/maker-ts.ts'), ...args], {
      cwd,
      windowsHide: true,
      encoding: 'utf8',
    })
  AuthorWorkspace.scaffold(cwd)
  writeFileSync(
    join(cwd, 'src/main.ts'),
    `import { CheckedException, Option as O } from 'static-oop-for-aot'
import { log, LOG_INFO } from 'maker'
export class MissingError extends CheckedException {
  private readonly reason: string = 'missing'
  public constructor() {
    super('missing')
  }
  public override get name(): string {
    return this.reason
  }
}
export class OrdinaryError extends Error {
  private readonly reason: string = 'ordinary'
  public override get name(): string {
    return this.reason
  }
}
export class Game {
  private constructor() {}
  /**
   * @throws {MissingError}
   */
  private static read(item: O<number>): number {
    if (item.isSome()) return item.value
    throw new MissingError()
  }
  public static start(): void {
    try {
      if (Game.read(O.fromUndefined(2).map((n: number): number => n + 3)) !== 5) return
      if (O.Some(false).getOr(true)) return
      if (O.fromNullable(null).isSome()) return
      if (new OrdinaryError() instanceof CheckedException) return
      Game.read(O.None<number>())
    } catch (error: unknown) {
      if (error instanceof MissingError) {
        if (!(error instanceof CheckedException) || error.message !== 'missing') return
        log.Write(LOG_INFO, 'PASS_game_packages')
      } else {
        throw error
      }
    }
  }
}
`,
  )
  cli('check')
  cli('typecheck')
  cli('build')
  AuthorWorkspace.assertCompiled(cwd)
  const report = cli(
    'verify',
    '--built',
    '--json',
    '--frames',
    '120',
    '--expect',
    'PASS_game_packages',
  )
  assert.equal(JSON.parse(report).ok, true, report)
  assert.deepEqual(JSON.parse(report).missingMarkers, [])
})

class CompilerProject {
  private constructor() {}
  public static configure(root: string, module = 'main') {
    AuthorWorkspace.configuration(root)
    writeFileSync(
      join(root, '.project/project.json'),
      JSON.stringify({ version: '1.0.0', entry: module + '.lua' }),
    )
    const configPath = join(root, 'tsconfig.json')
    writeFileSync(
      configPath,
      JSON.stringify({
        compilerOptions: {
          target: 'ES2022',
          module: 'NodeNext',
          moduleResolution: 'NodeNext',
          strict: true,
          noEmit: true,
        },
        include: ['*.ts'],
      }),
    )
    return configPath
  }
}

/**
 * @need verification: verification-game-install
 */
/**
 * @need verification: ver-sdk-return-contract
 */
test('UncheckedException 支持别名重导出和命名空间引用', (t) => {
  const root = AuthorWorkspace.create(t, 'unchecked-imports-')
  const config = CompilerProject.configure(root)
  writeFileSync(
    join(root, 'exceptions.ts'),
    "export {UncheckedException as RuntimeFailure} from 'static-oop-for-aot'",
  )
  writeFileSync(
    join(root, 'main.ts'),
    `import {RuntimeFailure} from './exceptions.js'
import * as Runtime from 'static-oop-for-aot'
export class Fault extends RuntimeFailure{}
export class Game{
  static start():void{
    if(!(new Fault('failure') instanceof Runtime.UncheckedException))throw new Error('identity')
  }
}`,
  )
  const result = compiler.compile(config)
  assert.deepEqual(result.diagnostics, [])
  const library = result.files.find(
    (file) => basename(file.path) === '__maker_static-oop-for-aot.lua',
  )!.contents
  assert.ok(library.includes('UncheckedException'))
  const module = result.files.find((file) => basename(file.path) === 'exceptions.lua')!.contents
  assert.ok(module.includes('RuntimeFailure') && module.includes('UncheckedException'))
})

test('static-oop-for-aot 缺失的运行值在编译时按引用位置报错，保留类型导入与游戏同名方法', (t) => {
  const root = AuthorWorkspace.create(t, 'runtime-values-')
  const config = CompilerProject.configure(root)
  const file = join(root, 'main.ts')
  writeFileSync(
    file,
    `import { Result as R, Option } from 'static-oop-for-aot'
import * as Runtime from 'static-oop-for-aot'
export class Game {
  static start(): void {
    R.Ok(1)
    Option.Some(0).toResult('empty')
    Runtime.Dict.keys({})
  }
}`,
  )
  const failed = compiler.compile(config)
  assert.deepEqual(failed.files, [])
  assert.deepEqual(
    failed.issues.map((issue) => issue.code),
    [9009, 9009, 9009],
  )
  assert.ok(failed.diagnostics[0]!.includes('main.ts:1:10'))
  assert.ok(failed.diagnostics[1]!.includes('Option.toResult'))
  assert.ok(failed.diagnostics[2]!.includes('Dict'))
  writeFileSync(
    file,
    `import type { Result } from 'static-oop-for-aot'
export class Game {
  static toResult(): number { return 1 }
  static start(_input?: Result<number, string>): void { Game.toResult() }
}`,
  )
  const valid = compiler.compile(config)
  assert.deepEqual(valid.diagnostics, [])
  assert.ok(valid.files.some((output) => output.path.endsWith('main.lua')))
})

/**
 * @need verification: ver-lua-runtime-stack
 */
test('运行时壳保留回调身份、重入、多返回空位和原始处理器表', async (t) => {
  const root = AuthorWorkspace.create(t, 'stack-callback-')
  AuthorWorkspace.configuration(root)
  AuthorWorkspace.sdkConfiguration(root)
  mkdirSync(join(root, 'src'))
  writeFileSync(
    join(root, 'src/main.ts'),
    `
type Results=[number,undefined,boolean,undefined]&{readonly __tstlMultiReturn:true}
type Callback=(this:void,n:number)=>Results
interface Handlers { callback:Callback; label:string }
interface Stack {
 guard(this:void,callback:Callback):Callback
 handlers(this:void,input:Handlers,...names:string[]):Handlers
 values(this:void,...args:[number,undefined,boolean,undefined]):Results
 run(this:void,callback:Callback,n:number):Results
}
declare const _G:{
 require(this:void,name:string):{RuntimeStack:Stack}
 coroutine:{wrap(this:void,fn:Callback):Callback}
 table:{pack(this:void,...items:unknown[]):{n:number;1:number;2:undefined;3:boolean;4:undefined}}
 log:{Write(level:number,message:string):void}
 LOG_INFO:number
 SubscribeToEvent(this:void,name:string,callback:(this:void)=>void):void
}
export class Game {
 static start():void{
   const stack=_G.require('__maker_stack').RuntimeStack
   const original:Callback=(n)=>stack.values(n,undefined,false,undefined)
   const guarded=stack.guard(original)
   if(guarded===original||stack.guard(original)!==guarded||stack.guard(guarded)!==guarded)throw new Error('callback identity')
   const input={callback:original,label:'keep'}
   const handlers=stack.handlers(input,'callback','missing')
   if(handlers===input||handlers.callback!==guarded||input.callback!==original||handlers.label!=='keep')throw new Error('handler copy')
   const nested:Callback=(n)=>stack.run(handlers.callback,n)
   const run=_G.coroutine.wrap(stack.guard(nested))
   const output=_G.table.pack(...run(42))
   if(output.n!==4||output[1]!==42||output[2]!==undefined||output[3]!==false||output[4]!==undefined)throw new Error('return slots')
   _G.SubscribeToEvent('Update',()=>{_G.log.Write(_G.LOG_INFO,'PASS_stack_callback')})
 }
}
`,
  )
  const build = new BuildCommand(compiler, root)
  assert.equal(await build.run(['build']), 0)
  AuthorWorkspace.assertCompiled(root, true, compiler)
  const result = spawnSync(
    process.execPath,
    [
      resolve('bin/maker-ts.ts'),
      'verify',
      '--built',
      '--json',
      '--frames',
      '30',
      '--expect',
      'PASS_stack_callback',
    ],
    { cwd: root, encoding: 'utf8', windowsHide: true },
  )
  assert.equal(result.status, 0, result.stdout + result.stderr)
  assert.equal(JSON.parse(result.stdout).ok, true, result.stdout)
})

/**
 * @need verification: ver-lua-runtime-stack
 */
test('Maker Runtime reports game exceptions with TypeScript frames', async (t) => {
  const root = AuthorWorkspace.create(t, 'runtime-stack-')
  AuthorWorkspace.configuration(root)
  AuthorWorkspace.sdkConfiguration(root)
  mkdirSync(join(root, 'src'))
  writeFileSync(
    join(root, 'src/fault.ts'),
    `export class Fault {
  static fail(): never {
    throw new Error('MAKER_STACK_TEST')
  }
}
`,
  )
  const cli = (args: string[]) =>
    spawnSync(process.execPath, [resolve('bin/maker-ts.ts'), ...args], {
      cwd: root,
      windowsHide: true,
      encoding: 'utf8',
    })
  const sdk = resolve(root, '../sdk')
  mkdirSync(join(sdk, 'facade'), { recursive: true })
  writeFileSync(
    join(sdk, 'raw.d.ts'),
    "declare module 'maker/internal' { function SubscribeToEvent(this:void,name:'Update',callback:(this:void)=>void):void }",
  )
  writeFileSync(
    join(sdk, 'facade/index.ts'),
    "import {SubscribeToEvent as subscribe} from 'maker/internal';export function SubscribeToEvent(name:'Update',callback:(this:void)=>void):void{subscribe(name,callback)}",
  )
  writeFileSync(
    join(root, 'src/events.d.ts'),
    "declare module 'maker' { function SubscribeToEvent(name:'Update',callback:(this:void)=>void):void }",
  )
  const stackCompiler = new TypeScriptToLuaCompiler(pathToFileURL(sdk + '/'))
  const build = new BuildCommand(stackCompiler, root)
  for (const start of ['Fault.fail()', "SubscribeToEvent('Update', () => Fault.fail())"]) {
    writeFileSync(
      join(root, 'src/main.ts'),
      `import { Fault } from './fault.js'
${start.startsWith('SubscribeToEvent') ? "import { SubscribeToEvent } from 'maker'" : ''}
export class Game {
  static start(): void {
    ${start}
  }
}
`,
    )
    assert.equal(await build.run(['build']), 0)
    AuthorWorkspace.assertCompiled(root, true, stackCompiler)
    const report = cli(['verify', '--built', '--json', '--frames', '30'])
    assert.equal(report.status, 1)
    assert.ok(report.stderr.includes('MAKER_STACK_TEST'), report.stderr)
    const frames = report.stderr.split('TypeScript stack:')[1]!
    assert.ok(frames.includes('src/fault.ts:3:'), frames)
    assert.ok(frames.includes('src/main.ts:5:'), frames)
    const trace = frames.split('stack traceback:')[1]!.split('Execute Lua function failed:')[0]!
    assert.equal(
      trace.split('\n').filter((line) => line.includes('[string "__maker_stack"]:')).length,
      1,
      trace,
    )
    assert.ok(!trace.includes('[string "fault"]') && !trace.includes('[string "main"]'), trace)
  }
})

test('compiles classes, state, constructors, inheritance, and method receivers with TypeScriptToLua', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-tstl-'))
  try {
    const sourcePath = join(root, 'counter.ts')
    writeFileSync(
      sourcePath,
      `
export class Game {static start():void{}}
export class Counter {
  value: number = 0
  constructor(initial: number) { this.value = initial }
  add(amount: number): number { this.value += amount; return this.value }
}
export class BonusCounter extends Counter {
  constructor(initial: number) { super(initial) }
  add(amount: number): number { return super.add(amount) + 1 }
}`,
    )
    const configPath = CompilerProject.configure(root, 'counter')
    const result = compiler.compile(configPath)
    assert.deepEqual(result.diagnostics, [])
    assert.equal(result.files.length, 3)
    const output = result.files.find((file) => basename(file.path) === 'counter.lua')
    assert.ok(output)
    assert.ok(output.contents.includes('require("lualib_bundle")'))
    assert.ok(output.contents.includes('__TS__Class()'))
    assert.ok(output.contents.includes('self.value = self.value + amount'))
    assert.ok(output.contents.includes('__TS__ClassExtends(BonusCounter, Counter)'))
    assert.ok(output.contents.includes('BonusCounter.____super.prototype.add(self, amount)'))
    assert.ok(output.contents.includes('return ____exports'))
    const library = result.files.find((file) => basename(file.path) === 'lualib_bundle.lua')!
    assert.ok(!output.contents.includes('BonusCounter.prototype.add = Counter.prototype.add'))
    assert.ok(!library.contents.includes('____ancestors'))
    const repeated = compiler.compile(configPath)
    assert.deepEqual(repeated.files, result.files)
    assert.deepEqual(repeated.sourceMaps, result.sourceMaps)
  } finally {
    AuthorWorkspace.close(root)
  }
})

/**
 * @need verification: verification-typescript-lua-translation
 */
test('跨模块调用采用标准 TSTL 分派并保留其余运行库插件', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-dispatch-'))
  t.after(() => AuthorWorkspace.close(root))
  const config = CompilerProject.configure(root)
  writeFileSync(
    join(root, 'base.ts'),
    `export class Base { read() { return 1 } twice() { return 2 * this.read() } }`,
  )
  writeFileSync(
    join(root, 'main.ts'),
    `import { Base } from './base.js'
class Mid extends Base { override read() { return super.read() + 1 } }
class Leaf extends Mid {}
export class Game {
  static start() {
    const leaf = new Leaf()
    const items = [leaf.read(), leaf.twice()]
    items.push(...items)
    items.unshift(0)
    return leaf instanceof Base && items.concat([4]).length === 6
  }
}`,
  )
  const result = compiler.compile(config)
  assert.deepEqual(result.diagnostics, [])
  const entry = result.files.find((file) => basename(file.path) === 'main.lua')!.contents
  assert.ok(!entry.includes('Mid.prototype.twice = Base.prototype.twice'), entry)
  assert.ok(
    !entry.includes('Mid.prototype.____constructor = Base.prototype.____constructor'),
    entry,
  )
  assert.ok(!entry.includes('Leaf.prototype.read = Mid.prototype.read'), entry)
  assert.ok(!entry.includes('Leaf.prototype.twice = Mid.prototype.twice'), entry)
  assert.ok(
    !entry.includes('Leaf.prototype.____constructor = Mid.prototype.____constructor'),
    entry,
  )
  assert.ok(entry.includes('leaf:read()'), entry)
  assert.ok(entry.includes('leaf:twice()'), entry)
  const library = result.files.find((file) => basename(file.path) === 'lualib_bundle.lua')!.contents
  luaparse.parse(library, { luaVersion: '5.3' })
  assert.ok(!library.includes('next, base.prototype'))
  assert.ok(library.includes('____ranges[c] = (last << 32) | first end'))
  assert.ok(!library.includes('classTbl[Symbol.hasInstance]'))
  assert.ok(library.includes('table.move(items, 1, count, len + 1, self)'))
})

/**
 * @need verification: verification-typescript-lua-translation
 */
test('super() 调用隐式基类构造器时检查和编译继续完成', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-super-'))
  t.after(() => AuthorWorkspace.close(root))
  const config = CompilerProject.configure(root)
  writeFileSync(
    join(root, 'main.ts'),
    `export class Game { static start(): void {} }
class Base { read(): number { return 1 } }
class Child extends Base { constructor() { super() } }
new Child()
`,
  )
  const result = compiler.compile(config)
  assert.deepEqual(result.diagnostics, [])
  const output = result.files.find((file) => basename(file.path) === 'main.lua')
  assert.ok(output)
  assert.ok(output.contents.includes('__TS__ClassExtends(Child, Base)'))
})

/**
 * @need verification: verification-public-site
 */
test('Pages 的背包示例不使用 AOT 直接调用', (t) => {
  const section = readFileSync('docs/index.html', 'utf8')
    .split('id="aot">')[1]!
    .split('</section>')[0]!
  const blocks = section
    .split('<pre><code>')
    .slice(1)
    .map((block) => block.split('</code>')[0]!)
  const root = mkdtempSync(join(tmpdir(), 'maker-page-aot-'))
  t.after(() => AuthorWorkspace.close(root))
  const config = CompilerProject.configure(root)
  writeFileSync(
    join(root, 'main.ts'),
    blocks[0] + '\nexport class Game { static start() { return [normal, gift, isBag] } }',
  )
  const result = compiler.compile(config)
  assert.deepEqual(result.diagnostics, [])
  const lua = result.files.find((file) => basename(file.path) === 'main.lua')!.contents
  assert.ok(!lua.includes('____direct_'), lua)
})

/**
 * @need verification: verification-typescript-lua-translation
 */
test('跨模块具名类调用保留标准 TSTL 的动态分派', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-cross-call-'))
  t.after(() => AuthorWorkspace.close(root))
  const config = CompilerProject.configure(root)
  writeFileSync(
    join(root, 'base.ts'),
    `export class Base {
  value = 1
  read(n: number): number { return this.value + n }
  static score(n: number): number { return n + 2 }
}`,
  )
  writeFileSync(
    join(root, 'main.ts'),
    `import { Base as Counter } from './base.js'
import * as Lib from './base.js'
const Alias = Counter
export class Game {
  static start(): number {
    return new Alias().read(3) + Alias.score(4) + new Lib.Base().read(5) + Lib.Base.score(6)
  }
}`,
  )
  const result = compiler.compile(config)
  assert.deepEqual(result.diagnostics, [])
  const entry = result.files.find((file) => basename(file.path) === 'main.lua')!.contents
  assert.ok(!entry.includes('____direct_read_'), entry)
  assert.ok(!entry.includes('____direct_score_'), entry)
  assert.ok(entry.includes(':score('), entry)
  assert.ok(entry.includes(':read(3)'), entry)
})

/**
 * @need verification: verification-standard-tstl
 */
test('编译不运行 AOT 静态分派诊断', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-static-'))
  t.after(() => AuthorWorkspace.close(root))
  const config = CompilerProject.configure(root)
  writeFileSync(
    join(root, 'main.ts'),
    `class Base { read() { return 1 } }
Base.prototype.read = function () { return 2 }
class Custom { static [Symbol.hasInstance](value: unknown) { return true } }
function parent() { return Base }
class Late extends parent() {}
export class Game { static start() {} }`,
  )
  const result = compiler.compile(config)
  assert.deepEqual(result.diagnostics, [])
  assert.equal(result.emitSkipped, false)
  assert.ok(result.files.some((file) => file.path.endsWith('main.lua')))
})

/**
 * @need verification: verification-typescript-lua-translation
 */
test('跨模块集合复用同一份运行库，拒绝独立 Lua 依赖和同名输出', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-collections-'))
  t.after(() => AuthorWorkspace.close(root))
  const config = CompilerProject.configure(root)
  const main = join(root, 'main.ts')
  const entry =
    "import { edges } from './edges.js'\nexport class Game { static start() { return new Set(edges) } }"
  writeFileSync(main, entry)
  writeFileSync(
    join(root, 'edges.ts'),
    "export const edges: ReadonlySet<string> = new Set(['9_5_6'])",
  )
  const result = compiler.compile(config)
  assert.deepEqual(result.diagnostics, [])
  assert.deepEqual(result.files.map((file) => basename(file.path)).sort(), [
    '__maker_stack.lua',
    'edges.lua',
    'lualib_bundle.lua',
    'main.lua',
  ])
  const library = result.files.find((file) => basename(file.path) === 'lualib_bundle.lua')!
  assert.ok(library.contents.includes('Set.prototype[Symbol.iterator]'))
  assert.ok(!library.contents.includes('function Map.prototype'))
  for (const file of result.files.filter(
    (file) => file !== library && !file.path.endsWith('__maker_stack.lua'),
  )) {
    assert.ok(file.contents.includes('require("lualib_bundle")'))
    assert.ok(file.contents.includes('local Set = ____lualib.Set'))
    assert.ok(!file.contents.includes('local __TS__Symbol, Symbol'))
  }

  const foreign = join(root, 'foreign.lua')
  writeFileSync(foreign, result.files.find((file) => basename(file.path) === 'edges.lua')!.contents)
  try {
    assert.throws(() => AuthorWorkspace.assertWorkspace(root), {
      message: '独立 Lua 文件 foreign.lua',
    })
    writeFileSync(join(root, 'foreign.d.ts'), 'export declare const edges: ReadonlySet<string>')
    writeFileSync(main, entry.replace('./edges.js', './foreign'))
    const invalid = compiler.compile(config)
    assert.ok(
      invalid.issues.some((issue) => issue.code === 9003),
      invalid.diagnostics.join('\n'),
    )
  } finally {
    rmSync(foreign)
  }
  writeFileSync(main, entry)
  writeFileSync(join(root, 'lualib_bundle.ts'), 'export const value = 1')
  const conflict = compiler.compile(config).diagnostics.join('\n')
  assert.ok(
    conflict.includes('lualib_bundle.lua') && conflict.includes('lualib_bundle.ts'),
    conflict,
  )
})

/**
 * @need verification: verification-lua-lsp
 */
test('Lua 注解保留数组和条件对象的类型，局部枚举独立初始化并支持合并', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-lua-types-'))
  t.after(() => AuthorWorkspace.close(root))
  const config = CompilerProject.configure(root, 'actions')
  writeFileSync(
    join(root, 'actions.ts'),
    `export class Game {static start():void{}}
enum Stage { First = 1 }
enum Stage { Next = 2 }
export enum PublicStage { Done = 3 }
export function read(text: string, active: boolean) {
  const keys = text.split('_'), ids: number[] = [1, 2]
  const selected = active ? { label: keys[0], id: ids[1] } : undefined
  return [selected?.label, Stage[Stage.Next], PublicStage.Done]
}`,
  )
  const result = compiler.compile(config)
  assert.deepEqual(result.diagnostics, [])
  const code = result.files.find((file) => basename(file.path) === 'actions.lua')!.contents
  assert.equal(code.split('local Stage = {}').length, 2)
  assert.ok(code.includes('Stage[Stage.Next] = "Next"'))
  assert.ok(code.includes('____exports.PublicStage.Done = 3'))
  assert.ok(code.includes('---@type string[]\n    local keys'))
  assert.ok(code.includes('---@type number[]\n    local ids'))
  assert.ok(code.includes('---@type { label: string, id: number }?\n    local selected'))
  assert.ok(!code.includes('@diagnostic'))
  luaparse.parse(code, { luaVersion: '5.3' })
})

/**
 * @need verification: ver-lua-runtime-stack
 * @need verification: verification-server-entry
 */
test('双端入口都从运行时壳调用 Game.start，壳本身没有游戏映射', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-dual-stack-'))
  t.after(() => AuthorWorkspace.close(root))
  const config = CompilerProject.configure(root)
  writeFileSync(
    join(root, '.project/project.json'),
    JSON.stringify({ version: '1.0.0', 'entry@client': 'view.lua', 'entry@server': 'host.lua' }),
  )
  for (const name of ['view', 'host'])
    writeFileSync(
      join(root, name + '.ts'),
      'export class Game {static start(){throw new Error("stack")}}',
    )
  const result = compiler.compile(config)
  assert.deepEqual(result.diagnostics, [])
  for (const name of ['view', 'host']) {
    const lua = result.files.find((file) => basename(file.path) === name + '.lua')!.contents
    const start = lua.slice(lua.indexOf('function Start('))
    assert.ok(
      start.includes('____makerStack.run(function()') && start.includes('Game:start()'),
      start,
    )
    assert.ok(lua.includes(name + '.ts:1:'), lua)
  }
  assert.ok(!result.sourceMaps.has('scripts/__maker_stack.lua'))
})

/**
 * @need verification: verification-server-entry
 */
test('项目声明的服务端入口独立启动，云事务保留接收者，服务端不注册 UI', (t) => {
  const root = AuthorWorkspace.create(t, 'maker-server-')
  const config = CompilerProject.configure(root)
  cpSync('templates/game/config', join(root, 'config'), { recursive: true })
  writeFileSync(
    join(root, '.project/project.json'),
    JSON.stringify({
      version: '1.0.0',
      'entry@server': 'host.lua',
      'entry@client': 'view.lua',
    }),
  )
  writeFileSync(join(root, 'view.ts'), 'export class Game { static start(): void {} }')
  const host = join(root, 'host.ts')
  assert.ok(
    compiler.compile(config).diagnostics.join(' ').includes('entry@server 未找到源码 host.ts'),
  )
  writeFileSync(host, 'export class Game {}')
  assert.ok(compiler.compile(config).diagnostics.join(' ').includes('入口需要导出 Game'))
  writeFileSync(
    host,
    `/// <reference path="${resolve('src/sdk/index.d.ts').replaceAll('\\', '/')}" />
import { serverCloud } from 'maker'
export class Game { static start(): void {
  serverCloud.BatchCommit('test').QuotaAdd(1, 'daily', 1, 1).Commit()
} }`,
  )
  const result = compiler.compile(config)
  assert.deepEqual(result.diagnostics, [])
  const server = result.files.find((f) => f.path.endsWith('host.lua'))!.contents
  assert.ok(server.includes('function Start('))
  for (const call of [':BatchCommit(', ':QuotaAdd(', ':Commit(']) assert.ok(server.includes(call))
  assert.ok(!server.includes('UILoader'))
  assert.ok(
    result.files.find((f) => f.path.endsWith('view.lua'))!.contents.includes('function Start('),
  )
})

/**
 * @need verification: verification-lua-source-map
 * @need verification: verification-maker-workspace-commands
 * @need verification: verification-cli-error-stack
 */
test('maps emitted Lua lines to TS across component registrations and shared library imports', async (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-source-map-'))
  AuthorWorkspace.configuration(root)

  t.after(() => AuthorWorkspace.close(root))
  mkdirSync(join(root, 'src/components'), { recursive: true })
  mkdirSync(join(root, 'src/game'))
  AuthorWorkspace.sdkConfiguration(root)
  writeFileSync(join(root, 'package.json'), '{"type":"module"}')
  writeFileSync(join(root, 'src/components/Score.tsx'), 'export default <Label text="分数" />')
  writeFileSync(
    join(root, 'src/main.ts'),
    `import { Counter } from './game/counter.js'
export class Game {
  static start(): void {
    const counter = new Counter()
    counter.add(7)
  }
}`,
  )
  writeFileSync(
    join(root, 'src/game/counter.ts'),
    `export class Counter {
  value = 0
  add(amount: number): void {
    this.value += amount
  }
}`,
  )
  const build = new BuildCommand(compiler, root)
  const scripts = join(root, 'scripts')
  const target = dirname(scripts)
  assert.equal(await build.run(['typecheck']), 0)
  assert.equal(existsSync(scripts), false)
  const memory = await build.validation('')
  assert.equal(existsSync(scripts), false)
  assert.deepEqual(
    [...memory.files.keys()].filter((key) => key.endsWith('.map')),
    [],
  )
  const library = 'scripts/lualib_bundle.lua'
  const entry = new TextDecoder().decode(memory.files.get('scripts/main.lua'))
  assert.ok(entry.includes('____loader.RegisterComponent("Score",'), entry)
  assert.ok(entry.includes('require("lualib_bundle")'), entry)
  assert.ok(memory.files.has(library))
  assert.equal(memory.sourceMaps.has(library), false)
  const validation = new RuntimeStack(target, memory)
  const stack = new RuntimeStack(target)
  assert.equal(await build.run(['build'], Option.Some(stack)), 0)
  AuthorWorkspace.assertCompiled(root)
  assert.deepEqual(readFileSync(join(target, library)), memory.files.get(library))
  assert.equal(stack.map(library + ':1'), library + ':1')
  const restore = t.mock.method(build, 'sourceMaps')
  const logs = new RuntimeStack(target, { load: () => build.sourceMaps() })
  assert.equal(logs.map('engine.lua:3'), 'engine.lua:3')
  assert.equal(restore.mock.callCount(), 0)
  const lib = { ...makerLibrary() }
  const owner = new lib.PreviewOwner()
  t.after(() => owner.close())
  let builds = 0
  let mainFrame = ''
  const command = new MakerCommand(
    {
      async run(args, directory, receiver) {
        assert.deepEqual(args, ['build'])
        assert.equal(directory, root)
        assert.ok(receiver)
        builds++
        receiver.receive(memory.sourceMaps)
        return 0
      },
    },
    () => lib,
  )
  const live = lib.createConsoleExecutor({
    previewOwner: owner,
    dispatch: (task, session) => command.workbench(task, session),
  })
  for (const [module, statement, line] of [
    ['main', 'counter:add(7)', 5],
    ['game/counter', 'self.value = self.value + amount', 4],
  ] as const) {
    const file = join(scripts, module + '.lua')
    const lua = readFileSync(file, 'utf8').split('\n')
    assert.equal(existsSync(file + '.map'), false)
    assert.ok(!lua.some((text) => text.includes('sourceMappingURL')))
    const map = new SourceMap(JSON.parse(memory.sourceMaps.get('scripts/' + module + '.lua')!))
    const offset = lua.findIndex((text) => text.includes(statement))
    assert.ok(offset >= 0, statement)
    const entry = map.findEntry(offset, lua[offset]!.indexOf(statement))
    assert.ok('originalSource' in entry)
    assert.equal(entry.generatedLine, offset)
    assert.equal(resolve(dirname(file), entry.originalSource), join(root, 'src', module + '.ts'))
    assert.equal(entry.originalLine + 1, line)
    assert.deepEqual(map.findEntry(0, 0), {})
    const frame = '[string "' + module + '"]:' + String(offset + 1)
    if (module === 'main') mainFrame = frame
    const raw =
      'scripts/' +
      module +
      '.lua:' +
      String(offset + 1) +
      ':' +
      String(lua[offset]!.indexOf(statement) + 1)
    const source = 'src/' + module + '.ts:' + String(line) + ':'
    assert.ok(stack.map(frame).startsWith(source), stack.map(frame))
    assert.ok(stack.map(raw).startsWith(source))
    assert.equal(validation.map(frame), stack.map(frame))
    assert.equal(logs.map(raw), stack.map(raw))
    assert.equal(restore.mock.callCount(), 1)
    const messages: string[] = []
    const task = {
      action: 'preview.logs',
      project: root,
      onOutput: (text: string) => messages.push(text),
    }
    const message = [frame, raw, 'engine.lua:3'].join('\n')
    const translated = [stack.map(frame), stack.map(raw), 'engine.lua:3'].join('\n')
    lib.executePreviewOperation = async (_action, _options, _signal, _owner, output) => {
      output!(message)
      return {
        ok: false,
        logs: [{ cursor: 7, text: frame }],
        errors: [raw, 'engine.lua:3'],
        error: message,
      }
    }
    const response = await live(task)
    assert.deepEqual(messages, [translated])
    assert.equal(response.error, translated)
    assert.deepEqual(response.logs, [{ cursor: 7, text: stack.map(frame) }])
    assert.deepEqual(response.errors, [stack.map(raw), 'engine.lua:3'])
    lib.executePreviewOperation = async () => {
      throw new Error(message)
    }
    const failure = await live(task)
    assert.equal(failure.ok, false)
    if (failure.error === undefined) assert.fail('缺少错误文本')
    assert.ok(failure.error.startsWith('Error: ' + translated), failure.error)
    assert.ok(failure.error.includes('compiler.test.ts:'), failure.error)
    assert.equal(stack.map(module + '.lua:1'), module + '.lua:1')
    assert.equal(stack.map('engine.lua:3'), 'engine.lua:3')
  }
  const main = join(root, 'src/main.ts')
  writeFileSync(main, readFileSync(main, 'utf8').replace('counter.add(7)', 'counter.add(9)'))
  const changed = build.sourceMaps()
  assert.equal(changed.has('scripts/main.lua'), false)
  assert.equal(changed.has('scripts/game/counter.lua'), true)
  assert.deepEqual(readFileSync(join(scripts, 'main.lua')), memory.files.get('scripts/main.lua'))
  assert.equal(builds, 0)
  lib.executePreviewOperation = async () => ({ ok: false, error: mainFrame })
  assert.equal(
    (await live({ action: 'preview.refresh', project: root })).error,
    stack.map(mainFrame),
  )
  assert.equal((await live({ action: 'preview.logs', project: root })).error, mainFrame)
  assert.equal(builds, 1)
})

/**
 * @need verification: verification-author-types
 */
test('resolves typed TSX page imports and Maker value imports in a single project', (t) => {
  const root = AuthorWorkspace.create(t, 'maker-page-')
  AuthorWorkspace.configuration(root)
  mkdirSync(join(root, 'src/pages'), { recursive: true })
  AuthorWorkspace.sdkConfiguration(root)
  writeFileSync(join(root, 'package.json'), '{"type":"module"}')
  const config = relative('.', join(root, 'tsconfig.json'))
  const page = join(root, 'src/pages/shop.tsx')
  const ui = new UiTsxCompiler()
  const original = 'export default <Panel width={320}><Label text="金币" /></Panel>'
  const json = ui.toJson(original, page)
  writeFileSync(page, ui.toTsx(json, 'shop.ui.json'))
  writeFileSync(
    join(root, 'src/main.ts'),
    `import shop from './pages/shop.jsx'
import { Vector3 as Vec, type Node, GetAudio } from 'maker'
export const page: MakerUiPage = shop
export function move(node: Node) { node.SetPosition(Vec(1,2,3)) }
const frame = { shade: [0, 0, 0, 255] }
export const shadeColor = [...frame.shade]
export const audio = GetAudio()
export class Game {static start():void{}}`,
  )
  const result = compiler.compile(config)
  assert.deepEqual(result.diagnostics, [])
  const sdk = result.files.filter((file) => basename(dirname(file.path)) === '__maker_sdk')
  assert.ok(sdk.some((file) => basename(file.path) === 'index.lua'))
  assert.ok(
    sdk.some(
      (file) => basename(file.path) === 'math.lua' && file.contents.includes('Raw.Vector3('),
    ),
  )
  assert.ok(
    sdk.some(
      (file) =>
        basename(file.path) === 'scene.lua' && file.contents.includes('self.native:SetPosition('),
    ),
  )
  const output = result.files.find((file) => basename(file.path) === 'main.lua')!.contents
  luaparse.parse(output, { luaVersion: '5.3' })
  assert.ok(output.includes('"ui/pages/shop.ui.json"'), output)
  assert.ok(output.includes('table.unpack(frame.shade)'), output)
  assert.ok(!output.includes('{unpack(frame.shade)'), output)
  assert.ok(output.includes('require("__maker_sdk.index")'), output)
  assert.ok(output.includes(':SetPosition(Vec(nil, 1, 2, 3))'), output)
  assert.ok(output.includes('GetAudio(nil)'), output)
  assert.ok(output.includes('require("lualib_bundle")'), output)
  assert.ok(output.includes('require("__maker_stack")'), output)
  const [asset] = ui.compile(config).files
  assert.ok(asset)
  assert.equal(resolve(asset.path), join(root, 'built-assets/ui/pages/shop.ui.json'))
  assert.deepEqual(JSON.parse(asset.contents), JSON.parse(json))
  writeFileSync(
    page,
    'export default <Panel misspelled={123}><Label text={42}/><Button variant="invalid"/></Panel>',
  )
  const bad = compiler.compile(config)
  assert.deepEqual(bad.files, [])
  for (const expected of ['misspelled', 'number', 'invalid'])
    assert.ok(
      bad.diagnostics.some((d) => d.includes('shop.tsx:1:') && d.includes(expected)),
      bad.diagnostics.join('\n'),
    )
})

test('returns TypeScript diagnostics with source positions', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-tstl-'))
  try {
    const sourcePath = join(root, 'example.ts')
    writeFileSync(sourcePath, 'export const result: number = "wrong"')
    const result = compiler.compile(CompilerProject.configure(root, 'example'))
    assert.equal(result.files.length, 0)
    assert.equal(result.sourceMaps.size, 0)
    assert.ok(result.diagnostics[0]?.includes('example.ts:1:14'))
    assert.ok(result.diagnostics[0]?.includes("Type 'string' is not assignable to type 'number'"))
  } finally {
    AuthorWorkspace.close(root)
  }
})

test('maps this to Lua method receivers and checks real Maker API types', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-tstl-'))
  try {
    const sdkPath = resolve('src/sdk/index.d.ts')
    const sdkImport = relative(root, sdkPath).replaceAll('\\', '/').replace('.d.ts', '')
    const sourcePath = join(root, 'controller.ts')
    writeFileSync(
      sourcePath,
      `import type { Node, Vector3 } from '${sdkImport}'
export class Game {static start():void{}}
export class Controller {
  constructor(private readonly node: Node) {}
  move(position: Vector3): Vector3 {
    this.node.SetPosition(position)
    return this.node.GetPosition()
  }
}`,
    )
    const configPath = CompilerProject.configure(root, 'controller')
    const result = compiler.compile(configPath)
    assert.deepEqual(result.diagnostics, [])
    assert.equal(result.files.length, 3)
    const output = result.files.find((file) => basename(file.path) === 'controller.lua')
    assert.ok(output)
    assert.ok(output.contents.includes('self.node:SetPosition(position)'))
    assert.ok(output.contents.includes('self.node:GetPosition()'))
    assert.doesNotThrow(() => luaparse.parse(output.contents, { luaVersion: '5.3' }))

    const invalidPath = join(root, 'invalid.ts')
    writeFileSync(
      invalidPath,
      `import type { Node } from '${sdkImport}'
export class InvalidController {
  constructor(private readonly node: Node) {}
  move(): void { this.node.SetPosition({ x: 1, y: 2 }) }
}`,
    )
    const invalid = compiler.compile(configPath)
    assert.equal(invalid.files.length, 0)
    assert.ok(invalid.diagnostics[0]?.includes('Vector3'))
  } finally {
    AuthorWorkspace.close(root)
  }
})

test('rejects TypeScript syntax errors without emitting Lua', () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-tstl-'))
  try {
    const sourcePath = join(root, 'invalid-syntax.ts')
    writeFileSync(sourcePath, 'export const value = ;')
    const result = compiler.compile(CompilerProject.configure(root, 'invalid-syntax'))
    assert.equal(result.files.length, 0)
    assert.ok(result.diagnostics[0]?.includes('invalid-syntax.ts:1:'))
  } finally {
    AuthorWorkspace.close(root)
  }
})

/**
 * @need verification: verification-build-artifact-agents
 * @need verification: verification-typescript-lua-translation
 */
test('build writes Lua files without injecting a guide', async (t) => {
  const root = mkdtempSync(join(tmpdir(), 'maker-tstl-'))
  try {
    mkdirSync(join(root, 'src'))
    const sourcePath = join(root, 'src/main.ts')
    writeFileSync(sourcePath, 'export class Game { static start():void {} }')
    CompilerProject.configure(root)
    AuthorWorkspace.sdkConfiguration(root)
    const previousRoot = process.cwd()
    let status
    try {
      process.chdir(root)
      AuthorWorkspace.assertWorkspace(root)
      status = await Main.run(['build'])
    } finally {
      process.chdir(previousRoot)
    }
    assert.equal(status, 0)
    AuthorWorkspace.assertCompiled(root)
    assert.equal(existsSync(join(root, 'scripts/AGENTS.md')), false)
    const output = compiler
      .compile(join(root, 'tsconfig.json'))
      .files.find((file) => basename(file.path) === 'main.lua')
    assert.ok(output)
    assert.equal(readFileSync(resolve(output.path), 'utf8'), output.contents)
    assert.ok(output.path.endsWith('main.lua'))
    const build = new BuildCommand(compiler, root)
    const warnings = t.mock.method(console, 'warn', () => {})
    assert.equal(await build.run(['build']), 0)
    const valid = readFileSync(sourcePath, 'utf8')
    writeFileSync(sourcePath, 'export const value = ;')
    assert.equal(await build.run(['build']), 1)
    writeFileSync(sourcePath, valid)
    assert.equal(warnings.mock.callCount(), 0)
    const nested = join(root, '.tmp', 'reference')
    const script = join(nested, 'scripts', 'main.lua')
    mkdirSync(dirname(script), { recursive: true })
    cpSync(output.path, script)
    assert.throws(() => AuthorWorkspace.assertWorkspace(root), {
      message: '独立 Lua 文件 ' + relative(root, script),
    })
    for (const marker of ['.maker-mcp/config.json', '.maker/ai-dev-kit-version.json']) {
      const file = join(nested, marker)
      mkdirSync(dirname(file), { recursive: true })
      writeFileSync(file, '{}')
    }
    AuthorWorkspace.assertWorkspace(root)
    assert.equal(await build.run(['build']), 0)
    assert.equal(warnings.mock.callCount(), 0)
    rmSync(script)
    for (const path of ['unused.lua', '.tmp/other/unused.lua', 'assets/extra.LUA']) {
      const file = join(root, path)
      mkdirSync(dirname(file), { recursive: true })
      cpSync(output.path, file)
      assert.throws(() => AuthorWorkspace.assertWorkspace(root), {
        message: '独立 Lua 文件 ' + relative(root, file),
      })
      assert.equal(await build.run(['build']), 0)
      assert.deepEqual(
        warnings.mock.calls.map((call) => call.arguments),
        [['工具不支持Lua与TS的混合 因此建议移除Lua以消除歧义和干扰\n' + relative(root, file)]],
      )
      warnings.mock.resetCalls()
      rmSync(file)
    }
    const old = join(root, 'scripts/old.lua')
    writeFileSync(old, '-- previous game')
    writeFileSync(old + '.meta', 'old id')
    try {
      assert.equal(await build.run(['build']), 0)
      assert.ok(warnings.mock.calls.at(-1)!.arguments.join('').includes(relative(root, old)))
      assert.equal(readFileSync(old + '.meta', 'utf8'), 'old id')
      assert.equal(readFileSync(old, 'utf8'), '-- previous game')
      writeFileSync(output.path, '-- original entry')
      assert.equal(await build.run(['build']), 1)
      assert.equal(readFileSync(output.path, 'utf8'), '-- original entry')
    } finally {
      rmSync(old, { force: true })
      rmSync(old + '.meta', { force: true })
      writeFileSync(output.path, output.contents)
    }
    writeFileSync(output.path, output.contents + '\n')
    assert.throws(
      () => AuthorWorkspace.assertWorkspace(root),
      (error) =>
        error instanceof Error &&
        error.message.startsWith('Lua 内容与来源不符 ' + relative(root, output.path)),
    )
    writeFileSync(output.path, output.contents)
  } finally {
    AuthorWorkspace.close(root)
  }
})
