/** @noSelfInFile */
import { UncheckedException } from 'static-oop-for-aot'

declare const _G: {
  tolua: { type(this: void, value: unknown): string }
}

export interface SdkRange {
  kind: string
  literal?: string | number | boolean
  alternatives?: readonly SdkRange[]
  element?: SdkRange
  dictionary?: { key: SdkRange; value: SdkRange }
  fields?: Readonly<Record<string, SdkRange>>
  classes?: readonly string[]
}

/**
 * 平台返回值违反原文声明是运行时错误，不传播受检异常契约。
 * @need implementation: impl-sdk-return-contract
 */
export class SdkReturnTypeError extends UncheckedException {
  public constructor(problem: string) {
    super('Lua 返回值超出声明范围：' + problem)
    this.name = 'SdkReturnTypeError'
  }
}

function describe(range: SdkRange): string {
  if (range.alternatives) return range.alternatives.map((item) => describe(item)).join(' | ')
  if (range.dictionary)
    return 'table<' + describe(range.dictionary.key) + ', ' + describe(range.dictionary.value) + '>'
  if (range.element) return describe(range.element) + '[]'
  if (range.fields)
    return (
      range.kind +
      '{' +
      Object.entries(range.fields)
        .map(([name, field]) => name + ': ' + describe(field))
        .join(', ') +
      '}'
    )
  if (range.kind === 'literal') return '"' + String(range.literal) + '"'
  return range.kind
}

function actualType(value: unknown): string {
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

function mismatch(value: unknown, range: SdkRange, path: string): string {
  const type = actualType(value)
  const actual =
    type === 'string'
      ? 'string "' + String(value) + '"'
      : type === 'boolean' || type === 'number'
        ? type + ' ' + String(value)
        : type
  return path + '，预期 ' + describe(range) + '，实际 ' + actual
}

function tableMismatch(value: Record<string, unknown>, range: SdkRange, path: string): string {
  if (range.dictionary) {
    for (const [key, item] of Object.entries(value)) {
      const keyError = inspect(key, range.dictionary.key, path + ' 键')
      if (keyError !== '') return keyError
      const problem = inspect(item, range.dictionary.value, path + '[' + key + ']')
      if (problem !== '') return problem
    }
  }
  if (range.fields) {
    for (const [name, field] of Object.entries(range.fields)) {
      const problem = inspect(value[name], field, path + '.' + name)
      if (problem !== '') return problem
    }
  }
  return ''
}

function arrayMismatch(value: unknown, range: SdkRange, element: SdkRange, path: string): string {
  if (!Array.isArray(value) || Object.keys(value).length !== value.length)
    return mismatch(value, range, path)
  for (let i = 0; i < value.length; i += 1) {
    const problem = inspect(value[i], element, path + '[' + String(i + 1) + ']')
    if (problem !== '') return problem
  }
  return ''
}

function inspect(value: unknown, range: SdkRange, path: string): string {
  if (range.kind === 'any') return ''
  if (range.alternatives)
    return range.alternatives.some((item) => inspect(value, item, path) === '')
      ? ''
      : mismatch(value, range, path)
  if (range.element) return arrayMismatch(value, range, range.element, path)
  const type = actualType(value)
  if (type === 'table' && (range.dictionary || range.fields))
    return tableMismatch(value as Record<string, unknown>, range, path)
  if (range.kind === 'literal') return value === range.literal ? '' : mismatch(value, range, path)
  if (range.kind === 'integer')
    return typeof value === 'number' && value % 1 === 0 ? '' : mismatch(value, range, path)
  // tolua 对 GetVar 这样的只读引用返回 const 类名，限定符不改变所属类。
  if (
    type === range.kind ||
    range.classes?.includes(type.startsWith('const ') ? type.slice(6) : type)
  )
    return ''
  return mismatch(value, range, path)
}

/**
 * @need implementation: impl-sdk-return-contract
 */
export function checkSdkReturn<T>(value: T, source: string, range: SdkRange): T {
  const problem = inspect(value, range, source)
  if (problem !== '') throw new SdkReturnTypeError(problem)
  return value
}
