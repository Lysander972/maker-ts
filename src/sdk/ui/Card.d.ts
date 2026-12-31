// Widgets/Card.lua
interface MakerCardProps extends MakerWidgetProps, MakerContainer {
  // ---@field variant? string "elevated" | "outlined" | "filled" (default: "elevated")
  readonly variant?: 'elevated' | 'outlined' | 'filled'
  // ---@field elevation? number Shadow elevation 0-5 (default: 2)
  readonly elevation?: number
  // ---@field hoverable? boolean Enable hover effect
  readonly hoverable?: boolean
  // ---@field clickable? boolean Enable click effect
  readonly clickable?: boolean
  // ---@field header? Widget|string Header content or title string
  readonly header?: string
  // ---@field coverImage? string Cover image path
  readonly coverImage?: MakerAsset
  // ---@field coverHeight? number Cover image height (default: 160)
  readonly coverHeight?: number
  // ---@field outlinedBorderWidth? number Outlined variant border width
  readonly outlinedBorderWidth?: number
  // ---@field outlinedBorderColor? RGBAColor|string Outlined variant border color
  readonly outlinedBorderColor?: readonly [number, number, number, number?] | string
  // ---@field elevatedBoxShadow? table|boolean Elevated variant box shadow
  readonly elevatedBoxShadow?: MakerUiTable | boolean
  // ---@field showDividers? boolean Draw separators between header/body/footer (default: true; set false to hide)
  readonly showDividers?: boolean
}
declare function Card(props: MakerCardProps): MakerUiPage
