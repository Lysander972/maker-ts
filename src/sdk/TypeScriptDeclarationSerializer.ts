import { Option } from 'static-oop-for-aot'
import assert from 'node:assert/strict'
import prettier from 'prettier'
import {
  MakerApiKind,
  MakerInvocation,
  type MakerApiEntry,
  type MakerApiFacts,
} from './MakerApiFacts.ts'

/**
 * @need implementation: impl-sdk-init-maker
 */
export class TypeScriptDeclarationSerializer {
  private readonly emitted: Set<string> = new Set()
  private readonly instances: Set<string> = new Set()
  private readonly types: Set<string> = new Set()
  /**
   * @need implementation: impl-sdk-option-boundary
   */
  public effective(original: readonly MakerApiEntry[]): MakerApiEntry[] {
    // 上游标记的废弃签名只保留在原文事实中，避免对外发布旧调用。
    const entries: MakerApiEntry[] = original.filter(
      (item: MakerApiEntry): boolean =>
        !item.annotations.some((a: string): boolean => a.startsWith('@deprecated')) &&
        !item.documentation.startsWith('@deprecated'),
    )
    this.indexTypes(entries)
    const groups: Map<string, MakerApiEntry[]> = Map.groupBy(
      entries,
      (item: MakerApiEntry): string => {
        const kind: string =
          item.kind === MakerApiKind.Function || item.kind === MakerApiKind.Field
            ? 'member'
            : item.kind
        return [kind, item.owner, item.invocation, item.name.replace('?', '')].join('/')
      },
    )
    const selected: Set<MakerApiEntry> = new Set()
    const statics: Set<string> = new Set(
      entries
        .filter((item: MakerApiEntry): boolean => item.invocation === MakerInvocation.Static)
        .map((item: MakerApiEntry): string => item.owner + '.' + item.name),
    )
    for (const [key, group] of groups) {
      if (key.startsWith(MakerApiKind.Class + '/') || key.startsWith(MakerApiKind.Value + '/')) {
        selected.add(
          group.reduce((a: MakerApiEntry, b: MakerApiEntry): MakerApiEntry =>
            this.definition(a, b),
          ),
        )
      } else {
        for (const item of this.membersAfterOverrides(group, statics)) selected.add(item)
      }
    }
    return entries
      .filter((item: MakerApiEntry): boolean => selected.has(item))
      .map((item: MakerApiEntry): MakerApiEntry => this.overloadsAfterSelf(item))
  }

  // 重开类和空表只补成员，不清除原类的父类或构造签名。
  private definition(a: MakerApiEntry, b: MakerApiEntry): MakerApiEntry {
    const left: boolean = a.declaration.startsWith(a.name + ' : ') || a.annotations.length > 0
    const right: boolean = b.declaration.startsWith(b.name + ' : ') || b.annotations.length > 0
    if (left !== right) return left ? a : b
    return this.manual(b) && !this.manual(a) ? b : a
  }

  private membersAfterOverrides(
    group: readonly MakerApiEntry[],
    statics: ReadonlySet<string>,
  ): MakerApiEntry[] {
    const overrides: MakerApiEntry[] = group.filter((item: MakerApiEntry): boolean =>
      this.manual(item),
    )
    const signatures: Set<string> = new Set()
    return group.filter((item: MakerApiEntry): boolean => {
      if (overrides.length > 0 && !this.manual(item) && this.replaced(item, overrides)) return false
      if (item.kind === MakerApiKind.Field && this.functionField(item, group, statics)) return false
      const signature: string = JSON.stringify([item.declaration, item.annotations])
      if (signatures.has(signature)) return false
      signatures.add(signature)
      return true
    })
  }

