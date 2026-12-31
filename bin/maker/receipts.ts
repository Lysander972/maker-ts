import { relative, isAbsolute } from 'node:path'
import { MakerOutput } from './output.ts'
import type { Values } from './options.ts'
import { z } from 'zod'
import { Dict, Option } from 'static-oop-for-aot'

class ReceiptFields {
  private readonly values: ReadonlyMap<string, z.util.JSONType>

  public constructor(values: ReadonlyMap<string, z.util.JSONType>) {
    this.values = values
  }

  private value(name: string): Option<NonNullable<z.util.JSONType>> {
    return Option.fromNullable(this.values.get(name))
  }

  public json(name: string): Option<NonNullable<z.util.JSONType>> {
    return this.value(name)
  }

  public rawText(name: string): string {
    const value: Option<NonNullable<z.util.JSONType>> = Option.fromNullable(this.values.get(name))
    return value.mapOr('', (item: NonNullable<z.util.JSONType>): string =>
      typeof item === 'string' ? item : '',
    )
  }

  public text(name: string): string {
    const value: Option<NonNullable<z.util.JSONType>> = Option.fromNullable(this.values.get(name))
    return value.mapOr('', MakerReceipt.text)
  }

  public matches(name: string, expected: string | number | boolean): boolean {
    const value: Option<NonNullable<z.util.JSONType>> = Option.fromNullable(this.values.get(name))
    return value.mapOr(
      false,
      (actual: NonNullable<z.util.JSONType>): boolean => actual === expected,
    )
  }

  public has(name: string): boolean {
    return Option.fromNullable(this.values.get(name)).isSome()
  }

  public object(name: string): ReceiptFields {
    return MakerReceipt.record(
      this.json(name).mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
    )
  }

  public objects(name: string): ReceiptFields[] {
    return MakerReceipt.rows(
      this.json(name).mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
    )
  }

  public texts(name: string): string[] {
    return MakerReceipt.rowsOfText(
      this.json(name).mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
    )
  }

  public keys(): IterableIterator<string> {
    return this.values.keys()
  }

  public entries(): IterableIterator<[string, z.util.JSONType]> {
    return this.values.entries()
  }

  public valuesList(): IterableIterator<z.util.JSONType> {
    return this.values.values()
  }
}

const receiptFields: z.ZodType<ReadonlyMap<string, z.util.JSONType>> = z
  .record(z.string(), z.json())
  .transform(Dict.entries)
  .transform(
    (
      entries: readonly (readonly [string, z.util.JSONType])[],
    ): ReadonlyMap<string, z.util.JSONType> => new Map(entries),
  )
const receiptRows: z.ZodType<z.util.JSONType[]> = z.array(z.json())

/**
 * 只在响应边界解开 MCP 文本。下游按命令读取有用字段，保留原始对象供工作台使用。
 * @need implementation: impl-maker-workspace-commands
 */
export type Render = (
  value: ReceiptFields,
  input: ReceiptFields,
  advise: (result: ReceiptFields) => void,
) => string
interface ReceiptResult {
  readonly ok: boolean
  readonly summary: string
}

export class MakerReceipt {
  private constructor() {}

  public static qrMessage(message: string): string {
    if (message.includes('Maker QR orientation is not configured'))
      return '请用户选择竖屏 portrait 或横屏 landscape，再用 npm run maker -- qrcode --orientation <方向> 重试。'
    if (message.includes('Maker QR project publishing configuration is not ready'))
      return '请在 .project/project.json 补齐 taptap_publish 发布资料后重试。'
    // 将二维码图片转为终端链接，保留同一条消息中的扫码说明和有效期。
    return message
      .split('\n')
      .map((row: string): string => {
        const image: number = row.indexOf('![')
        if (image < 0) return row
        const start: number = row.indexOf('](https://', image)
        const end: number = row.indexOf(')', start)
        if (start < 0 || end < 0) return row
        return (
          row.slice(0, image) +
          '测试二维码  ' +
          row.slice(start + 2, end).split(' ')[0] +
          row.slice(end + 1)
        )
      })
      .join('\n')
  }

