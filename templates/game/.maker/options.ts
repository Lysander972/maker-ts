import { parseArgs, type ParseArgsOptionsConfig } from 'node:util'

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

export function option(label: string, description: string, settings: Partial<Field> = {}): Field {
  return { label, description, ...settings }
}
export function flag(description: string, target?: string): Field {
  return option('', description, target ? { target } : {})
}
export function choices(
  options: string,
  description: string,
  settings: Partial<Field> = {},
): Field {
  const values = options.split(' ')
  return option('值', description, { choices: values, ...settings })
}
export function number(label: string, description: string, settings: Partial<Field> = {}): Field {
  return option(label, description, { number: true, ...settings })
}

export function parseOptions(args: string[], fields: Fields): Values {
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
      if (f.required) throw new Error('缺少 --' + name + ' <' + f.label + '>')
      continue
    }
    const key = f.target || name.replaceAll('-', '_')
    if (key in input) throw new Error('选项冲突 --' + name)
    if (typeof value === 'string') {
      if (!value.trim()) throw new Error('--' + name + ' 不能为空')
      if (f.choices && !f.choices.includes(value))
        throw new Error('--' + name + ' 可选 ' + f.choices.join('、'))
      if (f.number && !Number.isFinite(Number(value))) throw new Error('--' + name + ' 需要数字')
    }
    input[key] = f.negative ? false : f.number ? Number(value) : value
  }
  return input
}
