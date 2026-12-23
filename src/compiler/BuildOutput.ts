import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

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
