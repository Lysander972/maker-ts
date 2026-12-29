export interface TstlCase {
  readonly id: string
  readonly source: string
  readonly dependency?: string
  readonly writableView?: boolean
}

function* dispatch(): Generator<TstlCase> {
  for (const depth of [2, 3, 4, 8, 16]) {
    for (const width of [1, 6]) {
      const slots = Array.from({ length: width }, (_, index) => index)
      const methods = slots.map((i) => `m${i}(): number { return this.score + ${i} }`)
      for (const override of [0, Math.floor(depth / 2), depth]) {
        for (const init of ['inherited', 'explicit', 'field']) {
          const classes = [
            `class C0 {
            constructor(public value: number) {}
            get score(): number { return this.value }
            set score(value: number) { this.value = value }
            ${methods.join('\n')}
            total(): number { return ${slots.map((i) => `this.m${i}()`).join(' + ')} }
          }`,
          ]
          for (let i = 1; i <= depth; i++) {
            const members: string[] = []
            if (i === override) members.push(`override m0(): number { return super.m0() + ${i} }`)
            if (i === depth && init === 'explicit')
              members.push('constructor(n: number) { super(n + 2) }')
            if (i === depth && init === 'field') members.push('readonly extra = this.value + 3')
            classes.push(`class C${i} extends C${i - 1} { ${members.join('\n')} }`)
          }
          for (const mixed of [false, true]) {
            yield {
              id: `dispatch_d${depth}_w${width}_o${override}_${init}_${mixed ? 'mixed' : 'single'}`,
              source: `${classes.join('\n')}
class Sibling extends C0 { override m0(): number { return -this.score } }
function observe(item: C0): string {
  item.score += 1
  return [item.total(), item instanceof C0, item instanceof C${Math.floor(depth / 2)}, item instanceof C${depth}, item instanceof Sibling].join(',')
}
export function run(): string {
  const leaf = new C${depth}(7)
  return observe(leaf) + '|' + observe(${mixed ? 'new Sibling(5)' : 'leaf'})${init === 'field' ? " + '|' + leaf.extra" : ''}
}`,
            }
          }
        }
      }
    }
  }
}

// 改变异常发生的位置，观察抛出前的写入、接收者求值次数和 finally 顺序。
function* failures(): Generator<TstlCase> {
  for (const depth of [2, 4, 8, 12]) {
    for (const use of ['hidden', 'alias', 'factory', 'export'] as const) {
      const mid = Math.floor(depth / 2)
      const classes = Array.from({ length: depth }, (_, index) => {
        const i = index + 1
        const prefix = i === mid && use === 'export' ? 'export ' : ''
        const method =
          i === mid
            ? "override read(n: number): number { step('override'); return super.read(n) + 3 }"
            : ''
        return `${prefix}class C${i} extends C${index} { ${method} }`
      })
      const construction = {
        hidden: `new C${depth}()`,
        alias: `new Alias()`,
        factory: `make(C${mid})`,
        export: `new C${depth}()`,
      }[use]
      for (const fault of [
        'construct',
        'receiver',
        'argument',
        'override',
        'base',
        'get',
        'set',
        'after',
      ]) {
        yield {
          id: `failure_${depth}_${use}_${fault}`,
          source: `const trace: string[] = []
function step(label: string): void {
  trace.push(label)
  if (label === '${fault}') throw new Error(label)
}
class C0 {
  value = 5
  constructor() { step('construct') }
  get score(): number { step('get'); return this.value }
  set score(n: number) { this.value = n; step('set') }
  read(n: number): number { step('base'); this.score = this.score + n; return this.value }
}
${classes.join('\n')}
${use === 'alias' ? `const Alias = C${mid}` : ''}
${use === 'factory' ? 'function make(target: typeof C0): C0 { return new target() }' : ''}
function receiver(item: C0): C0 { step('receiver'); return item }
function argument(): number { step('argument'); return 2 }
export function run(): string {
  trace.length = 0
  let item: C0 | undefined
  try {
    item = ${construction}
    trace.push(item instanceof C${depth} ? 'leaf' : 'middle')
    const n = receiver(item).read(argument())
    trace.push(String(n))
    step('after')
  } catch (error) {
    if (error instanceof Error) trace.push(error.message)
    else throw error
  } finally {
    trace.push('finally', item ? String(item.value) : 'none')
  }
  return trace.join('|')
}`,
        }
      }
    }
  }
}

