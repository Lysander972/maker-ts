// Widgets/Toggle.lua
interface MakerToggleEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(self: Toggle, value: boolean) Change callback
  readonly onChange: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerToggleProps },
    value: boolean,
  ) => void
}
interface MakerEventSchema {
  readonly Toggle: MakerToggleEvents
}
interface MakerToggleProps extends MakerWidgetProps, MakerEventFields<MakerToggleEvents> {
  readonly label?: string
  readonly checked?: boolean
  readonly disabled?: boolean
  readonly fontSize?: number
  readonly fontColor?: string | readonly [number, number, number, number?]

  // ---@field trackDisabledBgColor? RGBAColor|string Disabled track background; defaults to theme disabled.
  readonly trackDisabledBgColor?: readonly [number, number, number, number?] | string
  // ---@field trackCheckedDisabledBgColor? RGBAColor|string Checked disabled track background; falls back to trackDisabledBgColor.
  readonly trackCheckedDisabledBgColor?: readonly [number, number, number, number?] | string
  // ---@field thumbDisabledColor? RGBAColor|string Disabled thumb fill; defaults to disabledText.
  readonly thumbDisabledColor?: readonly [number, number, number, number?] | string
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
  // ---@field value? boolean Is toggle on
  readonly value?: boolean
  // ---@field trackWidth? number Track width (default: 48)
  readonly trackWidth?: number
  // ---@field trackHeight? number Track height (default: 26)
  readonly trackHeight?: number
  // ---@field thumbSize? number Thumb size (default: 22)
  readonly thumbSize?: number
  // ---@field trackCheckedHoverBorderColor? RGBAColor|string Checked hover track border color
  readonly trackCheckedHoverBorderColor?: readonly [number, number, number, number?] | string
  // ---@field trackDisabledBorderColor? RGBAColor|string Disabled track border color
  readonly trackDisabledBorderColor?: readonly [number, number, number, number?] | string
}
declare function Toggle(props: MakerToggleProps): MakerUiPage
