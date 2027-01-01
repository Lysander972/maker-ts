import { LuaDirectCalls } from '../src/compiler/LuaDirectCalls.ts'
import { LuaDispatch } from '../src/compiler/LuaDispatch.ts'
import { LuaRuntime, type LibraryEdit, type LibraryPlan } from '../src/compiler/LuaRuntime.ts'
import { LuaLibFeature as Feature, type Plugin } from 'typescript-to-lua'
import type ts from 'typescript'

/**
 * @need implementation: impl-tstl-aot
 * @need implementation: impl-aot-class-calls
 */
function experimentalLibrary(features: ReadonlySet<Feature>): LibraryPlan {
  const edits: LibraryEdit[] = []
  const replace = (feature: Feature, pattern: string, replacement: string): void => {
    edits.push({ feature, pattern, replacement, count: 1 })
  }
  if (features.has(Feature.InstanceOf) && features.has(Feature.ClassExtends)) {
    replace(
      Feature.InstanceOf,
      'local function __TS__InstanceOf(obj, classTbl)',
      'local function __TS__InstanceOf(obj, classTbl, first, last)',
    )
    replace(
      Feature.Class,
      'local function __TS__Class(self)',
      'local function __TS__Class(first, last)',
    )
    replace(
      Feature.Class,
      '    return c',
      `    if first and last then ____ranges[c] = (last << 32) | first end
    return c`,
    )
  }
  replace(
    Feature.InstanceOf,
    `    if classTbl[Symbol.hasInstance] ~= nil then
        return not not classTbl[Symbol.hasInstance](classTbl, obj)
    end
`,
    '',
  )
  replace(
    Feature.InstanceOf,
    `        while luaClass ~= nil do
            if luaClass == classTbl then
                return true
            end
            luaClass = luaClass.____super
        end`,
    features.has(Feature.ClassExtends) && features.has(Feature.Class)
      ? `        if luaClass == classTbl then return true end
        local value = ____ranges[luaClass]
        local target = first or ____ranges[classTbl]
        if value and target then
            local id = value & 0xffffffff
            if first and last then return ((id - first) | (last - id)) >= 0 end
            return ((id - (target & 0xffffffff)) | ((target >> 32) - id)) >= 0
        end
        while luaClass ~= nil do
            luaClass = luaClass.____super
            if luaClass == classTbl then return true end
        end`
      : '        return luaClass == classTbl',
  )
  // 固定目标为 Lua 5.4，保留该版本的堆栈起始层和消息格式。
  replace(
    Feature.Error,
    `if __TS__StringIncludes(_VERSION, "Lua 5.0") then
            return debug.traceback(("[Level " .. tostring(level)) .. "]")
        elseif _VERSION == "Lua 5.1" then
            return string.sub(
                debug.traceback("", level),
                2
            )
        else
            return debug.traceback(nil, level)
        end`,
    'return debug.traceback(nil, level)',
  )
  replace(Feature.Unpack, 'table.unpack or unpack', 'table.unpack')
  // Lua 5.4 的展开函数在 table 库中。
  replace(Feature.SparseArraySpread, 'unpack or table.unpack', 'table.unpack')
  replace(
    Feature.ArrayPushArray,
    `for i = 1, #items do
        len = len + 1
        self[len] = items[i]
    end
    return len`,
    `local count = #items
    table.move(items, 1, count, len + 1, self)
    return len + count`,
  )
  // table.move 支持同一数组内的重叠区间。
  replace(
    Feature.ArrayUnshift,
    `for i = #self, 1, -1 do
        self[i + numItemsToInsert] = self[i]
    end
    for i = 1, numItemsToInsert do
        self[i] = items[i]
    end`,
    `table.move(self, 1, #self, numItemsToInsert + 1)
    table.move(items, 1, numItemsToInsert, 1, self)`,
  )
  replace(
    Feature.ArrayConcat,
    `local len = 0
    for i = 1, #self do
        len = len + 1
        result[len] = self[i]
    end`,
    `local len = #self
    table.move(self, 1, len, 1, result)`,
  )
  replace(
    Feature.ArrayConcat,
    `for j = 1, #item do
                len = len + 1
                result[len] = item[j]
            end`,
    `local count = #item
            table.move(item, 1, count, len + 1, result)
            len = len + count`,
  )
  const ranges: string =
    features.has(Feature.Class) &&
    features.has(Feature.ClassExtends) &&
    features.has(Feature.InstanceOf)
      ? 'local ____ranges = setmetatable({}, {__mode = "k"})\n'
      : ''
  return { prefix: ranges, edits, render: (source) => source }
}

/**
 * @need implementation: impl-tstl-aot
 */
export function experimentalPlugins(
  checker: ts.TypeChecker,
  scripts: readonly ts.SourceFile[],
  output: string,
  bindCalls: boolean,
): Plugin[] {
  const dispatch = new LuaDispatch(checker, bindCalls ? scripts : [])
  const runtime = new LuaRuntime(output, experimentalLibrary)
  if (!bindCalls) return [dispatch, runtime]
  const calls = new LuaDirectCalls(checker, scripts, dispatch.ranges)
  return [calls, dispatch, runtime]
}