function* directCalls(): Generator<TstlCase> {
  for (const depth of [1, 3, 9, 33]) {
    for (const instance of [false, true]) {
      for (const statics of [false, true]) {
        for (const input of [-5, 0, 7]) {
          const classes = Array.from({ length: depth }, (_, j) => {
            const i = j + 1
            const overrides = i === Math.ceil(depth / 2)
            return `class C${i} extends C${j} {
  static override factor = ${i + 2}
  ${instance && overrides ? 'override calc(n: number) { return super.calc(n) + 11 }' : ''}
  ${statics && overrides ? 'static override score(n: number) { return super.score(n) + 13 }' : ''}
}`
          })
          yield {
            id: `calls_${depth}_${Number(instance)}_${Number(statics)}_${input < 0 ? 'negative' : input}`,
            source: `class C0 {
  static factor = 2
  value = 1
  static get scale(): number { return this.factor + 1 }
  static score(n: number): number { return this.scale * n }
  calc(n: number): number { this.value += n; return this.value }
}
${classes.join('\n')}
class Sibling extends C0 { override calc(n: number) { return -n } }
function dynamic(item: C0, kind: typeof C0, n: number): string {
  return [item.calc(n), kind.score(n)].join(',')
}
export function run(): string {
  const item: C0 = new C${depth}()
  const result: number[] = []
  for (let i = 0; i < 3; i++) {
    const n = i + (${input})
    result.push(item.calc(n), C${depth}.score(n), new C${depth}().calc(n))
  }
  const other = new C${depth}()
  const alias = other
  return [result.join(','),dynamic(alias,Sibling,2),dynamic(new Sibling(),Sibling,3), other.calc(4)].join('|')
}`,
          }
        }
      }
    }
  }
}

function* classTrees(): Generator<TstlCase> {
  for (const size of [4, 7, 31, 32, 33, 63, 64, 65, 80]) {
    for (const fanout of [1, 3, size]) {
      const names = Array.from({ length: size + 1 }, (_, i) => 'T' + i)
      const tree = names
        .slice(1)
        .map((name, i) => `class ${name} extends T${Math.floor(i / fanout)} {}`)
      yield {
        id: `tree_${size}_${fanout}`,
        source: `class T0 {}
${tree.join('\n')}
class Other {}
function fresh() { class Local extends T0 {} return Local }
export function run(): string {
  const Local = fresh()
  const targets = [${names.join(',')}, Other, Local, fresh()]
  const values: unknown[] = [new T0(), new T${Math.floor(size / 2)}(), new T${size}(), new Other(), new Local(), {}, 0, 'x', false]
  const flags: string[] = []
  for (const value of values) {
    for (const target of targets) flags.push(value instanceof target ? '1' : '0')
  }
  return flags.join('')
}`,
      }
    }
  }
}

