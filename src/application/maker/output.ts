import { Dict, Option } from 'static-oop-for-aot'
import { z } from 'zod'

interface MakerContentReceipt {
  readonly content: readonly z.util.JSONType[]
}

interface MakerStructuredReceipt {
  readonly structuredContent: z.util.JSONType
}

interface MakerErrorReceipt {
  readonly isError: boolean
}

interface MakerTextBlock {
  readonly text: string
}

interface MakerTypedBlock {
  readonly type: string
}

interface MakerResults {
  readonly results: readonly z.util.JSONType[]
}

/**
 * 只解码完整 JSON 值。普通日志、Windows 路径和无法解析的片段保持原文。
 * @need implementation: impl-maker-workspace-commands
 * @need implementation: impl-cli-error-stack
 */
export class MakerOutput {
  private constructor() {}

  private static readonly json: z.ZodType<z.util.JSONType> = z.json()
  private static readonly contentReceipt: z.ZodType<MakerContentReceipt> = z.object({
    content: z.array(z.json()),
  })
  private static readonly structuredReceipt: z.ZodType<MakerStructuredReceipt> = z.object({
    structuredContent: z.json(),
  })
  private static readonly errorReceipt: z.ZodType<MakerErrorReceipt> = z.object({
    isError: z.boolean(),
  })
  private static readonly textBlock: z.ZodType<MakerTextBlock> = z.object({
    text: z.string(),
  })
  private static readonly typedBlock: z.ZodType<MakerTypedBlock> = z.object({
    type: z.string(),
  })
  private static readonly results: z.ZodType<MakerResults> = z.object({
    results: z.array(z.json()),
  })
  private static readonly fields: z.ZodType<readonly (readonly [string, z.util.JSONType])[]> = z
    .record(z.string(), z.json())
    .transform(Dict.entries)

  /**
   * @external-input-exempt Maker 回执文本在解码边界进入。
   */
  public static decode(text: string): z.util.JSONType {
    const value: string = text.trim()
    if (!['{', '[', '"'].includes(value.charAt(0))) return text
    try {
      return MakerOutput.json.parse(JSON.parse(value))
    } catch (error: unknown) {
      if (error instanceof SyntaxError) return text
      else if (error instanceof z.ZodError) return text
      else throw error
    }
  }

  /**
   * @external-input-exempt 捕获错误与 cause 来自进程边界。
   */
  public static errorText(value: unknown): string {
    if (!(value instanceof Error)) return MakerOutput.makerText(String(value))
    const chunks: string[] = []
    const seen: Set<Error> = new Set()
    let current: Error = value
    while (!seen.has(current)) {
      seen.add(current)
      chunks.push(MakerOutput.errorFrame(current))
      if (!(current.cause instanceof Error)) {
        const cause: Option<unknown> = Option.fromUndefined(current.cause)
        if (cause.isSome()) chunks.push('Caused by: ' + String(cause.get()))
        break
      }
      current = current.cause
    }
    return chunks.join('\n')
  }

  /**
   * @external-input-exempt Maker 回执对象在渲染边界进入。
   */
  public static makerText(value: unknown): string {
    if (typeof value === 'string') return MakerOutput.message(value)
    if (value === null) return '无'
    if (typeof value !== 'object') return z.coerce.string().parse(value)
    if (Array.isArray(value)) return MakerOutput.listText(value)
    const receipt: z.ZodSafeParseResult<MakerContentReceipt> =
      MakerOutput.contentReceipt.safeParse(value)
    if (receipt.success && MakerOutput.contentBlocks(receipt.data.content))
      return MakerOutput.receiptText(value, receipt.data.content)
    return MakerOutput.objectText(value)
  }

  public static indent(text: string): string {
    return text.replaceAll('\n', '\n  ')
  }

