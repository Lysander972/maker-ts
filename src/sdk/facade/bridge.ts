/// <reference types="lua-types/5.4" resolution-mode="require" />
import * as ApiMath from './math.js'
import * as ApiResources from './resources.js'
import * as ApiScene from './scene.js'
import * as ApiRendering from './rendering.js'
import * as ApiEvents from './events.js'
import * as ApiPointers from './pointers.js'
import * as ApiScripts from './scripts.js'
import * as ApiValues from './values.js'
import * as ApiServices from './services.js'
import * as Raw from 'maker/internal'
import { SdkReturn } from './checkSdkReturn.js'

interface JsonContainer {
  length?: number
  keys?: (string | number)[]
}

/**
 * 将 CloudValue 编码为 JSON 文本，或从文本解析值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class JsonCodec {
  private constructor() {}
  /** @internal */
  private static readonly hole = {}
  /** @internal */
  private static readonly falseValue = {}
  /** @internal */
  private static readonly containers = new WeakMap<object, JsonContainer>()

  /** @internal */
  public static readonly jsonNull = {}

  /** @internal */
  public static array(this: void, value: unknown[], length?: number): unknown[] {
    if (!JsonCodec.containers.has(value)) JsonCodec.containers.set(value, {})
    if (length !== undefined) {
      // 元素求值后才知道哪些位置落成 nil。普通数组沿用原生长度。
      for (let i = 0; i < length; i++) {
        if (value[i] !== undefined) continue
        JsonCodec.sparse(value, length)
        break
      }
    }
    return value
  }

  /**
   * 只在有空槽时提供 Lua 的长度运算，原生 push、reverse 仍可按 # 操作原数组。
   * @internal
   * @need implementation: impl-json-stringify
   */
  private static sparse(items: unknown[], length: number): void {
    const info = JsonCodec.containers.get(items)
    if (info?.length !== undefined) {
      info.length = length
      return
    }
    const shape = { length }
    JsonCodec.containers.set(items, shape)
    setmetatable(items, {
      __len() {
        return shape.length
      },
      __newindex(this: unknown[], key: number, value: unknown) {
        if (value !== undefined && key > shape.length) shape.length = key
        rawset(this, key, value)
      },
    })
  }

  /** @internal */
  public static writeField(
    this: void,
    target: object,
    key: string | number,
    value: unknown,
  ): unknown {
    const info = JsonCodec.containers.get(target)
    if (info?.keys !== undefined) {
      if (!info.keys.includes(key)) info.keys.push(key)
    } else if (info !== undefined && typeof key === 'number') {
      const items = target as unknown[]
      if (key > items.length + 1 || value === undefined)
        JsonCodec.sparse(items, Math.max(items.length, key))
    }
    const record = target as Record<string, unknown>
    record[key] = value
    return value
  }

  /** @internal */
  public static isNullish(this: void, value: unknown): boolean {
    return value === JsonCodec.jsonNull || value === undefined
  }

  /** @internal */
  public static nullishValue(this: void, value: unknown, fallback: () => unknown): unknown {
    return JsonCodec.isNullish(value) ? fallback() : value
  }

  /** @internal */
  public static truthy(this: void, value: unknown): boolean {
    return (
      value !== undefined &&
      value !== JsonCodec.jsonNull &&
      value !== false &&
      value !== 0 &&
      !(typeof value === 'number' && value !== value) &&
      value !== ''
    )
  }

  /** @internal */
  public static andValue(this: void, value: unknown, right: () => unknown): unknown {
    return JsonCodec.truthy(value) ? right() : value
  }

  /** @internal */
  public static orValue(this: void, value: unknown, right: () => unknown): unknown {
    return JsonCodec.truthy(value) ? value : right()
  }

  /** @internal */
  public static choose(
    this: void,
    value: unknown,
    whenTrue: () => unknown,
    whenFalse: () => unknown,
  ): unknown {
    return JsonCodec.truthy(value) ? whenTrue() : whenFalse()
  }

  /** @internal */
  public static remove(
    this: void,
    remove: (this: void, target: object, key: string | number) => boolean,
    target: object,
    key: string | number,
  ): boolean {
    const info = JsonCodec.containers.get(target)
    if (info?.keys !== undefined) {
      info.keys = info.keys.filter((name) => name !== key)
    } else if (info !== undefined) {
      const items = target as unknown[]
      JsonCodec.sparse(items, items.length)
    }
    return remove(target, key)
  }

  /** @internal */
  public static resize(this: void, items: unknown[], length: number): number {
    const before = items.length
    items.length = length
    if (length > before || JsonCodec.containers.get(items)?.length !== undefined)
      JsonCodec.sparse(items, length)
    return length
  }

  /** @internal */
  public static pop(this: void, items: unknown[]): unknown {
    const info = JsonCodec.containers.get(items)
    const result = items.pop()
    if (info?.length !== undefined && info.length > 0) info.length--
    return result
  }

  /** @internal */
  public static sort(
    this: void,
    sort: (
      this: void,
      items: unknown[],
      compare?: (this: unknown, left: unknown, right: unknown) => number,
    ) => unknown[],
    items: unknown[],
    compare?: (this: unknown, left: unknown, right: unknown) => number,
  ): unknown[] {
    const info = JsonCodec.containers.get(items)
    if (info?.length === undefined) return sort(items, compare)
    // 只将实际元素交给 TSTL 排序，空槽留在尾部，比较函数看不到占位值。
    const values: unknown[] = []
    for (let i = 0; i < info.length; i++) if (items[i] !== undefined) values.push(items[i])
    sort(values, compare)
    for (let i = 0; i < info.length; i++) items[i] = values[i]
    return items
  }

  /** @internal */
  private static markHoles(items: unknown[], length: number): void {
    for (let i = 0; i < length; i++) {
      if (items[i] === undefined) items[i] = JsonCodec.hole
      else if (items[i] === false) items[i] = JsonCodec.falseValue
    }
  }

  /** @internal */
  private static restoreHoles(items: unknown[], length: number): void {
    for (let i = 0; i < length; i++) {
      if (items[i] === JsonCodec.hole) items[i] = undefined
      else if (items[i] === JsonCodec.falseValue) items[i] = false
    }
  }

  /** @internal */
  public static shift(
    this: void,
    remove: (this: void, items: unknown[], index?: number) => unknown,
    items: unknown[],
  ): unknown {
    const length = items.length
    if (length === 0) return undefined
    const result = remove(items, 1)
    if (JsonCodec.containers.get(items)?.length !== undefined) JsonCodec.sparse(items, length - 1)
    return result
  }

  /** @internal */
  public static unshift(
    this: void,
    operation: (this: void, items: unknown[], ...values: unknown[]) => number,
    items: unknown[],
    ...values: unknown[]
  ): number {
    const length = items.length
    if (JsonCodec.containers.get(items)?.length === undefined) return operation(items, ...values)
    operation(items, ...values)
    const next = length + values.length
    JsonCodec.sparse(items, next)
    return next
  }

  /** @internal */
  public static splice(
    this: void,
    operation: (this: void, items: unknown[], ...args: unknown[]) => unknown[],
    items: unknown[],
    ...args: unknown[]
  ): unknown[] {
    // TSTL 的 splice 移动元素时以真值判定存在性。保留 false 和空槽，沿用其索引与删除数计算。
    const length = items.length
    JsonCodec.markHoles(items, length)
    const removed = operation(items, ...args)
    const count = removed.length
    const next = length - count + Math.max(0, args.length - 2)
    JsonCodec.restoreHoles(items, next)
    JsonCodec.restoreHoles(removed, count)
    if (JsonCodec.containers.get(items)?.length !== undefined) JsonCodec.sparse(items, next)
    return JsonCodec.array(removed, count)
  }

  /** @internal */
  public static fill(
    this: void,
    fill: (this: void, items: unknown[], value: unknown, start?: number, end?: number) => unknown[],
    items: unknown[],
    value: unknown,
    start?: number,
    end?: number,
  ): unknown[] {
    const length = items.length
    const from =
      start === undefined ? 0 : start < 0 ? Math.max(length + start, 0) : Math.min(start, length)
    const to =
      end === undefined ? length : end < 0 ? Math.max(length + end, 0) : Math.min(end, length)
    return fill(items, value, from, to)
  }

  /** @internal */
  public static object(this: void, value: object, keys: (string | number)[]): object {
    JsonCodec.containers.set(value, { keys })
    return value
  }

  /** @internal */
  public static assign(this: void, target: object, ...sources: object[]): object {
    const keys = JsonCodec.names(target)
    for (const source of sources) keys.push(...JsonCodec.names(source))
    Object.assign(target, ...sources)
    return JsonCodec.object(target, keys)
  }

  /** @internal */
  private static names(value: object): (string | number)[] {
    const seen = new Set<string>()
    const indices: (string | number)[] = []
    const keys: (string | number)[] = []
    for (const name of (JsonCodec.containers.get(value)?.keys ?? []).concat(Object.keys(value))) {
      const key = String(name)
      if (seen.has(key)) continue
      seen.add(key)
      const index = Number(key)
      if (index >= 0 && index < 4294967295 && Number.isInteger(index) && String(index) === key)
        indices.push(name)
      else keys.push(name)
    }
    return indices.sort((a, b) => Number(a) - Number(b)).concat(keys)
  }

  /** @internal */
  public static keys(this: void, value: object): unknown[] {
    const record = value as Record<string, unknown>
    if (!JsonCodec.containers.has(value)) return JsonCodec.array(Object.keys(value))
    const names = JsonCodec.names(value).filter((key) => record[key] !== undefined)
    return JsonCodec.array(
      JsonCodec.isArray(value)
        ? names.map((key) => String(Number(key) - 1))
        : names.map((key) => String(key)),
    )
  }

  /** @internal */
  public static isArray(this: void, value: unknown): boolean {
    if (typeof value !== 'object' || value === null) return false
    const info = JsonCodec.containers.get(value)
    return info === undefined ? Array.isArray(value) && value.length > 0 : info.keys === undefined
  }
  /**
   * Encode a Lua value to a JSON string.
   * Tables with consecutive integer keys (1..n) are encoded as JSON arrays;
   * tables with string keys are encoded as JSON objects.
   * Maximum nesting depth: 64.
   * @param value - The Lua value to encode (table, string, number, boolean, or None)
   * @returns The JSON string
   */
  public static encode(value: ApiServices.CloudValue): string {
    const array = value.asArray()
    if (array.isSome()) return '[' + array.value.map((v) => JsonCodec.encode(v)).join(',') + ']'
    const keys = value.keys()
    if (keys.isSome())
      return (
        '{' +
        keys.value
          .map((key) => {
            const field = value.field(key)
            if (field.isNone()) throw new Error('缺少 JSON 字段 ' + key)
            return JsonCodec.scalar(key) + ':' + JsonCodec.encode(field.value)
          })
          .join(',') +
        '}'
      )
    return JsonCodec.scalar(value.native)
  }
  /**
   * @internal
   * @need implementation: impl-json-stringify
   */
  public static stringify(
    this: void,
    input: unknown,
    replacer?: ((this: unknown, key: string, value: unknown) => unknown) | (number | string)[],
    space?: string | number,
  ): string | undefined {
    const gap =
      typeof space === 'string'
        ? space.slice(0, 10)
        : typeof space === 'number'
          ? ' '.repeat(Math.max(0, Math.min(10, Math.floor(space))))
          : ''
    const properties =
      Array.isArray(replacer) && replacer !== JsonCodec.jsonNull
        ? replacer
            .map((item) => String(item))
            .filter((item, index, keys) => keys.indexOf(item) === index)
        : undefined
    const active = new WeakSet<object>()
    const convert = (value: unknown, key: string): unknown => {
      if (
        typeof value === 'object' &&
        value !== null &&
        'toJSON' in value &&
        typeof value.toJSON === 'function'
      )
        return (value as { toJSON(key: string): unknown }).toJSON(key)
      return value
    }
    const members = (value: object, next: string, encode: typeof write): string[] => {
      const parts: string[] = []
      const record = value as Record<string, unknown>
      // Lua 表区分数字键和文本键。顺序来自源码和运行时，查值使用实际键。
      const names: Record<string, string | number> = {}
      const keys: string[] = []
      for (const name of JsonCodec.names(record)) {
        const key = String(name)
        if (names[key] === undefined) keys.push(key)
        names[key] = name
      }
      for (const key of properties ?? keys) {
        const name = names[key] ?? key
        const field = encode(value, key, record[name], next)
        if (field !== undefined)
          parts.push(JsonCodec.scalar(key) + (gap.length > 0 ? ': ' : ':') + field)
      }
      return parts
    }
    const container = (value: object, indent: string, encode: typeof write): string => {
      if (active.has(value)) throw new TypeError('Converting circular structure to JSON')
      active.add(value)
      const next = indent + gap
      const array = JsonCodec.isArray(value)
      const parts: string[] = array ? [] : members(value, next, encode)
      if (array) {
        const values = value as unknown[]
        const length = values.length
        for (let i = 0; i < length; i++)
          parts.push(encode(value, String(i), values[i], next) ?? 'null')
      }
      active.delete(value)
      const body =
        gap.length > 0 && parts.length > 0
          ? '\n' + next + parts.join(',\n' + next) + '\n' + indent
          : parts.join(',')
      return array ? '[' + body + ']' : '{' + body + '}'
    }
    function write(holder: object, key: string, raw: unknown, indent: string): string | undefined {
      let value = convert(raw, key)
      if (typeof replacer === 'function') value = replacer.call(holder, key, value)
      if (value === JsonCodec.jsonNull) return 'null'
      if (value === undefined) return undefined
      if (typeof value === 'function') return undefined
      if (typeof value === 'number') return JsonCodec.numberText(value)
      if (typeof value !== 'object' || value === null) return JsonCodec.scalar(value)
      return container(value, indent, write)
    }
    return write({ '': input }, '', input, '')
  }
  /**
   * @internal
   * cjson 将超出整数范围的值截为 int64，部分小数的末位也会变化。
   * 用 Lua 的 %g 找出能还原原值的最短精度，再按 ECMAScript 的指数区间排版。
   * @need implementation: impl-json-stringify
   */
  private static numberText(value: number): string {
    if (!Number.isFinite(value)) return 'null'
    if (value === 0) return '0'
    if (value < 0) return '-' + JsonCodec.numberText(-value)
    if (Number.isInteger(value) && value <= Number.MAX_SAFE_INTEGER)
      return string.format('%.0f', value)
    let precision = 1
    let text = string.format('%.1g', value)
    while (precision < 17 && tonumber(text) !== value) {
      precision++
      text = string.format('%.' + String(precision) + 'g', value)
    }
    const separator = text.indexOf('e')
    if (separator < 0) return text
    const exponent = Number(text.slice(separator + 1))
    const mantissa = text.slice(0, separator)
    if (exponent < -6 || exponent >= 21)
      return mantissa + 'e' + (exponent > 0 ? '+' : '') + String(exponent)
    const [digits] = string.gsub(mantissa, '%.', '')
    if (exponent < 0) return '0.' + '0'.repeat(-1 - exponent) + digits
    return digits + '0'.repeat(exponent + 1 - digits.length)
  }
  private static scalar(value: unknown): string {
    const encoded = SdkReturn.check<string>(
      Raw.cjson.encode(value),
      'cjson.encode .emmylua/__manual_types.d.lua:279 #1',
      { kind: 'string' },
    )
    if (typeof value !== 'string') return encoded
    // cjson 的控制字符转义使用大写十六进制。偶数个反斜杠表示原文中的字面文本。
    const [text] = string.gsub(encoded, '(\\+)(u00[01][A-F])', (slashes, escape) =>
      slashes.length % 2 === 1 ? slashes + escape.toLowerCase() : slashes + escape,
    )
    return text
  }
  /**
   * Decode a JSON string into a Lua value.
   * JSON objects become Lua tables with string keys;
   * JSON arrays become Lua tables with integer keys starting from 1.
   * @returns The decoded Lua value
   */
  public static decode(text: string): ApiServices.CloudValue {
    return JsonCodec.restore(JsonCodec.parseJson(text))
  }

  /**
   * @internal
   * cjson 先验证原文。把对象成员按出现顺序交给同一个解码器，避免 Lua 表丢失空值与键顺序。
   * @need implementation: impl-json-stringify
   */
  public static parseJson(
    this: void,
    text: string,
    reviver?: (this: unknown, key: string, value: unknown) => unknown,
  ): unknown {
    JsonCodec.parse(text)
    const root = JsonCodec.unpack(JsonCodec.parse(JsonCodec.tagged(text)))
    if (typeof reviver !== 'function') return root
    const callback = reviver
    function visit(holder: object, key: string, value: unknown): unknown {
      if (typeof value === 'object' && value !== null && value !== JsonCodec.jsonNull) {
        if (JsonCodec.isArray(value)) {
          const items = value as unknown[]
          const length = items.length
          for (let i = 0; i < length; i++) items[i] = visit(items, String(i), items[i])
          if (items.length !== length) JsonCodec.sparse(items, length)
        } else {
          const record = value as Record<string, unknown>
          for (const name of JsonCodec.names(record))
            record[name] = visit(record, String(name), record[name])
        }
      }
      return callback.call(holder, key, value)
    }
    return visit({ '': root }, '', root)
  }

  /** @internal */
  private static tagged(text: string): string {
    const fragments: string[] = []
    let start = 0
    for (let i = 0; i < text.length; i++) {
      const ch = text.charAt(i)
      if (ch === '"') {
        fragments.push(text.slice(start, i + 1), '_')
        start = i + 1
        i = JsonCodec.stringEnd(text, i)
      } else if ('-0123456789'.includes(ch)) {
        // cjson 解析小数会改变末位。保留已验证的数值原文，交给 Lua 的 tonumber。
        const end = JsonCodec.numberEnd(text, i)
        fragments.push(text.slice(start, i), '"', text.slice(i, end), '"')
        start = end
        i = end - 1
      } else if (ch === 'n') {
        fragments.push(text.slice(start, i), '"null"')
        i += 3
        start = i + 1
      } else if ('{['.includes(ch)) {
        fragments.push(text.slice(start, i), JsonCodec.containerStart(text, i))
        start = i + 1
      } else if ('}:'.includes(ch)) {
        fragments.push(text.slice(start, i), ch === '}' ? ']' : ',')
        start = i + 1
      }
    }
    fragments.push(text.slice(start))
    return fragments.join('')
  }

  /** @internal */
  private static numberEnd(text: string, position: number): number {
    let end = position + 1
    while (end < text.length && '0123456789.eE+-'.includes(text.charAt(end))) end++
    return end
  }

  /** @internal */
  private static containerStart(text: string, position: number): string {
    let next = position + 1
    while (text.charAt(next) <= ' ') next++
    const tag = text.charAt(position) === '{' ? '[0' : '[1'
    return text.charAt(next) === '}' || text.charAt(next) === ']' ? tag : tag + ','
  }

  /** @internal */
  private static unpack(value: unknown): unknown {
    if (value === 'null') return JsonCodec.jsonNull
    if (typeof value === 'string') {
      if (value.startsWith('_')) return value.slice(1)
      // JSON 的整数同样按双精度读入，包括负零和超过安全整数范围的值。
      return tonumber(
        value.includes('.') || value.includes('e') || value.includes('E') ? value : value + '.0',
      )
    }
    if (!Array.isArray(value)) return value
    const parts: unknown[] = value
    if (parts[0] === 1) return JsonCodec.array(parts.slice(1).map((item) => JsonCodec.unpack(item)))
    const record: Record<string, unknown> = {}
    const keys: string[] = []
    for (let i = 1; i < parts.length; i += 2) {
      const key = (parts[i] as string).slice(1)
      keys.push(key)
      record[key] = JsonCodec.unpack(parts[i + 1])
    }
    return JsonCodec.object(record, keys)
  }
  private static stringEnd(text: string, opening: number): number {
    let i = opening
    while (++i < text.length && text.charAt(i) !== '"') if (text.charAt(i) === '\\') i++
    return Math.floor(i)
  }
  private static parse(text: string): unknown {
    try {
      return SdkReturn.check(
        Raw.cjson.decode(text),
        'cjson.decode .emmylua/__manual_types.d.lua:286 #1',
        { kind: 'any' },
      )
    } catch {
      throw new SyntaxError('Invalid JSON')
    }
  }
  private static restore(value: unknown): ApiServices.CloudValue {
    if (value === JsonCodec.jsonNull) return JsonCodec.nullValue()
    if (typeof value !== 'object' || value === null) return ApiServices.CloudValue.wrap(value)
    if (JsonCodec.isArray(value))
      return ApiServices.CloudValue.array(
        (value as unknown[]).map((item: unknown) => JsonCodec.restore(item)),
      )
    const fields: Record<string, ApiServices.CloudValue> = {}
    for (const [key, item] of Object.entries(value)) fields[key] = JsonCodec.restore(item)
    return ApiServices.CloudValue.record(fields)
  }
  /** 取得表示 JSON 空值的 CloudValue。 */
  public static nullValue(): ApiServices.CloudValue {
    const [result] = Raw.cjson.null()
    return ApiServices.CloudValue.wrap(
      SdkReturn.check<unknown>(result, 'cjson.null .emmylua/__manual_types.d.lua:290 #1', {
        kind: 'nil',
      }),
    )
  }
  /** 运行时使用的 JSON 模块名。 */
  public static get moduleName(): string {
    return Raw.cjson._NAME
  }
  /** 运行时 JSON 编解码库的版本号。 */
  public static get version(): string {
    return Raw.cjson._VERSION
  }
}
/** 查询运行时类型名或将值转换为指定的引擎类型。 */
export class NativeType {
  private constructor() {}
  /** Get the type name of an object */
  public static typeName(value: ApiServices.CloudValue): string {
    return SdkReturn.check(
      Raw.tolua.type(value.native),
      'tolua.type .emmylua/__manual_types.d.lua:75 #1',
      { kind: 'string' },
    )
  }
  /** Cast an object to a specific type */
  public static cast(value: ApiServices.CloudValue, typeName: string): ApiServices.CloudValue {
    return ApiServices.CloudValue.wrap(
      SdkReturn.check(
        Raw.tolua.cast(value.native, typeName),
        'tolua.cast .emmylua/__manual_types.d.lua:70 #1',
        { kind: 'any' },
      ),
    )
  }
}
/** 启动协程，按时间或事件挂起并恢复执行。 */
export class Coroutine {
  private constructor() {}
  /**
   * Start a new coroutine immediately
   * @returns success, any ... # Returns the result of coroutine.resume()
   */
  public static start(callback: (this: void) => void): [boolean, ApiServices.CloudValue] {
    const [ok, result] = Raw.coroutine.start(() => {
      callback()
    })
    return [
      SdkReturn.check(ok, 'coroutine.start .emmylua/__manual_types.d.lua:93 #1', {
        kind: 'boolean',
      }),
      ApiServices.CloudValue.wrap(
        SdkReturn.check(result, 'coroutine.start .emmylua/__manual_types.d.lua:93 #2', {
          kind: 'any',
        }),
      ),
    ]
  }
  /**
   * Suspend the current coroutine for a specified time
   * @param time - Time to sleep in seconds
   * @returns ... # Returns when the coroutine is resumed after the specified time
   */
  public static sleep(time: number): ApiServices.CloudValue {
    return ApiServices.CloudValue.wrap(
      SdkReturn.check(
        Raw.coroutine.sleep(time),
        'coroutine.sleep .emmylua/__manual_types.d.lua:98 #1',
        { kind: 'any' },
      ),
    )
  }
  /** Update all sleeping coroutines (internal use, called by the engine) */
  public static update(step: number): void {
    Raw.coroutine.update(step)
  }
  /**
   * Wait for a specific event in the current coroutine
   * @param event - The event name to wait for
   * @returns ... # Returns when the event is sent via coroutine.sendevent()
   */
  public static waitEvent(event: string): ApiServices.CloudValue {
    return ApiServices.CloudValue.wrap(
      SdkReturn.check(
        Raw.coroutine.waitevent(event),
        'coroutine.waitevent .emmylua/__manual_types.d.lua:107 #1',
        { kind: 'any' },
      ),
    )
  }
  /**
   * Send an event to wake up all coroutines waiting for it
   * @param event - The event name to send
   */
  public static sendEvent(event: string): void {
    Raw.coroutine.sendevent(event)
  }
}

