// Widgets/Badge.lua
/** Badge 控件可配置的布局、样式和行为属性。 */
interface MakerBadgeProps extends Omit<MakerWidgetProps, 'position'> {
  /** 当前位置。 */
  readonly position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
  /** 控件显示的文字。 */
  readonly text?: string
  /** 向用户展示的标签。 */
  readonly label?: string
  /** Variant for Badge. */
  readonly variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error'
  /** 尺寸或大小。 */
  readonly size?: 'xs' | 'sm' | 'md' | 'lg'
  /** 文本字号。 */
  readonly fontSize?: number
  /** 文字绘制颜色。 */
  readonly fontColor?: string | readonly [number, number, number, number?]

  // ---@field content? string|number Badge content (number or text)
  /** Badge content (number or text) */
  readonly content?: string | number
  // ---@field variantBgColor? table Per-variant background color { variant_name = RGBAColor }
  /** Per-variant background color { variant_name = RGBAColor } */
  readonly variantBgColor?: MakerUiTable
  // ---@field variantTextColor? table Per-variant text color { variant_name = RGBAColor }
  /** Per-variant text color { variant_name = RGBAColor } */
  readonly variantTextColor?: MakerUiTable
  // ---@field variantBorderColor? table Per-variant border color { variant_name = RGBAColor }
  /** Per-variant border color { variant_name = RGBAColor } */
  readonly variantBorderColor?: MakerUiTable
  // ---@field dot? boolean Show as dot indicator only
  /** Show as dot indicator only */
  readonly dot?: boolean
  // ---@field max? number Maximum count before showing "max+"
  /** Maximum count before showing "max+" */
  readonly max?: number
  // ---@field showZero? boolean Show badge when count is 0
  /** Show badge when count is 0 */
  readonly showZero?: boolean
  // ---@field standalone? boolean Render as standalone (not overlay)
  /** Render as standalone (not overlay) */
  readonly standalone?: boolean
  // ---@field pulse? boolean Enable pulse animation
  /** Enable pulse animation */
  readonly pulse?: boolean
}
/** 在 TSX 布局中声明 Badge 控件。 */
declare class Badge extends MakerWidgetComponent<MakerBadgeProps> {}
