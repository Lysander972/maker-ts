import { Option } from '@bloodyowl/boxed'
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
      const init: Option<ts.JsxAttributeValue> = Option.fromUndefined(attr.initializer)
      if (init.isNone()) continue
      if (ts.isStringLiteral(init.value)) this.values.set(key, init.value)
      if (ts.isJsxExpression(init.value)) {
        const expression: Option<ts.Expression> = Option.fromUndefined(init.value.expression)
        if (expression.isSome()) this.values.set(key, expression.value)
      }
    }
  }
  private dimensions(parent: ReadonlyMap<string, number>): void {
    for (const key of ['width', 'height']) {
      const value: Option<number> = this.numeric(key)
      if (value.isSome()) this.sizes.set(key, value.value)
      const ratio: string = this.text(key)
      const base: Option<number> = Option.fromUndefined(parent.get(key))
      if (ratio.endsWith('%') && base.isSome())
        this.sizes.set(key, (base.value * Number(ratio.slice(0, -1))) / 100)
    }
  }
  public issue(key: string, message: string, rule: string = 'MK060'): TextOverflowFinding {
    const site: Option<ts.JsxAttribute> = Option.fromUndefined(this.sites.get(key))
    return { site: site.isSome() ? site.value : this.tag.tagName, rule, message }
  }
  public text(key: string): string {
    const val: Option<ts.Expression> = Option.fromUndefined(this.values.get(key))
    return val.isSome() && ts.isStringLiteralLike(val.value) ? val.value.text : ''
  }
  public numeric(key: string, index: number = 0): Option<number> {
    const val: Option<ts.Expression> = Option.fromUndefined(this.values.get(key))
    if (val.isNone()) return Option.None()
    let item: ts.Expression = val.value
    if (ts.isArrayLiteralExpression(item)) {
      const edge: Option<ts.Expression> = Option.fromUndefined(
        item.elements[index % item.elements.length],
      )
      if (edge.isNone()) return Option.None()
      item = edge.value
    }
    if (ts.isNumericLiteral(item)) return Option.Some(Number(item.text))
    if (
      ts.isPrefixUnaryExpression(item) &&
      item.operator === ts.SyntaxKind.MinusToken &&
      ts.isNumericLiteral(item.operand)
    )
      return Option.Some(-Number(item.operand.text))
    return Option.None()
  }
  public number(key: string, defaultValue: number): number {
    const value: Option<number> = this.numeric(key)
    return value.isSome() ? value.value : defaultValue
  }
  private inset(side: string, index: number, axis: string): Option<number> {
    const keys: string[] = ['padding' + side, 'padding' + axis, 'padding']
    const key: Option<string> = Option.fromUndefined(
      keys.find((k: string): boolean => this.sites.has(k)),
    )
    const padding: Option<number> = key.isSome() ? this.numeric(key.value, index) : Option.Some(0)
    const border: Option<number> = this.sites.has('borderWidth')
      ? this.numeric('borderWidth', index)
      : Option.Some(0)
    if (padding.isNone() || border.isNone()) return Option.None()
    return Option.Some(padding.value + border.value)
  }
  public inner(key: string): Option<number> {
    const size: Option<number> = Option.fromUndefined(this.sizes.get(key))
    if (size.isNone()) return Option.None()
    const horizontal: boolean = key === 'width'
    const first: Option<number> = horizontal
      ? this.inset('Left', 3, 'Horizontal')
      : this.inset('Top', 0, 'Vertical')
    const last: Option<number> = horizontal
      ? this.inset('Right', 1, 'Horizontal')
      : this.inset('Bottom', 2, 'Vertical')
    if (first.isNone() || last.isNone()) return Option.None()
    return Option.Some(size.value - first.value - last.value)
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
      const inner: Option<number> = this.inner(key)
      if (inner.isSome() && inner.value < 0 && this.hasContent())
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
    const visit: (node: ts.Node, parent: Option<LayoutBox>) => void = (
      node: ts.Node,
      parent: Option<LayoutBox>,
    ): void => {
      let next: Option<LayoutBox> = parent
      if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
        const tag: ts.JsxOpeningLikeElement = ts.isJsxElement(node) ? node.openingElement : node
        const box: LayoutBox = new LayoutBox(tag, parent.isSome() ? parent.value.sizes : new Map())
        box.layout(report)
        if (TextOverflow.boxes.has(box.kind)) {
          TextOverflow.measure(box, report)
          if (parent.isSome()) TextOverflow.clip(box, parent.value, report)
        }
        next = Option.Some(box)
      }
      ts.forEachChild(node, (child: ts.Node): void => {
        visit(child, next)
      })
    }
    visit(source, Option.None())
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
      const limit: Option<number> = Option.fromUndefined(parent.sizes.get(axis))
      const size: Option<number> = Option.fromUndefined(box.sizes.get(axis))
      if (limit.isNone() || size.isNone()) continue
      const key: string = box.sites.has(leading) ? leading : trailing
      const edge: Option<number> = box.numeric(key)
      if (edge.isNone()) continue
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
    const width: Option<number> = box.inner('width')
    const spacing: number = box.number('letterSpacing', 0)
    const lines: string[] = text.split('\n')
    if (
      width.isNone() ||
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
    const inner: Option<number> = box.inner('height')
    const height: number = size * lineHeight * lines
    if (inner.isSome() && inner.value >= 0 && height > inner.value)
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
