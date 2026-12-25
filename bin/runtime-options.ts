import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { z } from 'zod'

/**
 * @need implementation: impl-cloud-workflow
 * @fallback verify 和单独指定用例时默认内存验收，指定截图帧时选择图形预览。
 * @fallback 未指定截图帧时用第 60 帧。
 * @fallback 图形验收默认在截图后继续 80 帧，内存验收默认运行 120 帧。
 */
export function runtimeOptions(command: string, args: string[]) {
  const { values } = parseArgs({
    args,
    options: {
      case: { type: 'string', default: '' },
      built: { type: 'boolean' },
      scenario: { type: 'string', default: '' },
      frames: { type: 'string' },
      width: { type: 'string' },
      height: { type: 'string' },
      expect: { type: 'string', multiple: true, default: [] },
      json: { type: 'boolean', default: false },
      mode: { type: 'string' },
      runtime: { type: 'string', default: '' },
      network: { type: 'boolean' },
      'screenshot-frame': { type: 'string' },
    },
  })
  const name = values.case
  const capture = values['screenshot-frame']
  const mode = values.mode ?? (command === 'verify' || (name && !capture) ? 'validate' : 'both')
  if (mode !== 'validate' && mode !== 'both') throw new Error('--mode 只能是 validate 或 both')
  if (command === 'verify' && values.mode)
    throw new Error('verify 使用内存验收，请用 preview 指定 --mode')
  if (values.built && (command !== 'verify' || name))
    throw new Error('--built 仅用于 verify 正式入口，不能同时指定 --case')
  if (mode === 'validate' && (capture !== undefined || values.network))
    throw new Error('--screenshot-frame 和 --network 需要 preview --mode both')
  if (
    name &&
    (name.split('/').some((p) => !p || p === '.' || p === '..') ||
      name.includes('\\') ||
      name.includes(':') ||
      !existsSync(resolve('test', name + '.ts')))
  )
    throw new Error('请指定 test/ 下存在的 TS 入口，省略 .ts 后缀')
  if (values.runtime && mode === 'both' && !existsSync(values.runtime))
    throw new Error('--runtime 找不到原生可执行文件 ' + values.runtime)
  const positive = z.coerce.number().int().positive()
  const frame = positive.max(2147483567).parse(capture ?? 60)
  const frames = positive.parse(values.frames ?? (mode === 'both' ? frame + 80 : 120))
  if (mode === 'both' && frames < frame + 3)
    throw new Error('--frames 至少比 --screenshot-frame 多 3 帧')
  const dimension = positive.min(100).max(4096)
  const width = dimension.optional().parse(values.width)
  const height = dimension.optional().parse(values.height)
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
export type RuntimeOptions = ReturnType<typeof runtimeOptions>

/**
 * @need implementation: impl-cloud-workflow
 */
export const reportSchema = z
  .object({
    result: z.string(),
    frames_completed: z.number(),
    phases: z.record(
      z.string(),
      z
        .object({
          result: z.string(),
          errors: z.array(z.looseObject({ category: z.string(), message: z.string() })),
        })
        .passthrough(),
    ),
    summary: z.looseObject({
      lua_errors: z.number(),
      js_errors: z.number().optional(),
      resource_errors: z.number(),
      engine_errors: z.number(),
      total_errors: z.number(),
    }),
    test_result: z.string().optional(),
    missing_resources: z.array(z.unknown()),
    missing_engine_resources: z.array(z.unknown()).optional(),
  })
  .passthrough()

export function assessReport(
  report: z.infer<typeof reportSchema>,
  frames: number,
  software: boolean,
) {
  const phases = Object.values(report.phases)
  const errors = phases.flatMap((phase) => phase.errors)
  const spikes = errors.filter(
    (e) => e.category === 'engine' && e.message.startsWith('Frame time spike:'),
  )
  const counts = report.summary
  const complete =
    report.frames_completed >= frames &&
    !counts.lua_errors &&
    !counts.js_errors &&
    !counts.resource_errors &&
    !report.missing_resources.length &&
    !report.missing_engine_resources?.length &&
    report.test_result !== 'FAILED'
  const onlySpikes =
    software &&
    report.result === 'FAIL' &&
    spikes.length > 0 &&
    spikes.length === errors.length &&
    counts.engine_errors === spikes.length &&
    counts.total_errors === spikes.length &&
    phases.every((p) => p.result === 'PASS' || (p.result === 'FAIL' && p.errors.length > 0))
  const pass =
    report.result === 'PASS' &&
    counts.total_errors === 0 &&
    counts.engine_errors === 0 &&
    !errors.length
  return { passed: complete && (pass || onlySpikes), warnings: onlySpikes ? spikes : [] }
}
