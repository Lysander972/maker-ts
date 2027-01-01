/** Lua 5.4 运行时壳直接使用的原生接口与 TSTL 语言扩展。 */
type StackResults = unknown[] & { readonly __tstlMultiReturn: true }
type StackCallback = (this: void, ...args: unknown[]) => StackResults
interface StackTable<K, V> extends Iterable<[K, V]> {
  readonly __tstlIterable: 'Pairs'
  readonly has: ((key: K) => boolean) & { readonly __tstlExtension: 'TableHasMethod' }
  readonly get: ((key: K) => V) & { readonly __tstlExtension: 'TableGetMethod' }
  readonly set: ((key: K, value: V) => void) & { readonly __tstlExtension: 'TableSetMethod' }
}
declare const StackTable: (new <K, V>() => StackTable<K, V>) & {
  readonly __tstlExtension: 'TableNew'
}
interface StackPacked {
  readonly n: number
}
type StackLocations = StackTable<number, string>
type StackHandlers = StackTable<string, StackCallback>
declare const _G: {
  type(this: void, value: unknown): string
  setmetatable<T extends object>(this: void, table: T, meta: { __mode: 'k' }): T
  readonly debug: { getinfo(this: void, level: number, what: 'Sl'): unknown }
  rawget(this: void, frame: unknown, key: 'source'): string
  rawget(this: void, frame: unknown, key: 'currentline'): number
  rawget(this: void, result: StackPacked, key: 1): boolean
  rawget(this: void, result: StackPacked, key: 2): string
  readonly coroutine: { running(this: void): object }
  readonly string: {
    gsub(this: void, text: string, pattern: string, replacement: string): string
    sub(this: void, text: string, first: number, last: number): string
  }
  readonly table: {
    pack(this: void, ...values: unknown[]): StackPacked
    unpack(this: void, result: StackPacked, start: number, end: number): StackResults
    concat(this: void, lines: readonly string[], separator: string): string
  }
  xpcall(
    this: void,
    fn: StackCallback,
    handler: (this: void, error: unknown) => string,
    ...args: unknown[]
  ): StackResults
  pcall(
    this: void,
    fn: (this: void, value: unknown) => string,
    value: unknown,
  ): [boolean, string] & { readonly __tstlMultiReturn: true }
  tostring(this: void, value: unknown): string
  error(this: void, message: string, level: number): never
}

declare const $multi: ((...values: unknown[]) => StackResults) & {
  readonly __tstlExtension: 'MultiFunction'
}
