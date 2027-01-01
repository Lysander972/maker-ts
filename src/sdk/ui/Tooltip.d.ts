// Widgets/Tooltip.lua
/** Tooltip 控件可配置的布局、样式和行为属性。 */
interface MakerTooltipProps extends Omit<MakerWidgetProps, 'position'> {
  /** 当前位置。 */
  readonly position?: 'top' | 'bottom' | 'left' | 'right'
  /** 允许的最大宽度。 */
  readonly maxWidth?: number
  /** Title for Tooltip. */
  readonly title?: string
  /** Message for Tooltip. */
  readonly message?: string

  // ---@field content? string Tooltip text content
  /** Tooltip text content */
  readonly content?: string
  // ---@field delay? number Show delay in seconds (default: 0.3)
  /** Show delay in seconds (default: 0.3) */
  readonly delay?: number
  // ---@field offset? number Offset from target (default: 8)
  /** Offset from target (default: 8) */
  readonly offset?: number
  // ---@field textColor? RGBAColor|string Tooltip text color
  /** Tooltip text color */
  readonly textColor?: readonly [number, number, number, number?] | string
  // ---@field fontSize? number Tooltip text font size
  /** Tooltip text font size */
  readonly fontSize?: number
}
/** 在 TSX 布局中声明 Tooltip 控件。 */
declare class Tooltip extends MakerWidgetComponent<MakerTooltipProps> {}
