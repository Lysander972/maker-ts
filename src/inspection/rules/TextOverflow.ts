import { Option, Predicate } from 'effect'
import ts from 'typescript'

interface LineMetrics {
  readonly width: number
  readonly rows: number
  readonly widest: number
}

export interface TextOverflowFinding {
  readonly site: ts.Node
  readonly message: string
  readonly rule: string
}

/**
 * @need implementation: impl-text-overflow-lint
 */
class LayoutBox {
  private readonly values: Map<string, ts.Expression> = new Map()
  public readonly sites: Map<string, ts.JsxAttribute> = new Map()
  public readonly kind: string
  public readonly sizes: Map<string, number> = new Map()
  public constructor(
    private readonly tag: ts.JsxOpeningLikeElement,
    parent: ReadonlyMap<string, number>,
  ) {
    this.kind = tag.tagName.getText()
    this.readAttributes(tag)
    this.dimensions(parent)
  }
  private readAttributes(tag: ts.JsxOpeningLikeElement): void {
    for (const attr of tag.attributes.properties) {
      if (!ts.isJsxAttribute(attr)) continue
      const key: string = attr.name.getText()
      this.sites.set(key, attr)
      const init: Option.Option<ts.JsxAttributeValue> = Option.fromUndefinedOr(attr.initializer)
      if (Option.isNone(init)) continue
      if (ts.isStringLiteral(init.value)) this.values.set(key, init.value)
      if (ts.isJsxExpression(init.value) && Predicate.isNotUndefined(init.value.expression))
        this.values.set(key, init.value.expression)
    }
  }
  private dimensions(parent: ReadonlyMap<string, number>): void {
    for (const key of ['width', 'height']) {
      const value: Option.Option<number> = this.numeric(key)
      if (Option.isSome(value)) this.sizes.set(key, value.value)
      const ratio: string = this.text(key)
      const base: Option.Option<number> = Option.fromUndefinedOr(parent.get(key))
      if (ratio.endsWith('%') && Option.isSome(base))
        this.sizes.set(key, (base.value * Number(ratio.slice(0, -1))) / 100)
    }
  }
  public issue(key: string, message: string, rule: string = 'MK060'): TextOverflowFinding {
    const site: Option.Option<ts.JsxAttribute> = Option.fromUndefinedOr(this.sites.get(key))
    return { site: Option.isSome(site) ? site.value : this.tag.tagName, rule, message }
  }
  public text(key: string): string {
    const val: Option.Option<ts.Expression> = Option.fromUndefinedOr(this.values.get(key))
    return Option.isSome(val) && ts.isStringLiteralLike(val.value) ? val.value.text : ''
  }
  public numeric(key: string, index: number = 0): Option.Option<number> {
    const val: Option.Option<ts.Expression> = Option.fromUndefinedOr(this.values.get(key))
    if (Option.isNone(val)) return Option.none()
    let item: ts.Expression = val.value
    if (ts.isArrayLiteralExpression(item)) {
      const edge: Option.Option<ts.Expression> = Option.fromUndefinedOr(
        item.elements[index % item.elements.length],
      )
      if (Option.isNone(edge)) return Option.none()
      item = edge.value
    }
    if (ts.isNumericLiteral(item)) return Option.some(Number(item.text))
    if (
      ts.isPrefixUnaryExpression(item) &&
      item.operator === ts.SyntaxKind.MinusToken &&
      ts.isNumericLiteral(item.operand)
    )
      return Option.some(-Number(item.operand.text))
    return Option.none()
  }
  public number(key: string, defaultValue: number): number {
    const value: Option.Option<number> = this.numeric(key)
    return Option.isSome(value) ? value.value : defaultValue
  }
  private inset(side: string, index: number, axis: string): Option.Option<number> {
    const keys: string[] = ['padding' + side, 'padding' + axis, 'padding']
    const key: Option.Option<string> = Option.fromUndefinedOr(
      keys.find((k: string): boolean => this.sites.has(k)),
    )
    const padding: Option.Option<number> = Option.isSome(key)
      ? this.numeric(key.value, index)
      : Option.some(0)
    const border: Option.Option<number> = this.sites.has('borderWidth')
      ? this.numeric('borderWidth', index)
      : Option.some(0)
    if (Option.isNone(padding) || Option.isNone(border)) return Option.none()
    return Option.some(padding.value + border.value)
  }
  public inner(key: string): Option.Option<number> {
    const size: Option.Option<number> = Option.fromUndefinedOr(this.sizes.get(key))
    if (Option.isNone(size)) return Option.none()
    const horizontal: boolean = key === 'width'
    const first: Option.Option<number> = horizontal
      ? this.inset('Left', 3, 'Horizontal')
      : this.inset('Top', 0, 'Vertical')
    const last: Option.Option<number> = horizontal
      ? this.inset('Right', 1, 'Horizontal')
      : this.inset('Bottom', 2, 'Vertical')
    if (Option.isNone(first) || Option.isNone(last)) return Option.none()
    return Option.some(size.value - first.value - last.value)
  }
  private hasContent(): boolean {
    const parent: ts.Node = this.tag.parent
    return (
      this.sites.has('text') ||
      this.sites.has('value') ||
      this.sites.has('placeholder') ||
      (ts.isJsxElement(parent) &&
        parent.openingElement === this.tag &&
        parent.children.some((child: ts.JsxChild): boolean => !ts.isJsxText(child)))
    )
  }
  public layout(report: (issue: TextOverflowFinding) => void): void {
    const dimensions: readonly (readonly [string, string])[] = [
      ['width', 'Width'],
      ['height', 'Height'],
    ]
    for (const [key, cap] of dimensions) {
      if (this.number('min' + cap, 0) > this.number('max' + cap, Infinity))
        report(this.issue('max' + cap, '最小' + key + ' 大于最大' + key + '，请统一尺寸约束。'))
      const inner: Option.Option<number> = this.inner(key)
      if (Option.isSome(inner) && inner.value < 0 && this.hasContent())
        report(this.issue(key, '边框和内边距超过 ' + key + '，请增大控件或减小内边距。'))
    }
    for (const key of ['opacity', 'backgroundImageOpacity']) {
      const alpha: number = this.number(key, 1)
      if (alpha < 0 || alpha > 1) report(this.issue(key, key + ' 必须在 0 到 1 之间。'))
    }
    if (
      this.text('backgroundFit') === 'sliced' &&
      (!this.sites.has('backgroundImage') || !this.sites.has('backgroundSlice'))
    )
      report(this.issue('backgroundFit', '九宫格需要 backgroundImage 和 backgroundSlice。'))
    if (
      this.kind === 'Button' &&
      this.sites.has('onClick') &&
      this.text('pointerEvents') === 'none'
    )
      report(
        this.issue('pointerEvents', '按钮绑定了 onClick，但 pointerEvents="none" 会阻止点击。'),
      )
    if (this.kind === 'Sprite' && this.sites.has('sheet') && this.sites.has('src'))
      report(this.issue('src', 'Sprite 的 sheet 和 src 互斥，src 会被忽略。'))
  }
}

