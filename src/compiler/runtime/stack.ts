/** @noSelfInFile */
type Multiple<T extends unknown[]> = T & { readonly __tstlMultiReturn: true }
type Callback = (this: void, ...args: unknown[]) => Multiple<unknown[]>
interface Frame {
  readonly source: string
  readonly currentline: number
}
interface Packed {
  readonly n: number
  readonly [index: number]: unknown
}
interface Locations {
  readonly [line: number]: string
}
declare const $multi: (<T extends unknown[]>(...values: T) => Multiple<T>) & {
  readonly __tstlExtension: 'MultiFunction'
}
declare const _G: {
  type(this: void, value: unknown): string
  readonly debug: { getinfo(this: void, level: number, what: string): Frame | undefined }
  readonly coroutine: { running(this: void): object }
  readonly string: {
    gsub(this: void, text: string, pattern: string, replacement: string): string
    sub(this: void, text: string, first: number, last: number): string
  }
  readonly table: {
    pack(this: void, ...values: unknown[]): Packed
    unpack(this: void, result: Packed, start: number, end: number): Multiple<unknown[]>
    concat(this: void, lines: string[], separator: string): string
  }
  xpcall(
    this: void,
    fn: Callback,
    handler: (this: void, error: unknown) => string,
    ...args: unknown[]
  ): Multiple<[boolean, ...unknown[]]>
  pcall(
    this: void,
    fn: (this: void, value: unknown) => string,
    value: unknown,
  ): Multiple<[boolean, string]>
  tostring(this: void, value: unknown): string
  error(this: void, message: unknown, level: number): never
}
const maps: Record<string, Locations> = {}
const active = new WeakSet<object>()
const wrapped = new WeakMap<Callback, Callback>()

/**
 * @need implementation: impl-lua-stack
 */
export function register(key: string, map: Locations): void {
  maps[key] = map
  maps[_G.string.gsub(_G.string.sub(key, 1, -5), '/', '.')] = map
}

function capture(reason: unknown): string {
  const [ok, message] = _G.pcall(_G.tostring, reason)
  const frames = [ok ? message : 'Lua error', 'TypeScript stack:']
  for (let level = 2; ; level++) {
    const frame = _G.debug.getinfo(level, 'Sl')
    if (frame === undefined) break
    const source = _G.string.gsub(frame.source, '^@', '')
    const path = _G.string.gsub(source, '\\', '/')
    const relative = _G.string.gsub(path, '^.*/scripts/', '')
    const key = _G.string.gsub(relative, '^scripts/', '')
    const map = maps[key]
    if (map === undefined) continue
    const location = map[frame.currentline]
    if (location !== undefined) frames.push('  at ' + location)
  }
  return _G.table.concat(frames, '\n')
}

// 保留 Lua 尾调用原本会丢弃的调用帧，同时原样传递多返回值。
export function values(...args: unknown[]): Multiple<unknown[]> {
  return $multi(...args)
}

export function run(callback: Callback, ...args: unknown[]): Multiple<unknown[]> {
  const thread = _G.coroutine.running()
  if (active.has(thread)) return callback(...args)
  active.add(thread)
  const result = _G.table.pack(..._G.xpcall(callback, capture, ...args))
  active.delete(thread)
  if (!result[1]) _G.error(result[2], 0)
  return _G.table.unpack(result, 2, result.n)
}

// 注册和注销必须交还同一个函数。同步重入沿用外层 xpcall。
export function guard(callback: Callback): Callback {
  // 可省略回调与按名字订阅的事件保留原值。
  if (_G.type(callback) !== 'function') return callback
  const existing = wrapped.get(callback)
  if (existing !== undefined) return existing
  const enter: Callback = (...args: unknown[]): Multiple<unknown[]> => run(callback, ...args)
  wrapped.set(callback, enter)
  wrapped.set(enter, enter)
  return enter
}

export function handlers(
  input: Record<string, Callback>,
  ...names: string[]
): Record<string, Callback> {
  const result = { ...input }
  for (const name of names) {
    const callback = input[name]
    if (callback !== undefined) result[name] = guard(callback)
  }
  return result
}
