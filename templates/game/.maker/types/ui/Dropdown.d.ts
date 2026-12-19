// Widgets/Dropdown.lua
interface MakerDropdownEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(self: Dropdown, value: any, option: DropdownOption) Change callback
  readonly onChange: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerDropdownProps },
    value: MakerUiData,
    option: MakerDropdownOption,
  ) => void
}
interface MakerEventSchema {
  readonly Dropdown: MakerDropdownEvents
}
interface MakerDropdownProps extends MakerWidgetProps, MakerEventFields<MakerDropdownEvents> {
  readonly value?: MakerUiData
  readonly placeholder?: string
  readonly disabled?: boolean
  readonly maxVisibleItems?: number
  readonly itemHeight?: number
  readonly triggerBgColor?: string | readonly [number, number, number, number?]
  readonly arrowColor?: string | readonly [number, number, number, number?]
  readonly itemHoverBgColor?: string | readonly [number, number, number, number?]
  readonly itemHoverTextColor?: string | readonly [number, number, number, number?]
  readonly itemSelectedColor?: string | readonly [number, number, number, number?]
  readonly itemSelectedTextColor?: string | readonly [number, number, number, number?]
  readonly popupBorderColor?: string | readonly [number, number, number, number?]

  // ---@field popupCornerShape? "round"|"bevel" Popup contour; falls back to cornerShape
  readonly popupCornerShape?: 'round' | 'bevel'
  // ---@field popupBorderRadius? number|table Popup corner sizes; falls back to borderRadius
  readonly popupBorderRadius?: number | MakerUiTable
  // ---@field arrowIcon? string Optional closed-state arrow glyph; nil keeps the built-in chevron
  readonly arrowIcon?: string
  // ---@field expandedArrowIcon? string Optional open-state arrow glyph; defaults to arrowIcon
  readonly expandedArrowIcon?: string
  // ---@field arrowIconSize? number Arrow glyph size in logical pixels; defaults to arrowSize
  readonly arrowIconSize?: number
  // ---@field fontSize? number Trigger and option text size in points; defaults to body. Also used by auto-fit measurement.
  readonly fontSize?: number
  // ---@field options? DropdownOption[] List of options
  readonly options?: ReadonlyArray<MakerDropdownOption>
  // ---@field itemHoverInset? number Hover highlight horizontal inset (default: 4)
  readonly itemHoverInset?: number
  // ---@field itemHoverRadius? number|table Hover highlight border radius (default: 4)
  readonly itemHoverRadius?: number | MakerUiTable
  // ---@field itemSelectedBorderRadius? number|table Selected item background radius
  readonly itemSelectedBorderRadius?: number | MakerUiTable
  // ---@field hoverBorderColor? RGBAColor|string Trigger hover border color (default: primary)
  readonly hoverBorderColor?: readonly [number, number, number, number?] | string
  // ---@field openBorderColor? RGBAColor|string Trigger open/selected border color (default: primary)
  readonly openBorderColor?: readonly [number, number, number, number?] | string
  // ---@field hoverBorderWidth? number Trigger hover border width
  readonly hoverBorderWidth?: number
  // ---@field openBorderWidth? number Trigger open/selected border width
  readonly openBorderWidth?: number
  // ---@field disabledBorderWidth? number Trigger disabled border width
  readonly disabledBorderWidth?: number
  // ---@field popupBgColor? RGBAColor|string Popup panel background color (default: surface)
  readonly popupBgColor?: readonly [number, number, number, number?] | string
  // ---@field selectedFontWeight? string Font weight for selected item text (default: fontWeight)
  readonly selectedFontWeight?: string
  // ---@field minFontSize? number Minimum auto-fit font size (default: 1)
  readonly minFontSize?: number
  // ---@field itemVerticalInset? number Vertical inset for items area from popup top/bottom edge (default: 4)
  readonly itemVerticalInset?: number
}
declare function Dropdown(props: MakerDropdownProps): MakerUiPage