  private static message(text: string): string {
    const value: z.util.JSONType = MakerOutput.decode(text)
    if (value !== text) return MakerOutput.makerText(value)
    const start: number = text.indexOf(': ')
    if (start >= 0) {
      const body: string = text.slice(start + 2)
      const decoded: z.util.JSONType = MakerOutput.decode(body)
      if (decoded !== body) return text.slice(0, start + 2) + MakerOutput.makerText(decoded)
    }
    if (text.includes('\n'))
      return text
        .split('\n')
        .map((line: string): string => MakerOutput.message(line))
        .join('\n')
    const object: number = text.indexOf('{')
    if (object > 0) {
      const body: string = text.slice(object)
      const decoded: z.util.JSONType = MakerOutput.decode(body)
      if (decoded !== body) return text.slice(0, object) + MakerOutput.makerText(decoded)
    }
    return text
  }

  /**
   * @fallback 异常不带堆栈时，用名称和消息保留错误类型及原因。
   */
  private static errorFrame(error: Error): string {
    const stack: string = Option.fromUndefined(error.stack).getOr(error.name + ': ' + error.message)
    const decoded: string = MakerOutput.makerText(error.message)
    const prefix: string = error.name + ': ' + error.message
    if (decoded !== error.message && stack.startsWith(prefix))
      return error.name + ': ' + decoded + stack.slice(prefix.length)
    return stack
  }

  private static listText(value: readonly z.util.JSONType[]): string {
    if (value.length === 0) return '无'
    return value
      .map(
        (item: z.util.JSONType): string => '- ' + MakerOutput.indent(MakerOutput.makerText(item)),
      )
      .join('\n')
  }

  private static contentBlocks(content: readonly z.util.JSONType[]): boolean {
    return content.every((item: z.util.JSONType): boolean => {
      if (MakerOutput.textBlock.safeParse(item).success) return true
      return MakerOutput.typedBlock.safeParse(item).success
    })
  }

  private static receiptText(value: object, content: readonly z.util.JSONType[]): string {
    const blocks: string[] = content
      .map((item: z.util.JSONType): string => {
        const text: z.ZodSafeParseResult<MakerTextBlock> = MakerOutput.textBlock.safeParse(item)
        if (text.success) return MakerOutput.makerText(text.data.text)
        return MakerOutput.makerText(item)
      })
      .filter((text: string): boolean => text.length > 0)
    const structured: z.ZodSafeParseResult<MakerStructuredReceipt> =
      MakerOutput.structuredReceipt.safeParse(value)
    if (structured.success)
      blocks.push(...MakerOutput.structuredText(blocks, structured.data.structuredContent))
    if (blocks.length > 0) return blocks.join('\n')
    const failed: z.ZodSafeParseResult<MakerErrorReceipt> =
      MakerOutput.errorReceipt.safeParse(value)
    if (failed.success && failed.data.isError) return 'Maker 操作失败'
    return '操作完成'
  }

  private static structuredText(blocks: readonly string[], data: z.util.JSONType): string[] {
    const extra: Set<string> = new Set()
    const items: readonly z.util.JSONType[] = MakerOutput.structuredItems(data)
    for (const item of items) {
      const text: string = MakerOutput.makerText(item)
      if (!blocks.includes(text)) extra.add(text)
    }
    return [...extra]
  }

  private static structuredItems(data: z.util.JSONType): readonly z.util.JSONType[] {
    const results: z.ZodSafeParseResult<MakerResults> = MakerOutput.results.safeParse(data)
    if (!results.success) return [data]
    const fields: z.ZodSafeParseResult<readonly (readonly [string, z.util.JSONType])[]> =
      MakerOutput.fields.safeParse(data)
    if (fields.success && fields.data.length === 1) return results.data.results
    return [data]
  }

  private static objectText(value: object): string {
    const fields: z.ZodSafeParseResult<readonly (readonly [string, z.util.JSONType])[]> =
      MakerOutput.fields.safeParse(value)
    if (!fields.success) return z.coerce.string().parse(value)
    const rows: string[] = []
    for (const entry of fields.data) {
      const item: Option<z.util.JSONType> = Option.fromNullable(entry[1])
      if (item.isNone()) continue
      const text: string = MakerOutput.makerText(item.get())
      const nested: boolean =
        text.includes('\n') || (typeof item.get() === 'object' && text !== '无')
      rows.push(entry[0] + (nested ? '\n  ' + MakerOutput.indent(text) : ': ' + text))
    }
    if (rows.length === 0) return '无'
    return rows.join('\n')
  }
}
