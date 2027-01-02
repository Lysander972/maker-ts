/// <reference types="lua-types/5.4" resolution-mode="require" />
/** @noSelfInFile */

/**
 * @noSelf
 * @need implementation: impl-lua-stack
 * @need implementation: impl-lua-types
 */
export class RuntimeStack {
  private constructor() {}
  private static readonly read: StackRead = _G.rawget
  private static readonly frameAt: StackFrameReader = _G.debug.getinfo
  private static readonly maps: LuaTable<string, StackLocations> = new LuaTable<
    string,
    StackLocations
  >()
  private static readonly active: WeakSet<object> = new WeakSet<object>()
  private static readonly wrapped: LuaTable<StackCallback, StackCallback> = _G.setmetatable(
    new LuaTable<StackCallback, StackCallback>(),
    { __mode: 'k' },
  )

  public static register(key: string, map: StackLocations): void {
    RuntimeStack.maps.set(key, map)
    const [module]: [string, number] = _G.string.gsub(_G.string.sub(key, 1, -5), '/', '.')
    RuntimeStack.maps.set(module, map)
  }

  /** @external-input-exempt Lua xpcall 捕获的错误值和 debug.getinfo 返回的原生栈帧。 */
  private static capture(this: void, reason: unknown): string {
    const [ok, message]: [boolean, string] = _G.pcall(_G.tostring, reason)
    const frames: string[] = [ok ? message : 'Lua error', 'TypeScript stack:']
    for (let level: number = 2; ; level += 1) {
      const frame: unknown = RuntimeStack.frameAt(level, 'Sl')
      if (_G.type(frame) !== 'table') break
      const [source]: [string, number] = _G.string.gsub(
        RuntimeStack.read(frame, 'source'),
        '^@',
        '',
      )
      const [path]: [string, number] = _G.string.gsub(source, '\\', '/')
      const [relative]: [string, number] = _G.string.gsub(path, '^.*/scripts/', '')
      const [key]: [string, number] = _G.string.gsub(relative, '^scripts/', '')
      if (!RuntimeStack.maps.has(key)) continue
      const map: StackLocations = RuntimeStack.maps.get(key)
      const line: number = RuntimeStack.read(frame, 'currentline')
      if (map.has(line)) frames.push('  at ' + map.get(line))
    }
    return _G.table.concat(frames, '\n')
  }

  /**
   * 保留 Lua 尾调用原本会丢弃的调用帧。
   * @external-input-exempt 游戏函数可返回任意数量和类型的 Lua 值。
   */
  public static values(...args: unknown[]): StackResults {
    return $multi(...args)
  }

  /** @external-input-exempt 引擎回调按原始顺序传入 Lua 参数。 */
  public static run(callback: StackCallback, ...args: unknown[]): StackResults {
    const [thread]: [object, boolean] = _G.coroutine.running()
    if (RuntimeStack.active.has(thread)) return callback(...args)
    RuntimeStack.active.add(thread)
    const result: StackPacked = _G.table.pack(..._G.xpcall(callback, RuntimeStack.capture, ...args))
    RuntimeStack.active.delete(thread)
    if (!RuntimeStack.read(result, 1)) _G.error(RuntimeStack.read(result, 2), 0)
    return _G.table.unpack<unknown>(result, 2, result.n)
  }

  /** @external-input-exempt 包装函数接收引擎传入的原始可变参数。 */
  public static guard(callback: StackCallback): StackCallback {
    // 可省略回调与按名字订阅的事件保留原值。
    if (_G.type(callback) !== 'function') return callback
    if (RuntimeStack.wrapped.has(callback)) return RuntimeStack.wrapped.get(callback)
    const enter = (...args: unknown[]): StackResults => RuntimeStack.run(callback, ...args)
    RuntimeStack.wrapped.set(callback, enter)
    RuntimeStack.wrapped.set(enter, enter)
    return enter
  }

  public static handlers(input: StackHandlers, ...names: string[]): StackHandlers {
    const result: StackHandlers = new LuaTable<string, StackCallback>()
    for (const [key, value] of input) result.set(key, value)
    for (const name of names) {
      if (input.has(name)) result.set(name, RuntimeStack.guard(input.get(name)))
    }
    return result
  }
}