function* indirectCalls(): Generator<TstlCase> {
  for (const n of [-2, 0, 3]) {
    for (const mode of [
      'parameter',
      'closure',
      'mutable',
      'constructor',
      'returned',
      'static',
      'optional',
    ]) {
      const cases: Record<string, string> = {
        parameter: `function invoke(item: Base): string { return String(item.calc(${n})) }
export function run(): string { return invoke(new Child()) }`,
        closure: `export function run(): string {
  const actual = new Child()
  const item: Base = actual
  const callback = () => item.calc(${n})
  return String(callback())
}`,
        mutable: `export function run(): string {
  let item: Base = new Base()
  item = new Child()
  return String(item.calc(${n}))
}`,
        constructor: `const saved: { calc: (n: number) => number }[] = []
class Exposed extends Base { constructor() { super(); saved.push(this) } }
export function run(): string {
  const item = new Exposed()
  for (const entry of saved) entry.calc = (n: number) => n * 17
  return String(item.calc(${n}))
}`,
        returned: `class Exposed extends Base { reveal(): {calc: (n: number) => number} { return this } }
export function run(): string {
  const item = new Exposed()
  item.reveal().calc = (n: number) => n * 19
  return String(item.calc(${n}))
}`,
        static: `class Exposed extends Base {}
function replace(value: {score: (n: number) => number}): void { value.score = (n: number) => n * 23 }
export function run(): string {
  replace(Exposed)
  return String(Exposed.score(${n}))
}`,
        optional: `export function run(): string {
  const item: Base | undefined = ${n} > 0 ? new Child() : undefined
  const value = item?.calc(${n})
  return value === undefined ? 'absent' : String(value)
}`,
      }
      yield {
        id: `indirect_${mode}_${n < 0 ? 'negative' : n}`,
        writableView: ['constructor', 'returned', 'static'].includes(mode),
        source: `class Base { calc(n: number): number { return n + 1 } static score(n: number): number {return n + 2} }
export class Child extends Base { override calc(n: number): number { return n * 7 } }
${cases[mode]}`,
      }
    }
  }
}

function* forwardedCalls(): Generator<TstlCase> {
  for (const route of ['named', 'namespace', 'alias']) {
    for (const count of [0, 1, 4]) {
      for (const mode of ['shared', 'override', 'callback', 'write', 'mutable', 'unknown']) {
        for (const amount of [-3, 2]) {
          const id = `forward_${route}_${count}_${mode}_${amount < 0 ? 'minus' : 'plus'}`
          const dependency = `export class Root {
  static scale = 1
  value = 7
  read(n: number): number { this.value += n; return this.value }
  static score(n: number): number { return n * this.scale }
}
export class First extends Root { static override scale = 2 }
export class Second extends Root {
  static override scale = 5
  ${mode === 'shared' || mode === 'write' ? '' : 'override read(n: number): number { return super.read(n) * 3 } static override score(n: number): number { return super.score(n) + 9 }'}
}`
          const name = './types_' + id + '.js'
          const imports =
            route === 'namespace'
              ? `import * as Types from '${name}'`
              : `import {First as Left, Second as Right, type Root} from '${name}'`
          const left = route === 'namespace' ? 'Types.First' : 'Left'
          const right = route === 'namespace' ? 'Types.Second' : 'Right'
          const type = route === 'namespace' ? 'Types.Root' : 'Root'
          const args = `item: ${type}, cls: typeof ${type}, n: number`
          const wrappers = Array.from(
            { length: count },
            (_, i) =>
              `function step${i + 1}(${args}): string { const next = item; return step${i}(next, cls, n) }`,
          )
          const invoke = 'step' + count
          const alt = mode === 'callback' ? 'forward' : invoke
          const second = mode === 'unknown' ? 'choose()' : `new ${right}()`
          yield {
            id,
            dependency,
            writableView: mode === 'write',
            source: `${imports}
${route === 'alias' ? 'const Alias = Left' : ''}
${mode === 'unknown' ? `function choose(): ${type} { return new ${right}() }` : ''}
function step0(${args}): string {
  return [item.read(n),cls.score(n)].join(',')
}
${wrappers.join('\n')}
${mode === 'write' ? 'function patch(entry: { read: (n: number) => number }) { entry.read = (n: number) => n * 13 }' : ''}
export function run(): string {
  const first = new ${route === 'alias' ? 'Alias' : left}()
  const alias = first
  ${mode === 'callback' ? `const forward = ${invoke}` : ''}
  ${mode === 'write' ? 'patch(alias)' : ''}
  ${mode === 'mutable' ? `let other: ${type} = first; other = ${second}` : `const other = ${second}`}
  const a = ${invoke}(alias, ${left}, ${amount})
  const b = ${alt}(other, ${right}, -1)
  return [a,b,first.read(1)].join('|')
}`,
          }
        }
      }
    }
  }
}

