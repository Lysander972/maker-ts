import { CheckedException } from 'static-oop-for-aot'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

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

export interface CompiledFile {
  readonly path: string
  readonly contents: string
}

export interface BuildFiles {
  readonly files: ReadonlyMap<string, () => Buffer>
  readonly inputs: ReadonlyMap<string, string>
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
