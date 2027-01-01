import { Option } from 'static-oop-for-aot'
import { relative, resolve } from 'node:path'
import { z } from 'zod'
import { CommandArguments } from './CommandArguments.ts'
import type { ParsedCommand } from './CommandArguments.ts'
import type { CheckService, CheckResult } from '../inspection/CheckService.ts'
import type { CheckStages } from '../inspection/StyleInspection.ts'
import type { Diagnostic } from '../inspection/Diagnostic.ts'

interface Options {
  readonly project: string
  readonly json: boolean
  readonly 'game-entry': string
  readonly stages: string
  readonly 'chunk-size': number
}

export class CheckCommand {
  private readonly service: CheckService
  private readonly stages: (root: string) => string[]
  private static readonly options: z.ZodType<Options> = z.object({
    project: z.string(),
    json: z.boolean(),
    'game-entry': z.string(),
    stages: z.string(),
    'chunk-size': z.coerce.number().int().positive(),
  })

  public constructor(service: CheckService, stages: (root: string) => string[]) {
    this.stages = stages
    this.service = service
  }

  /**
   * @need implementation: impl-governance-checker
   * @need implementation: impl-check-stages
   */
  public async run(args: readonly string[]): Promise<number> {
    const { values, positionals }: ParsedCommand<Options> = CommandArguments.parse(
      args,
      {
        json: { type: 'boolean', default: false },
        project: { type: 'string', default: '.' },
        'game-entry': { type: 'string', default: '' },
        stages: { type: 'string', default: '' },
        'chunk-size': { type: 'string', default: '16' },
      },
      CheckCommand.options,
    )
    if (positionals.length !== 0) {
      console.error(
        '用法 maker-ts check [--project 目录] [--game-entry 相对路径] [--stages eslint,prettier] [--chunk-size 数量] [--json]',
      )
      return 2
    }
    const root: string = resolve(values.project)
    const selectedStages: Set<string> = new Set(
      values.stages === ''
        ? this.stages(root)
        : values.stages === 'none'
          ? []
          : values.stages === 'all'
            ? ['eslint', 'prettier']
            : values.stages.split(','),
    )
    if (
      [...selectedStages].some((stage: string): boolean => !['eslint', 'prettier'].includes(stage))
    ) {
      console.error('检查阶段只支持 eslint、prettier、all 或 none。')
      return 2
    }
    const { 'game-entry': entry, 'chunk-size': chunkSize }: Options = values
    const report: CheckResult = await this.service.check(
      root,
      entry === ''
        ? Option.None()
        : Option.Some(relative(root, resolve(root, entry)).replaceAll('\\', '/')),
      CheckCommand.selection(selectedStages),
      chunkSize,
    )
    return CheckCommand.print(report, values.json)
  }

  public async project(root: string): Promise<number> {
    const report: CheckResult = await this.service.check(
      root,
      Option.None(),
      CheckCommand.selection(new Set(this.stages(root))),
    )
    return CheckCommand.print(report, false)
  }

  private static selection(stages: ReadonlySet<string>): CheckStages {
    return { eslint: stages.has('eslint'), prettier: stages.has('prettier') }
  }

  private static print(report: CheckResult, json: boolean): number {
    if (json) console.log(JSON.stringify(report))
    else {
      for (const item of report.diagnostics)
        console.error(
          `${item.file}:${String(item.line)}:${String(item.column)} ${item.rule} ${item.message}`,
        )
      console.log(
        `检查了 ${String(report.files)} 个文件，发现 ${String(report.diagnostics.length)} 个问题。`,
      )
    }
    return report.diagnostics.some((item: Diagnostic): boolean => item.severity === 2) ? 1 : 0
  }
}
