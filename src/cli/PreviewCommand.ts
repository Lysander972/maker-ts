import type { CompilerError } from '../compiler/BuildOutput.ts'
import type { RuntimeOptions } from '../application/RuntimeReport.ts'
import type { ValidationResult } from '../application/validation.ts'
import type { Preview } from '../application/preview-case.ts'
import { RuntimeCheck } from './runtime-options.ts'
import { MakerOutput } from '../application/maker/output.ts'

/**
 * @need implementation: impl-cli-runtime-workflows
 * @need implementation: impl-case-run
 */
export class PreviewCommand {
  private readonly preview: Preview
  public constructor(preview: Preview) {
    this.preview = preview
  }

  /** @throws {CompilerError} */
  public async run(name: string, args: readonly string[]): Promise<number> {
    let config: RuntimeOptions
    try {
      config = this.preview.prepare(RuntimeCheck.runtimeOptions(name, args))
    } catch (error: unknown) {
      if (error instanceof Error) {
        const message: string = MakerOutput.errorText(error)
        if (args.includes('--json')) console.log(JSON.stringify({ ok: false, errors: [message] }))
        console.error(message)
        return 2
      } else {
        throw error
      }
    }
    return this.preview.run(
      config,
      (message: string): void => {
        if (config.json || config.mode === 'validate') console.error(message)
        else console.log(message)
      },
      (result: ValidationResult): number => PreviewCommand.report(result, config.json),
      (): void => {
        if (config.json)
          console.log(JSON.stringify({ ok: false, errors: ['项目构建失败，详见标准错误输出'] }))
      },
    )
  }
  private static report(result: ValidationResult, json: boolean): number {
    if (json) console.log(JSON.stringify(result))
    else
      console.log(
        [
          result.ok ? 'PASS' : 'FAIL',
          result.entry,
          '帧数',
          result.report.frames_completed,
          ...result.missingMarkers.map((s: string): string => '缺少断言 ' + s),
        ].join(' '),
      )
    return result.ok ? 0 : 1
  }
}
