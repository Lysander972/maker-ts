// Widgets/Label.lua
/** Label 控件可配置的布局、样式和行为属性。 */
interface MakerLabelProps extends MakerWidgetProps {
  /** 控件显示的文字。 */
  readonly text?: string
  /** 内容为空时显示的提示文字。 */
  readonly placeholder?: string
  /** 文本字号。 */
  readonly fontSize?: number
  /** 绘制文字时使用的字体族。 */
  readonly fontFamily?: string
  /** 字体粗细。 */
  readonly fontWeight?: string
  /** 文字绘制颜色。 */
  readonly fontColor?: string | readonly [number, number, number, number?]
  /** 绘制颜色。 */
  readonly color?: string | readonly [number, number, number, number?]
  /** 相邻文本行之间的行高。 */
  readonly lineHeight?: number
  /** 相邻字符之间的额外间距。 */
  readonly letterSpacing?: number
  /** 文字的水平对齐方式。 */
  readonly textAlign?: 'left' | 'center' | 'right'
  /** 文字的垂直对齐方式。 */
  readonly verticalAlign?: 'top' | 'middle' | 'bottom'
  /** 控制文本是否自动换行。 */
  readonly whiteSpace?: 'nowrap' | 'normal'
  /** 文字颜色。 */
  readonly textColor?: string | readonly [number, number, number, number?]
  /** 允许显示的最大行数。 */
  readonly maxLines?: number
  /** Word break for Label. */
  readonly wordBreak?: 'normal' | 'break-word'
  /** Text decoration for Label. */
  readonly textDecoration?: 'none' | 'underline' | 'line-through'
  /** Text transform for Label. */
  readonly textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize'

  // ---@field textStroke? table Text outline { width: number, color: string|table(RGBA) }
  /** Text outline { width: number, color: string|table(RGBA) } */
  readonly textStroke?: MakerUiTable
  // ---@field textShadow? table Text shadow { offsetX: number, offsetY: number, blur: number, color: string|table(RGBA) }
  /** Text shadow { offsetX: number, offsetY: number, blur: number, color: string|table(RGBA) } */
  readonly textShadow?: MakerUiTable
  // ---@field minFontSize? number Lower bound for auto-fit font size (same units as fontSize)
  /** Lower bound for auto-fit font size (same units as fontSize) */
  readonly minFontSize?: number
}
/** 在 TSX 布局中声明 Label 控件。 */
declare class Label extends MakerWidgetComponent<MakerLabelProps> {}
