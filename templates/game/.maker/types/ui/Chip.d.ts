// Widgets/Chip.lua
interface MakerChipEvents extends MakerWidgetEvents {
  // ---@field onDelete? fun(self: Chip) Delete callback
  readonly onDelete: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerChipProps },
  ) => void
  // ---@field onRemove? fun(self: Chip) Alias for onDelete
  readonly onRemove: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerChipProps },
  ) => void
  // ---@field onSelect? fun(self: Chip, selected: boolean) Selection callback
  readonly onSelect: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerChipProps },
    selected: boolean,
  ) => void
}
interface MakerEventSchema {
  readonly Chip: MakerChipEvents
}
interface MakerChipProps extends MakerWidgetProps, MakerEventFields<MakerChipEvents> {
  readonly text?: string
  readonly label?: string
  readonly variant?: 'filled' | 'outlined' | 'soft'
  readonly size?: 'sm' | 'md' | 'lg'
  readonly disabled?: boolean
  readonly fontSize?: number
  readonly fontColor?: string | readonly [number, number, number, number?]

  // ---@field color? string "default" | "primary" | "secondary" | "success" | "warning" | "error"
  readonly color?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error'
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
