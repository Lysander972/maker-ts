import { Dict, Option, CheckedException } from 'static-oop-for-aot'
import { z } from 'zod'
import { parseArgs, type ParseArgsOptionDescriptor } from 'node:util'

export class MakerOptionsError extends CheckedException {
  private readonly detail: string

  public constructor(detail: string) {
    super(detail)
    this.detail = detail
  }

  public override get name(): string {
    return 'MakerOptionsError'
  }

  public messageText(): string {
    return this.detail
  }
}

/**
 * @need implementation: impl-maker-workspace-commands
 */
export interface Field {
  label: string
  description: string
  required: boolean
  multiple: boolean
  choices: readonly string[]
  number: boolean
  target: string
  negative: boolean
}

import type { Fields, Values } from './protocol.ts'
export type { Fields, Values } from './protocol.ts'
export class MakerOptions {
  private constructor() {}
  public static option(label: string, description: string, settings: Partial<Field> = {}): Field {
    return {
      label,
      description,
      required: false,
      multiple: false,
      choices: [],
      number: false,
      target: '',
      negative: false,
      ...settings,
    }
  }
  public static flag(description: string, target: string = ''): Field {
    return MakerOptions.option('', description, { target })
  }
  public static choices(
    options: string,
    description: string,
    settings: Partial<Field> = {},
  ): Field {
    const values: string[] = options.split(' ')
    return MakerOptions.option('值', description, { choices: values, ...settings })
  }
  public static number(label: string, description: string, settings: Partial<Field> = {}): Field {
    return MakerOptions.option(label, description, { number: true, ...settings })
  }

  /**
   * @throws {MakerOptionsError}
   */
  public static parse(args: readonly string[], fields: Fields): Values {
    const options: Map<string, ParseArgsOptionDescriptor> = new Map()
    for (const [name, f] of Dict.entries(fields))
      options.set(name, { type: f.label.length > 0 ? 'string' : 'boolean', multiple: f.multiple })
    const values: object = parseArgs({
      args: [...args],
      options: Dict.fromEntries(options),
      strict: true,
      allowPositionals: false,
    }).values
    const parsed: ReadonlyMap<string, z.util.JSONType> = new Map(
      Dict.entries(z.record(z.string(), z.json()).parse(values)),
    )
    const input: Map<string, NonNullable<z.util.JSONType>> = new Map()
    for (const [name, f] of Dict.entries(fields)) {
      const item: Option<NonNullable<z.util.JSONType>> = Option.fromNullable(parsed.get(name))
      if (item.isNone()) {
        if (f.required) throw new MakerOptionsError('缺少 --' + name + ' <' + f.label + '>')
        continue
      }
      const key: string = f.target.length > 0 ? f.target : name.replaceAll('-', '_')
      if (input.has(key)) throw new MakerOptionsError('选项冲突 --' + name)
      const value: NonNullable<z.util.JSONType> = item.get()
      if (typeof value === 'string') MakerOptions.validate(name, f, value)
      input.set(key, MakerOptions.convert(f, value))
    }
    return Dict.fromEntries(input)
  }
  private static convert(
    f: Field,
    value: NonNullable<z.util.JSONType>,
  ): NonNullable<z.util.JSONType> {
    return f.negative ? false : f.number ? Number(value) : value
  }
  /** @throws {MakerOptionsError} */
  private static validate(name: string, f: Field, value: string): void {
    if (value.trim().length === 0) throw new MakerOptionsError('--' + name + ' 不能为空')
    if (f.choices.length > 0 && !f.choices.includes(value))
      throw new MakerOptionsError('--' + name + ' 可选 ' + f.choices.join('、'))
    if (f.number && !Number.isFinite(Number(value)))
      throw new MakerOptionsError('--' + name + ' 需要数字')
  }
}