function* recursiveCalls(): Generator<TstlCase> {
  for (const cycle of [1, 2, 4]) {
    for (const mode of [
      'same',
      'shared',
      'override',
      'callback',
      'unknown',
      'write',
      'swap',
      'shorthand',
      'namespace',
      'reexport',
    ]) {
      for (const depth of [0, 1, 6]) {
        const id = `recursive_${cycle}_${mode}_${depth}`
        const body = Array.from({ length: cycle }, (_, index) => {
          const next = (index + 1) % cycle
          const change = index === cycle - 1 && mode === 'swap'
          return `${index === 0 ? 'export ' : ''}function step${index}(item: Root, cls: typeof Root, n: number): string {
  const part = [item.read(n),cls.score(n)].join(',')
  if (n <= 0) return part
  const next = ${change ? 'new Second()' : 'item'}
  return part + '|' + step${next}(next, ${change ? 'Second' : 'cls'}, n - 1)
}`
        })
        const dependency = `export class Root {
  static factor = 2
  value = 0
  read(n: number): number { this.value += n + 1; return this.value }
  static score(n: number): number { return n + this.factor }
}
export class First extends Root { static override factor = 4 }
export class Second extends Root {
  static override factor = 7
  ${mode === 'shared' || mode === 'same' || mode === 'write' ? '' : 'override read(n: number): number { return 10 - super.read(n) } static override score(n: number): number { return super.score(n) * 3 }'}
}
${body.join('\n')}`
        const second = ['same', 'swap', 'reexport'].includes(mode) ? 'First' : 'Second'
        const other = mode === 'unknown' ? 'choose()' : `new ${second}()`
        const route = ['callback', 'shorthand', 'namespace'].includes(mode) ? 'callback' : 'start'
        yield {
          id,
          dependency,
          writableView: mode === 'write',
          source: `import { First, ${second === 'Second' ? 'Second, ' : ''}step0 as start } from './types_${id}.js'
${mode === 'unknown' ? 'function choose() {return new Second()}' : ''}
${mode === 'callback' ? 'const callback = start' : ''}
${mode === 'shorthand' ? 'const box = {start}; const callback = box.start' : ''}
${mode === 'namespace' ? `import * as module from './types_${id}.js'; const {step0:callback} = module` : ''}
${mode === 'reexport' ? 'export { start as again }' : ''}
${mode === 'write' ? 'function patch(value: {read: (n:number)=>number}) { value.read = (n:number) => n * 17 }' : ''}
export function run(): string {
  const a = new First()
  ${mode === 'write' ? 'patch(a)' : ''}
  const b = ${other}
  return start(a,First,${depth}) + ';' + ${route}(b,${second},${depth + 1})
}`,
        }
      }
    }
  }
}

function* capturedCalls(): Generator<TstlCase> {
  for (const input of [-3, 0, 6]) {
    for (const repeat of [1, 2, 4]) {
      for (const instance of [false, true]) {
        for (const statics of [false, true]) {
          const id = `capture_${input < 0 ? 'minus' : input}_${repeat}_${Number(instance)}_${Number(statics)}`
          yield {
            id,
            dependency: `export class Root {
  value = 2
  static factor = 3
  read(n:number):number { this.value += n; return this.value }
  static score(n:number):number { return this.factor * n }
}
export class Leaf extends Root {
  static override factor = 5
  ${instance ? 'override read(n:number):number { return super.read(n) - 7 }' : ''}
  ${statics ? 'static override score(n:number):number { return super.score(n) + 9 }' : ''}
}`,
            source: `import { Leaf, type Root } from './types_${id}.js'
const Kind = Leaf
class Other extends Leaf {}
function forwarded(item: Root, cls:typeof Root, n:number):number {
  return item.read(n) + cls.score(n)
}
export function run():string {
  const captured: Root = new Kind()
  const read = (n:number):number => captured.read(n) + Kind.score(n)
  const values:number[] = []
  ${Array.from({ length: repeat }, (_, i) => `values.push(read(${input + i}),forwarded(new Other(), Other, ${input + i}))`).join('\n  ')}
  return values.join(',')
}`,
          }
        }
      }
    }
  }
}