  private replaced(item: MakerApiEntry, overrides: readonly MakerApiEntry[]): boolean {
    const args: string = this.inputTypes(item)
    return overrides.some((patch: MakerApiEntry): boolean => {
      const next: string = this.inputTypes(patch)
      return args === next || args.startsWith(next + ',?') || args === '' || next === ''
    })
  }
  private inputTypes(item: MakerApiEntry): string {
    const type: string = item.declaration.slice(item.name.length).trim()
    if (type.startsWith('__union_func__')) return type
    if (item.kind !== MakerApiKind.Function && !type.startsWith('fun(')) return ''
    const params: string =
      item.kind === MakerApiKind.Function
        ? this.argumentsList(this.signatureParameters(item))
        : this.argumentsList(
            this.callbackParameters(type.slice(4, this.closingParenthesis(type, 3))),
          )
    if (params === '') return '()'
    return this.splitParameters(params)
      .map((param: string): string =>
        param.slice(param.indexOf(':') - (param.includes('?:') ? 1 : 0)),
      )
      .join(',')
  }
  private functionField(
    item: MakerApiEntry,
    group: readonly MakerApiEntry[],
    statics: ReadonlySet<string>,
  ): boolean {
    const type: string = item.declaration.slice(item.name.length).trim()
    if (!type.startsWith('fun(')) return false
    if (!type.startsWith('fun(self:') && statics.has(item.owner + '.' + item.name)) return true
    return group.some(
      (other: MakerApiEntry): boolean =>
        other.kind === MakerApiKind.Function &&
        this.manual(other) === this.manual(item) &&
        this.inputTypes(other) === this.inputTypes(item),
    )
  }

