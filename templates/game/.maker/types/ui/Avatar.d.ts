// Widgets/Avatar.lua
interface MakerAvatarProps extends Omit<MakerWidgetProps, 'shape'> {
  readonly borderWidth?: number
  readonly shape?: 'circle' | 'rounded' | 'square'
  readonly icon?: string
  readonly size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number

  // ---@field src? string Image source path
  readonly src?: MakerAsset
  // ---@field name? string Name for generating initials
  readonly name?: string
  // ---@field initials? string Direct initials override
  readonly initials?: string
  // ---@field status? string "online" | "offline" | "away" | "busy"
  readonly status?: 'online' | 'offline' | 'away' | 'busy'
  // ---@field statusPosition? string "bottom-right" | "top-right" | "bottom-left" | "top-left"
  readonly statusPosition?: 'bottom-right' | 'top-right' | 'bottom-left' | 'top-left'
  // ---@field showBorder? boolean Show border ring
  readonly showBorder?: boolean
  // ---@field shapeBackgroundColor? table Per-shape background colors { circle = color, rounded = color, square = color }
  readonly shapeBackgroundColor?: MakerUiTable
  // ---@field shapeBorderColor? table Per-shape border colors { circle = color, rounded = color, square = color }
  readonly shapeBorderColor?: MakerUiTable
  // ---@field sizeBackgroundColor? table Per-size background colors { sm = color, md = color, [40] = color }
  readonly sizeBackgroundColor?: MakerUiTable
  // ---@field sizeBorderColor? table Per-size border colors { sm = color, md = color, [40] = color }
  readonly sizeBorderColor?: MakerUiTable
}
declare function Avatar(props: MakerAvatarProps): MakerUiPage