  private static plainMessage(message: string): string {
    if (message.startsWith('Maker project structure')) {
      const issues: readonly string[] = message
        .split('\n')
        .filter(
          (s: string): boolean =>
            s.includes('[error]') || s.includes('[warning]') || s.startsWith('- next_action:'),
        )
      if (issues.length > 0)
        return issues.map((s) => s.trim().replace('- next_action: ', '')).join('\n')
    }
    if (message.startsWith('Maker project initialization')) {
      if (message.includes('missing_taptap_identity'))
        return '缺少 TapTap 应用身份。先运行一次 npm run maker -- qrcode，再运行 npm run maker -- ads。'
      const error = message.split('\n').find((s) => s.startsWith('- error: '))
      return MakerReceipt.lines(
        error === undefined ? '' : error.slice(9),
        '检查 .project/project.json 后重新运行 npm run build，再查询广告状态。',
      )
    }
    if (message.includes('was not sent because the upstream MCP connection is unavailable.'))
      return MakerReceipt.guidance(MakerReceipt.record({ execution_state: 'not_executed' }))
    if (message.includes('may have completed before the upstream MCP response was interrupted.'))
      return MakerReceipt.guidance(MakerReceipt.record({ execution_state: 'unknown' }))
    return message.replaceAll('confirmed_screen_orientation', '--orientation')
  }

  public static record(value: unknown): ReceiptFields {
    const parsed: z.ZodSafeParseResult<ReadonlyMap<string, z.util.JSONType>> =
      receiptFields.safeParse(typeof value === 'string' ? MakerOutput.decode(value) : value)
    return new ReceiptFields(parsed.success ? parsed.data : new Map())
  }

  public static rows(value: unknown): ReceiptFields[] {
    const parsed: z.ZodSafeParseResult<z.util.JSONType[]> = receiptRows.safeParse(value)
    return parsed.success ? parsed.data.map(MakerReceipt.record) : []
  }

  public static text(value: z.util.JSONType | undefined): string {
    if (typeof value === 'string')
      return value.startsWith('data:') ? '' : MakerOutput.makerText(value)
    return typeof value === 'number' ? String(value) : ''
  }

  private static firstText(...values: readonly (z.util.JSONType | undefined)[]): string {
    for (const value of values) {
      const rendered: string = MakerReceipt.text(value)
      if (rendered.length > 0) return rendered
    }
    return ''
  }

  private static line(label: string, value: z.util.JSONType | undefined): string {
    const v: string = MakerReceipt.text(value)
    return v.length > 0 ? label + '  ' + v : ''
  }

  private static lines(...parts: string[]): string {
    return [...new Set(parts.filter((part: string): boolean => part.length > 0))].join('\n')
  }

  public static rowsOfText(value: z.util.JSONType | undefined): string[] {
    return Array.isArray(value) ? value.map(MakerReceipt.text) : []
  }

  private static paths(value: z.util.JSONType | undefined): string {
    return Array.isArray(value)
      ? MakerReceipt.lines(
          ...value.map((v: z.util.JSONType): string => {
            const path: string = MakerReceipt.text(v)
            if (!isAbsolute(path)) return path
            const local: string = relative(process.cwd(), path)
            return local.startsWith('..') || isAbsolute(local) ? path : local.replaceAll('\\', '/')
          }),
        )
      : ''
  }

  private static problem(value: ReceiptFields): string {
    return MakerReceipt.lines(
      value.text('error'),
      value.object('error').text('message'),
      value.text('localPersistenceError'),
      value.text('registryError'),
      value.object('download').text('error'),
      value.text('reason'),
      value.text('message'),
    )
  }

  private static guidance(v: ReceiptFields): string {
    const recovery: string = v.text('recoveryHint')
    const hint: string = v.text('next_step_hint')
    return MakerReceipt.lines(
      v.text('warning'),
      ...v.texts('warnings'),
      v.text('hint'),
      v.text('next_action'),
      v.text('next_step'),
      hint.startsWith('Call text_to_dialogue with character_name and text.')
        ? '用 npm run maker -- dialogue --line "角色:台词" 合成对白，已确认的音色会自动复用。'
        : hint,
      recovery.startsWith('本轮实测单图超过约 3 MB')
        ? '先核对原任务、结果和用量。重试可用可访问的 HTTP(S) 地址，或保持尺寸、像素和透明度的无损副本，建议每张不超过 2.5 MB。留意多图编码后的总大小。'
        : recovery,
      v.matches('execution_state', 'unknown')
        ? '执行结果未知。不会自动重试。先核对远端结果、任务状态和用量，再决定是否重试。'
        : '',
      v.matches('execution_state', 'not_executed') ? '请求未发出。连接恢复后可手动重试。' : '',
    )
  }

