import { Option, Dict } from 'static-oop-for-aot'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { z } from 'zod'

class RuntimeOptionError extends Error {
  private readonly label: string = 'RuntimeOptionError'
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
/**
 * @need implementation: impl-cloud-workflow
 */
export interface Failure {
  category: string
  message: string
}
import type { Summary, Phase, ValidationReport, RuntimeArguments } from './maker/protocol.ts'
export type { ValidationReport } from './maker/protocol.ts'
export class RuntimeCheck {
  private constructor() {}
  /**
   * @need implementation: impl-cloud-workflow
   * @fallback verify 和单独指定用例时默认内存验收，指定截图帧时选择图形预览。
   * @fallback 未指定截图帧时用第 60 帧。
   * @fallback 图形验收默认在截图后继续 80 帧，内存验收默认运行 120 帧。
   */
  public static runtimeOptions(command: string, args: readonly string[]): RuntimeOptions {
    const values: RuntimeArguments = parseArgs({
      args: [...args],
      options: {
        case: { type: 'string', default: '' },
        built: { type: 'boolean', default: false },
        scenario: { type: 'string', default: '' },
        frames: { type: 'string' },
        width: { type: 'string' },
        height: { type: 'string' },
        expect: { type: 'string', multiple: true, default: [] },
        json: { type: 'boolean', default: false },
        mode: { type: 'string' },
        runtime: { type: 'string', default: '' },
        network: { type: 'boolean', default: false },
        'screenshot-frame': { type: 'string' },
      },
    }).values
    const name: string = values.case
    const { 'screenshot-frame': screenshot }: RuntimeArguments = values
    const capture: Option<string> = Option.fromUndefined(screenshot)
    const selected: Option<string> = Option.fromUndefined(values.mode)
    const mode: string = selected.getOr(
      command === 'verify' || (name.length > 0 && capture.isNone()) ? 'validate' : 'both',
    )
    if (mode !== 'validate' && mode !== 'both')
      throw new RuntimeOptionError('--mode 只能是 validate 或 both')
    if (command === 'verify' && selected.isSome())
      throw new RuntimeOptionError('verify 使用内存验收，请用 preview 指定 --mode')
    if (values.built && (command !== 'verify' || name.length > 0))
      throw new RuntimeOptionError('--built 仅用于 verify 正式入口，不能同时指定 --case')
    if (mode === 'validate' && (capture.isSome() || values.network))
      throw new RuntimeOptionError('--screenshot-frame 和 --network 需要 preview --mode both')
    RuntimeCheck.checkCase(name)
    if (values.runtime.length > 0 && mode === 'both' && !existsSync(values.runtime))
      throw new RuntimeOptionError('--runtime 找不到原生可执行文件 ' + values.runtime)
    const positive: z.ZodCoercedNumber = z.coerce.number().int().positive()
    const frame: number = positive.max(2147483567).parse(capture.getOr('60'))
    const frames: number = positive.parse(
      Option.fromUndefined(values.frames).getOr(String(mode === 'both' ? frame + 80 : 120)),
    )
    if (mode === 'both' && frames < frame + 3)
      throw new RuntimeOptionError('--frames 至少比 --screenshot-frame 多 3 帧')
    const dimension: z.ZodCoercedNumber = positive.min(100).max(4096)
    const width: Option<number> = Option.fromUndefined(values.width).map((v: string): number =>
      dimension.parse(v),
    )
    const height: Option<number> = Option.fromUndefined(values.height).map((v: string): number =>
      dimension.parse(v),
    )
    return {
      command,
      mode,
      name,
      frame,
      frames,
      width,
      height,
      network: values.network,
      built: values.built,
      scenario: values.scenario,
      expected: values.expect,
      json: values.json,
      runtime: values.runtime,
    }
  }
  private static checkCase(name: string): void {
    if (
      name.length > 0 &&
      (name.split('/').some((p: string): boolean => p.length === 0 || p === '.' || p === '..') ||
        name.includes('\\') ||
        name.includes(':') ||
        !existsSync(resolve('test', name + '.ts')))
    )
      throw new RuntimeOptionError('请指定 test/ 下存在的 TS 入口，省略 .ts 后缀')
  }
  private static readonly failureSchema: z.ZodType<Failure> = z.looseObject({
    category: z.string(),
    message: z.string(),
  })
  private static readonly phaseSchema: z.ZodType<Phase> = z.looseObject({
    result: z.string(),
    errors: z.array(RuntimeCheck.failureSchema),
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
    phases: z.record(z.string(), RuntimeCheck.phaseSchema),
    summary: RuntimeCheck.summarySchema,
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
      Option.fromUndefined(counts.js_errors).getOr(0) === 0 &&
      counts.resource_errors === 0 &&
      report.missing_resources.length === 0 &&
      Option.fromUndefined(report.missing_engine_resources).mapOr(
        true,
        (items: readonly z.util.JSONType[]): boolean => items.length === 0,
      ) &&
      Option.fromUndefined(report.test_result).getOr('') !== 'FAILED'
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
