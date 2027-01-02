type StackResults = LuaMultiReturn<unknown[]>
type StackFrameReader = (this: void, level: number, what: 'Sl') => unknown
type StackCallback = (this: void, ...args: unknown[]) => StackResults
type StackLocations = LuaTable<number, string>
type StackHandlers = LuaTable<string, StackCallback>

// debug.getinfo('Sl') 与 table.pack(xpcall(...)) 的有效槽位由调用参数决定。
interface StackRead {
  (this: void, frame: unknown, key: 'source'): string
  (this: void, frame: unknown, key: 'currentline'): number
  (this: void, result: StackPacked, key: 1): boolean
  (this: void, result: StackPacked, key: 2): string
}
type StackPacked = unknown[] & { n: number }
