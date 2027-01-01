// Widgets/Dropdown.lua
/** Dropdown 控件支持的事件回调。 */
interface MakerDropdownEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(self: Dropdown, value: any, option: DropdownOption) Change callback
  /** Change callback */
  readonly onChange: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerDropdownProps
    },
    value: MakerUiData,
    option: MakerDropdownOption,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Dropdown 控件可绑定的事件及回调类型。 */
  readonly Dropdown: MakerDropdownEvents
}
/** Dropdown 控件可配置的布局、样式和行为属性。 */
interface MakerDropdownProps extends MakerWidgetProps, MakerEventFields<MakerDropdownEvents> {
  /** 当前值。 */
  readonly value?: MakerUiData
  /** 内容为空时显示的提示文字。 */
  readonly placeholder?: string
  /** 是否停用控件交互。 */
  readonly disabled?: boolean
  /** Maximum visible items for Dropdown. */
  readonly maxVisibleItems?: number
  /** Item height for Dropdown. */
  readonly itemHeight?: number
  /** Trigger bg color for Dropdown. */
  readonly triggerBgColor?: string | readonly [number, number, number, number?]
  /** Arrow color for Dropdown. */
  readonly arrowColor?: string | readonly [number, number, number, number?]
  /** Item hover bg color for Dropdown. */
  readonly itemHoverBgColor?: string | readonly [number, number, number, number?]
  /** Item hover text color for Dropdown. */
  readonly itemHoverTextColor?: string | readonly [number, number, number, number?]
  /** Item selected color for Dropdown. */
  readonly itemSelectedColor?: string | readonly [number, number, number, number?]
  /** Item selected text color for Dropdown. */
  readonly itemSelectedTextColor?: string | readonly [number, number, number, number?]
  /** Popup border color for Dropdown. */
  readonly popupBorderColor?: string | readonly [number, number, number, number?]

  // ---@field popupCornerShape? "round"|"bevel" Popup contour; falls back to cornerShape
  /** Popup contour; falls back to cornerShape */
  readonly popupCornerShape?: 'round' | 'bevel'
  // ---@field popupBorderRadius? number|table Popup corner sizes; falls back to borderRadius
  /** Popup corner sizes; falls back to borderRadius */
  readonly popupBorderRadius?: number | MakerUiTable
  // ---@field arrowIcon? string Optional closed-state arrow glyph; nil keeps the built-in chevron
  /** Optional closed-state arrow glyph; nil keeps the built-in chevron */
  readonly arrowIcon?: string
  // ---@field expandedArrowIcon? string Optional open-state arrow glyph; defaults to arrowIcon
  /** Optional open-state arrow glyph; defaults to arrowIcon */
  readonly expandedArrowIcon?: string
  // ---@field arrowIconSize? number Arrow glyph size in logical pixels; defaults to arrowSize
  /** Arrow glyph size in logical pixels; defaults to arrowSize */
  readonly arrowIconSize?: number
  // ---@field fontSize? number Trigger and option text size in points; defaults to body. Also used by auto-fit measurement.
  /** Trigger and option text size in points; defaults to body. Also used by auto-fit measurement. */
  readonly fontSize?: number
  // ---@field options? DropdownOption[] List of options
  /** List of options */
  readonly options?: ReadonlyArray<MakerDropdownOption>
  // ---@field itemHoverInset? number Hover highlight horizontal inset (default: 4)
  /** Hover highlight horizontal inset (default: 4) */
  readonly itemHoverInset?: number
  // ---@field itemHoverRadius? number|table Hover highlight border radius (default: 4)
  /** Hover highlight border radius (default: 4) */
  readonly itemHoverRadius?: number | MakerUiTable
  // ---@field itemSelectedBorderRadius? number|table Selected item background radius
  /** Selected item background radius */
  readonly itemSelectedBorderRadius?: number | MakerUiTable
  // ---@field hoverBorderColor? RGBAColor|string Trigger hover border color (default: primary)
  /** Trigger hover border color (default: primary) */
  readonly hoverBorderColor?: readonly [number, number, number, number?] | string
  // ---@field openBorderColor? RGBAColor|string Trigger open/selected border color (default: primary)
  /** Trigger open/selected border color (default: primary) */
  readonly openBorderColor?: readonly [number, number, number, number?] | string
  // ---@field hoverBorderWidth? number Trigger hover border width
  /** Trigger hover border width */
  readonly hoverBorderWidth?: number
  // ---@field openBorderWidth? number Trigger open/selected border width
  /** Trigger open/selected border width */
  readonly openBorderWidth?: number
  // ---@field disabledBorderWidth? number Trigger disabled border width
  /** Trigger disabled border width */
  readonly disabledBorderWidth?: number
  // ---@field popupBgColor? RGBAColor|string Popup panel background color (default: surface)
  /** Popup panel background color (default: surface) */
  readonly popupBgColor?: readonly [number, number, number, number?] | string
  // ---@field selectedFontWeight? string Font weight for selected item text (default: fontWeight)
  /** Font weight for selected item text (default: fontWeight) */
  readonly selectedFontWeight?: string
  // ---@field minFontSize? number Minimum auto-fit font size (default: 1)
  /** Minimum auto-fit font size (default: 1) */
  readonly minFontSize?: number
  // ---@field itemVerticalInset? number Vertical inset for items area from popup top/bottom edge (default: 4)
  /** Vertical inset for items area from popup top/bottom edge (default: 4) */
  readonly itemVerticalInset?: number
}
/** 在 TSX 布局中声明 Dropdown 控件。 */
declare class Dropdown extends MakerWidgetComponent<MakerDropdownProps> {}
