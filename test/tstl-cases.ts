export interface TstlCase {
  readonly id: string
  readonly source: string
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
 */
export function* tstlCases(): Generator<TstlCase> {
  yield* dispatch()
  yield* arrays()
  yield* spliceAndSpread()
  yield* collections()
  yield* callbacks()
}