function* selfCalls(): Generator<TstlCase> {
  for (const depth of [1, 3, 6]) {
    for (const mode of [
      'closed',
      'instance',
      'static',
      'escape',
      'export',
      'borrow',
      'alias',
      'staticBorrow',
    ]) {
      for (const amount of [0, 3, -2]) {
        const id = `self_${depth}_${mode}_${amount < 0 ? 'minus' : amount}`
        const classes = Array.from(
          { length: depth },
          (_, i) => `class C${i + 1} extends C${i} {
  static override factor = ${i + 3}
  ${i === 0 && mode === 'instance' ? 'override read(n:number):number {return 3 * super.read(n)}' : ''}
  ${i === 0 && mode === 'static' ? 'static override score(n:number):number {return 5 * super.score(n)}' : ''}
}`,
        )
        yield {
          id,
          writableView: mode === 'escape' || mode === 'alias',
          source: `${mode === 'export' ? 'export ' : ''}class C0 {
  static factor = 1
  value = 2
  evaluate(${mode === 'borrow' ? 'this: {read(n:number):number}, ' : ''}n:number):number { const step = () => this.read(n); return step() }
  static evaluate(${mode === 'staticBorrow' ? 'this: {score(n:number):number}, ' : ''}n:number):number {return this.score(n)}
  read(n:number):number { this.value += n; return this.value }
  static score(n:number):number { return this.factor + n }
  ${mode === 'escape' ? 'reveal(): {read: (n:number)=>number} { return this }' : ''}
}
${classes.join('\n')}
export function run(): string {
  const item = new C${depth}()
  ${mode === 'escape' ? 'item.reveal().read = (n:number) => n * 11' : ''}
  ${mode === 'alias' ? 'const alias: {read:(n:number)=>number} = item; alias.read = (n:number) => n - 17' : ''}
  ${mode === 'borrow' ? 'const borrowed = item.evaluate.bind({ read(n:number) {return n * 23} })' : ''}
  ${mode === 'staticBorrow' ? `const borrowed = C${depth}.evaluate.bind({ score(n:number) {return n * 29} })` : ''}
  return [item.evaluate(${amount}), C${depth}.evaluate(${amount})${['borrow', 'staticBorrow'].includes(mode) ? ',borrowed(4)' : ''}].join(',')
}`,
        }
      }
    }
  }
}

function* fieldCalls(): Generator<TstlCase> {
  for (const statics of [false, true]) {
    for (const accessor of [false, true]) {
      for (const input of [-2, 0, 5]) {
        for (const override of [false, true]) {
          const modifier = statics ? 'static ' : ''
          const member = accessor ? 'state' : 'data'
          const id = `field_${Number(statics)}_${Number(accessor)}_${input < 0 ? 'minus' : input}_${Number(override)}`
          yield {
            id,
            source: `class Base {
  ${modifier}data = { value: 3 }
  ${accessor ? `${modifier}get state() { return this.data }` : ''}
  ${modifier}callback = (n:number) => n + 1
  ${modifier}read() { return this.${member}.value }
}
class Leaf extends Base {
  ${override ? `${modifier}override read() {return 2 * super.read()}` : ''}
}
export function run():string {
  const item = ${statics ? 'Leaf' : 'new Leaf()'}
  const state = item.${member}
  state.value = ${input}
  const prior = item.callback
  item.callback = (n:number) => n * 3
  return [prior(item.read()),item.callback(item.read())].join(',')
}`,
          }
        }
      }
    }
  }
}

