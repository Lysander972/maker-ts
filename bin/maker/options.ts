import { CheckedException } from 'static-oop-for-aot'
import { parseArgs, type ParseArgsOptionsConfig } from 'node:util'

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
  required?: boolean
  multiple?: boolean
  choices?: readonly string[]
  number?: boolean
  target?: string
  negative?: boolean
}

export type Values = Record<string, unknown>
export type Fields = Record<string, Field>

export class MakerOptions {
  private constructor() {}
  public static option(label: string, description: string, settings: Partial<Field> = {}): Field {
    return { label, description, ...settings }
  }
  public static flag(description: string, target?: string): Field {
    return MakerOptions.option('', description, target ? { target } : {})
  }
  public static choices(
    options: string,
    description: string,
    settings: Partial<Field> = {},
  ): Field {
    const values = options.split(' ')
    return MakerOptions.option('值', description, { choices: values, ...settings })
  }
  public static number(label: string, description: string, settings: Partial<Field> = {}): Field {
    return MakerOptions.option(label, description, { number: true, ...settings })
  }

  /**
   * @throws {MakerOptionsError}
   */
  public static parse(args: string[], fields: Fields): Values {
    const options: ParseArgsOptionsConfig = {}
    for (const [name, f] of Object.entries(fields))
      options[name] = { type: f.label ? 'string' : 'boolean', multiple: !!f.multiple }
    const { values } = parseArgs({
      args,
      options,
      strict: true,
      allowPositionals: false,
    })
    const input: Values = {}
    for (const [name, f] of Object.entries(fields)) {
      const value = values[name]
      if (value === undefined) {
        if (f.required) throw new MakerOptionsError('缺少 --' + name + ' <' + f.label + '>')
        continue
      }
      const key = f.target || name.replaceAll('-', '_')
      if (key in input) throw new MakerOptionsError('选项冲突 --' + name)
      if (typeof value === 'string') {
        if (!value.trim()) throw new MakerOptionsError('--' + name + ' 不能为空')
        if (f.choices && !f.choices.includes(value))
          throw new MakerOptionsError('--' + name + ' 可选 ' + f.choices.join('、'))
        if (f.number && !Number.isFinite(Number(value)))
          throw new MakerOptionsError('--' + name + ' 需要数字')
      }
      input[key] = f.negative ? false : f.number ? Number(value) : value
    }
    return input
  }
}
