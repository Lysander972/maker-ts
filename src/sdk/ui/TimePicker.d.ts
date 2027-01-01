// Widgets/TimePicker.lua
/** TimePicker 控件支持的事件回调。 */
interface MakerTimePickerEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(picker: TimePicker, value: table) Value change callback
  /** Value change callback */
  readonly onChange: (
    this: void,
    picker: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTimePickerProps
    },
    value: MakerTime | undefined,
  ) => void
  // ---@field onOpen? fun(picker: TimePicker) Open callback
  /** Open callback */
  readonly onOpen: (
    this: void,
    picker: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTimePickerProps
    },
  ) => void
  // ---@field onClose? fun(picker: TimePicker) Close callback
  /** Close callback */
  readonly onClose: (
    this: void,
    picker: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTimePickerProps
    },
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** TimePicker 控件可绑定的事件及回调类型。 */
  readonly TimePicker: MakerTimePickerEvents
}
/** TimePicker 控件可配置的布局、样式和行为属性。 */
interface MakerTimePickerProps extends MakerWidgetProps, MakerEventFields<MakerTimePickerEvents> {
  // ---@field fieldBorderRadius? number|table Trigger corner sizes in logical pixels
  /** Trigger corner sizes in logical pixels */
  readonly fieldBorderRadius?: number | MakerUiTable
  // ---@field popupBorderRadius? number|table Popup corner sizes in logical pixels
  /** Popup corner sizes in logical pixels */
  readonly popupBorderRadius?: number | MakerUiTable
  // ---@field fieldCornerShape? "round"|"bevel" Trigger contour, sized by fieldBorderRadius
  /** Trigger contour, sized by fieldBorderRadius */
  readonly fieldCornerShape?: 'round' | 'bevel'
  // ---@field popupCornerShape? "round"|"bevel" Popup contour, sized by popupBorderRadius
  /** Popup contour, sized by popupBorderRadius */
  readonly popupCornerShape?: 'round' | 'bevel'
  // ---@field size? string "sm" | "md" | "lg" (default: "md")
  /** "sm" | "md" | "lg" (default: "md") */
  readonly size?: 'sm' | 'md' | 'lg'
  // ---@field placeholder? string Placeholder text (default: "Select time")
  /** Placeholder text (default: "Select time") */
  readonly placeholder?: string
  // ---@field variant? string "outlined" | "filled" | "standard" (default: "outlined")
  /** "outlined" | "filled" | "standard" (default: "outlined") */
  readonly variant?: 'outlined' | 'filled' | 'standard'
  // ---@field disabled? boolean Disable the picker
  /** Disable the picker */
  readonly disabled?: boolean
  // ---@field readOnly? boolean Read-only mode
  /** Read-only mode */
  readonly readOnly?: boolean
  // ---@field use24Hour? boolean Use 24-hour format (default: true)
  /** Use 24-hour format (default: true) */
  readonly use24Hour?: boolean
  // ---@field showSeconds? boolean Show seconds column
  /** Show seconds column */
  readonly showSeconds?: boolean
  // ---@field minuteStep? number Minute step (1, 5, 10, 15, 30)
  /** Minute step (1, 5, 10, 15, 30) */
  readonly minuteStep?: number
  // ---@field secondStep? number Second step
  /** Second step */
  readonly secondStep?: number
  // ---@field minTime? table Minimum time {hour, minute, second}
  /** Minimum time {hour, minute, second} */
  readonly minTime?: MakerUiTable
  // ---@field maxTime? table Maximum time {hour, minute, second}
  /** Maximum time {hour, minute, second} */
  readonly maxTime?: MakerUiTable
  // ---@field hour? number Initial hour
  /** Initial hour */
  readonly hour?: number
  // ---@field minute? number Initial minute
  /** Initial minute */
  readonly minute?: number
  // ---@field second? number Initial second
  /** Initial second */
  readonly second?: number
  // ---@field value? table Initial value {hour, minute, second}
  /** Initial value {hour, minute, second} */
  readonly value?: MakerUiTable
  // ---@field primaryColor? RGBAColor|string Primary color override
  /** Primary color override */
  readonly primaryColor?: readonly [number, number, number, number?] | string
  // ---@field fontSize? number Custom font size override
  /** Custom font size override */
  readonly fontSize?: number
  // ---@field itemHeight? number Custom item height override
  /** Custom item height override */
  readonly itemHeight?: number
  // ---@field fieldFontSize? number Font size (pt) for field text (default: fontSize from size preset)
  /** Font size (pt) for field text (default: fontSize from size preset) */
  readonly fieldFontSize?: number
  // ---@field fieldFontWeight? string Font weight for field text (default: fontWeight)
  /** Font weight for field text (default: fontWeight) */
  readonly fieldFontWeight?: string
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
  // ---@field placeholderColor? RGBAColor|string Field placeholder text color
  /** Field placeholder text color */
  readonly placeholderColor?: readonly [number, number, number, number?] | string
  // ---@field iconColor? RGBAColor|string Built-in field icon color
  /** Built-in field icon color */
  readonly iconColor?: readonly [number, number, number, number?] | string
  // ---@field showIcon? boolean Show built-in field icon (default: false)
  /** Show built-in field icon (default: false) */
  readonly showIcon?: boolean
  // ---@field trailing? Widget|string Custom trailing content inside the field
  /** Custom trailing content inside the field */
  readonly trailing?: string
  // ---@field selectedFontWeight? string Font weight for selected time item (default: fontWeight)
  /** Font weight for selected time item (default: fontWeight) */
  readonly selectedFontWeight?: string
  // ---@field selectedFontSize? number Font size for selected time item (default: fontSize)
  /** Font size for selected time item (default: fontSize) */
  readonly selectedFontSize?: number
  // ---@field selectedItemBorderRadius? number Border radius for selected time item (default: borderRadius)
  /** Border radius for selected time item (default: borderRadius) */
  readonly selectedItemBorderRadius?: number
  // ---@field selectedItemBoxShadow? table|false Selected time item shadow
  /** Selected time item shadow */
  readonly selectedItemBoxShadow?: MakerUiTable | false
  // ---@field columnSelectedItemBoxShadow? table Per-column selected item shadow { hour = boxShadow, minute = boxShadow, second = boxShadow, ampm = boxShadow }
  /** Per-column selected item shadow { hour = boxShadow, minute = boxShadow, second = boxShadow, ampm = boxShadow } */
  readonly columnSelectedItemBoxShadow?: MakerUiTable
  // ---@field itemHoverBorderRadius? number Border radius for hovered time item (default: borderRadius)
  /** Border radius for hovered time item (default: borderRadius) */
  readonly itemHoverBorderRadius?: number
  // ---@field itemHoverBgColor? RGBAColor|string Hovered time item background color
  /** Hovered time item background color */
  readonly itemHoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field columnDividerColor? RGBAColor|string Time column divider color
  /** Time column divider color */
  readonly columnDividerColor?: readonly [number, number, number, number?] | string
  // ---@field columnDividerWidth? number Time column divider width
  /** Time column divider width */
  readonly columnDividerWidth?: number
  // ---@field popupBgColor? RGBAColor|string Popup panel background color (default: surface)
  /** Popup panel background color (default: surface) */
  readonly popupBgColor?: readonly [number, number, number, number?] | string
  // ---@field popupBackgroundGradient? table Popup panel background gradient drawn over popupBgColor
  /** Popup panel background gradient drawn over popupBgColor */
  readonly popupBackgroundGradient?: MakerUiTable
  // ---@field popupBoxShadow? table|false Popup panel shadow; false disables the default shadow
  /** Popup panel shadow; false disables the default shadow */
  readonly popupBoxShadow?: MakerUiTable | false
  // ---@field popupBorderColor? RGBAColor|string Popup panel border color
  /** Popup panel border color */
  readonly popupBorderColor?: readonly [number, number, number, number?] | string
}
/** 在 TSX 布局中声明 TimePicker 控件。 */
declare class TimePicker extends MakerWidgetComponent<MakerTimePickerProps> {}