function* wideCalls(): Generator<TstlCase> {
  for (const width of [160, 200, 256]) {
    for (const statics of [false, true]) {
      const slots = Array.from({ length: width }, (_, i) => i)
      const receiver = statics ? 'Wide' : 'item'
      yield {
        id: `wide_${width}_${statics ? 'static' : 'instance'}`,
        source: `class Wide {
  ${slots.map((i) => `${statics ? 'static ' : ''}m${i}(n:number):number { return n + ${i} }`).join('\n  ')}
}
export function run():string {
  ${statics ? '' : 'const item = new Wide()'}
  let total = 0
  ${[...slots, width - 1].map((i) => `total += ${receiver}.m${i}(3)`).join('\n  ')}
  return String(total)
}`,
      }
    }
  }
}

function* arrays(): Generator<TstlCase> {
  for (const size of [0, 1, 2, 7, 32, 127, 512]) {
    for (const added of [0, 1, 3, 16, 64]) {
      for (const operation of ['push', 'unshift', 'concat']) {
        const change =
          operation === 'concat'
            ? 'const result = values.concat(items, -1, values); const count = result.length'
            : `const count = values.${operation}(...items); const result = values`
        yield {
          id: `array_${operation}_${size}_${added}`,
          source: `export function run(): string {
  const values: number[] = []
  for (let i = 0; i < ${size}; i++) values.push(i)
  const items: number[] = []
  for (let i = 0; i < ${added}; i++) items.push(1000 + i)
  ${change}
  return [count, values.length, result.join(',')].join('|')
}`,
        }
      }
    }
    yield {
      id: `array_self_${size}`,
      source: `export function run(): string {
  const values: number[] = []
  for (let i = 0; i < ${size}; i++) values.push(i)
  return values.push(...values) + '|' + values.join(',')
}`,
    }
  }
}

function* spliceAndSpread(): Generator<TstlCase> {
  for (const size of [1, 2, 5, 17]) {
    const input = Array.from({ length: size }, (_, i) => String(10 + i)).join(',')
    for (const start of [-3, 0, 1, 20]) {
      for (const count of [0, 2, 30]) {
        for (const added of [0, 3]) {
          const insert = Array.from({ length: added }, (_, i) => 100 + i)
          yield {
            id: `splice_${size}_${start < 0 ? 'neg' + -start : start}_${count}_${added}`,
            source: `function collect(...parts: number[]): string {
  const forward = parts.reduce((sum, n) => sum + n, 0)
  const backward = parts.reduceRight((text, n) => text + ',' + n, '')
  return forward + '|' + backward
}
export function run(): string {
  const values = '${input}'.replace('10', '99').split(',').map(s => Number.parseInt(s, 10))
  const insert: number[] = [${insert.join(', ')}]
  const removed = values.splice(${start}, ${count}, ...insert)
  return collect(...removed, -1, ...new Set(values))
}`,
          }
        }
      }
    }
  }
}

function* collections(): Generator<TstlCase> {
  for (const count of [0, 1, 4, 16, 64]) {
    for (const key of ['number', 'object']) {
      for (const kind of ['Map', 'Set']) {
        for (const reverse of [true, false]) {
          for (const remove of [true, false]) {
            const type = key === 'number' ? 'number' : '{ id: number }'
            const value = reverse ? `${count} - i` : 'i + 1'
            const insert = kind === 'Map' ? 'set(item, i)' : 'add(item)'
            yield {
              id: `collection_${kind}_${key}_${count}_${reverse ? 'desc' : 'asc'}_${remove ? 'delete' : 'keep'}`,
              source: `export function run(): string {
  const data = new ${kind}<${type}${kind === 'Map' ? ', number' : ''}>()
  for (let i = 0; i < ${count}; i++) {
    const item = ${key === 'number' ? value : `{ id: ${value} }`}
    data.${insert}
    data.${insert}
    ${remove ? 'if (i % 2 === 0) data.delete(item)' : ''}
  }
  const copy = new ${kind}(data)
  const result = [copy.size]
  for (const item of copy.keys()) {
    result.push(${key === 'number' ? 'item' : 'item.id'}, data.has(item) ? 1 : 0${kind === 'Map' ? ', copy.get(item)!' : ''})
  }
  return result.join(',')
}`,
            }
          }
        }
      }
    }
  }
}

