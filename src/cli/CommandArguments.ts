import { parseArgs, type ParseArgsOptionsConfig } from 'node:util'
import { z } from 'zod'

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
    const parsed: ReturnType<typeof parseArgs> = parseArgs({
      args: [...args],
      allowPositionals: true,
      options,
    })
    return { positionals: parsed.positionals, values: schema.parse(parsed.values) }
  }
}
