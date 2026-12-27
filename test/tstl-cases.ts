export interface TstlCase {
  readonly id: string
  readonly source: string
  readonly dependency?: string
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
  yield* arrays()
  yield* spliceAndSpread()
  yield* collections()
  yield* callbacks()
}