function* receiverEdits(): Generator<TstlCase> {
  for (const derived of [false, true]) {
    for (const mode of ['direct', 'bound', 'map', 'factory']) {
      for (const edit of ['front', 'tail', 'reverse']) {
        const read =
          mode === 'bound'
            ? 'bound(n)'
            : mode === 'factory'
              ? 'make().read(n)'
              : mode === 'map'
                ? 'selected.read(n)'
                : 'item.read(n)'
        const setup =
          mode === 'bound'
            ? 'const bound = item.read.bind(item)'
            : mode === 'factory'
              ? 'const make = (): Base => item'
              : mode === 'map'
                ? `const data: ReadonlyMap<string, Base> = new Map([['a',item]])
  const selected = data.get('a')
  if (!selected) throw new Error('missing receiver')`
                : ''
        const change =
          edit === 'front'
            ? 'work.unshift(step); work.pop()'
            : edit === 'tail'
              ? 'work.shift(); work.push(step)'
              : 'work.reverse()'
        yield {
          id: `receiver_${mode}_${edit}_${derived ? 'derived' : 'base'}`,
          source: `class Base {
  value = 2
  read(n: number): number { this.value = this.value * 3 + n; return this.value }
}
class Child extends Base {
  override read(n: number): number { return super.read(n + 4) }
}
export function run(): string {
  const item: Base = new ${derived ? 'Child' : 'Base'}()
  ${setup}
  const seen: number[] = []
  const step = (n: number): number => ${read}
  const work = [(n: number) => step(n + 1), (n: number) => step(n + 2), (n: number) => step(n + 3)]
  ${change}
  for (const fn of work) seen.push(fn(seen.length))
  seen.push(item.value, item instanceof Child ? 1 : 0)
  return seen.join(',')
}`,
        }
      }
    }
  }
}

function* callbacks(): Generator<TstlCase> {
  for (const size of [0, 1, 8, 64]) {
    for (const arity of [1, 2, 4]) {
      const indices = Array.from({ length: arity }, (_, i) => i)
      for (const capture of [false, true]) {
        for (const spread of [false, true]) {
          const args = indices.map((i) => `i + ${i}`).join(', ')
          yield {
            id: `callback_${size}_${arity}_${capture ? 'capture' : 'plain'}_${spread ? 'spread' : 'fixed'}`,
            source: `export function run(): string {
  ${capture ? 'let calls = 0' : ''}
  const fn = (${indices.map((i) => `a${i}: number`).join(', ')}): number =>
    ${indices.map((i) => `a${i} * ${i + 1}`).join(' + ')}${capture ? ' + (++calls)' : ''}
  let sum = 0
  for (let i = 0; i < ${size}; i++) {
    ${spread ? `const args: [${indices.map(() => 'number').join(', ')}] = [${args}]` : ''}
    sum += fn(${spread ? '...args' : args})
  }
  return String(sum)
}`,
          }
        }
      }
    }
  }
}

/**
 * @need verification: verification-tstl-aot
 * @need verification: verification-static-dispatch-optimization
 * @need verification: verification-aot-class-calls
 */
export function* tstlCases(): Generator<TstlCase> {
  yield* dispatch()
  yield* failures()
  yield* directCalls()
  yield* classTrees()
  yield* indirectCalls()
  yield* forwardedCalls()
  yield* recursiveCalls()
  yield* capturedCalls()
  yield* selfCalls()
  yield* fieldCalls()
  yield* wideCalls()
  yield* arrays()
  yield* spliceAndSpread()
  yield* collections()
  yield* callbacks()
  yield* receiverEdits()
}
