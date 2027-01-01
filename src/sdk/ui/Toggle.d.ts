// Widgets/Toggle.lua
/** Toggle 控件支持的事件回调。 */
interface MakerToggleEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(self: Toggle, value: boolean) Change callback
  /** Change callback */
  readonly onChange: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerToggleProps
    },
    value: boolean,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Toggle 控件可绑定的事件及回调类型。 */
  readonly Toggle: MakerToggleEvents
}
/** Toggle 控件可配置的布局、样式和行为属性。 */
interface MakerToggleProps extends MakerWidgetProps, MakerEventFields<MakerToggleEvents> {
  /** 向用户展示的标签。 */
  readonly label?: string
  /** 控件是否选中。 */
  readonly checked?: boolean
  /** 是否停用控件交互。 */
  readonly disabled?: boolean
  /** 文本字号。 */
  readonly fontSize?: number
  /** 文字绘制颜色。 */
  readonly fontColor?: string | readonly [number, number, number, number?]

  // ---@field trackDisabledBgColor? RGBAColor|string Disabled track background; defaults to theme disabled.
  /** Disabled track background; defaults to theme disabled. */
  readonly trackDisabledBgColor?: readonly [number, number, number, number?] | string
  // ---@field trackCheckedDisabledBgColor? RGBAColor|string Checked disabled track background; falls back to trackDisabledBgColor.
  /** Checked disabled track background; falls back to trackDisabledBgColor. */
  readonly trackCheckedDisabledBgColor?: readonly [number, number, number, number?] | string
  // ---@field thumbDisabledColor? RGBAColor|string Disabled thumb fill; defaults to disabledText.
  /** Disabled thumb fill; defaults to disabledText. */
  readonly thumbDisabledColor?: readonly [number, number, number, number?] | string
  // ---@field labelFontSize? number Label font size in points; defaults to body.
  /** Label font size in points; defaults to body. */
  readonly labelFontSize?: number
  // ---@field labelFontFamily? string Label font family; defaults to the theme family.
  /** Label font family; defaults to the theme family. */
  readonly labelFontFamily?: string
  // ---@field labelFontWeight? string Label font weight; defaults to normal.
  /** Label font weight; defaults to normal. */
  readonly labelFontWeight?: string
  // ---@field labelTextColor? RGBAColor|string Enabled label color; defaults to theme text.
  /** Enabled label color; defaults to theme text. */
  readonly labelTextColor?: readonly [number, number, number, number?] | string
  // ---@field disabledLabelTextColor? RGBAColor|string Disabled label color; defaults to disabledText.
  /** Disabled label color; defaults to disabledText. */
  readonly disabledLabelTextColor?: readonly [number, number, number, number?] | string
  // ---@field value? boolean Is toggle on
  /** Is toggle on */
  readonly value?: boolean
  // ---@field trackWidth? number Track width (default: 48)
  /** Track width (default: 48) */
  readonly trackWidth?: number
  // ---@field trackHeight? number Track height (default: 26)
  /** Track height (default: 26) */
  readonly trackHeight?: number
  // ---@field thumbSize? number Thumb size (default: 22)
  /** Thumb size (default: 22) */
  readonly thumbSize?: number
  // ---@field trackCheckedHoverBorderColor? RGBAColor|string Checked hover track border color
  /** Checked hover track border color */
  readonly trackCheckedHoverBorderColor?: readonly [number, number, number, number?] | string
  // ---@field trackDisabledBorderColor? RGBAColor|string Disabled track border color
  /** Disabled track border color */
  readonly trackDisabledBorderColor?: readonly [number, number, number, number?] | string
}
/** 在 TSX 布局中声明 Toggle 控件。 */
declare class Toggle extends MakerWidgetComponent<MakerToggleProps> {}
