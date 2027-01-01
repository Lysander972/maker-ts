// Widgets/ColorPicker.lua
/** ColorPicker 控件支持的事件回调。 */
interface MakerColorPickerEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(picker: ColorPicker, value: table) Value change callback
  /** Value change callback */
  readonly onChange: (
    this: void,
    picker: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerColorPickerProps
    },
    value: MakerColor,
  ) => void
  // ---@field onOpen? fun(picker: ColorPicker) Open callback
  /** Open callback */
  readonly onOpen: (
    this: void,
    picker: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerColorPickerProps
    },
  ) => void
  // ---@field onClose? fun(picker: ColorPicker) Close callback
  /** Close callback */
  readonly onClose: (
    this: void,
    picker: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerColorPickerProps
    },
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** ColorPicker 控件可绑定的事件及回调类型。 */
  readonly ColorPicker: MakerColorPickerEvents
}
/** ColorPicker 控件可配置的布局、样式和行为属性。 */
interface MakerColorPickerProps extends MakerWidgetProps, MakerEventFields<MakerColorPickerEvents> {
  // ---@field fieldCornerShape? "round"|"bevel" Trigger contour; does not affect the SV area
  /** Trigger contour; does not affect the SV area */
  readonly fieldCornerShape?: 'round' | 'bevel'
  // ---@field fieldBorderRadius? number|table Trigger corner sizes in logical pixels
  /** Trigger corner sizes in logical pixels */
  readonly fieldBorderRadius?: number | MakerUiTable
  // ---@field popupCornerShape? "round"|"bevel" Popup contour; does not affect sliders or swatches
  /** Popup contour; does not affect sliders or swatches */
  readonly popupCornerShape?: 'round' | 'bevel'
  // ---@field popupBorderRadius? number|table Popup corner sizes in logical pixels
  /** Popup corner sizes in logical pixels */
  readonly popupBorderRadius?: number | MakerUiTable
  // ---@field size? string "sm" | "md" | "lg" (default: "md")
  /** "sm" | "md" | "lg" (default: "md") */
  readonly size?: 'sm' | 'md' | 'lg'
  // ---@field variant? string "outlined" | "filled" (default: "outlined")
  /** "outlined" | "filled" (default: "outlined") */
  readonly variant?: 'outlined' | 'filled'
  // ---@field disabled? boolean Disable the picker
  /** Disable the picker */
  readonly disabled?: boolean
  // ---@field showAlpha? boolean Show alpha channel slider
  /** Show alpha channel slider */
  readonly showAlpha?: boolean
  // ---@field showInput? boolean Show hex input (default: true)
  /** Show hex input (default: true) */
  readonly showInput?: boolean
  // ---@field showPresets? boolean Show preset colors (default: true)
  /** Show preset colors (default: true) */
  readonly showPresets?: boolean
  // ---@field presets? string[] Custom preset colors array
  /** Custom preset colors array */
  readonly presets?: ReadonlyArray<string>
  // ---@field value? table Initial value {r, g, b, a} or {h, s, v, a}
  /** Initial value {r, g, b, a} or {h, s, v, a} */
  readonly value?: MakerUiTable
  // ---@field color? string Initial hex color
  /** Initial hex color */
  readonly color?: string
  // ---@field fontSize? number Custom font size
  /** Custom font size */
  readonly fontSize?: number
  // ---@field pickerSize? number Color picker popup size
  /** Color picker popup size */
  readonly pickerSize?: number
  // ---@field swatchSize? number Preset swatch size
  /** Preset swatch size */
  readonly swatchSize?: number
  // ---@field fieldFontSize? number Font size (pt) for field text (default: fontSize from size preset)
  /** Font size (pt) for field text (default: fontSize from size preset) */
  readonly fieldFontSize?: number
  // ---@field fieldIdleBorderColor? RGBAColor|string Field border color when closed
  /** Field border color when closed */
  readonly fieldIdleBorderColor?: readonly [number, number, number, number?] | string
  // ---@field fieldIdleBorderWidth? number Field border width when closed
  /** Field border width when closed */
  readonly fieldIdleBorderWidth?: number
  // ---@field fieldOpenBorderColor? RGBAColor|string Field border color when popup is open
  /** Field border color when popup is open */
  readonly fieldOpenBorderColor?: readonly [number, number, number, number?] | string
  // ---@field fieldOpenBorderWidth? number Field border width when popup is open
  /** Field border width when popup is open */
  readonly fieldOpenBorderWidth?: number
  // ---@field fieldTextColor? RGBAColor|string Field value text color
  /** Field value text color */
  readonly fieldTextColor?: readonly [number, number, number, number?] | string
  // ---@field iconColor? RGBAColor|string Field dropdown icon color
  /** Field dropdown icon color */
  readonly iconColor?: readonly [number, number, number, number?] | string
  // ---@field showIcon? boolean Show dropdown icon (default: true)
  /** Show dropdown icon (default: true) */
  readonly showIcon?: boolean
  // ---@field trailing? Widget|string Custom trailing content inside the field
  /** Custom trailing content inside the field */
  readonly trailing?: string
  // ---@field fieldSwatchRadius? number Border radius for the color swatch inside the field (default: borderRadius)
  /** Border radius for the color swatch inside the field (default: borderRadius) */
  readonly fieldSwatchRadius?: number
  // ---@field fieldSwatchBorderWidth? number Border width for the color swatch inside the field (default: 1)
  /** Border width for the color swatch inside the field (default: 1) */
  readonly fieldSwatchBorderWidth?: number
  // ---@field fieldSwatchBorderColor? RGBAColor|string Border color for the color swatch inside the field
  /** Border color for the color swatch inside the field */
  readonly fieldSwatchBorderColor?: readonly [number, number, number, number?] | string
  // ---@field sliderRadius? number Hue/Alpha slider track radius (default: 4)
  /** Hue/Alpha slider track radius (default: 4) */
  readonly sliderRadius?: number
  // ---@field presetRadius? number Preset swatch radius (default: 4)
  /** Preset swatch radius (default: 4) */
  readonly presetRadius?: number
  // ---@field popupBgColor? RGBAColor|string Popup panel background color (default: surface)
  /** Popup panel background color (default: surface) */
  readonly popupBgColor?: readonly [number, number, number, number?] | string
  // ---@field popupBackgroundGradient? table Popup panel background gradient drawn over popupBgColor
  /** Popup panel background gradient drawn over popupBgColor */
  readonly popupBackgroundGradient?: MakerUiTable
  // ---@field popupBoxShadow? table|false Popup panel shadow array; false disables the default shadow
  /** Popup panel shadow array; false disables the default shadow */
  readonly popupBoxShadow?: MakerUiTable | false
  // ---@field popupBorderColor? RGBAColor|string Popup panel border color
  /** Popup panel border color */
  readonly popupBorderColor?: readonly [number, number, number, number?] | string
  // ---@field popupBorderWidth? number Popup panel border width
  /** Popup panel border width */
  readonly popupBorderWidth?: number
  // ---@field svPickerBorderColor? RGBAColor|string Saturation/value picker border color
  /** Saturation/value picker border color */
  readonly svPickerBorderColor?: readonly [number, number, number, number?] | string
  // ---@field svPickerBorderWidth? number Saturation/value picker border width
  /** Saturation/value picker border width */
  readonly svPickerBorderWidth?: number
  // ---@field svCursorFillColor? RGBAColor|string|false Saturation/value cursor fill color; false disables fill
  /** Saturation/value cursor fill color; false disables fill */
  readonly svCursorFillColor?: readonly [number, number, number, number?] | string | false
  // ---@field svCursorBorderColor? RGBAColor|string Saturation/value cursor border color
  /** Saturation/value cursor border color */
  readonly svCursorBorderColor?: readonly [number, number, number, number?] | string
  // ---@field svCursorBorderWidth? number Saturation/value cursor border width
  /** Saturation/value cursor border width */
  readonly svCursorBorderWidth?: number
  // ---@field svCursorSize? number Saturation/value cursor size (default: 16)
  /** Saturation/value cursor size (default: 16) */
  readonly svCursorSize?: number
  // ---@field sliderBorderColor? RGBAColor|string Hue/alpha slider border color
  /** Hue/alpha slider border color */
  readonly sliderBorderColor?: readonly [number, number, number, number?] | string
  // ---@field sliderBorderWidth? number Hue/alpha slider border width
  /** Hue/alpha slider border width */
  readonly sliderBorderWidth?: number
  // ---@field presetBorderColor? RGBAColor|string Preset swatch border color
  /** Preset swatch border color */
  readonly presetBorderColor?: readonly [number, number, number, number?] | string
  // ---@field presetBorderWidth? number Preset swatch border width
  /** Preset swatch border width */
  readonly presetBorderWidth?: number
  // ---@field presetHoverBorderColor? RGBAColor|string Preset swatch hover border color
  /** Preset swatch hover border color */
  readonly presetHoverBorderColor?: readonly [number, number, number, number?] | string
  // ---@field presetHoverBorderWidth? number Preset swatch hover border width
  /** Preset swatch hover border width */
  readonly presetHoverBorderWidth?: number
}
/** 在 TSX 布局中声明 ColorPicker 控件。 */
declare class ColorPicker extends MakerWidgetComponent<MakerColorPickerProps> {}
