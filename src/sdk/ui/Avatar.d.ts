// Widgets/Avatar.lua
/** Avatar 控件可配置的布局、样式和行为属性。 */
interface MakerAvatarProps extends Omit<MakerWidgetProps, 'shape'> {
  /** Border width for Avatar. */
  readonly borderWidth?: number
  /** Shape for Avatar. */
  readonly shape?: 'circle' | 'rounded' | 'square'
  /** Icon for Avatar. */
  readonly icon?: string
  /** 尺寸或大小。 */
  readonly size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number

  // ---@field src? string Image source path
  /** Image source path */
  readonly src?: MakerAsset
  // ---@field name? string Name for generating initials
  /** Name for generating initials */
  readonly name?: string
  // ---@field initials? string Direct initials override
  /** Direct initials override */
  readonly initials?: string
  // ---@field status? string "online" | "offline" | "away" | "busy"
  /** "online" | "offline" | "away" | "busy" */
  readonly status?: 'online' | 'offline' | 'away' | 'busy'
  // ---@field statusPosition? string "bottom-right" | "top-right" | "bottom-left" | "top-left"
  /** "bottom-right" | "top-right" | "bottom-left" | "top-left" */
  readonly statusPosition?: 'bottom-right' | 'top-right' | 'bottom-left' | 'top-left'
  // ---@field showBorder? boolean Show border ring
  /** Show border ring */
  readonly showBorder?: boolean
  // ---@field shapeBackgroundColor? table Per-shape background colors { circle = color, rounded = color, square = color }
  /** Per-shape background colors { circle = color, rounded = color, square = color } */
  readonly shapeBackgroundColor?: MakerUiTable
  // ---@field shapeBorderColor? table Per-shape border colors { circle = color, rounded = color, square = color }
  /** Per-shape border colors { circle = color, rounded = color, square = color } */
  readonly shapeBorderColor?: MakerUiTable
  // ---@field sizeBackgroundColor? table Per-size background colors { sm = color, md = color, [40] = color }
  /** Per-size background colors { sm = color, md = color, [40] = color } */
  readonly sizeBackgroundColor?: MakerUiTable
  // ---@field sizeBorderColor? table Per-size border colors { sm = color, md = color, [40] = color }
  /** Per-size border colors { sm = color, md = color, [40] = color } */
  readonly sizeBorderColor?: MakerUiTable
}
/** 在 TSX 布局中声明 Avatar 控件。 */
declare class Avatar extends MakerWidgetComponent<MakerAvatarProps> {}
