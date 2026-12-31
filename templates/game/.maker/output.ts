/**
 * 只解码完整 JSON 值。普通日志、Windows 路径和无法解析的片段保持原文。
 * @need implementation: impl-maker-workspace-commands
 */
export function decode(text: string): unknown {
  const value = text.trim()
  if (!['{', '[', '"'].includes(value.charAt(0))) return text
  try {
    return JSON.parse(value)
  } catch {
    return text
  }
}

function message(text: string): string {
  const value = decode(text)
  if (value !== text) return makerText(value)
  // 构建回执和代理错误会在 JSON 前附加阶段名，诊断中也可能连续出现多条消息。
  const start = text.indexOf(': ')
  if (start >= 0) {
    const body = text.slice(start + 2)
    const decoded = decode(body)
    if (decoded !== body) return text.slice(0, start + 2) + makerText(decoded)
  }
  if (text.includes('\n')) return text.split('\n').map(message).join('\n')
  const object = text.indexOf('{')
  if (object > 0) {
    const body = text.slice(object)
    const decoded = decode(body)
    if (decoded !== body) return text.slice(0, object) + makerText(decoded)
  }
  return text
}

function indent(text: string): string {
  return text.replaceAll('\n', '\n  ')
}

/**
 * @need implementation: impl-cli-error-stack
 */
export function errorText(value: unknown): string {
  if (!(value instanceof Error)) return makerText(String(value))
  const chunks: string[] = []
  const seen: Set<Error> = new Set()
  let current: unknown = value
  while (current instanceof Error && !seen.has(current)) {
    seen.add(current)
    chunks.push(current.stack ?? current.name + ': ' + current.message)
    current = current.cause
  }
  if (current !== undefined && !(current instanceof Error))
    chunks.push('Caused by: ' + String(current))
  return chunks.join('\n')
}

export function makerText(value: unknown): string {
  if (typeof value === 'string') return message(value)
  if (value === null) return '无'
  if (typeof value !== 'object') return String(value)
  if (Array.isArray(value))
    return value.length ? value.map((item) => '- ' + indent(makerText(item))).join('\n') : '无'
  if (
    'content' in value &&
    Array.isArray(value.content) &&
    value.content.every((item) => typeof item?.type === 'string' || typeof item?.text === 'string')
  ) {
    const blocks = value.content
      .map((item) => (typeof item.text === 'string' ? makerText(item.text) : makerText(item)))
      .filter(Boolean)
    if ('structuredContent' in value) {
      const data = value.structuredContent
      // 多条素材回执在 results 中重复收录，逐项去重。
      const items =
        data &&
        typeof data === 'object' &&
        'results' in data &&
        Array.isArray(data.results) &&
        Object.keys(data).length === 1
          ? data.results
          : [data]
      for (const text of items.map(makerText)) if (!blocks.includes(text)) blocks.push(text)
    }
    if (blocks.length) return blocks.join('\n')
    return 'isError' in value && value.isError ? 'Maker 操作失败' : '操作完成'
  }
  const rows = Object.entries(value).filter(([, item]) => item !== undefined)
  return (
    rows
      .map(([key, item]) => {
        const text = makerText(item)
        return (
          key +
          (text.includes('\n') || (item && typeof item === 'object' && text !== '无')
            ? '\n  ' + indent(text)
            : ': ' + text)
        )
      })
      .join('\n') || '无'
  )
}