/**
 * 按字段名从 VariantMap 中读取指定类型的值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VariantFields {
  private static entry(values: ApiResources.VariantMap, key: string) {
    return values.native[key]
  }

  private constructor() {}
  /** 按键从 VariantMap 读取 Vector2 值。 */
  public static GetVector2(values: ApiResources.VariantMap, key: string): ApiMath.Vector2 {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithVector2
    return ApiMath.Vector2.wrap(
      SdkReturn.check(
        entry.GetVector2(),
        'VariantWithVector2:GetVector2 .emmylua/Variant.manual.d.lua:32 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** 按键从 VariantMap 读取 Vector4 值。 */
  public static GetVector4(values: ApiResources.VariantMap, key: string): ApiMath.Vector4 {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithVector4
    return ApiMath.Vector4.wrap(
      SdkReturn.check(
        entry.GetVector4(),
        'VariantWithVector4:GetVector4 .emmylua/Variant.manual.d.lua:38 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /** 按键从 VariantMap 读取 Quaternion 值。 */
  public static GetQuaternion(values: ApiResources.VariantMap, key: string): ApiMath.Quaternion {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithQuaternion
    return ApiMath.Quaternion.wrap(
      SdkReturn.check(
        entry.GetQuaternion(),
        'VariantWithQuaternion:GetQuaternion .emmylua/Variant.manual.d.lua:41 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** 按键从 VariantMap 读取 Color 值。 */
  public static GetColor(values: ApiResources.VariantMap, key: string): ApiMath.Color {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithColor
    return ApiMath.Color.wrap(
      SdkReturn.check(
        entry.GetColor(),
        'VariantWithColor:GetColor .emmylua/Variant.manual.d.lua:44 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** 按键从 VariantMap 读取 Rect 值。 */
  public static GetRect(values: ApiResources.VariantMap, key: string): ApiMath.Rect {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithRect
    return ApiMath.Rect.wrap(
      SdkReturn.check(
        entry.GetRect(),
        'VariantWithRect:GetRect .emmylua/Variant.manual.d.lua:47 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  /** 按键从 VariantMap 读取 IntRect 值。 */
  public static GetIntRect(values: ApiResources.VariantMap, key: string): ApiMath.IntRect {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithIntRect
    return ApiMath.IntRect.wrap(
      SdkReturn.check(
        entry.GetIntRect(),
        'VariantWithIntRect:GetIntRect .emmylua/Variant.manual.d.lua:50 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** 按键从 VariantMap 读取 IntVector3 值。 */
  public static GetIntVector3(values: ApiResources.VariantMap, key: string): ApiMath.IntVector3 {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithIntVector3
    return ApiMath.IntVector3.wrap(
      SdkReturn.check(
        entry.GetIntVector3(),
        'VariantWithIntVector3:GetIntVector3 .emmylua/Variant.manual.d.lua:56 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** 按键从 VariantMap 读取 Matrix3 值。 */
  public static GetMatrix3(values: ApiResources.VariantMap, key: string): ApiMath.Matrix3 {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithMatrix3
    return ApiMath.Matrix3.wrap(
      SdkReturn.check(
        entry.GetMatrix3(),
        'VariantWithMatrix3:GetMatrix3 .emmylua/Variant.manual.d.lua:59 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** 按键从 VariantMap 读取 Matrix3x4 值。 */
  public static GetMatrix3x4(values: ApiResources.VariantMap, key: string): ApiMath.Matrix3x4 {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithMatrix3x4
    return ApiMath.Matrix3x4.wrap(
      SdkReturn.check(
        entry.GetMatrix3x4(),
        'VariantWithMatrix3x4:GetMatrix3x4 .emmylua/Variant.manual.d.lua:62 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** 按键从 VariantMap 读取 Matrix4 值。 */
  public static GetMatrix4(values: ApiResources.VariantMap, key: string): ApiMath.Matrix4 {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithMatrix4
    return ApiMath.Matrix4.wrap(
      SdkReturn.check(
        entry.GetMatrix4(),
        'VariantWithMatrix4:GetMatrix4 .emmylua/Variant.manual.d.lua:65 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  /** 按键从 VariantMap 读取 ResourceRef 值。 */
  public static GetResourceRef(
    values: ApiResources.VariantMap,
    key: string,
  ): ApiResources.ResourceRef {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithResourceRef
    return ApiResources.ResourceRef.wrap(
      SdkReturn.check(
        entry.GetResourceRef(),
        'VariantWithResourceRef:GetResourceRef .emmylua/Variant.manual.d.lua:68 #1',
        { kind: 'ResourceRef', classes: ['ResourceRef'] },
      ),
    )
  }
  /** 按键从 VariantMap 读取 ResourceRefList 值。 */
  public static GetResourceRefList(
    values: ApiResources.VariantMap,
    key: string,
  ): ApiResources.ResourceRefList {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithResourceRefList
    return ApiResources.ResourceRefList.wrap(
      SdkReturn.check(
        entry.GetResourceRefList(),
        'VariantWithResourceRefList:GetResourceRefList .emmylua/Variant.manual.d.lua:71 #1',
        { kind: 'ResourceRefList', classes: ['ResourceRefList'] },
      ),
    )
  }
  /** 按键从 VariantMap 读取 Ptr 值。 */
  public static GetPtr(values: ApiResources.VariantMap, key: string): ApiResources.RefCounted {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithPtr
    return ApiResources.RefCounted.wrap(
      SdkReturn.check(entry.GetPtr(), 'VariantWithPtr:GetPtr .emmylua/Variant.manual.d.lua:84 #1', {
        kind: 'RefCounted',
        classes: [
          'RefCounted',
          'AimOffset',
          'Animatable',
          'AnimatedModel',
          'AnimatedSprite2D',
          'Animation',
          'AnimationController',
          'AnimationSet2D',
          'AnimationStateMachine',
          'Audio',
          'AudioBuffer',
          'AudioEffect',
          'AudioGainEffect',
          'AudioBiquadEffect',
          'AudioCompressorEffect',
          'AudioSoftClipEffect',
          'AudioReverbEffect',
          'BillboardSet',
          'BlendSpaceBase',
          'BlendSpaceResource',
          'BlendSpace1D',
          'BlendSpace2D',
          'BorderImage',
          'Button',
          'CPUTexture',
          'Camera',
          'CascadeParticleSystem',
          'CascadeParticleSystemInstance',
          'CharacterComponent',
          'CheckBox',
          'CollisionBox2D',
          'CollisionChain2D',
          'CollisionCircle2D',
          'CollisionEdge2D',
          'CollisionPolygon2D',
          'CollisionShape',
          'CollisionShape2D',
          'ColorLUT',
          'Component',
          'ComputeReadback',
          'ComputeBuffer',
          'ComputeDispatch',
          'Connection',
          'Console',
          'Constraint',
          'Constraint2D',
          'ConstraintDistance2D',
          'ConstraintFriction2D',
          'ConstraintGear2D',
          'ConstraintMotor2D',
          'ConstraintMouse2D',
          'ConstraintPrismatic2D',
          'ConstraintPulley2D',
          'ConstraintRevolute2D',
          'ConstraintRope2D',
          'ConstraintWeld2D',
          'ConstraintWheel2D',
          'CrowdAgent',
          'CrowdManager',
          'Cursor',
          'CustomGeometry',
          'Database',
          'DbConnection',
          'DebugHud',
          'DebugRenderer',
          'DecalSet',
          'DepthOfField',
          'DownloadTask',
          'DownloadManager',
          'Drawable',
          'Drawable2D',
          'DropDownList',
          'DynamicNavigationMesh',
          'Engine',
          'File',
          'FileSelector',
          'FileSystem',
          'Font',
          'FontManager',
          'Geometry',
          'Graphics',
          'GrassField',
          'HttpClient',
          'HttpManager',
          'HttpRequest',
          'IKConstraint',
          'IKEffector',
          'IKSolver',
          'Image',
          'IndexBuffer',
          'Input',
          'JSONFile',
          'KawaiiPhysics',
          'KinematicCharacterController',
          'Light',
          'LineEdit',
          'HierarchyContainer',
          'ListView',
          'LocalFogVolume',
          'Localization',
          'Log',
          'LuaScriptInstance',
          'SurfaceShader',
          'Material',
          'Menu',
          'MessageBox',
          'Model',
          'NamedPipe',
          'NVGContextWrapper',
          'NavArea',
          'Navigable',
          'NavigationMesh',
          'NetworkPriority',
          'Node',
          'Object',
          'ObjectAnimation',
          'Obstacle',
          'Octree',
          'OffMeshConnection',
          'PackageFile',
          'Paintable',
          'ParameterContext',
          'ParticleEffect',
          'ParticleEffect2D',
          'ParticleEmitter',
          'ParticleEmitter2D',
          'PhysicsWorld',
          'PhysicsWorld2D',
          'PrefabReference',
          'PrefabResource',
          'ProceduralGeometry',
          'ProceduralSky',
          'ProgressBar',
          'RaycastVehicle',
          'Renderer2D',
          'Resource',
          'ResourceWithMetadata',
          'RibbonTrail',
          'RigidBody',
          'RigidBody2D',
          'RuntimeDebugger',
          'Scene',
          'ScrollBar',
          'ScrollView',
          'Serializable',
          'SkinTextureBuffer',
          'SkyAtmosphere',
          'SkyLightCapture',
          'Skybox',
          'Slider',
          'Sound',
          'SoundListener',
          'SoundSource',
          'SoundSource3D',
          'SpineBone',
          'SpineSlot',
          'SpineInstance',
          'SplinePath',
          'Sprite',
          'Sprite2D',
          'SpriteSheet2D',
          'StaticModel',
          'StaticModelGroup',
          'MergedStaticModel',
          'StaticModelMerger',
          'StaticSprite2D',
          'StretchableSprite2D',
          'SvgResource',
          'SvgElement',
          'SvgInstance',
          'Pass',
          'Technique',
          'Terrain',
          'TerrainPatch',
          'Text',
          'Text3D',
          'Texture',
          'Texture2D',
          'Texture2DArray',
          'Texture3D',
          'TextureCube',
          'TileMap2D',
          'TileMapLayer2D',
          'Time',
          'TmxFile2D',
          'ToolTip',
          'UI',
          'UIComponent',
          'UIElement',
          'UISelectable',
          'ValueAnimation',
          'VertexBuffer',
          'VideoTexture',
          'VideoPlayer',
          'View3D',
          'VolumetricCloud',
          'VoxelAssembly',
          'VoxelCharacterController',
          'VoxelConstraint',
          'VoxelModel',
          'VoxelPhysicsWorld',
          'VoxelRollingContact',
          'VoxelVehicle',
          'VoxelVolume',
          'WaterSurface',
          'PlaneWaterSurface',
          'GerstnerWaterSurface',
          'FFTWaterSurface',
          'WaterBody',
          'WaterWorld',
          'WaterViewState',
          'Window',
          'WorldPartitionComponent',
          'WorldPartitionCell',
          'XMLFile',
          'Zone',
          'LogicComponent',
          'LuaFile',
        ],
      }),
    )
  }
  /** 按键从 VariantMap 读取 VoidPtr 值。 */
  public static GetVoidPtr(
    values: ApiResources.VariantMap,
    key: string,
    typeName: string,
  ): ApiServices.CloudValue {
    const entry = VariantFields.entry(values, key) as Raw.VariantWithPtr
    return ApiServices.CloudValue.wrap(ApiEvents.VariantWithPtr.readVoidPointer(entry, typeName))
  }
}

/**
 * 读写资源的类型化内容及其关联的场景、表面和动画数据。
 * @need implementation: impl-sdk-typed-facade
 */
export class ResourceData {
  private constructor() {}
  /** 读取文件当前使用的原生句柄，并以 CloudValue 返回。 */
  public static FileGetHandle(receiver: ApiResources.File): ApiServices.CloudValue {
    return ApiServices.CloudValue.wrap(
      SdkReturn.check(receiver.native.GetHandle(), 'File:GetHandle .emmylua/File.d.lua:67 #1', {
        kind: 'any',
      }),
    )
  }
  /** 读取 Material 的关联场景。 */
  public static readMaterialScene(receiver: ApiResources.Material): ApiScene.Scene {
    return ApiScene.Scene.wrap(receiver.native.scene)
  }
  /** 设置 Material 的关联场景。 */
  public static MaterialSetScene(receiver: ApiResources.Material, scene: ApiScene.Scene): void {
    const [result] = receiver.native.SetScene(scene.native)
    SdkReturn.check(result, 'Material:SetScene .emmylua/Material.d.lua:166 #1', { kind: 'nil' })
  }
  /** 读取 Material 的关联场景。 */
  public static MaterialGetScene(receiver: ApiResources.Material): ApiScene.Scene {
    return ApiScene.Scene.wrap(
      SdkReturn.check(
        receiver.native.GetScene(),
        'Material:GetScene .emmylua/Material.d.lua:273 #1',
        {
          kind: 'Scene',
          classes: ['Scene'],
        },
      ),
    )
  }
  /** 读取 VectorBuffer 的缓冲数据。 */
  public static VectorBufferGetData(receiver: ApiResources.VectorBuffer): ApiServices.CloudValue {
    return ApiServices.CloudValue.wrap(
      SdkReturn.check(
        receiver.native.GetData(),
        'VectorBuffer:GetData .emmylua/VectorBuffer.d.lua:32 #1',
        { kind: 'any' },
      ),
    )
  }
  /** 读取 VectorBuffer 的可写缓冲数据。 */
  public static VectorBufferGetModifiableData(
    receiver: ApiResources.VectorBuffer,
  ): ApiServices.CloudValue {
    return ApiServices.CloudValue.wrap(
      SdkReturn.check(
        receiver.native.GetModifiableData(),
        'VectorBuffer:GetModifiableData .emmylua/VectorBuffer.d.lua:35 #1',
        { kind: 'any' },
      ),
    )
  }
  /** 读取 WaterViewState 的关联水体。 */
  public static WaterViewStateGetBody(receiver: ApiResources.WaterViewState): ApiScene.WaterBody {
    return ApiScene.WaterBody.wrap(
      SdkReturn.check(
        receiver.native.GetBody(),
        'WaterViewState:GetBody .emmylua/WaterViewState.d.lua:39 #1',
        { kind: 'WaterBody', classes: ['WaterBody'] },
      ),
    )
  }
  /** 读取 PackageFile 的文件索引项。 */
  public static PackageFileGetEntry(
    receiver: ApiResources.PackageFile,
    fileName: string,
  ): ApiValues.PackageEntryValue {
    return ApiValues.PackageEntryValue.wrap(
      SdkReturn.check(
        receiver.native.GetEntry(fileName),
        'PackageFile:GetEntry .emmylua/PackageFile.d.lua:50 #1',
        {
          kind: 'PackageEntry',
          classes: ['PackageEntry'],
          fields: {
            offset: { kind: 'integer' },
            size: { kind: 'integer' },
            checksum: { kind: 'integer' },
          },
        },
      ),
    )
  }
}

/**
 * 读取二维纹理、立方体纹理和数组纹理的渲染表面。
 * @need implementation: impl-sdk-typed-facade
 */
export class RenderTargets {
  private constructor() {}
  /** 读取 Texture2D 的渲染表面。 */
  public static readTexture2DRenderSurface(
    receiver: ApiResources.Texture2D,
  ): ApiRendering.RenderSurface {
    return ApiRendering.RenderSurface.wrap(receiver.native.renderSurface)
  }
  /** 读取 Texture2D 的渲染表面。 */
  public static Texture2DGetRenderSurface(
    receiver: ApiResources.Texture2D,
  ): ApiRendering.RenderSurface {
    return ApiRendering.RenderSurface.wrap(
      SdkReturn.check(
        receiver.native.GetRenderSurface(),
        'Texture2D:GetRenderSurface .emmylua/Texture2D.d.lua:41 #1',
        { kind: 'RenderSurface', classes: ['RenderSurface'] },
      ),
    )
  }
  /** 读取 TextureCube 的渲染表面。 */
  public static TextureCubeGetRenderSurface(
    receiver: ApiResources.TextureCube,
    face: number,
  ): ApiRendering.RenderSurface {
    return ApiRendering.RenderSurface.wrap(
      SdkReturn.check(
        receiver.native.GetRenderSurface(face),
        'TextureCube:GetRenderSurface .emmylua/TextureCube.d.lua:30 #1',
        { kind: 'RenderSurface', classes: ['RenderSurface'] },
      ),
    )
  }
  /** 读取 Texture2DArray 的渲染表面。 */
  public static readTexture2DArrayRenderSurface(
    receiver: ApiResources.Texture2DArray,
  ): ApiRendering.RenderSurface {
    return ApiRendering.RenderSurface.wrap(receiver.native.renderSurface)
  }
  /** Return a layer render surface, or null for an invalid layer or non-renderable texture. Defaults to layer zero. */
  public static Texture2DArrayGetRenderSurface(
    receiver: ApiResources.Texture2DArray,
    ...options: [layer?: number]
  ): ApiRendering.RenderSurface {
    return ApiRendering.RenderSurface.wrap(
      SdkReturn.check(
        receiver.native.GetRenderSurface(...options),
        'Texture2DArray:GetRenderSurface .emmylua/Texture2DArray.d.lua:41 #1',
        { kind: 'RenderSurface', classes: ['RenderSurface'] },
      ),
    )
  }
}

/**
 * 设置三维音频的监听器并获取场景中的声音源。
 * @need implementation: impl-sdk-typed-facade
 */
export class AudioScene {
  private constructor() {}
  /** 读取用于三维声音衰减的监听器。普通 SoundSource 不使用该监听器。 */
  public static readAudioListener(receiver: ApiResources.Audio): ApiScene.SoundListener {
    return ApiScene.SoundListener.wrap(receiver.native.listener)
  }
  /**
   * Set the listener used by SoundSource3D. SoundSource is non-positional and does not use the listener.
   * The listener must be sceneless or belong to the same scene as a SoundSource3D to avoid full attenuation.
   */
  public static AudioSetListener(
    receiver: ApiResources.Audio,
    listener: ApiScene.SoundListener,
  ): void {
    const [result] = receiver.native.SetListener(listener.native)
    SdkReturn.check(result, 'Audio:SetListener .emmylua/Audio.d.lua:55 #1', { kind: 'nil' })
  }
  /** 读取为三维声音计算衰减的监听器，使用前需先指定监听器。 */
  public static AudioGetListener(receiver: ApiResources.Audio): ApiScene.SoundListener {
    return ApiScene.SoundListener.wrap(
      SdkReturn.check(
        receiver.native.GetListener(),
        'Audio:GetListener .emmylua/Audio.d.lua:161 #1',
        {
          kind: 'SoundListener',
          classes: ['SoundListener'],
        },
      ),
    )
  }
  /** Return all sound sources registered with this audio subsystem. */
  public static AudioGetSoundSources(
    receiver: ApiResources.Audio,
  ): ReadonlyArray<ApiScene.SoundSource> {
    return SdkReturn.check(
      receiver.native.GetSoundSources(),
      'Audio:GetSoundSources .emmylua/Audio.d.lua:165 #1',
      {
        kind: 'array',
        element: { kind: 'SoundSource', classes: ['SoundSource', 'SoundSource3D'] },
      },
    ).map((value) => ApiScene.SoundSource.wrap(value))
  }
}

/**
 * 读取模型变形和骨骼信息，编辑动画轨道的关键帧。
 * @need implementation: impl-sdk-typed-facade
 */
export class AnimationData {
  private constructor() {}
  /** 按名称读取模型的形态变形数据。 */
  public static ModelGetMorph(
    receiver: ApiResources.Model,
    name: string,
  ): ApiValues.ModelMorphValue {
    return ApiValues.ModelMorphValue.wrap(
      SdkReturn.check(receiver.native.GetMorph(name), 'Model:GetMorph .emmylua/Model.d.lua:87 #1', {
        kind: 'ModelMorph',
        classes: ['ModelMorph'],
        fields: {
          name: { kind: 'string' },
          nameHash: {
            kind: 'union',
            alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
          },
        },
      }),
    )
  }
  /** 按名称哈希读取模型的形态变形数据。 */
  public static ModelGetMorphByHash(
    receiver: ApiResources.Model,
    nameHash: ApiMath.StringHash,
  ): ApiValues.ModelMorphValue {
    return ApiValues.ModelMorphValue.wrap(
      SdkReturn.check(
        receiver.native.GetMorph(nameHash.native),
        'Model:GetMorph .emmylua/Model.d.lua:92 #1',
        {
          kind: 'ModelMorph',
          classes: ['ModelMorph'],
          fields: {
            name: { kind: 'string' },
            nameHash: {
              kind: 'union',
              alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
            },
          },
        },
      ),
    )
  }
  /** 按从 0 开始的索引读取模型的形态变形数据。 */
  public static ModelGetMorphAt(
    receiver: ApiResources.Model,
    index: number,
  ): ApiValues.ModelMorphValue {
    return ApiValues.ModelMorphValue.wrap(
      SdkReturn.check(
        receiver.native.GetMorph(index),
        'Model:GetMorph .emmylua/Model.d.lua:97 #1',
        {
          kind: 'ModelMorph',
          classes: ['ModelMorph'],
          fields: {
            name: { kind: 'string' },
            nameHash: {
              kind: 'union',
              alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
            },
          },
        },
      ),
    )
  }
  /** 读取 AnimationTrack 的全部关键帧。 */
  public static readAnimationTrackKeyFrames(
    receiver: ApiResources.AnimationTrack,
  ): ReadonlyArray<ApiValues.AnimationKeyFrameValue> {
    return receiver.native.keyFrames.map((value) => ApiValues.AnimationKeyFrameValue.wrap(value))
  }
  /** 设置 AnimationTrack 的关键帧。 */
  public static AnimationTrackSetKeyFrame(
    receiver: ApiResources.AnimationTrack,
    index: number,
    keyFrame: ApiValues.AnimationKeyFrameValue,
  ): void {
    const [result] = receiver.native.SetKeyFrame(index, keyFrame.native)
    SdkReturn.check(result, 'AnimationTrack:SetKeyFrame .emmylua/Animation.d.lua:23 #1', {
      kind: 'nil',
    })
  }
  /** 添加 AnimationTrack 的关键帧。 */
  public static AnimationTrackAddKeyFrame(
    receiver: ApiResources.AnimationTrack,
    keyFrame: ApiValues.AnimationKeyFrameValue,
  ): void {
    const [result] = receiver.native.AddKeyFrame(keyFrame.native)
    SdkReturn.check(result, 'AnimationTrack:AddKeyFrame .emmylua/Animation.d.lua:27 #1', {
      kind: 'nil',
    })
  }
  /** 插入 AnimationTrack 的关键帧。 */
  public static AnimationTrackInsertKeyFrame(
    receiver: ApiResources.AnimationTrack,
    index: number,
    keyFrame: ApiValues.AnimationKeyFrameValue,
  ): void {
    const [result] = receiver.native.InsertKeyFrame(index, keyFrame.native)
    SdkReturn.check(result, 'AnimationTrack:InsertKeyFrame .emmylua/Animation.d.lua:32 #1', {
      kind: 'nil',
    })
  }
  /** 读取 AnimationTrack 的关键帧。 */
  public static AnimationTrackGetKeyFrame(
    receiver: ApiResources.AnimationTrack,
    index: number,
  ): ApiValues.AnimationKeyFrameValue {
    return ApiValues.AnimationKeyFrameValue.wrap(
      SdkReturn.check(
        receiver.native.GetKeyFrame(index),
        'AnimationTrack:GetKeyFrame .emmylua/Animation.d.lua:43 #1',
        {
          kind: 'AnimationKeyFrame',
          classes: ['AnimationKeyFrame'],
          fields: {
            time: { kind: 'number' },
            position: { kind: 'Vector3', classes: ['Vector3'] },
            rotation: { kind: 'Quaternion', classes: ['Quaternion'] },
            scale: { kind: 'Vector3', classes: ['Vector3'] },
          },
        },
      ),
    )
  }
  /** 读取 Bone 的关联节点。 */
  public static readBoneNode(receiver: ApiResources.Bone): ApiScene.Node {
    return ApiScene.Node.wrap(receiver.native.node)
  }
}

/**
 * 在 Variant、JSON 和强类型数据之间转换。
 * @need implementation: impl-sdk-typed-facade
 */
export class VariantValues {
  private constructor() {}
  /** 读取 JSONValue 的空数组值。 */
  public static readJSONValueEmptyArray(
    receiver: ApiResources.ReadonlyJSONValue,
  ): ApiValues.JSONArrayValue {
    return ApiValues.JSONArrayValue.wrap(receiver.native.emptyArray)
  }
  /** 读取 JSONValue 的空对象值。 */
  public static readJSONValueEmptyObject(
    receiver: ApiResources.ReadonlyJSONValue,
  ): ApiValues.JSONObjectValue {
    return ApiValues.JSONObjectValue.wrap(receiver.native.emptyObject)
  }
  /** 设置 JSONValue 的数组内容。 */
  public static JSONValueSetArray(
    receiver: ApiResources.JSONValue,
    value: ApiValues.JSONArrayValue,
  ): void {
    const [result] = receiver.native.SetArray(value.native)
    SdkReturn.check(result, 'JSONValue:SetArray .emmylua/JSONValue.d.lua:99 #1', { kind: 'nil' })
  }
  /** 设置 JSONValue 的对象内容。 */
  public static JSONValueSetObject(
    receiver: ApiResources.JSONValue,
    value: ApiValues.JSONObjectValue,
  ): void {
    const [result] = receiver.native.SetObject(value.native)
    SdkReturn.check(result, 'JSONValue:SetObject .emmylua/JSONValue.d.lua:103 #1', { kind: 'nil' })
  }
  /** 读取 JSONValue 的数组内容。 */
  public static JSONValueGetArray(
    receiver: ApiResources.ReadonlyJSONValue,
  ): ApiValues.JSONArrayValue {
    return ApiValues.JSONArrayValue.wrap(
      SdkReturn.check(
        receiver.native.GetArray(),
        'JSONValue:GetArray .emmylua/JSONValue.d.lua:162 #1',
        { kind: 'JSONArray', classes: ['JSONArray'] },
      ),
    )
  }
  /** 读取 JSONValue 的对象内容。 */
  public static JSONValueGetObject(
    receiver: ApiResources.ReadonlyJSONValue,
  ): ApiValues.JSONObjectValue {
    return ApiValues.JSONObjectValue.wrap(
      SdkReturn.check(
        receiver.native.GetObject(),
        'JSONValue:GetObject .emmylua/JSONValue.d.lua:165 #1',
        { kind: 'JSONObject', classes: ['JSONObject'] },
      ),
    )
  }
  /** 按可选类型名读取 Variant 的内容，并封装为 CloudValue。 */
  public static VariantGet(
    receiver: ApiResources.Variant,
    ...options: [typeValue?: string]
  ): ApiServices.CloudValue {
    return ApiServices.CloudValue.wrap(
      SdkReturn.check(
        receiver.native.Get(...options),
        'Variant:Get .emmylua/Variant.d.lua:165 #1',
        {
          kind: 'any',
        },
      ),
    )
  }
  /** 读取 Variant 的无类型指针。 */
  public static VariantGetVoidPtr(
    receiver: ApiResources.Variant,
    typeValue: string,
  ): ApiServices.CloudValue {
    return ApiServices.CloudValue.wrap(
      SdkReturn.check(
        receiver.native.GetVoidPtr(typeValue),
        'Variant:GetVoidPtr .emmylua/Variant.d.lua:217 #1',
        { kind: 'any' },
      ),
    )
  }
  /** 读取 Variant 的对象指针。 */
  public static VariantGetPtr(receiver: ApiResources.Variant): ApiResources.RefCounted {
    return ApiResources.RefCounted.wrap(
      SdkReturn.check(
        receiver.native.GetPtr(),
        'Variant:GetPtr .emmylua/Variant.manual.d.lua:89 #1',
        {
          kind: 'RefCounted',
          classes: [
            'RefCounted',
            'AimOffset',
            'Animatable',
            'AnimatedModel',
            'AnimatedSprite2D',
            'Animation',
            'AnimationController',
            'AnimationSet2D',
            'AnimationStateMachine',
            'Audio',
            'AudioBuffer',
            'AudioEffect',
            'AudioGainEffect',
            'AudioBiquadEffect',
            'AudioCompressorEffect',
            'AudioSoftClipEffect',
            'AudioReverbEffect',
            'BillboardSet',
            'BlendSpaceBase',
            'BlendSpaceResource',
            'BlendSpace1D',
            'BlendSpace2D',
            'BorderImage',
            'Button',
            'CPUTexture',
            'Camera',
            'CascadeParticleSystem',
            'CascadeParticleSystemInstance',
            'CharacterComponent',
            'CheckBox',
            'CollisionBox2D',
            'CollisionChain2D',
            'CollisionCircle2D',
            'CollisionEdge2D',
            'CollisionPolygon2D',
            'CollisionShape',
            'CollisionShape2D',
            'ColorLUT',
            'Component',
            'ComputeReadback',
            'ComputeBuffer',
            'ComputeDispatch',
            'Connection',
            'Console',
            'Constraint',
            'Constraint2D',
            'ConstraintDistance2D',
            'ConstraintFriction2D',
            'ConstraintGear2D',
            'ConstraintMotor2D',
            'ConstraintMouse2D',
            'ConstraintPrismatic2D',
            'ConstraintPulley2D',
            'ConstraintRevolute2D',
            'ConstraintRope2D',
            'ConstraintWeld2D',
            'ConstraintWheel2D',
            'CrowdAgent',
            'CrowdManager',
            'Cursor',
            'CustomGeometry',
            'Database',
            'DbConnection',
            'DebugHud',
            'DebugRenderer',
            'DecalSet',
            'DepthOfField',
            'DownloadTask',
            'DownloadManager',
            'Drawable',
            'Drawable2D',
            'DropDownList',
            'DynamicNavigationMesh',
            'Engine',
            'File',
            'FileSelector',
            'FileSystem',
            'Font',
            'FontManager',
            'Geometry',
            'Graphics',
            'GrassField',
            'HttpClient',
            'HttpManager',
            'HttpRequest',
            'IKConstraint',
            'IKEffector',
            'IKSolver',
            'Image',
            'IndexBuffer',
            'Input',
            'JSONFile',
            'KawaiiPhysics',
            'KinematicCharacterController',
            'Light',
            'LineEdit',
            'HierarchyContainer',
            'ListView',
            'LocalFogVolume',
            'Localization',
            'Log',
            'LuaScriptInstance',
            'SurfaceShader',
            'Material',
            'Menu',
            'MessageBox',
            'Model',
            'NamedPipe',
            'NVGContextWrapper',
            'NavArea',
            'Navigable',
            'NavigationMesh',
            'NetworkPriority',
            'Node',
            'Object',
            'ObjectAnimation',
            'Obstacle',
            'Octree',
            'OffMeshConnection',
            'PackageFile',
            'Paintable',
            'ParameterContext',
            'ParticleEffect',
            'ParticleEffect2D',
            'ParticleEmitter',
            'ParticleEmitter2D',
            'PhysicsWorld',
            'PhysicsWorld2D',
            'PrefabReference',
            'PrefabResource',
            'ProceduralGeometry',
            'ProceduralSky',
            'ProgressBar',
            'RaycastVehicle',
            'Renderer2D',
            'Resource',
            'ResourceWithMetadata',
            'RibbonTrail',
            'RigidBody',
            'RigidBody2D',
            'RuntimeDebugger',
            'Scene',
            'ScrollBar',
            'ScrollView',
            'Serializable',
            'SkinTextureBuffer',
            'SkyAtmosphere',
            'SkyLightCapture',
            'Skybox',
            'Slider',
            'Sound',
            'SoundListener',
            'SoundSource',
            'SoundSource3D',
            'SpineBone',
            'SpineSlot',
            'SpineInstance',
            'SplinePath',
            'Sprite',
            'Sprite2D',
            'SpriteSheet2D',
            'StaticModel',
            'StaticModelGroup',
            'MergedStaticModel',
            'StaticModelMerger',
            'StaticSprite2D',
            'StretchableSprite2D',
            'SvgResource',
            'SvgElement',
            'SvgInstance',
            'Pass',
            'Technique',
            'Terrain',
            'TerrainPatch',
            'Text',
            'Text3D',
            'Texture',
            'Texture2D',
            'Texture2DArray',
            'Texture3D',
            'TextureCube',
            'TileMap2D',
            'TileMapLayer2D',
            'Time',
            'TmxFile2D',
            'ToolTip',
            'UI',
            'UIComponent',
            'UIElement',
            'UISelectable',
            'ValueAnimation',
            'VertexBuffer',
            'VideoTexture',
            'VideoPlayer',
            'View3D',
            'VolumetricCloud',
            'VoxelAssembly',
            'VoxelCharacterController',
            'VoxelConstraint',
            'VoxelModel',
            'VoxelPhysicsWorld',
            'VoxelRollingContact',
            'VoxelVehicle',
            'VoxelVolume',
            'WaterSurface',
            'PlaneWaterSurface',
            'GerstnerWaterSurface',
            'FFTWaterSurface',
            'WaterBody',
            'WaterWorld',
            'WaterViewState',
            'Window',
            'WorldPartitionComponent',
            'WorldPartitionCell',
            'XMLFile',
            'Zone',
            'LogicComponent',
            'LuaFile',
          ],
        },
      ),
    )
  }
  /**
   * 从 JSONArrayValue 构造 JSONValue。
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static JSONValueFromArray(value: ApiValues.JSONArrayValue): ApiResources.JSONValue {
    return ApiResources.JSONValue.wrap(
      SdkReturn.check(Raw.JSONValue(value.native), 'JSONValue .emmylua/JSONValue.d.lua:45 #1', {
        kind: 'JSONValue',
        classes: ['JSONValue'],
      }),
    )
  }
  /**
   * 从 JSONArrayValue 构造 JSONValue。
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static NewJSONValueFromArray(value: ApiValues.JSONArrayValue): ApiResources.JSONValue {
    return ApiResources.JSONValue.wrap(
      SdkReturn.check(
        Raw.JSONValue.new(value.native),
        'JSONValue.new .emmylua/JSONValue.d.lua:65 #1',
        { kind: 'JSONValue', classes: ['JSONValue'] },
      ),
    )
  }
  /**
   * 从 JSONObjectValue 构造 JSONValue。
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static JSONValueFromObject(value: ApiValues.JSONObjectValue): ApiResources.JSONValue {
    return ApiResources.JSONValue.wrap(
      SdkReturn.check(Raw.JSONValue(value.native), 'JSONValue .emmylua/JSONValue.d.lua:46 #1', {
        kind: 'JSONValue',
        classes: ['JSONValue'],
      }),
    )
  }
  /**
   * 从 JSONObjectValue 构造 JSONValue。
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static NewJSONValueFromObject(value: ApiValues.JSONObjectValue): ApiResources.JSONValue {
    return ApiResources.JSONValue.wrap(
      SdkReturn.check(
        Raw.JSONValue.new(value.native),
        'JSONValue.new .emmylua/JSONValue.d.lua:67 #1',
        { kind: 'JSONValue', classes: ['JSONValue'] },
      ),
    )
  }
  /**
   * 从 CloudValue 构造 Variant。
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static VariantFromCloudValue(value: ApiServices.CloudValue): ApiResources.Variant {
    return ApiResources.Variant.wrap(
      SdkReturn.check(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:119 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  /**
   * 从 CloudValue 构造 Variant。
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static NewVariantFromCloudValue(value: ApiServices.CloudValue): ApiResources.Variant {
    return ApiResources.Variant.wrap(
      SdkReturn.check(Raw.Variant.new(value.native), 'Variant.new .emmylua/Variant.d.lua:143 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  /**
   * 从 Matrix4 构造 Variant。
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static VariantFromMatrix(value: ApiMath.Matrix4): ApiResources.Variant {
    return ApiResources.Variant.wrap(
      SdkReturn.check(Raw.Variant(value.native), 'Variant .emmylua/Variant.d.lua:120 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
  /**
   * 从 Matrix4 构造 Variant。
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static NewVariantFromMatrix(value: ApiMath.Matrix4): ApiResources.Variant {
    return ApiResources.Variant.wrap(
      SdkReturn.check(Raw.Variant.new(value.native), 'Variant.new .emmylua/Variant.d.lua:144 #1', {
        kind: 'Variant',
        classes: ['Variant'],
      }),
    )
  }
}

/**
 * 访问节点、组件与网络连接、脚本及序列化数据之间的关联。
 * @need implementation: impl-sdk-typed-facade
 */
export class SceneObjects {
  private constructor() {}
  /** 读取 Node 的所属连接。 */
  public static readNodeOwner(receiver: ApiScene.Node): ApiServices.Connection {
    return ApiServices.Connection.wrap(receiver.native.owner)
  }
  /** 设置 Node 的所属连接。 */
  public static NodeSetOwner(receiver: ApiScene.Node, owner: ApiServices.Connection): void {
    const [result] = receiver.native.SetOwner(owner.native)
    SdkReturn.check(result, 'Node:SetOwner .emmylua/Node.d.lua:336 #1', { kind: 'nil' })
  }
  /** 读取 Node 的所属连接。 */
  public static NodeGetOwner(receiver: ApiScene.Node): ApiServices.Connection {
    return ApiServices.Connection.wrap(
      SdkReturn.check(receiver.native.GetOwner(), 'Node:GetOwner .emmylua/Node.d.lua:495 #1', {
        kind: 'Connection',
        classes: ['Connection'],
      }),
    )
  }
  /** 从输入流加载节点，用场景解析器恢复对象引用。 */
  public static NodeLoad(
    receiver: ApiScene.Node,
    source: ApiResources.Deserializer,
    resolver: ApiValues.SceneResolverValue,
    ...options: [loadChildren?: boolean, rewriteIDs?: boolean, mode?: number]
  ): boolean {
    return SdkReturn.check(
      receiver.native.Load(source.native, resolver.native, ...options),
      'Node:Load .emmylua/Node.d.lua:669 #1',
      { kind: 'boolean' },
    )
  }
  /** 从 XML 加载节点并解析场景引用。 */
  public static NodeLoadXMLWithResolver(
    receiver: ApiScene.Node,
    source: ApiResources.XMLElement,
    resolver: ApiValues.SceneResolverValue,
    ...options: [loadChildren?: boolean, rewriteIDs?: boolean, mode?: number]
  ): boolean {
    return SdkReturn.check(
      receiver.native.LoadXML(source.native, resolver.native, ...options),
      'Node:LoadXML .emmylua/Node.d.lua:649 #1',
      { kind: 'boolean' },
    )
  }
  /** 从 JSON 加载节点并解析场景引用。 */
  public static NodeLoadJSONWithResolver(
    receiver: ApiScene.Node,
    source: ApiResources.JSONValue,
    resolver: ApiValues.SceneResolverValue,
    ...options: [loadChildren?: boolean, rewriteIDs?: boolean, mode?: number]
  ): boolean {
    return SdkReturn.check(
      receiver.native.LoadJSON(source.native, resolver.native, ...options),
      'Node:LoadJSON .emmylua/Node.d.lua:661 #1',
      { kind: 'boolean' },
    )
  }
  /** 清理场景中与指定网络连接关联的数据。 */
  public static SceneCleanupConnection(
    receiver: ApiScene.Scene,
    connection: ApiServices.Connection,
  ): void {
    const [result] = receiver.native.CleanupConnection(connection.native)
    SdkReturn.check(result, 'Scene:CleanupConnection .emmylua/Scene.d.lua:294 #1', { kind: 'nil' })
  }
  /** 读取 AnimationStateMachine 的参数上下文。 */
  public static readAnimationStateMachineParameterContext(
    receiver: ApiScene.AnimationStateMachine,
  ): ApiPointers.ParameterContext {
    return ApiPointers.ParameterContext.wrap(receiver.native.parameterContext)
  }
  /** 读取 AnimationStateMachine 的参数上下文。 */
  public static AnimationStateMachineGetParameterContext(
    receiver: ApiScene.AnimationStateMachine,
  ): ApiPointers.ParameterContext {
    return ApiPointers.ParameterContext.wrap(
      SdkReturn.check(
        receiver.native.GetParameterContext(),
        'AnimationStateMachine:GetParameterContext .emmylua/AnimationStateMachine.d.lua:124 #1',
        { kind: 'ParameterContext', classes: ['ParameterContext'] },
      ),
    )
  }
  /** 设置 AnimationStateMachine 的参数上下文。 */
  public static AnimationStateMachineSetParameterContext(
    receiver: ApiScene.AnimationStateMachine,
    context: ApiPointers.ParameterContext,
  ): void {
    const [result] = receiver.native.SetParameterContext(context.native)
    SdkReturn.check(
      result,
      'AnimationStateMachine:SetParameterContext .emmylua/AnimationStateMachine.d.lua:128 #1',
      { kind: 'nil' },
    )
  }
  /** 读取 BillboardSet 的公告板数据。 */
  public static BillboardSetGetBillboard(
    receiver: ApiScene.BillboardSet,
    index: number,
  ): ApiValues.BillboardValue {
    return ApiValues.BillboardValue.wrap(
      SdkReturn.check(
        receiver.native.GetBillboard(index),
        'BillboardSet:GetBillboard .emmylua/BillboardSet.d.lua:74 #1',
        {
          kind: 'Billboard',
          classes: ['Billboard'],
          fields: {
            position: { kind: 'Vector3', classes: ['Vector3'] },
            size: { kind: 'Vector2', classes: ['Vector2'] },
            uv: { kind: 'Rect', classes: ['Rect'] },
            color: { kind: 'Color', classes: ['Color'] },
            rotation: { kind: 'number' },
            anchor: { kind: 'Vector2', classes: ['Vector2'] },
            enabled: { kind: 'boolean' },
          },
        },
      ),
    )
  }
  /** 读取 CharacterComponent 的角色控制状态。 */
  public static readCharacterComponentControls(
    receiver: ApiScene.CharacterComponent,
  ): ApiServices.Controls {
    return ApiServices.Controls.wrap(receiver.native.controls)
  }
  /** 设置 CrowdManager 的避障参数。 */
  public static CrowdManagerSetObstacleAvoidanceParams(
    receiver: ApiScene.CrowdManager,
    obstacleAvoidanceType: number,
    params: ApiValues.CrowdObstacleAvoidanceParamsValue,
  ): void {
    const [result] = receiver.native.SetObstacleAvoidanceParams(
      obstacleAvoidanceType,
      params.native,
    )
    SdkReturn.check(
      result,
      'CrowdManager:SetObstacleAvoidanceParams .emmylua/CrowdManager.d.lua:59 #1',
      { kind: 'nil' },
    )
  }
  /** 读取 CrowdManager 的避障参数。 */
  public static CrowdManagerGetObstacleAvoidanceParams(
    receiver: ApiScene.CrowdManager,
    obstacleAvoidanceType: number,
  ): ApiValues.CrowdObstacleAvoidanceParamsValue {
    return ApiValues.CrowdObstacleAvoidanceParamsValue.wrap(
      SdkReturn.check(
        receiver.native.GetObstacleAvoidanceParams(obstacleAvoidanceType),
        'CrowdManager:GetObstacleAvoidanceParams .emmylua/CrowdManager.d.lua:143 #1',
        {
          kind: 'CrowdObstacleAvoidanceParams',
          classes: ['CrowdObstacleAvoidanceParams'],
          fields: {
            velBias: { kind: 'number' },
            weightDesVel: { kind: 'number' },
            weightCurVel: { kind: 'number' },
            weightSide: { kind: 'number' },
            weightToi: { kind: 'number' },
            horizTime: { kind: 'number' },
            gridSize: { kind: 'integer' },
            adaptiveDivs: { kind: 'integer' },
            adaptiveRings: { kind: 'integer' },
            adaptiveDepth: { kind: 'integer' },
          },
        },
      ),
    )
  }
  /**
   * 注意：经本函数写入的字段引擎无法记账（分不清"写过"和"未初始化"）。切线要生效，请走 DefineTangent / GenerateTangents，
   * 或用 DefineGeometry(..., hasTangents=true) 声明"我自己填"——后者下 Commit() 不会碰这块 geometry 的顶点。
   */
  public static CustomGeometryGetVertex(
    receiver: ApiScene.CustomGeometry,
    geometryIndex: number,
    vertexNum: number,
  ): ApiValues.CustomGeometryVertexValue {
    return ApiValues.CustomGeometryVertexValue.wrap(
      SdkReturn.check(
        receiver.native.GetVertex(geometryIndex, vertexNum),
        'CustomGeometry:GetVertex .emmylua/CustomGeometry.d.lua:110 #1',
        {
          kind: 'CustomGeometryVertex',
          classes: ['CustomGeometryVertex'],
          fields: {
            position: { kind: 'Vector3', classes: ['Vector3'] },
            normal: { kind: 'Vector3', classes: ['Vector3'] },
            color: { kind: 'integer' },
            texCoord: { kind: 'Vector2', classes: ['Vector2'] },
            tangent: { kind: 'Vector4', classes: ['Vector4'] },
          },
        },
      ),
    )
  }
}

/**
 * 管理场景节点及组件的脚本文件和事件订阅。
 * @need implementation: impl-sdk-typed-facade
 */
export class ScriptObjects {
  private constructor() {}
  /** 读取 LuaScriptInstance 的脚本文件。 */
  public static readLuaScriptInstanceScriptFile(
    receiver: ApiScene.LuaScriptInstance,
  ): ApiValues.LuaFileValue {
    return ApiValues.LuaFileValue.wrap(receiver.native.scriptFile)
  }
  /** 设置 LuaScriptInstance 的脚本文件。 */
  public static LuaScriptInstanceSetScriptFile(
    receiver: ApiScene.LuaScriptInstance,
    scriptFile: ApiValues.LuaFileValue,
  ): void {
    const [result] = receiver.native.SetScriptFile(scriptFile.native)
    SdkReturn.check(
      result,
      'LuaScriptInstance:SetScriptFile .emmylua/LuaScriptInstance.d.lua:20 #1',
      {
        kind: 'nil',
      },
    )
  }
  /** 取消脚本实例对指定发送者的具名事件订阅。 */
  public static LuaScriptInstanceUnsubscribeFromEventFrom(
    receiver: ApiScene.LuaScriptInstance,
    sender: ApiResources.EngineObject,
    eventName: string,
  ): void {
    const [result] = receiver.native.UnsubscribeFromEvent(sender.native, eventName)
    SdkReturn.check(
      result,
      'LuaScriptInstance:UnsubscribeFromEvent .emmylua/LuaScriptInstance.d.lua:37 #1',
      { kind: 'nil' },
    )
  }
  /** 取消脚本实例对指定发送者的全部事件订阅。 */
  public static LuaScriptInstanceUnsubscribeFromEvents(
    receiver: ApiScene.LuaScriptInstance,
    sender: ApiResources.EngineObject,
  ): void {
    const [result] = receiver.native.UnsubscribeFromEvents(sender.native)
    SdkReturn.check(
      result,
      'LuaScriptInstance:UnsubscribeFromEvents .emmylua/LuaScriptInstance.d.lua:41 #1',
      { kind: 'nil' },
    )
  }
  /** 查询脚本实例是否订阅了指定发送者的事件。 */
  public static LuaScriptInstanceHasSubscribedToEventFrom(
    receiver: ApiScene.LuaScriptInstance,
    sender: ApiResources.EngineObject,
    eventName: string,
  ): boolean {
    return SdkReturn.check(
      receiver.native.HasSubscribedToEvent(sender.native, eventName),
      'LuaScriptInstance:HasSubscribedToEvent .emmylua/LuaScriptInstance.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
  /** 读取 LuaScriptInstance 的脚本文件。 */
  public static LuaScriptInstanceGetScriptFile(
    receiver: ApiScene.LuaScriptInstance,
  ): ApiValues.LuaFileValue {
    return ApiValues.LuaFileValue.wrap(
      SdkReturn.check(
        receiver.native.GetScriptFile(),
        'LuaScriptInstance:GetScriptFile .emmylua/LuaScriptInstance.d.lua:60 #1',
        { kind: 'LuaFile', classes: ['LuaFile'] },
      ),
    )
  }
  /** 从脚本文件创建指定类型的对象，返回是否成功。 */
  public static LuaScriptInstanceCreateObjectFromFile(
    receiver: ApiScene.LuaScriptInstance,
    file: ApiValues.LuaFileValue,
    type: string,
  ): boolean {
    return SdkReturn.check(
      receiver.native.CreateObject(file.native, type),
      'LuaScriptInstance:CreateObject .emmylua/LuaScriptInstance.d.lua:16 #1',
      { kind: 'boolean' },
    )
  }
  /** 读取 HttpClient 的引擎上下文。 */
  public static HttpClientGetContext(receiver: ApiServices.HttpClient): ApiScripts.Context {
    return ApiScripts.Context.wrap(
      SdkReturn.check(
        receiver.native.GetContext(),
        'HttpClient:GetContext .emmylua/HttpClient.d.lua:70 #1',
        { kind: 'Context', classes: ['Context'] },
      ),
    )
  }
}

/**
 * 结合运行时上下文注册物理对象并创建骨骼物理组件。
 * @need implementation: impl-sdk-typed-facade
 */
export class PhysicsObjects {
  private constructor() {}
  /** 在指定引擎上下文中注册射线车辆类型。 */
  public static RaycastVehicleRegisterObject(
    receiver: ApiScene.RaycastVehicle,
    context: ApiScripts.Context,
  ): void {
    const [result] = receiver.native.RegisterObject(context.native)
    SdkReturn.check(result, 'RaycastVehicle:RegisterObject .emmylua/RaycastVehicle.d.lua:19 #1', {
      kind: 'nil',
    })
  }
  /** 使用指定的引擎上下文创建骨骼物理组件。 */
  public static NewKawaiiPhysics(context: ApiScripts.Context): ApiScene.KawaiiPhysics {
    return ApiScene.KawaiiPhysics.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysics.new(context.native),
        'KawaiiPhysics.new .emmylua/KawaiiPhysics.d.lua:245 #1',
        { kind: 'KawaiiPhysics', classes: ['KawaiiPhysics'] },
      ),
    )
  }
  /** 使用指定的引擎上下文创建骨骼物理组件。 */
  public static CreateKawaiiPhysics(context: ApiScripts.Context): ApiScene.KawaiiPhysics {
    return ApiScene.KawaiiPhysics.wrap(
      SdkReturn.check(
        Raw.KawaiiPhysics(context.native),
        'KawaiiPhysics .emmylua/KawaiiPhysics.d.lua:239 #1',
        { kind: 'KawaiiPhysics', classes: ['KawaiiPhysics'] },
      ),
    )
  }
}

/**
 * 读取可序列化对象的属性元数据。
 * @need implementation: impl-sdk-typed-facade
 */
export class ObjectAttributes {
  private constructor() {}
  /** 读取 Serializable 的属性信息。 */
  public static SerializableGetAttributeInfo(
    receiver: ApiResources.Serializable,
    index: number,
  ): ApiValues.AttributeInfoValue {
    return ApiValues.AttributeInfoValue.wrap(
      SdkReturn.check(
        receiver.native.GetAttributeInfo(index),
        'Serializable:GetAttributeInfo .emmylua/Serializable.d.lua:29 #1',
        {
          kind: 'AttributeInfo',
          classes: ['AttributeInfo'],
          fields: {
            type: { kind: 'integer' },
            name: { kind: 'string' },
            mode: { kind: 'integer' },
          },
        },
      ),
    )
  }
}

/**
 * 注册 Spine 的轨道、动画和自定义事件监听器。
 * @need implementation: impl-sdk-typed-facade
 */
export class SpineEvents {
  private constructor() {}
  /** 注册轨道动画完成一次播放时的回调，接收轨道索引和动画名。 */
  public static SpineInstanceSetCompleteListener(
    receiver: ApiRendering.SpineInstance,
    callback: (this: void, ...args: ApiServices.CloudValue[]) => void,
  ): void {
    const [result] = receiver.native.SetCompleteListener((...args) => {
      callback(...args.map((value) => ApiServices.CloudValue.wrap(value)))
    })
    SdkReturn.check(result, 'SpineInstance:SetCompleteListener .emmylua/Spine.d.lua:314 #1', {
      kind: 'nil',
    })
  }
  /** 注册轨道动画开始时的回调，接收轨道索引和动画名。 */
  public static SpineInstanceSetStartListener(
    receiver: ApiRendering.SpineInstance,
    callback: (this: void, ...args: ApiServices.CloudValue[]) => void,
  ): void {
    const [result] = receiver.native.SetStartListener((...args) => {
      callback(...args.map((value) => ApiServices.CloudValue.wrap(value)))
    })
    SdkReturn.check(result, 'SpineInstance:SetStartListener .emmylua/Spine.d.lua:319 #1', {
      kind: 'nil',
    })
  }
  /** 注册轨道动画结束时的回调，接收轨道索引和动画名。 */
  public static SpineInstanceSetEndListener(
    receiver: ApiRendering.SpineInstance,
    callback: (this: void, ...args: ApiServices.CloudValue[]) => void,
  ): void {
    const [result] = receiver.native.SetEndListener((...args) => {
      callback(...args.map((value) => ApiServices.CloudValue.wrap(value)))
    })
    SdkReturn.check(result, 'SpineInstance:SetEndListener .emmylua/Spine.d.lua:324 #1', {
      kind: 'nil',
    })
  }
  /** 注册轨道条目释放时的回调，接收轨道索引和动画名。 */
  public static SpineInstanceSetDisposeListener(
    receiver: ApiRendering.SpineInstance,
    callback: (this: void, ...args: ApiServices.CloudValue[]) => void,
  ): void {
    const [result] = receiver.native.SetDisposeListener((...args) => {
      callback(...args.map((value) => ApiServices.CloudValue.wrap(value)))
    })
    SdkReturn.check(result, 'SpineInstance:SetDisposeListener .emmylua/Spine.d.lua:329 #1', {
      kind: 'nil',
    })
  }
  /** 接收动画时间线事件，包括轨道、事件名和整数、浮点、字符串参数。 */
  public static SpineInstanceSetEventListener(
    receiver: ApiRendering.SpineInstance,
    callback: (this: void, ...args: ApiServices.CloudValue[]) => void,
  ): void {
    const [result] = receiver.native.SetEventListener((...args) => {
      callback(...args.map((value) => ApiServices.CloudValue.wrap(value)))
    })
    SdkReturn.check(result, 'SpineInstance:SetEventListener .emmylua/Spine.d.lua:334 #1', {
      kind: 'nil',
    })
  }
}
