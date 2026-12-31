// Widgets/Badge.lua
interface MakerBadgeProps extends Omit<MakerWidgetProps, 'position'> {
  readonly position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
  readonly text?: string
  readonly label?: string
  readonly variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error'
  readonly size?: 'xs' | 'sm' | 'md' | 'lg'
  readonly fontSize?: number
  readonly fontColor?: string | readonly [number, number, number, number?]

  // ---@field content? string|number Badge content (number or text)
  readonly content?: string | number
  // ---@field variantBgColor? table Per-variant background color { variant_name = RGBAColor }
  readonly variantBgColor?: MakerUiTable
  // ---@field variantTextColor? table Per-variant text color { variant_name = RGBAColor }
  readonly variantTextColor?: MakerUiTable
  // ---@field variantBorderColor? table Per-variant border color { variant_name = RGBAColor }
  readonly variantBorderColor?: MakerUiTable
  // ---@field dot? boolean Show as dot indicator only
  readonly dot?: boolean
  // ---@field max? number Maximum count before showing "max+"
  readonly max?: number
  // ---@field showZero? boolean Show badge when count is 0
  readonly showZero?: boolean
  // ---@field standalone? boolean Render as standalone (not overlay)
  readonly standalone?: boolean
  // ---@field pulse? boolean Enable pulse animation
  readonly pulse?: boolean
}
declare function Badge(props: MakerBadgeProps): MakerUiPage
