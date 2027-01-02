import { Option, Dict } from 'static-oop-for-aot'
import { z } from 'zod'
import type { Failure, Summary, Phase, ValidationReport } from './maker/protocol.ts'

export class ValidationError extends Error {
  private readonly label: string = 'ValidationError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}
export interface RuntimeOptions {
  command: string
  mode: string
  name: string
  frame: number
  frames: number
  width: Option<number>
  height: Option<number>
  network: boolean
  built: boolean
  scenario: string
  expected: string[]
  json: boolean
  runtime: string
}
export interface Assessment {
  passed: boolean
  warnings: Failure[]
}
interface RuntimeEntry {
  entry: Option<string>
  'entry@client': Option<string>
}

/**
 * @need implementation: impl-case-run
 * @need implementation: impl-cli-runtime-workflows
 */
export class RuntimeReport {
  private constructor() {}
  private static readonly entry: z.ZodType<RuntimeEntry> = z.object({
    entry: z.string().optional().transform(Option.fromUndefined),
    'entry@client': z.string().optional().transform(Option.fromUndefined),
  })

  public static script(project: string, name: string): string {
    if (name.length > 0) return 'test/' + name + '.lua'
    const config: RuntimeEntry = RuntimeReport.entry.parse(JSON.parse(project))
    const { 'entry@client': client }: RuntimeEntry = config
    const entry: Option<string> = client
      .filter((value: string): boolean => value.length > 0)
      .orElse(config.entry)
    if (entry.isNone()) throw new ValidationError('验收工程缺少客户端脚本入口')
    return entry.get()
  }

  private static readonly failureSchema: z.ZodType<Failure> = z.looseObject({
    category: z.string(),
    message: z.string(),
  })
  private static readonly phaseSchema: z.ZodType<Phase> = z.looseObject({
    result: z.string(),
    errors: z.array(RuntimeReport.failureSchema),
  })
  private static readonly summarySchema: z.ZodType<Summary> = z.looseObject({
    lua_errors: z.number(),
    js_errors: z.number().exactOptional(),
    resource_errors: z.number(),
    engine_errors: z.number(),
    total_errors: z.number(),
  })
  public static readonly reportSchema: z.ZodType<ValidationReport> = z.looseObject({
    result: z.string(),
    frames_completed: z.number(),
    phases: z.record(z.string(), RuntimeReport.phaseSchema),
    summary: RuntimeReport.summarySchema,
    test_result: z.string().exactOptional(),
    missing_resources: z.array(z.json()),
    missing_engine_resources: z.array(z.json()).exactOptional(),
  })
  public static assessReport(
    report: ValidationReport,
    frames: number,
    software: boolean,
  ): Assessment {
    const phases: readonly Phase[] = Dict.values(report.phases)
    const errors: Failure[] = phases.flatMap((phase: Phase): Failure[] => phase.errors)
    const spikes: Failure[] = errors.filter(
      (e: Failure): boolean => e.category === 'engine' && e.message.startsWith('Frame time spike:'),
    )
    const counts: Summary = report.summary
    const complete: boolean =
      report.frames_completed >= frames &&
      counts.lua_errors === 0 &&
      Option.fromUndefined(counts.js_errors).mapOr(true, (count: number): boolean => count === 0) &&
      counts.resource_errors === 0 &&
      report.missing_resources.length === 0 &&
      Option.fromUndefined(report.missing_engine_resources).mapOr(
        true,
        (items: readonly z.util.JSONType[]): boolean => items.length === 0,
      ) &&
      Option.fromUndefined(report.test_result).mapOr(
        true,
        (result: string): boolean => result !== 'FAILED',
      )
    const onlySpikes: boolean =
      software &&
      report.result === 'FAIL' &&
      spikes.length > 0 &&
      spikes.length === errors.length &&
      counts.engine_errors === spikes.length &&
      counts.total_errors === spikes.length &&
      phases.every(
        (p: Phase): boolean => p.result === 'PASS' || (p.result === 'FAIL' && p.errors.length > 0),
      )
    const pass: boolean =
      report.result === 'PASS' &&
      counts.total_errors === 0 &&
      counts.engine_errors === 0 &&
      errors.length === 0
    return { passed: complete && (pass || onlySpikes), warnings: onlySpikes ? spikes : [] }
  }
}