  private static asset(value: ReceiptFields): string {
    return MakerReceipt.lines(
      value.text('localPath'),
      value.text('local_path'),
      value.text('localPersistenceError'),
      value.object('download').text('error'),
    )
  }

  private static task(value: ReceiptFields): string {
    return MakerReceipt.lines(
      MakerReceipt.line(
        '任务',
        MakerReceipt.firstText(value.text('task_id'), value.text('taskId')),
      ),
      MakerReceipt.line('状态', value.text('status')),
      MakerReceipt.line('进度', value.text('progress')),
      MakerReceipt.line('预计积分', value.text('estimated_cost')),
      MakerReceipt.line('消耗积分', value.text('cost')),
    )
  }

  public static image(v: ReceiptFields): string {
    return MakerReceipt.lines(
      MakerReceipt.asset(v),
      MakerReceipt.task(v),
      MakerReceipt.line('尺寸', v.text('target_size')),
      v.text('localPath').length > 0 ? '' : v.text('previewUrl'),
    )
  }

  public static music(v: ReceiptFields): string {
    const song: ReceiptFields = v.object('music')
    return MakerReceipt.lines(
      song.text('title'),
      MakerReceipt.asset(song),
      MakerReceipt.task(v),
      MakerReceipt.line('时长（秒）', song.text('duration')),
      song.text('localPath').length > 0 ? '' : song.text('audioUrl'),
    )
  }

  public static video(v: ReceiptFields, input: ReceiptFields): string {
    const id: string = MakerReceipt.firstText(
      v.text('task_id'),
      v.text('status').length > 0 ? input.text('task_id') : undefined,
    )
    const saved: string = MakerReceipt.firstText(
      v.text('workspace_video_path'),
      MakerReceipt.asset(v),
    )
    return MakerReceipt.lines(
      MakerReceipt.task(v),
      saved,
      MakerReceipt.paths(v.texts('files')),
      v.object('output').text('message'),
      MakerReceipt.line(
        '尾帧',
        MakerReceipt.firstText(v.text('workspace_last_frame_path'), v.text('last_frame_url')),
      ),
      saved.length === 0 && v.matches('status', 'succeeded') ? v.text('cdn_url') : '',
      id.length > 0 &&
        saved.length === 0 &&
        !v.matches('status', 'failed') &&
        !v.matches('status', 'succeeded') &&
        !v.matches('success', false)
        ? '至少等待 120 秒再查询  npm run maker -- video query --task-id ' + id
        : '',
    )
  }

  public static model(v: ReceiptFields): string {
    const delivery: ReceiptFields = v.object('local_delivery')
    const file: ReceiptFields = delivery.object('model')
    const id: string = MakerReceipt.firstText(v.text('asset_id'), delivery.text('asset_id'))
    const step: string = v.text('step_id')
    const previews: ReceiptFields = v.object('preview_assets')
    const views: Set<string> = new Set([...previews.keys(), ...v.object('preview').keys()])
    return MakerReceipt.lines(
      MakerReceipt.line('模型', id),
      MakerReceipt.task(v),
      MakerReceipt.line('步骤', v.text('step_id')),
      MakerReceipt.asset(file),
      ...[...views].map((view: string): string =>
        MakerReceipt.line(
          view,
          MakerReceipt.firstText(
            MakerReceipt.asset(previews.object(view)),
            v.object('preview').text(view),
          ),
        ),
      ),
      !v.has('options')
        ? ''
        : MakerOutput.makerText(
            v
              .json('options')
              .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
          ),
      step.length > 0 &&
        id.length > 0 &&
        !v.matches('status', 'succeeded') &&
        !v.matches('status', 'failed') &&
        !v.matches('success', false)
        ? (views.size > 0 ? '向用户展示全部预览，明确同意后再继续。\n' : '') +
            '继续  npm run maker -- model --action continue --asset-id ' +
            MakerReceipt.text(id) +
            ' --step-id ' +
            step
        : '',
      id.length > 0 &&
        step.length === 0 &&
        file.text('local_path').length === 0 &&
        !v.matches('status', 'failed')
        ? '查询  npm run maker -- model --action query --asset-id ' + MakerReceipt.text(id)
        : '',
    )
  }

