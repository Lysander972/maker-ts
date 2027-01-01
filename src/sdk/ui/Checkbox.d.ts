// Widgets/Checkbox.lua
/** Checkbox 控件支持的事件回调。 */
interface MakerCheckboxEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(self: Checkbox, checked: boolean) Change callback
  /** Change callback */
  readonly onChange: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerCheckboxProps
    },
    checked: boolean,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Checkbox 控件可绑定的事件及回调类型。 */
  readonly Checkbox: MakerCheckboxEvents
}
/** Checkbox 控件可配置的布局、样式和行为属性。 */
interface MakerCheckboxProps extends MakerWidgetProps, MakerEventFields<MakerCheckboxEvents> {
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

  // ---@field checkIcon? string Optional checked-state glyph; nil keeps the built-in checkmark
  /** Optional checked-state glyph; nil keeps the built-in checkmark */
  readonly checkIcon?: string
  // ---@field checkIconSize? number Glyph size in logical pixels; defaults to the box size
  /** Glyph size in logical pixels; defaults to the box size */
  readonly checkIconSize?: number
  // ---@field checkedBorderWidth? number Checked outline width; falls back to borderWidth.
  /** Checked outline width; falls back to borderWidth. */
  readonly checkedBorderWidth?: number
  // ---@field uncheckedBorderWidth? number Unchecked outline width; falls back to borderWidth.
  /** Unchecked outline width; falls back to borderWidth. */
  readonly uncheckedBorderWidth?: number
  // ---@field checkedBorderRadius? number Checked corner radius; falls back to borderRadius.
  /** Checked corner radius; falls back to borderRadius. */
  readonly checkedBorderRadius?: number
  // ---@field uncheckedBorderRadius? number Unchecked corner radius; falls back to borderRadius.
  /** Unchecked corner radius; falls back to borderRadius. */
  readonly uncheckedBorderRadius?: number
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
  // ---@field size? number Checkbox size (default: 20)
  /** Checkbox size (default: 20) */
  readonly size?: number
  // ---@field uncheckedBorderColor? RGBAColor|string Unchecked border color
  /** Unchecked border color */
  readonly uncheckedBorderColor?: readonly [number, number, number, number?] | string
  // ---@field uncheckedHoverBorderColor? RGBAColor|string Unchecked hover border color
  /** Unchecked hover border color */
  readonly uncheckedHoverBorderColor?: readonly [number, number, number, number?] | string
  // ---@field checkedBorderColor? RGBAColor|string Checked border color
  /** Checked border color */
  readonly checkedBorderColor?: readonly [number, number, number, number?] | string
  // ---@field checkedHoverBorderColor? RGBAColor|string Checked hover border color
  /** Checked hover border color */
  readonly checkedHoverBorderColor?: readonly [number, number, number, number?] | string
  // ---@field uncheckedBgColor? RGBAColor|string Unchecked background color
  /** Unchecked background color */
  readonly uncheckedBgColor?: readonly [number, number, number, number?] | string
  // ---@field uncheckedHoverBgColor? RGBAColor|string Unchecked hover background color
  /** Unchecked hover background color */
  readonly uncheckedHoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field checkedHoverBgColor? RGBAColor|string Checked hover background color
  /** Checked hover background color */
  readonly checkedHoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field checkedPressedBgColor? RGBAColor|string Checked pressed background color
  /** Checked pressed background color */
  readonly checkedPressedBgColor?: readonly [number, number, number, number?] | string
  // ---@field disabledBorderColor? RGBAColor|string Disabled border color
  /** Disabled border color */
  readonly disabledBorderColor?: readonly [number, number, number, number?] | string
}
/** 在 TSX 布局中声明 Checkbox 控件。 */
declare class Checkbox extends MakerWidgetComponent<MakerCheckboxProps> {}
