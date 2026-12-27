import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { CheckedException } from '@lilysandros/checked-exceptions'

/**
 * @need implementation: impl-governance-checker
 */
export abstract class CompilerError extends CheckedException {
  private readonly errorName: string

  public constructor(name: string, message: string, options: ErrorOptions = {}) {
    super(message, options)
    this.errorName = name
  }

  public override get name(): string {
    return this.errorName
  }
}

/**
 * @need implementation: impl-build-output-sync
 */
export class BuildOutput {
  private constructor() {}

  public static writeChanged(output: string, bytes: Buffer): void {
    if (existsSync(output) && readFileSync(output).equals(bytes)) return
    mkdirSync(dirname(output), { recursive: true })
    writeFileSync(output, bytes)
  }
}