  private static audioFiles(v: ReceiptFields): string {
    return MakerReceipt.lines(
      ...v
        .objects('audio_files')
        .map((item: ReceiptFields): string =>
          MakerReceipt.firstText(MakerReceipt.asset(item), item.text('audioUrl')),
        ),
      MakerReceipt.task(v),
    )
  }

  public static sound(v: ReceiptFields, input: ReceiptFields): string {
    return MakerReceipt.lines(
      MakerReceipt.audioFiles(v),
      MakerReceipt.line(
        '时长（秒）',
        MakerReceipt.firstText(v.text('duration_seconds'), input.text('duration_seconds')),
      ),
      input.matches('loop', true) ? '无缝循环' : '',
    )
  }

  public static dialogue(v: ReceiptFields, input: ReceiptFields): string {
    return MakerReceipt.lines(
      MakerReceipt.audioFiles(v),
      MakerReceipt.line(
        '角色',
        [
          ...new Set(
            input
              .objects('inputs')
              .map((item: ReceiptFields): string => item.text('character_name')),
          ),
        ].join('、'),
      ),
    )
  }

  public static audition(v: ReceiptFields, input: ReceiptFields): string {
    return MakerReceipt.lines(
      MakerReceipt.line('角色', input.text('character_name')),
      ...v
        .objects('candidates')
        .map((item: ReceiptFields, i: number): string =>
          MakerReceipt.lines(
            String(i + 1) +
              '. ' +
              MakerReceipt.firstText(
                item.text('name'),
                item.text('voiceName'),
                item.text('description'),
              ),
            MakerReceipt.firstText(item.text('audioUrl'), item.text('previewUrl')),
          ),
        ),
      MakerReceipt.line(
        '推荐编号',
        MakerReceipt.firstText(v.text('recommended_index'), v.text('recommendedIndex')),
      ),
      v.objects('candidates').length > 0
        ? '请用户试听全部候选并明确选择，再运行 npm run maker -- voice confirm。仅在明确接受推荐时省略 --index。'
        : '',
      MakerReceipt.task(v),
    )
  }

  public static voice(v: ReceiptFields, input: ReceiptFields): string {
    const mapping: ReceiptFields = v.object('mapping')
    return MakerReceipt.lines(
      MakerReceipt.line(
        '角色',
        MakerReceipt.firstText(mapping.text('characterName'), input.text('character_name')),
      ),
      MakerReceipt.line(
        '音色',
        MakerReceipt.firstText(mapping.text('voiceName'), mapping.text('voiceId')),
      ),
      MakerReceipt.line('服务', mapping.text('provider')),
      MakerReceipt.asset(v.object('referenceAudio')),
      v.text('mappingPersistenceError'),
    )
  }

