// Widgets/Checkbox.lua
interface MakerCheckboxEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(self: Checkbox, checked: boolean) Change callback
  readonly onChange: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerCheckboxProps },
    checked: boolean,
  ) => void
}
interface MakerEventSchema {
  readonly Checkbox: MakerCheckboxEvents
}
interface MakerCheckboxProps extends MakerWidgetProps, MakerEventFields<MakerCheckboxEvents> {
  readonly label?: string
  readonly checked?: boolean
  readonly disabled?: boolean
  readonly fontSize?: number
  readonly fontColor?: string | readonly [number, number, number, number?]

  // ---@field checkIcon? string Optional checked-state glyph; nil keeps the built-in checkmark
  readonly checkIcon?: string
  // ---@field checkIconSize? number Glyph size in logical pixels; defaults to the box size
  readonly checkIconSize?: number
  // ---@field checkedBorderWidth? number Checked outline width; falls back to borderWidth.
  readonly checkedBorderWidth?: number
  // ---@field uncheckedBorderWidth? number Unchecked outline width; falls back to borderWidth.
  readonly uncheckedBorderWidth?: number
  // ---@field checkedBorderRadius? number Checked corner radius; falls back to borderRadius.
  readonly checkedBorderRadius?: number
  // ---@field uncheckedBorderRadius? number Unchecked corner radius; falls back to borderRadius.
  readonly uncheckedBorderRadius?: number
  // ---@field labelFontSize? number Label font size in points; defaults to body.
  readonly labelFontSize?: number
  // ---@field labelFontFamily? string Label font family; defaults to the theme family.
  readonly labelFontFamily?: string
  // ---@field labelFontWeight? string Label font weight; defaults to normal.
  readonly labelFontWeight?: string
  // ---@field labelTextColor? RGBAColor|string Enabled label color; defaults to theme text.
  readonly labelTextColor?: readonly [number, number, number, number?] | string
  // ---@field disabledLabelTextColor? RGBAColor|string Disabled label color; defaults to disabledText.
  readonly disabledLabelTextColor?: readonly [number, number, number, number?] | string
  // ---@field size? number Checkbox size (default: 20)
  readonly size?: number
  // ---@field uncheckedBorderColor? RGBAColor|string Unchecked border color
  readonly uncheckedBorderColor?: readonly [number, number, number, number?] | string
  // ---@field uncheckedHoverBorderColor? RGBAColor|string Unchecked hover border color
  readonly uncheckedHoverBorderColor?: readonly [number, number, number, number?] | string
  // ---@field checkedBorderColor? RGBAColor|string Checked border color
  readonly checkedBorderColor?: readonly [number, number, number, number?] | string
  // ---@field checkedHoverBorderColor? RGBAColor|string Checked hover border color
  readonly checkedHoverBorderColor?: readonly [number, number, number, number?] | string
  // ---@field uncheckedBgColor? RGBAColor|string Unchecked background color
  readonly uncheckedBgColor?: readonly [number, number, number, number?] | string
  // ---@field uncheckedHoverBgColor? RGBAColor|string Unchecked hover background color
  readonly uncheckedHoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field checkedHoverBgColor? RGBAColor|string Checked hover background color
  readonly checkedHoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field checkedPressedBgColor? RGBAColor|string Checked pressed background color
  readonly checkedPressedBgColor?: readonly [number, number, number, number?] | string
  // ---@field disabledBorderColor? RGBAColor|string Disabled border color
  readonly disabledBorderColor?: readonly [number, number, number, number?] | string
}
declare function Checkbox(props: MakerCheckboxProps): MakerUiPage
