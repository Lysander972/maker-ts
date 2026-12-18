// Widgets/Avatar.lua
interface MakerAvatarProps extends MakerWidgetProps {
  readonly icon?: string
  readonly size?: 'sm' | 'md' | 'lg'

  // ---@field src? string Image source path
  readonly src?: string
  // ---@field name? string Name for generating initials
  readonly name?: string
  // ---@field initials? string Direct initials override
  readonly initials?: string
  // ---@field status? string "online" | "offline" | "away" | "busy"
  readonly status?: string
  // ---@field statusPosition? string "bottom-right" | "top-right" | "bottom-left" | "top-left"
  readonly statusPosition?: string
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
