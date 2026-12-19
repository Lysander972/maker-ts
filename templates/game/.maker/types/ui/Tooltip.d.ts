// Widgets/Tooltip.lua
interface MakerTooltipProps extends Omit<MakerWidgetProps, 'position'> {
  readonly position?: 'top' | 'bottom' | 'left' | 'right'
  readonly maxWidth?: number
  readonly title?: string
  readonly message?: string

  // ---@field content? string Tooltip text content
  readonly content?: string
  // ---@field delay? number Show delay in seconds (default: 0.3)
  readonly delay?: number
  // ---@field offset? number Offset from target (default: 8)
  readonly offset?: number
  // ---@field textColor? RGBAColor|string Tooltip text color
  readonly textColor?: readonly [number, number, number, number?] | string
  // ---@field fontSize? number Tooltip text font size
  readonly fontSize?: number
}
declare function Tooltip(props: MakerTooltipProps): MakerUiPage
