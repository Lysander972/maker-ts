import { parseArgs, type ParseArgsOptionsConfig } from 'node:util'
import { z } from 'zod'

interface NodeCommand {
  readonly values: object
  readonly positionals: readonly string[]
}

export interface ParsedCommand<Values> {
  readonly positionals: readonly string[]
  readonly values: Values
}

export class CommandArguments {
  private constructor() {}

  public static parse<Values>(
    args: readonly string[],
    options: ParseArgsOptionsConfig,
    schema: z.ZodType<Values>,
  ): ParsedCommand<Values> {
    const parsed: NodeCommand = parseArgs({
      args: [...args],
      allowPositionals: true,
      options,
    })
    return { positionals: parsed.positionals, values: schema.parse(parsed.values) }
  }
}