/**
 * @need implementation: impl-text-overflow-lint
 */
export class TextOverflow {
  private constructor() {}
  public static readonly rule: string = 'MK059'
  private static readonly boxes: ReadonlySet<string> = new Set([
    'Label',
    'Button',
    'RichText',
    'TextField',
  ])
  public static check(source: ts.SourceFile): readonly TextOverflowFinding[] {
    if (!source.fileName.endsWith('.tsx')) return []
    const findings: TextOverflowFinding[] = []
    const report: (issue: TextOverflowFinding) => void = (issue: TextOverflowFinding): void => {
      findings.push(issue)
    }
    const visit: (node: ts.Node, parent: Option.Option<LayoutBox>) => void = (
      node: ts.Node,
      parent: Option.Option<LayoutBox>,
    ): void => {
      let next: Option.Option<LayoutBox> = parent
      if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
        const tag: ts.JsxOpeningLikeElement = ts.isJsxElement(node) ? node.openingElement : node
        const box: LayoutBox = new LayoutBox(
          tag,
          Option.isSome(parent) ? parent.value.sizes : new Map(),
        )
        box.layout(report)
        if (TextOverflow.boxes.has(box.kind)) {
          TextOverflow.measure(box, report)
          if (Option.isSome(parent)) TextOverflow.clip(box, parent.value, report)
        }
        next = Option.some(box)
      }
      ts.forEachChild(node, (child: ts.Node): void => {
        visit(child, next)
      })
    }
    visit(source, Option.none())
    return findings
  }
  private static clip(
    box: LayoutBox,
    parent: LayoutBox,
    report: (issue: TextOverflowFinding) => void,
  ): void {
    if (
      parent.text('overflow') !== 'hidden' ||
      box.text('position') !== 'absolute' ||
      box.sites.has('rotate') ||
      box.sites.has('scale')
    )
      return
    const dimensions: readonly (readonly [string, string, string, string])[] = [
      ['width', 'left', 'right', 'translateX'],
      ['height', 'top', 'bottom', 'translateY'],
    ]
    for (const [axis, leading, trailing, shift] of dimensions) {
      const limit: Option.Option<number> = Option.fromUndefinedOr(parent.sizes.get(axis))
      const size: Option.Option<number> = Option.fromUndefinedOr(box.sizes.get(axis))
      if (Option.isNone(limit) || Option.isNone(size)) continue
      const key: string = box.sites.has(leading) ? leading : trailing
      const edge: Option.Option<number> = box.numeric(key)
      if (Option.isNone(edge)) continue
      const offset: number = edge.value + (key === leading ? 1 : -1) * box.number(shift, 0)
      if (offset < 0 || offset + size.value > limit.value)
        report(
          box.issue(
            key,
            '文本框超出父级裁剪区域，检查 ' + key + ' 和 ' + axis + '。',
            TextOverflow.rule,
          ),
        )
    }
  }
  private static copy(box: LayoutBox): string {
    for (const key of ['text', 'value', 'placeholder', 'content']) {
      const value: string = box.text(key)
      if (value !== '') return value
    }
    return ''
  }
  private static lineMetrics(
    line: string,
    size: number,
    spacing: number,
    available: number,
  ): LineMetrics {
    let width: number = 0
    let row: number = 0
    let rows: number = 1
    let widest: number = 0
    for (const char of line) {
      const glyph: number = (char < '\u0080' ? 0.5 : 1) * size
      widest = Math.max(widest, glyph)
      width += glyph + (width > 0 ? spacing : 0)
      if (row > 0 && row + spacing + glyph > available) {
        rows++
        row = 0
      }
      row += glyph + (row > 0 ? spacing : 0)
    }
    return { width, rows, widest }
  }
  private static rows(
    box: LayoutBox,
    text: string,
    size: number,
    report: (issue: TextOverflowFinding) => void,
  ): number {
    const width: Option.Option<number> = box.inner('width')
    const spacing: number = box.number('letterSpacing', 0)
    const lines: string[] = text.split('\n')
    if (
      Option.isNone(width) ||
      width.value < 0 ||
      text === '' ||
      (box.kind === 'TextField' && box.text('value') !== '')
    )
      return lines.length
    const available: number = Math.min(width.value, box.number('wrapWidth', Infinity))
    let rows: number = 0
    let widest: number = 0
    let widestGlyph: number = 0
    for (const line of lines) {
      const metrics: LineMetrics = TextOverflow.lineMetrics(line, size, spacing, available)
      widest = Math.max(widest, metrics.width)
      widestGlyph = Math.max(widestGlyph, metrics.widest)
      rows += metrics.rows
    }
    const single: boolean =
      box.kind === 'Button' ||
      box.kind === 'TextField' ||
      box.text('whiteSpace') === 'nowrap' ||
      box.number('maxLines', Infinity) === 1
    if (widest > available && (single || available < widestGlyph)) {
      report(
        box.issue(
          'width',
          '文字估算宽度 ' +
            String(widest) +
            ' 超过文本框内宽 ' +
            String(available) +
            '，请增宽或调整字号。',
          TextOverflow.rule,
        ),
      )
      return lines.length
    }
    return rows
  }
  private static measure(box: LayoutBox, report: (issue: TextOverflowFinding) => void): void {
    const text: string = TextOverflow.copy(box)
    if (box.kind === 'Button' && text === '') return
    const font: number = box.number('fontSize', box.kind === 'RichText' ? 14 : 0)
    if (font <= 0) return
    const size: number = box.number('minFontSize', font)
    if (size > font || size <= 0) {
      report(box.issue('minFontSize', '最小字号须为正数且不能大于字号。'))
      return
    }
    const lineHeight: number = box.number('lineHeight', box.kind === 'RichText' ? 1.4 : 1)
    const lines: number = TextOverflow.rows(box, text, size, report)
    const max: number = box.number('maxLines', Infinity)
    if (max > 0 && lines > max)
      report(
        box.issue(
          'maxLines',
          '文字需要 ' + String(lines) + ' 行，超出 maxLines 的 ' + String(max) + ' 行限制。',
          TextOverflow.rule,
        ),
      )
    const inner: Option.Option<number> = box.inner('height')
    const height: number = size * lineHeight * lines
    if (Option.isSome(inner) && inner.value >= 0 && height > inner.value)
      report(
        box.issue(
          'height',
          '警告：文字高度 ' +
            String(height) +
            ' 超过文本框内高 ' +
            String(inner.value) +
            '。字号 ' +
            String(size) +
            '、行高 ' +
            String(lineHeight) +
            '、' +
            String(lines) +
            ' 行。',
          TextOverflow.rule,
        ),
      )
  }
}
