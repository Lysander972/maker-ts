// Widgets/Label.lua
interface MakerLabelProps extends MakerWidgetProps {
  readonly text?: string
  readonly placeholder?: string
  readonly fontSize?: number
  readonly fontFamily?: string
  readonly fontWeight?: string
  readonly fontColor?: string | readonly [number, number, number, number?]
  readonly color?: string | readonly [number, number, number, number?]
  readonly lineHeight?: number
  readonly letterSpacing?: number
  readonly textAlign?: 'left' | 'center' | 'right'
  readonly verticalAlign?: 'top' | 'middle' | 'bottom'
  readonly whiteSpace?: 'nowrap' | 'normal'
  readonly textColor?: string | readonly [number, number, number, number?]
  readonly maxLines?: number
  readonly wordBreak?: 'normal' | 'break-word'
  readonly textDecoration?: 'none' | 'underline' | 'line-through'
  readonly textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize'

  // ---@field textStroke? table Text outline { width: number, color: string|table(RGBA) }
  readonly textStroke?: MakerUiTable
  // ---@field textShadow? table Text shadow { offsetX: number, offsetY: number, blur: number, color: string|table(RGBA) }
  readonly textShadow?: MakerUiTable
  // ---@field minFontSize? number Lower bound for auto-fit font size (same units as fontSize)
  readonly minFontSize?: number
}
declare function Label(props: MakerLabelProps): MakerUiPage
