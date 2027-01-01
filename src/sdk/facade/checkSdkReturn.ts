/** @noSelfInFile */
import { UncheckedException } from 'static-oop-for-aot'

declare const _G: {
  tolua: { type(this: void, value: unknown): string }
}

/** 描述一个 Lua 返回槽允许的类型、字面量或容器结构。 */
export interface SdkRange {
  /** 引擎类型名或联合、数组、表等结构类型标识。 */
  kind: string
  /** 字面量约束要求返回值与此值相等。 */
  literal?: string | number | boolean
  /** 联合类型中允许的各个分支。 */
  alternatives?: readonly SdkRange[]
  /** 数组中每个元素必须满足的类型。 */
  element?: SdkRange
  /** 逐项校验 Lua 表中键和值的类型。 */
  dictionary?: {
    /** 字典键的取值范围。 */
    key: SdkRange
    /** 字典中每个键对应的值域。 */
    value: SdkRange
  }
  /** 按字段名检查记录结构及其成员。 */
  fields?: Readonly<Record<string, SdkRange>>
  /** 可接受的引擎类名，包含声明允许的派生类。 */
  classes?: readonly string[]
}

/**
 * 平台返回值违反原文声明是运行时错误，不传播受检异常契约。
 * @need implementation: impl-sdk-return-contract
 */
export class SdkReturnTypeError extends UncheckedException {
  /** 用原始声明位置及不匹配的值构造返回类型错误。 */
  public constructor(problem: string) {
    super('Lua 返回值超出声明范围：' + problem)
    this.name = 'SdkReturnTypeError'
  }
}

/** 校验原生返回值的类型、结构及各个返回槽。 */
export class SdkReturn {
  private constructor() {}
  private static describe(range: SdkRange): string {
    if (range.alternatives)
      return range.alternatives.map((item) => SdkReturn.describe(item)).join(' | ')
    if (range.dictionary)
      return (
        'table<' +
        SdkReturn.describe(range.dictionary.key) +
        ', ' +
        SdkReturn.describe(range.dictionary.value) +
        '>'
      )
    if (range.element) return SdkReturn.describe(range.element) + '[]'
    if (range.fields)
      return (
        range.kind +
        '{' +
        Object.entries(range.fields)
          .map(([name, field]) => name + ': ' + SdkReturn.describe(field))
          .join(', ') +
        '}'
      )
    if (range.kind === 'literal') return '"' + String(range.literal) + '"'
    return range.kind
  }
  private static actualType(value: unknown): string {
    if (value === null || value === undefined) return 'nil'
    if (typeof value === 'object') return 'table'
    if (
      typeof value === 'string' ||
      typeof value === 'number' ||
      typeof value === 'boolean' ||
      typeof value === 'function'
    )
      return typeof value
    const native = _G.tolua.type(value)
    // Maker 的原生向量标签使用小写，Lua 声明使用类名。
    if (native === 'vector2') return 'Vector2'
    if (native === 'vector3') return 'Vector3'
    return native
  }
  private static mismatch(value: unknown, range: SdkRange, path: string): string {
    const type = SdkReturn.actualType(value)
    const actual =
      type === 'string'
        ? 'string "' + String(value) + '"'
        : type === 'boolean' || type === 'number'
          ? type + ' ' + String(value)
          : type
    return path + '，预期 ' + SdkReturn.describe(range) + '，实际 ' + actual
  }
  private static tableMismatch(
    value: Record<string, unknown>,
    range: SdkRange,
    path: string,
  ): string {
    if (range.dictionary) {
      for (const [key, item] of Object.entries(value)) {
        const keyError = SdkReturn.inspect(key, range.dictionary.key, path + ' 键')
        if (keyError !== '') return keyError
        const problem = SdkReturn.inspect(item, range.dictionary.value, path + '[' + key + ']')
        if (problem !== '') return problem
      }
    }
    if (range.fields) {
      for (const [name, field] of Object.entries(range.fields)) {
        const problem = SdkReturn.inspect(value[name], field, path + '.' + name)
        if (problem !== '') return problem
      }
    }
    return ''
  }
  private static arrayMismatch(
    value: unknown,
    range: SdkRange,
    element: SdkRange,
    path: string,
  ): string {
    if (!Array.isArray(value) || Object.keys(value).length !== value.length)
      return SdkReturn.mismatch(value, range, path)
    for (let i = 0; i < value.length; i += 1) {
      const problem = SdkReturn.inspect(value[i], element, path + '[' + String(i + 1) + ']')
      if (problem !== '') return problem
    }
    return ''
  }
  private static inspect(value: unknown, range: SdkRange, path: string): string {
    if (range.kind === 'any') return ''
    if (range.alternatives?.some((item) => SdkReturn.inspect(value, item, path) === '')) return ''
    if (range.alternatives) return SdkReturn.mismatch(value, range, path)
    if (range.element) return SdkReturn.arrayMismatch(value, range, range.element, path)
    const type = SdkReturn.actualType(value)
    if (type === 'table' && (range.dictionary || range.fields))
      return SdkReturn.tableMismatch(value as Record<string, unknown>, range, path)
    if (range.kind === 'literal')
      return value === range.literal ? '' : SdkReturn.mismatch(value, range, path)
    if (range.kind === 'integer')
      return typeof value === 'number' && value % 1 === 0
        ? ''
        : SdkReturn.mismatch(value, range, path)
    // tolua 对 GetVar 这样的只读引用返回 const 类名，限定符不改变所属类。
    if (
      type === range.kind ||
      range.classes?.includes(type.startsWith('const ') ? type.slice(6) : type)
    )
      return ''
    return SdkReturn.mismatch(value, range, path)
  }
  /**
   * 校验 Lua 返回槽的值域。符合声明时原样返回，否则抛出 SdkReturnTypeError。
   * @need implementation: impl-sdk-return-contract
   */
  public static check<T>(value: T, source: string, range: SdkRange): T {
    const problem = SdkReturn.inspect(value, range, source)
    if (problem !== '') throw new SdkReturnTypeError(problem)
    return value
  }
}