  public static feedback(
    v: ReceiptFields,
    _input: ReceiptFields,
    advise: (result: ReceiptFields) => void,
  ): string {
    const summary: ReceiptFields = v.object('summary')
    advise(summary)
    const items: ReceiptFields[] = MakerReceipt.rows(
      summary
        .json('feedbacks')
        .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value) ??
        v
          .json('feedbacks')
          .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value) ??
        v.json('list').mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
    )
    return MakerReceipt.lines(
      ...items
        .map((item: ReceiptFields): string =>
          MakerReceipt.lines(
            MakerReceipt.line(
              '反馈',
              MakerReceipt.firstText(item.text('feedback_id'), item.text('moment_id')),
            ),
            MakerReceipt.firstText(
              item.text('content'),
              item.text('text'),
              item.text('message'),
              item.text('description'),
            ),
            MakerReceipt.line('玩家', item.text('user_id')),
            MakerReceipt.line('游戏局', item.text('game_session_id')),
            item.text('local_dir'),
            MakerReceipt.paths(
              item
                .json('local_log_paths')
                .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
            ),
            MakerReceipt.paths(
              item
                .json('local_screenshot_paths')
                .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
            ),
            MakerReceipt.paths(
              item
                .json('local_download_paths')
                .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
            ),
            MakerReceipt.paths(
              item
                .json('artifact_download_errors')
                .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
            ),
          ),
        )
        .map((s: string, i: number): string => (i > 0 ? '\n' + s : s)),
      v.has('local_path_hint')
        ? '仅使用已下载的本地附件。候选路径不代表文件已下载。'
        : MakerReceipt.line(
            '日志',
            MakerReceipt.firstText(v.text('save_dir'), summary.text('save_dir')),
          ),
      v.text('game_session_id'),
      items.length === 0 &&
        v.matches('success', true) &&
        v.text('save_dir').length === 0 &&
        summary.text('save_dir').length === 0
        ? '暂无反馈'
        : '',
    )
  }

  public static ads(
    v: ReceiptFields,
    _input: ReceiptFields,
    advise: (result: ReceiptFields) => void,
  ): string {
    const config: ReceiptFields =
      v.has('data') || v.has('config')
        ? MakerReceipt.record(
            v
              .json('data')
              .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value) ??
              v
                .json('config')
                .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
          )
        : v
    const ad: ReceiptFields = config.object('ad')
    advise(config)
    advise(ad)
    const settings: string[] = [...config.entries()]
      .filter(
        ([key]) =>
          ![
            'success',
            'message',
            'code',
            'request_id',
            'trace_id',
            'debug',
            'app_id',
            'ad',
            'warning',
            'warnings',
            'hint',
            'next_step',
            'next_action',
            'next_step_hint',
            'recoveryHint',
            'execution_state',
            'error',
            'error_code',
          ].includes(key),
      )
      .map(([key, value]) => MakerReceipt.line(key, MakerOutput.makerText(value)))
    return MakerReceipt.lines(
      MakerReceipt.line('广告状态', ad.text('status')),
      MakerReceipt.line('开通地址', ad.text('url')),
      ...[...ad.entries()]
        .filter(([key]) => !['status', 'url', 'warning', 'next_action'].includes(key))
        .map(([key, value]) => MakerReceipt.line(key, MakerOutput.makerText(value))),
      ...settings,
      ad.matches('status', 1)
        ? '接入前核对 .project/settings.json 中的 @runtime.ad，远端同步不会修改本地配置。'
        : ad.has('status')
          ? '等用户完成开通后再运行 npm run maker -- ads。'
          : '',
    )
  }

  public static whitelist(v: ReceiptFields, input: ReceiptFields): string {
    return MakerReceipt.lines(
      MakerReceipt.line(
        '测试用户',
        MakerReceipt.firstText(v.text('user_id'), input.text('user_id')),
      ),
      MakerReceipt.line('状态', v.text('status')),
    )
  }

  public static qrcode(v: ReceiptFields): string {
    return MakerReceipt.lines(
      MakerReceipt.line(
        '测试二维码',
        MakerReceipt.firstText(
          v.text('qrcode_url'),
          v.text('qr_code_url'),
          v.text('qrcode'),
          v.text('url'),
        ),
      ),
      MakerReceipt.line(
        '有效期',
        MakerReceipt.firstText(v.text('expires_at'), v.text('expire_time')),
      ),
      MakerReceipt.line('测试入口', v.text('test_url')),
    )
  }

  public static submission(
    v: ReceiptFields,
    _input: ReceiptFields,
    advise: (result: ReceiptFields) => void,
  ): string {
    const submit = v.object('submitResult')
    const failure = submit.object('failure')
    const remote = v.object('buildFailure')
    const result = v.text('resultText') ?? v.object('buildResult').text('resultText')
    if (failure.has('nextAction'))
      advise(MakerReceipt.record({ next_action: failure.text('nextAction') }))
    advise(remote)
    advise(MakerReceipt.record(result))
    const stages = new Map([
      ['remote_build', '远端构建完成。用 npm run maker -- logs watch 查看运行日志。'],
      [
        'submit_failed_before_build',
        submit.matches('status', 'failed_after_commit')
          ? '本地提交已保留，推送失败，远端构建未启动。'
          : '提交失败，远端构建未启动。',
      ],
      [
        'build_context_failed_before_remote',
        '远端构建未启动。用 npm run maker -- doctor 核对登录和项目绑定。',
      ],
      ['build_failed_after_submit', '产物已推送，远端构建失败。请先检查代码和资源诊断。'],
      ['remote_build_failed', '远端构建失败。请先检查代码和资源诊断。'],
      [
        'settings_invalid_before_build',
        '修复 .project/settings.json 的构建字段后重试，保留已有的 @runtime 配置。',
      ],
      ['project_invalid_before_build', '按下方诊断修复项目路径或配置后重试。'],
    ])
    return MakerReceipt.lines(
      stages.get(v.text('mode')) ?? '',
      MakerReceipt.line('提交', submit.text('commitHash')),
      MakerReceipt.line('分支', submit.text('branch')),
      MakerReceipt.line(
        '项目',
        MakerReceipt.firstText(v.text('makerUrl'), v.object('buildResult').text('makerUrl')),
      ),
      MakerReceipt.firstText(failure.text('stderr'), failure.text('message')),
      remote.text('message'),
      remote.text('message').includes('MCP error -32001')
        ? '请求超时。先用 npm run maker -- doctor 检查绑定并核对远端状态，避免重复提交。'
        : '',
      ...v
        .object('projectHealth')
        .objects('issues')
        .map((issue) => MakerReceipt.line(issue.text('path'), issue.text('message'))),
      MakerReceipt.line('.project/settings.json', v.object('settingsStatus').text('error')),
      ...v
        .object('settingsStatus')
        .texts('issues')
        .map((issue) => MakerReceipt.line('.project/settings.json', issue)),
      typeof result === 'string' && typeof MakerOutput.decode(result) === 'string'
        ? MakerReceipt.text(result)
        : MakerReceipt.text(MakerReceipt.record(result).text('message')),
    )
  }

  public static serviceReceipt(
    result: Values,
    input: Values,
    render: Render,
    renderText = (message: string) => message,
  ): ReceiptResult {
    const messages = new Set<string>()
    const hints = new Set<string>()
    const envelope: ReceiptFields = MakerReceipt.record(result)
    const request: ReceiptFields = MakerReceipt.record(input)
    let failed: boolean = envelope.matches('isError', true)
    function advise(value: ReceiptFields) {
      for (const hint of MakerReceipt.guidance(value).split('\n'))
        if (hint.length > 0) hints.add(MakerReceipt.plainMessage(renderText(hint)))
    }
    function add(value: unknown): void {
      if (typeof value === 'string') {
        const raw = value.startsWith('MCP error: ') ? value.slice(11) : value
        const decoded = MakerOutput.decode(raw)
        if (decoded !== raw) {
          add(decoded)
          return
        }
        if (raw.length > 0 && !raw.startsWith('data:'))
          messages.add(MakerReceipt.plainMessage(renderText(MakerOutput.makerText(raw))))
        return
      }
      if (Array.isArray(value)) {
        for (const row of value) add(row)
        return
      }
      const v = MakerReceipt.record(value)
      if (v.matches('isError', true) === true) failed = true
      advise(v)
      const message: z.util.JSONType = v
        .json('message')
        .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value)
      if (
        typeof message === 'string' &&
        message.length > 0 &&
        (Array.isArray(
          v
            .json('results')
            .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
        ) ||
          Array.isArray(
            v
              .json('content')
              .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
          ))
      )
        add(message)
      if (
        Array.isArray(
          v
            .json('results')
            .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
        )
      ) {
        add(
          v
            .json('results')
            .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
        )
        return
      }
      if (
        Array.isArray(
          v
            .json('content')
            .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
        )
      ) {
        for (const item of v.objects('content')) add(item.rawText('text'))
        if (v.has('structuredContent'))
          add(
            v
              .json('structuredContent')
              .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
          )
        return
      }
      const delivery: ReceiptFields = v.object('local_delivery')
      const files = [
        v,
        v.object('music'),
        delivery.object('model'),
        v.object('referenceAudio'),
        ...v.objects('audio_files'),
        ...[...v.object('preview_assets').valuesList()].map(MakerReceipt.record),
      ]
      const error =
        v.matches('success', false) ||
        v.matches('ok', false) ||
        (v.has('error') && v.text('error') !== '') ||
        v.matches('status', 'failed') ||
        delivery.matches('status', 'failed') ||
        files.some(
          (file) =>
            file.object('download').matches('success', false) ||
            file.text('localPersistenceError').length > 0,
        )
      if (error) failed = true
      const summary = render(v, request, advise)
      const diagnostic = failed ? MakerReceipt.problem(v) : v.text('message')
      const detail = MakerReceipt.lines(
        summary,
        MakerReceipt.plainMessage(renderText(diagnostic)),
        MakerReceipt.line('错误码', v.text('error_code')),
      )
      if (detail.length > 0) messages.add(detail)
    }
    advise(envelope)
    if (envelope.has('message'))
      add(
        envelope
          .json('message')
          .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
      )
    for (const block of envelope.objects('content')) add(block.rawText('text'))
    if (envelope.has('structuredContent'))
      add(
        envelope
          .json('structuredContent')
          .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value),
      )
    const shown = new Set([...messages].flatMap((m) => m.split('\n')))
    return {
      ok: !failed,
      summary: MakerReceipt.firstText(
        MakerReceipt.lines(
          ...messages,
          ...[...hints].filter((hint: string): boolean => !shown.has(hint)),
        ),
        failed ? 'Maker 操作失败' : '操作完成',
      ),
    }
  }

  public static apps(v: unknown): string {
    return MakerReceipt.firstText(
      MakerReceipt.lines(
        ...MakerReceipt.rows(v).map(
          (item: ReceiptFields): string => item.text('name') + '  ' + item.text('id'),
        ),
      ),
      '没有可绑定的项目',
    )
  }

  public static characters(value: unknown): string {
    const v = MakerReceipt.record(value)
    return MakerReceipt.lines(
      MakerReceipt.line('音色路由', v.text('primaryRoute')),
      ...v
        .objects('characters')
        .map((c) =>
          MakerReceipt.lines(
            c.text('name') + '  ' + c.text('id'),
            MakerReceipt.line('别名', c.texts('aliases').join('、')),
            ...c.objects('lines').map((l) => l.text('text')),
          ),
        ),
      MakerReceipt.paths(v.texts('legacyNames')),
      v.matches('status', 'not_found') ? '未找到角色' : '',
      v.matches('status', 'ambiguous') ? '存在同名角色，请按角色 ID 查询。' : '',
      MakerReceipt.guidance(v),
    )
  }

  public static cloudLog(value: unknown): string {
    const v = MakerReceipt.record(value)
    const data = v.object('data')
    switch (v.text('step')) {
      case 'logs_watch_start':
        return MakerReceipt.line('云端日志', data.text('runtime_log'))
      case 'logs_poll':
        const written: z.util.JSONType = data
          .json('written_logs')
          .mapOr(null, (value: NonNullable<z.util.JSONType>): z.util.JSONType => value)
        return typeof written === 'number' && written > 0
          ? '新增 ' + data.text('written_logs') + ' 条日志'
          : ''
      case 'logs_poll_error':
        return '拉取失败，正在重试  ' + data.text('error')
      case 'logs_watch_stop':
        return '已停止，共写入 ' + data.text('writtenLogs') + ' 条日志'
      default:
        return ''
    }
  }

  public static runtime(action: string, value: Values): string {
    const v: ReceiptFields = MakerReceipt.record(value)
    const state: ReceiptFields = v.object('installation')
    const logs = v.objects('logs').map((row) => row.text('text'))
    const errors = v.texts('errors')
    const status = MakerReceipt.lines(
      MakerReceipt.line(
        '引擎',
        MakerReceipt.firstText(v.text('install_state'), state.text('install_state')),
      ),
      MakerReceipt.line(
        '版本',
        MakerReceipt.firstText(v.text('runtime_version'), v.text('version'), state.text('version')),
      ),
      MakerReceipt.line('会话', v.text('state')),
      MakerReceipt.line('目标', v.text('target')),
      MakerReceipt.line('Web 引擎', v.object('web_runtime').text('install_state')),
      MakerReceipt.line('预览', MakerReceipt.firstText(v.text('url'), v.text('preview_url'))),
    )
    const notices = new Map([
      ['install', '引擎已安装'],
      ['update', '引擎已更新'],
      ['start', '试玩已启动'],
      ['stop', '试玩已停止'],
      ['refresh', '试玩已刷新'],
    ])
    return MakerReceipt.firstText(
      MakerReceipt.lines(
        v.matches('ok', true) ? (notices.get(action) ?? '') : '',
        status,
        ...logs,
        ...errors,
        v.text('error'),
        v.text('message'),
        MakerReceipt.guidance(v),
      ),
      action === 'logs' ? '暂无日志' : v.matches('ok', true) ? '操作完成' : '运行失败',
    )
  }
}