  private overloadType(annotation: string): string {
    return annotation.slice(10, (annotation + ' # ').indexOf(' # '))
  }
  private overloadsAfterSelf(item: MakerApiEntry): MakerApiEntry {
    const seen: Set<string> = new Set()
    const annotations: string[] = item.annotations.filter((line: string): boolean => {
      if (!line.startsWith('@overload ')) return true
      const key: string = this.functionType(this.overloadType(line), ': ')
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    return annotations.length === item.annotations.length ? item : { ...item, annotations }
  }

  private manual(item: MakerApiEntry): boolean {
    return item.source.endsWith('.manual.d.lua') || item.source === '.emmylua/__manual_types.d.lua'
  }
  public hasPrimary(item: MakerApiEntry): boolean {
    return (
      !item.annotations.some((line: string): boolean => line.startsWith('@overload ')) ||
      item.annotations.some(
        (line: string): boolean => line.startsWith('@param ') || line.startsWith('@return '),
      )
    )
  }
  public async serialize(facts: MakerApiFacts): Promise<ReadonlyMap<string, string>> {
    const effective: MakerApiEntry[] = this.effective(facts.entries)
    const groups: Map<string, MakerApiEntry[]> = Map.groupBy(
      effective,
      (e: MakerApiEntry): string => e.owner,
    )
    const modules: Map<string, string[]> = new Map()
    this.emitted.clear()
    this.instances.clear()
    for (const [source, entries] of Map.groupBy(
      effective,
      (item: MakerApiEntry): string => item.source,
    )) {
      modules.set('api/' + source.slice(9, -6) + '.d.ts', this.renderSource(entries, groups))
    }
    modules.set('api/globals.d.ts', this.additionalObjects(groups, this.emitted, this.instances))
    const files: Map<string, string> = new Map()
    const index: string[] = []
    for (const [path, lines] of modules) {
      index.push('/// <reference path="./' + path + '" />')
      files.set(
        path,
        await prettier.format(
          "/** @noSelf */\ndeclare module 'maker/internal' {\n" +
            lines
              .join('\n')
              .replaceAll('declare function ', 'function ')
              .replaceAll('declare const ', 'const ') +
            '\n}',
          { parser: 'typescript', singleQuote: true, semi: false, printWidth: 100 },
        ),
      )
    }
    files.set(
      'raw.d.ts',
      index.join('\n') +
        "\ndeclare module 'maker/internal' { type LuaMultiReturn<T extends unknown[]> = T & { readonly __tstlMultiReturn: true } }\n",
    )
    return files
  }
  /**
   * @need implementation: impl-sdk-jsdoc
   */
  public description(annotation: string): string {
    const text: string = annotation.trim()
    const tail: string = text.slice(this.annotationType(text).length).trim()
    return tail.startsWith('# ') || tail.startsWith('-- ')
      ? tail.slice(tail.indexOf(' ') + 1)
      : tail
  }

  private parameterDocs(e: MakerApiEntry, parameters: readonly string[]): string[] {
    const docs: string[] = []
    const names: string[] = parameters.map((param: string): string =>
      param.slice(0, param.indexOf(':')).replace('?', '').replace('...', ''),
    )
    let index: number = 0
    for (const annotation of e.annotations) {
      if (!annotation.startsWith('@param ')) continue
      const param: string = annotation.slice(7)
      const end: number = param.indexOf(' ')
      const text: string = this.description(param.slice(end + 1))
      const key: string = param.slice(0, end).replace('?', '').replace('...', 'args')
      const name: string = key === '_' ? '_' + String(index) : key
      index += 1
      if (text !== '' && names.includes(name)) docs.push('@param ' + name + ' - ' + text)
    }
    return docs
  }

  private documented(
    e: MakerApiEntry,
    signature: string,
    parameters: readonly string[] = [],
    originalTypes: readonly string[] = [],
  ): string {
    // 原文中的 @ 是说明文字，只有转为 JSDoc 的标签参与 TypeScript 语义。
    const lines: string[] = [e.documentation.replaceAll('@', '&#64;')]
    const body: string = e.declaration.slice(e.name.length).trim()
    if (e.kind === MakerApiKind.Class)
      lines.push(body.startsWith(': ') ? this.description(body.slice(2)) : body)
    if (e.kind === MakerApiKind.Field) lines.push(this.description(body))
    if (e.kind === MakerApiKind.Function) lines.push(...this.parameterDocs(e, parameters))
    const results: string[] = []
    for (const annotation of e.annotations) {
      if (annotation.startsWith('@type ')) lines.push(this.description(annotation.slice(6)))
      if (annotation.startsWith('@return ')) results.push(this.description(annotation.slice(8)))
    }
    const descriptions: string[] = results.filter((text: string): boolean => text !== '')
    if (descriptions.length > 0) lines.push('@returns ' + descriptions.join('、'))
    if (originalTypes.length > 0) lines.push('@luaParameterTypes ' + originalTypes.join(','))
    if (e.invocation === MakerInvocation.Static && e.kind === MakerApiKind.Function)
      lines.push('@noSelf')
    return this.withDocs(lines, signature)
  }
  private withDocs(lines: readonly string[], signature: string): string {
    const text: string = lines
      .filter((line: string): boolean => line !== '')
      .join('\n')
      .replaceAll('*/', '*&#47;')
    if (text === '') return signature
    if (!text.includes('\n')) return '/** ' + text + ' */\n' + signature
    return '/**\n * ' + text.replaceAll('\n', '\n * ') + '\n */\n' + signature
  }

  private renderSource(
    entries: readonly MakerApiEntry[],
    groups: ReadonlyMap<string, MakerApiEntry[]>,
  ): string[] {
    const lines: string[] = []
    for (const e of entries) {
      if (e.kind === MakerApiKind.Alias) {
        const alias: string =
          e.annotations.length > 0
            ? this.typeScriptType(
                e.annotations.map((line: string): string => this.annotationType(line)).join(' | '),
              )
            : this.typeScriptType(e.declaration.slice(e.name.length).trim())
        lines.push(this.documented(e, `type ${e.name} = ${alias};`))
      }
      if (e.kind === MakerApiKind.Class) {
        lines.push(...this.constReference(e))
        lines.push(this.documented(e, this.renderInterface(e, groups, this.instances)))
        this.instances.add(e.name)
      }
      if (e.kind === MakerApiKind.Function && e.owner === '')
        lines.push(this.method(e, 'declare function ' + e.name))
      if (e.kind === MakerApiKind.Value && e.owner === '' && !this.emitted.has(e.name)) {
        this.emitted.add(e.name)
        lines.push(this.documented(e, this.renderObject(e, groups)))
      }
    }
    return lines
  }
  private constReference(e: MakerApiEntry): string[] {
    const marker: string = ' # const members '
    if (!e.declaration.includes(marker)) return []
    const keys: string[] = e.declaration
      .slice(e.declaration.indexOf(marker) + marker.length)
      .split(',')
    return [
      'type Const' +
        e.name +
        '=Readonly<Pick<' +
        e.name +
        ',' +
        keys.map((key: string): string => JSON.stringify(key)).join('|') +
        '>>;',
    ]
  }
  private indexTypes(entries: readonly MakerApiEntry[]): void {
    this.types.clear()
    for (const entry of entries)
      if (entry.kind === MakerApiKind.Class || entry.kind === MakerApiKind.Alias)
        this.types.add(entry.name)
  }
  private additionalObjects(
    groups: ReadonlyMap<string, MakerApiEntry[]>,
    emitted: ReadonlySet<string>,
    instances: ReadonlySet<string>,
  ): string[] {
    const lines: string[] = []
    for (const [name, members] of groups)
      if (name !== '' && !emitted.has(name) && !instances.has(name))
        lines.push(
          'declare const ' +
            name +
            ':{\n' +
            members.map((m: MakerApiEntry): string => this.member(m)).join('\n') +
            '};',
        )
    return lines
  }
  private renderInterface(
    e: MakerApiEntry,
    groups: ReadonlyMap<string, MakerApiEntry[]>,
    instances: ReadonlySet<string>,
  ): string {
    const parent: string = e.declaration.startsWith(e.name + ' : ')
      ? this.annotationType(e.declaration.slice(e.name.length + 3))
      : ''
    const members: MakerApiEntry[] = this.members(groups, e.name)
    const own: MakerApiEntry[] = members.filter(
      (m: MakerApiEntry): boolean =>
        m.invocation === MakerInvocation.Instance &&
        m.kind !== MakerApiKind.Operator &&
        !instances.has(e.name),
    )
    const keys: string = own
      .map((m: MakerApiEntry): string => JSON.stringify(m.name.replace('?', '')))
      .join('|')
    const base: string = this.types.has(parent)
      ? ' extends Omit<' + parent + ',' + (keys.length === 0 ? 'never' : keys) + '>'
      : ''
    const body: string[] = own.map((m: MakerApiEntry): string => this.member(m))
    const operators: string[] = members
      .filter((m: MakerApiEntry): boolean => m.kind === MakerApiKind.Operator)
      .map((m: MakerApiEntry): string => '// @operator ' + m.declaration)
    return `interface ${e.name}${base} {\n${[...operators, ...body].join('\n')}\n}`
  }
  private renderObject(e: MakerApiEntry, groups: ReadonlyMap<string, MakerApiEntry[]>): string {
    const members: MakerApiEntry[] = this.members(groups, e.name)
    const statics: string[] = members
      .filter(
        (m: MakerApiEntry): boolean =>
          m.invocation !== MakerInvocation.Instance || !this.types.has(e.name),
      )
      .map((m: MakerApiEntry): string => this.member(m))
    const calls: string[] = this.overloads(e, '')
    const moduleTable: boolean =
      this.types.has(e.name) &&
      statics.length > 0 &&
      calls.length === 0 &&
      members.every(
        (item: MakerApiEntry): boolean =>
          item.name !== 'new' &&
          (item.kind !== MakerApiKind.Function || item.invocation === MakerInvocation.Static),
      )
    const binding: string = moduleTable ? e.name : this.valueType(e)
    const optional: boolean = binding.endsWith(' | undefined')
    const type: string = optional ? binding.slice(0, -' | undefined'.length) : binding
    const value: string =
      [...calls, ...statics].length > 0
        ? `${type === '{}' ? '' : type + ' & '}{\n${[...calls, ...statics].join('\n')}}`
        : type
    return `declare const ${e.name}: ${value}${optional ? ' | undefined' : ''};`
  }
  /** @fallback EmmyLua permits classes and constants without members. */
  private members(groups: ReadonlyMap<string, MakerApiEntry[]>, name: string): MakerApiEntry[] {
    return Option.fromUndefined(groups.get(name)).getOr([])
  }
  private member(e: MakerApiEntry): string {
    if (e.kind === MakerApiKind.Function) return this.method(e, JSON.stringify(e.name))
    return this.documented(e, this.property(e))
  }
  private property(e: MakerApiEntry): string {
    if (e.kind === MakerApiKind.Value) return `${e.name}:${this.valueType(e)};`
    const annotation: string = this.annotationType(e.declaration.slice(e.name.length))
    if (annotation.startsWith('__union_func__'))
      return (
        e.name +
        '<K extends Parameters<' +
        annotation +
        '>[0], F extends Extract<' +
        annotation +
        ', (type: K, ...args: never[]) => unknown> = Extract<' +
        annotation +
        ', (type: K, ...args: never[]) => unknown>>(type: K, ...args: Parameters<F> extends [unknown,...infer Rest] ? Rest : never):ReturnType<F>;'
      )
    if (annotation.startsWith('fun(') && !e.name.endsWith('?') && !annotation.endsWith('?'))
      return e.name + this.functionType(annotation, ': ') + ';'
    const name: string = e.name === '[string]' ? '[key:string]' : e.name
    return (
      name +
      ':' +
      (e.declaration.endsWith(' # const')
        ? 'Const' + this.typeScriptType(annotation)
        : this.typeScriptType(annotation)) +
      (name.startsWith('[') ? ' | ((...args: never[]) => unknown)' : '') +
      ';'
    )
  }
  private valueType(e: MakerApiEntry): string {
    const type: string = e.annotations
      .filter((a: string): boolean => a.startsWith('@type '))
      .join('')
    if (type !== '') return this.typeScriptType(this.annotationType(type.slice(6)))
    const literal: string = e.declaration.slice(e.declaration.indexOf('=') + 1).trim()
    return literal === '{}' ? '{}' : this.typeScriptType(literal)
  }
  private overloads(e: MakerApiEntry, name: string): string[] {
    return e.annotations
      .filter((a: string): boolean => a.startsWith('@overload '))
      .map((a: string): string => {
        const type: string = this.overloadType(a)
        const open: number = type.indexOf('(')
        const close: number = this.closingParenthesis(type, open)
        const params: string[] = this.callbackParameters(type.slice(open + 1, close))
        const qualifier: string = ' # const '
        if (a.includes(qualifier)) {
          const name: string = a.slice(a.indexOf(qualifier) + qualifier.length)
          const index: number = params.findIndex((param: string): boolean =>
            param.startsWith(name + ':'),
          )
          const entry: Option<string> = Option.fromUndefined(params[index])
          assert.ok(entry.isSome(), a)
          const param: string = entry.value
          params[index] = name + ': Const' + param.slice(param.indexOf(':') + 1).trim()
        }
        const signature: string = this.renderFunction(params, type.slice(close + 1).trim(), ': ')

        const originalTypes: string[] = this.splitParameters(type.slice(open + 1, close))
          .filter((p: string): boolean => p !== '' && !p.trimStart().startsWith('self:'))
          .map((p: string): string => p.slice(p.indexOf(':') + 1).trim())
        return this.documented(
          e,
          name + signature + ';',
          params,
          originalTypes.some((t: string): boolean => t === 'integer' || this.types.has(t))
            ? originalTypes
            : [],
        )
      })
  }
  private signatureParameters(e: MakerApiEntry): string[] {
    const annotations: string[] = e.annotations.filter((line: string): boolean =>
      line.startsWith('@param '),
    )
    const names: string[] = e.declaration
      .slice(e.declaration.indexOf('(') + 1, e.declaration.indexOf(')'))
      .split(',')
      .map((p: string): string => p.trim())
      .filter((p: string): boolean => p.length > 0)
    if (e.invocation === MakerInvocation.Class) names.shift()

    const byName: Map<string, string> = new Map(
      annotations.map((line: string): [string, string] => [
        line.slice(7, (line + ' ').indexOf(' ', 7)).replace('?', ''),
        line.slice(7),
      ]),
    )
    return names.map((param: string, index: number): string => {
      const annotation: string = Option.fromUndefined(byName.get(param)).match({
        Some: (value: string): string => value,
        None: (): string => assert.fail(e.source + ':' + String(e.line) + ' 缺少参数声明 ' + param),
      })
      const parameter: string = this.parameter(annotation)
      return param === '_' ? parameter.replace('_:', '_' + String(index) + ':') : parameter
    })
  }
  private method(e: MakerApiEntry, name: string): string {
    if (!this.hasPrimary(e)) return this.overloads(e, name).join('\n')
    const params: string[] = this.signatureParameters(e)
    const returns: string[] = []
    for (const a of e.annotations) {
      if (a.startsWith('@return '))
        for (const value of this.returnTypes(a.slice(8)))
          returns.push(
            a.endsWith(' # const')
              ? 'Const' + this.typeScriptType(this.annotationType(value))
              : this.typeScriptType(this.annotationType(value)),
          )
    }
    const result: string = this.resultType(returns)
    return [
      ...this.overloads(e, name),
      this.documented(e, `${name}(${this.argumentsList(params)}): ${result};`, params),
    ].join('\n')
  }
  private argumentsList(params: readonly string[]): string {
    const last: number = params.findLastIndex(
      (p: string): boolean => !p.includes('?:') && !p.startsWith('...'),
    )
    return params
      .map((p: string, i: number): string =>
        i < last && p.indexOf('?:') === p.indexOf(':') - 1
          ? p.replace('?:', ':') + ' | undefined'
          : p,
      )
      .join(', ')
  }
  private parameter(annotation: string): string {
    const value: string = annotation.trim()
    const separator: number = value.indexOf(' ')
    const declaredName: string = separator < 0 ? value : value.slice(0, separator)
    const optional: boolean = declaredName.endsWith('?')
    const name: string =
      declaredName === '...' ? '...args' : optional ? declaredName.slice(0, -1) : declaredName
    const type: string =
      separator < 0
        ? 'unknown'
        : this.typeScriptType(this.annotationType(value.slice(separator + 1)))
    if (declaredName === '...') return '...args: (' + type + ')[]'
    return `${name}${optional ? '?' : ''}: ${type}`
  }

  private typeScriptType(value: string): string {
    const normalized: string = value.trim()
    if (normalized.startsWith('? '))
      return '(' + this.typeScriptType(normalized.slice(2)) + ') | undefined'
    if (normalized.startsWith('fun(')) return this.functionType(normalized)
    const members: readonly string[] = this.splitTypes(normalized, '|')
    if (members.length > 1)
      return members.map((part: string): string => this.typeScriptType(part)).join(' | ')
    if (normalized.endsWith('?'))
      return '(' + this.typeScriptType(normalized.slice(0, -1)) + ') | undefined'
    if (normalized === 'function' || normalized === 'lua_Function')
      return '((this: void, ...args: unknown[]) => unknown)'
    if (normalized === 'false' || normalized === 'true') return normalized
    if (normalized === 'nil') return 'undefined'
    if (normalized === 'integer' || normalized === 'number') return 'number'
    if (normalized === 'boolean' || normalized === 'string') return normalized
    if (normalized.endsWith('[]'))
      return 'ReadonlyArray<' + this.typeScriptType(normalized.slice(0, -2)) + '>'
    if (normalized.startsWith('{') || normalized.startsWith('table'))
      return this.tableType(normalized)
    if (this.types.has(normalized)) return normalized

    if (normalized.startsWith('"') || normalized.startsWith("'")) return normalized
    if (normalized === 'T') return normalized
    if (normalized === 'any') return 'unknown'
    return assert.fail('未声明的 Lua 类型 ' + normalized)
  }

  private tableType(value: string): string {
    if (value === 'table') return 'Record<string | number, unknown>'
    if (value.startsWith('table<'))
      return 'Record<string, ' + this.typeScriptType(value.slice(value.indexOf(',') + 1, -1)) + '>'
    return (
      '{' +
      this.splitParameters(value.slice(1, -1))
        .map((field: string): string => {
          const colon: number = field.indexOf(':')
          const name: string = field.slice(0, colon).trim()
          const type: string = field.slice(colon + 1)
          return name + ': ' + this.typeScriptType(type)
        })
        .join(';') +
      '}'
    )
  }
  public returnTypes(annotation: string): readonly string[] {
    if (annotation.startsWith('fun(')) {
      const suffix: string = annotation.slice(this.closingParenthesis(annotation, 3) + 1).trim()
      if (!suffix.startsWith(':')) return []
      return this.returnTypes(suffix.slice(1))
    }
    const named: string = annotation.slice(0, (annotation + ' #').indexOf(' #')).trim()
    const type: string = this.annotationType(named)
    // 名称紧跟返回类型，逗号后的下一个返回槽与说明文字中的逗号分开解析。
    const tail: string = named.slice(type.length).trim()
    const comma: number = tail.indexOf(',')
    if (comma > 0 && !tail.slice(0, comma).includes(' '))
      return [type, ...this.returnTypes(tail.slice(comma + 1).trim())]
    return this.splitParameters(type)
  }
  // 显式 nil 有一个受检返回槽，未声明返回值的方法才是 void。
  private resultType(returns: readonly string[]): string {
    if (returns.length === 0) return 'void'
    if (returns.length > 1 || returns.includes('undefined'))
      return 'LuaMultiReturn<[' + returns.join(',') + ']>'
    return returns.join('')
  }
  private callbackResult(value: string, method: boolean): string {
    if (!value.startsWith(':')) return 'void'
    const returns: string[] = this.returnTypes(value.slice(1)).map((part: string): string =>
      this.typeScriptType(part),
    )
    return method || returns.length > 1 ? this.resultType(returns) : returns.join('')
  }
  private functionType(value: string, separator: string = ' => '): string {
    const open: number = value.indexOf('(')
    const close: number = this.closingParenthesis(value, open)
    const params: string[] = this.callbackParameters(
      value.slice(open + 1, close),
      separator === ' => ',
    )
    return this.renderFunction(params, value.slice(close + 1).trim(), separator)
  }

  private renderFunction(
    params: readonly string[],
    returnAnnotation: string,
    separator: string,
  ): string {
    const parameters: string = this.argumentsList(params)
    const result: string = this.callbackResult(returnAnnotation, separator === ': ')
    const callback: string = parameters === '' ? 'this: void' : 'this: void, ' + parameters
    if (returnAnnotation.startsWith('|'))
      return '((' + callback + ') => void) | ' + this.typeScriptType(returnAnnotation.slice(1))
    if (returnAnnotation === '?') return `((${callback}) => ${result}) | undefined`
    return `(${separator === ' => ' ? callback : parameters})${separator}${result}`
  }

  private callbackParameters(value: string, keepReceiver: boolean = false): string[] {
    if (value.trim() === '') return []
    const parameters: string[] = []
    for (const parameter of this.splitParameters(value)) {
      const separator: number = parameter.indexOf(':')
      const declaredName: string =
        separator < 0 ? parameter.trim() : parameter.slice(0, separator).trim()
      // 原生方法的无类型 self 已由冒号调用传入，回调的具名类型参数占用实际参数槽。
      if (declaredName === 'self' && (!keepReceiver || separator < 0)) continue
      parameters.push(
        this.parameter(
          separator < 0 ? declaredName : declaredName + ' ' + parameter.slice(separator + 1).trim(),
        ),
      )
    }
    return parameters
  }

  private splitParameters(value: string): readonly string[] {
    return this.splitTypes(value, ',')
  }

  public splitTypes(value: string, separator: string): readonly string[] {
    const parameters: string[] = []
    let quote: string = ''
    let start: number = 0
    let depth: number = 0
    for (const [index, character] of value.split('').entries()) {
      if (quote !== '') {
        if (character === quote) quote = ''
        continue
      }
      if (character === '"' || character === "'") quote = character
      if (character === '(' || character === '{' || character === '<' || character === '[')
        depth += 1
      if (character === ')' || character === '}' || character === '>' || character === ']')
        depth -= 1
      if (character === separator && depth === 0) {
        parameters.push(value.slice(start, index).trim())
        start = index + 1
      }
    }
    parameters.push(value.slice(start).trim())
    return parameters
  }

  private closingParenthesis(value: string, open: number): number {
    let depth: number = 0
    for (const [index, character] of value.slice(open).split('').entries()) {
      if (character === '(') depth += 1
      if (character === ')') depth -= 1
      if (depth === 0) return open + index
    }
    return value.length - 1
  }

  private endsType(text: string, index: number): boolean {
    const before: string = text.charAt(index === 0 ? text.length - 1 : index - 1)
    return before !== ',' && before !== ':' && before !== '|' && text.charAt(index + 1) !== '|'
  }
  public annotationType(value: string): string {
    const annotation: string = value.trim()
    let quote: string = ''
    let depth: number = 0
    let end: number = annotation.length
    for (const [index, character] of annotation.split('').entries()) {
      if (quote !== '') {
        quote = quote.replace(character, '')
        continue
      }
      if (character === '"' || character === "'") {
        quote = character
        continue
      }
      if (character === '(' || character === '{' || character === '<' || character === '[')
        depth += 1
      if (character === ')' || character === '}' || character === '>' || character === ']')
        depth -= 1
      if (character === ' ' && depth === 0 && this.endsType(annotation, index)) {
        end = index
        break
      }
    }
    const type: string = annotation.slice(0, end).trim()
    return type
  }
}
