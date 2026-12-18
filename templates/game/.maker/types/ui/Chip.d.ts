// Widgets/Chip.lua
interface MakerChipProps extends MakerWidgetProps {
  readonly text?: string
  readonly label?: string
  readonly variant?: 'primary' | 'secondary' | 'outline'
  readonly size?: 'sm' | 'md' | 'lg'
  readonly disabled?: boolean
  readonly fontSize?: number
  readonly fontColor?: string | readonly [number, number, number, number?]

  // ---@field color? string "default" | "primary" | "secondary" | "success" | "warning" | "error"
  readonly color?: string
  // ---@field variantBgColor? table Two-dimensional background color map { [variant] = { [color] = RGBAColor } }
  readonly variantBgColor?: MakerUiTable
  // ---@field variantTextColor? table Two-dimensional text color map { [variant] = { [color] = RGBAColor } }
  readonly variantTextColor?: MakerUiTable
  // ---@field variantBorderColor? table Two-dimensional border color map { [variant] = { [color] = RGBAColor } }
  readonly variantBorderColor?: MakerUiTable
  // ---@field variantBorderWidth? table Two-dimensional border width map { [variant] = { [color] = number } }
  readonly variantBorderWidth?: MakerUiTable
  // ---@field icon? string Leading icon
  readonly icon?: string
  // ---@field avatar? table Avatar props { name, src, initials }
  readonly avatar?: MakerUiTable
  // ---@field deletable? boolean Show delete button
  readonly deletable?: boolean
  // ---@field removable? boolean Alias for deletable
  readonly removable?: boolean
  // ---@field selectable? boolean Enable selection
  readonly selectable?: boolean
  // ---@field selected? boolean Is selected
  readonly selected?: boolean
}
declare function Chip(props: MakerChipProps): MakerUiPage
