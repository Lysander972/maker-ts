import { relative, isAbsolute } from 'node:path'
import { decode, makerText } from './output.ts'
import type { Values } from './options.ts'

/**
 * 只在响应边界解开 MCP 文本。下游按命令读取有用字段，保留原始对象供工作台使用。
 * @need implementation: impl-maker-workspace-commands
 */
export type Render = (value: Values, input: Values, advise: (result: Values) => void) => string
export function qrMessage(message: string) {
  if (message.includes('Maker QR orientation is not configured'))
    return '请用户选择竖屏 portrait 或横屏 landscape，再用 maker-ts maker qrcode --orientation <方向> 重试。'
  if (message.includes('Maker QR project publishing configuration is not ready'))
    return '请在 config/project.ts 补齐 taptap_publish 发布资料后重试。'
  // 将二维码图片转为终端链接，保留同一条消息中的扫码说明和有效期。
  return message
    .split('\n')
    .map((row) => {
      const image = row.indexOf('![')
      if (image < 0) return row
      const start = row.indexOf('](https://', image)
      const end = row.indexOf(')', start)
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

function plainMessage(message: string) {
  if (message.startsWith('Maker project structure')) {
    const issues = message
      .split('\n')
      .filter(
        (s) => s.includes('[error]') || s.includes('[warning]') || s.startsWith('- next_action:'),
      )
    if (issues.length)
      return issues
        .map((s) =>
          s
            .trim()
            .replace('- next_action: ', '')
            .replaceAll('.project/', 'config/')
            .replaceAll('.json', '.ts'),
        )
        .join('\n')
  }
  if (message.startsWith('Maker project initialization')) {
    if (message.includes('missing_taptap_identity'))
      return '缺少 TapTap 应用身份。先运行一次 maker-ts maker qrcode，再运行 maker-ts maker ads。'
    const error = message.split('\n').find((s) => s.startsWith('- error: '))
    return lines(
      error?.slice(9) || '',
      '检查 config/project.ts 后重新运行 maker-ts build，再查询广告状态。',
    )
  }
  if (message.includes('was not sent because the upstream MCP connection is unavailable.'))
    return guidance({ execution_state: 'not_executed' })
  if (message.includes('may have completed before the upstream MCP response was interrupted.'))
    return guidance({ execution_state: 'unknown' })
  return message.replaceAll('confirmed_screen_orientation', '--orientation')
}

function record(value: unknown): Values {
  if (typeof value === 'string') {
    const parsed = decode(value)
    if (parsed !== value) return record(parsed)
  }
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as Values) : {}
}
function rows(value: unknown): Values[] {
  return Array.isArray(value) ? value.map(record) : []
}
function text(value: unknown): string {
  if (typeof value === 'string') return value.startsWith('data:') ? '' : makerText(value)
  return typeof value === 'number' ? String(value) : ''
}
function line(label: string, value: unknown): string {
  const v = text(value)
  return v ? label + '  ' + v : ''
}
function lines(...parts: string[]): string {
  return [...new Set(parts.filter(Boolean))].join('\n')
}
function rowsOfText(value: unknown): string[] {
  return Array.isArray(value) ? value.map(text) : []
}
function paths(value: unknown): string {
  return Array.isArray(value)
    ? lines(
        ...value.map((v) => {
          const path = text(v)
          if (!isAbsolute(path)) return path
          const local = relative(process.cwd(), path)
          return local.startsWith('..') || isAbsolute(local) ? path : local.replaceAll('\\', '/')
        }),
      )
    : ''
}
function problem(value: Values): string {
  return lines(
    text(value.error),
    text(record(value.error).message),
    text(value.localPersistenceError),
    text(value.registryError),
    text(record(value.download).error),
    text(value.reason),
    text(value.message),
  )
}

// 官方短提示按原文保留。对锁定版本中的长提示保留操作条件，换成工作区命令。
function guidance(v: Values): string {
  const recovery = text(v.recoveryHint)
  const hint = text(v.next_step_hint)
  return lines(
    text(v.warning),
    ...rowsOfText(v.warnings),
    text(v.hint),
    text(v.next_action),
    text(v.next_step),
    hint.startsWith('Call text_to_dialogue with character_name and text.')
      ? '用 maker-ts maker dialogue --line "角色:台词" 合成对白，已确认的音色会自动复用。'
      : hint,
    recovery.startsWith('本轮实测单图超过约 3 MB')
      ? '先核对原任务、结果和用量。重试可用可访问的 HTTP(S) 地址，或保持尺寸、像素和透明度的无损副本，建议每张不超过 2.5 MB。留意多图编码后的总大小。'
      : recovery,
    v.execution_state === 'unknown'
      ? '执行结果未知。不会自动重试。先核对远端结果、任务状态和用量，再决定是否重试。'
      : '',
    v.execution_state === 'not_executed' ? '请求未发出。连接恢复后可手动重试。' : '',
  )
}
function asset(value: Values): string {
  return lines(
    text(value.localPath),
    text(value.local_path),
    text(value.localPersistenceError),
    text(record(value.download).error),
  )
}
function task(value: Values): string {
  return lines(
    line('任务', value.task_id || value.taskId),
    line('状态', value.status),
    line('进度', value.progress),
    line('预计积分', value.estimated_cost),
    line('消耗积分', value.cost),
  )
}
export const image: Render = (v) =>
  lines(asset(v), task(v), line('尺寸', v.target_size), v.localPath ? '' : text(v.previewUrl))
export const music: Render = (v) => {
  const song = record(v.music)
  return lines(
    text(song.title),
    asset(song),
    task(v),
    line('时长（秒）', song.duration),
    song.localPath ? '' : text(song.audioUrl),
  )
}
export const video: Render = (v, input) => {
  const id = text(v.task_id) || (v.status ? text(input.task_id) : '')
  const saved = text(v.workspace_video_path) || asset(v)
  return lines(
    task(v),
    saved,
    paths(v.files),
    text(record(v.output).message),
    line('尾帧', v.workspace_last_frame_path || v.last_frame_url),
    !saved && v.status === 'succeeded' ? text(v.cdn_url) : '',
    id && !saved && v.status !== 'failed' && v.status !== 'succeeded' && v.success !== false
      ? '至少等待 120 秒再查询  maker-ts maker video query --task-id ' + id
      : '',
  )
}
export const model: Render = (v) => {
  const delivery = record(v.local_delivery)
  const file = record(delivery.model)
  const id = v.asset_id || delivery.asset_id
  const previews = record(v.preview_assets)
  const views = new Set([...Object.keys(previews), ...Object.keys(record(v.preview))])
  return lines(
    line('模型', id),
    task(v),
    line('步骤', v.step_id),
    asset(file),
    ...[...views].map((view) =>
      line(view, asset(record(previews[view])) || record(v.preview)[view]),
    ),
    v.options ? makerText(v.options) : '',
    v.step_id && id && v.status !== 'succeeded' && v.status !== 'failed' && v.success !== false
      ? (views.size ? '向用户展示全部预览，明确同意后再继续。\n' : '') +
          '继续  maker-ts maker model --action continue --asset-id ' +
          text(id) +
          ' --step-id ' +
          text(v.step_id)
      : '',
    id && !v.step_id && !file.local_path && v.status !== 'failed'
      ? '查询  maker-ts maker model --action query --asset-id ' + text(id)
      : '',
  )
}
function audioFiles(v: Values): string {
  return lines(...rows(v.audio_files).map((item) => asset(item) || text(item.audioUrl)), task(v))
}
export const sound: Render = (v, input) =>
  lines(
    audioFiles(v),
    line('时长（秒）', v.duration_seconds || input.duration_seconds),
    input.loop ? '无缝循环' : '',
  )
export const dialogue: Render = (v, input) =>
  lines(
    audioFiles(v),
    line(
      '角色',
      [...new Set(rows(input.inputs).map((item) => text(item.character_name)))].join('、'),
    ),
  )
export const audition: Render = (v, input) =>
  lines(
    line('角色', input.character_name),
    ...rows(v.candidates).map((item, i) =>
      lines(
        String(i + 1) + '. ' + text(item.name || item.voiceName || item.description),
        text(item.audioUrl || item.previewUrl),
      ),
    ),
    line('推荐编号', v.recommended_index || v.recommendedIndex),
    rows(v.candidates).length
      ? '请用户试听全部候选并明确选择，再运行 maker-ts maker voice confirm。仅在明确接受推荐时省略 --index。'
      : '',
    task(v),
  )
export const voice: Render = (v, input) => {
  const mapping = record(v.mapping)
  return lines(
    line('角色', mapping.characterName || input.character_name),
    line('音色', mapping.voiceName || mapping.voiceId),
    line('服务', mapping.provider),
    asset(record(v.referenceAudio)),
    text(v.mappingPersistenceError),
  )
}
export const feedback: Render = (v, _input, advise) => {
  const summary = record(v.summary)
  advise(summary)
  const items = rows(summary.feedbacks || v.feedbacks || v.list)
  return lines(
    ...items
      .map((item) =>
        lines(
          line('反馈', item.feedback_id || item.moment_id),
          text(item.content || item.text || item.message || item.description),
          line('玩家', item.user_id),
          line('游戏局', item.game_session_id),
          text(item.local_dir),
          paths(item.local_log_paths),
          paths(item.local_screenshot_paths),
          paths(item.local_download_paths),
          paths(item.artifact_download_errors),
        ),
      )
      .map((s, i) => (i ? '\n' + s : s)),
    v.local_path_hint
      ? '仅使用已下载的本地附件。候选路径不代表文件已下载。'
      : line('日志', v.save_dir || summary.save_dir),
    text(v.game_session_id),
    !items.length && v.success && !v.save_dir && !summary.save_dir ? '暂无反馈' : '',
  )
}
export const ads: Render = (v, _input, advise) => {
  const config = record(v.data || v.config || v)
  const ad = record(config.ad)
  advise(config)
  advise(ad)
  const settings = Object.entries(config)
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
    .map(([key, value]) => line(key, makerText(value)))
  return lines(
    line('广告状态', ad.status),
    line('开通地址', ad.url),
    ...Object.entries(ad)
      .filter(([key]) => !['status', 'url', 'warning', 'next_action'].includes(key))
      .map(([key, value]) => line(key, makerText(value))),
    ...settings,
    ad.status === 1
      ? '接入前核对 config/settings.ts 中的 @runtime.ad，远端同步不会修改本地配置。'
      : ad.status !== undefined
        ? '等用户完成开通后再运行 maker-ts maker ads。'
        : '',
  )
}
export const whitelist: Render = (v, input) =>
  lines(line('测试用户', v.user_id || input.user_id), line('状态', v.status))
export const qrcode: Render = (v) =>
  lines(
    line('测试二维码', v.qrcode_url || v.qr_code_url || v.qrcode || v.url),
    line('有效期', v.expires_at || v.expire_time),
    line('测试入口', v.test_url),
  )
export const submission: Render = (v, _input, advise) => {
  const submit = record(v.submitResult)
  const failure = record(submit.failure)
  const remote = record(v.buildFailure)
  const result = v.resultText || record(v.buildResult).resultText
  advise({ next_action: failure.nextAction })
  advise(remote)
  advise(record(result))
  const stages = new Map([
    ['remote_build', '远端构建完成。用 maker-ts maker logs watch 查看运行日志。'],
    [
      'submit_failed_before_build',
      submit.status === 'failed_after_commit'
        ? '本地提交已保留，推送失败，远端构建未启动。'
        : '提交失败，远端构建未启动。',
    ],
    [
      'build_context_failed_before_remote',
      '远端构建未启动。用 maker-ts maker doctor 核对登录和项目绑定。',
    ],
    ['build_failed_after_submit', '产物已推送，远端构建失败。请先检查代码和资源诊断。'],
    ['remote_build_failed', '远端构建失败。请先检查代码和资源诊断。'],
    [
      'settings_invalid_before_build',
      '修复 config/settings.ts 的构建字段后重试，保留已有的 @runtime 配置。',
    ],
    ['project_invalid_before_build', '按下方诊断修复项目路径或配置后重试。'],
  ])
  return lines(
    stages.get(text(v.mode)) || '',
    line('提交', submit.commitHash),
    line('分支', submit.branch),
    line('项目', v.makerUrl || record(v.buildResult).makerUrl),
    text(failure.stderr || failure.message),
    text(remote.message),
    text(remote.message).includes('MCP error -32001')
      ? '请求超时。先用 maker-ts maker doctor 检查绑定并核对远端状态，避免重复提交。'
      : '',
    ...rows(record(v.projectHealth).issues).map((issue) =>
      line(text(issue.path).replace('.project/', 'config/').replace('.json', '.ts'), issue.message),
    ),
    line('config/settings.ts', record(v.settingsStatus).error),
    ...rowsOfText(record(v.settingsStatus).issues).map((issue) =>
      line('config/settings.ts', issue),
    ),
    typeof result === 'string' && typeof decode(result) === 'string'
      ? text(result)
      : text(record(result).message),
  )
}
export function serviceReceipt(
  result: Values,
  input: Values,
  render: Render,
  renderText = (message: string) => message,
) {
  const messages = new Set<string>()
  const hints = new Set<string>()
  let failed = !!result.isError
  function advise(value: Values) {
    for (const hint of guidance(value).split('\n'))
      if (hint) hints.add(plainMessage(renderText(hint)))
  }
  function add(value: unknown): void {
    if (typeof value === 'string') {
      const raw = value.startsWith('MCP error: ') ? value.slice(11) : value
      const decoded = decode(raw)
      if (decoded !== raw) {
        add(decoded)
        return
      }
      if (raw && !raw.startsWith('data:')) messages.add(plainMessage(renderText(makerText(raw))))
      return
    }
    if (Array.isArray(value)) {
      for (const row of value) add(row)
      return
    }
    const v = record(value)
    if (v.isError) failed = true
    advise(v)
    if (v.message && (Array.isArray(v.results) || Array.isArray(v.content))) add(v.message)
    if (Array.isArray(v.results)) {
      add(v.results)
      return
    }
    if (Array.isArray(v.content)) {
      for (const item of rows(v.content)) add(item.text)
      if (v.structuredContent !== undefined) add(v.structuredContent)
      return
    }
    const delivery = record(v.local_delivery)
    const files = [
      v,
      record(v.music),
      record(delivery.model),
      record(v.referenceAudio),
      ...rows(v.audio_files),
      ...Object.values(record(v.preview_assets)).map(record),
    ]
    const error =
      v.success === false ||
      v.ok === false ||
      !!v.error ||
      v.status === 'failed' ||
      delivery.status === 'failed' ||
      files.some((file) => record(file.download).success === false || file.localPersistenceError)
    if (error) failed = true
    const summary = render(v, input, advise)
    const diagnostic = failed ? problem(v) : text(v.message)
    const detail = lines(
      summary,
      plainMessage(renderText(diagnostic)),
      line('错误码', v.error_code),
    )
    if (detail) messages.add(detail)
  }
  advise(result)
  if (result.message) add(result.message)
  for (const block of rows(result.content)) add(block.text)
  if (result.structuredContent !== undefined) add(result.structuredContent)
  const shown = new Set([...messages].flatMap((m) => m.split('\n')))
  return {
    ok: !failed,
    summary:
      lines(...messages, ...[...hints].filter((hint) => !shown.has(hint))) ||
      (failed ? 'Maker 操作失败' : '操作完成'),
  }
}

export function apps(v: unknown): string {
  return (
    lines(...rows(v).map((item) => text(item.name) + '  ' + text(item.id))) || '没有可绑定的项目'
  )
}
export function characters(value: unknown): string {
  const v = record(value)
  return lines(
    line('音色路由', v.primaryRoute),
    ...rows(v.characters).map((c) =>
      lines(
        text(c.name) + '  ' + text(c.id),
        line('别名', Array.isArray(c.aliases) ? c.aliases.join('、') : ''),
        ...rows(c.lines).map((l) => text(l.text)),
      ),
    ),
    paths(v.legacyNames),
    v.status === 'not_found' ? '未找到角色' : '',
    v.status === 'ambiguous' ? '存在同名角色，请按角色 ID 查询。' : '',
    guidance(v),
  )
}
export function cloudLog(value: unknown): string {
  const v = record(value)
  const data = record(v.data)
  switch (v.step) {
    case 'logs_watch_start':
      return line('云端日志', data.runtime_log)
    case 'logs_poll':
      return data.written_logs ? '新增 ' + text(data.written_logs) + ' 条日志' : ''
    case 'logs_poll_error':
      return '拉取失败，正在重试  ' + text(data.error)
    case 'logs_watch_stop':
      return '已停止，共写入 ' + text(data.writtenLogs) + ' 条日志'
    default:
      return ''
  }
}
export function runtime(action: string, value: Values): string {
  const state = record(value.installation)
  const logs = rows(value.logs).map((row) => text(row.text))
  const errors = Array.isArray(value.errors) ? value.errors.map(text) : []
  const status = lines(
    line('引擎', value.install_state || state.install_state),
    line('版本', value.runtime_version || value.version || state.version),
    line('会话', value.state),
    line('目标', value.target),
    line('Web 引擎', record(value.web_runtime).install_state),
    line('预览', value.url || value.preview_url),
  )
  const notices = new Map([
    ['install', '引擎已安装'],
    ['update', '引擎已更新'],
    ['start', '试玩已启动'],
    ['stop', '试玩已停止'],
    ['refresh', '试玩已刷新'],
  ])
  return (
    lines(
      value.ok ? notices.get(action) || '' : '',
      status,
      ...logs,
      ...errors,
      text(value.error),
      text(value.message),
      guidance(value),
    ) || (action === 'logs' ? '暂无日志' : value.ok ? '操作完成' : '运行失败')
  )
}
