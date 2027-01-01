// Widgets/DatePicker.lua
/** DatePicker 控件支持的事件回调。 */
interface MakerDatePickerEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(picker: DatePicker, value: table) Value change callback
  /** Value change callback */
  readonly onChange: (
    this: void,
    picker: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerDatePickerProps
    },
    value: MakerDateSelection,
  ) => void
  // ---@field onOpen? fun(picker: DatePicker) Open callback
  /** Open callback */
  readonly onOpen: (
    this: void,
    picker: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerDatePickerProps
    },
  ) => void
  // ---@field onClose? fun(picker: DatePicker) Close callback
  /** Close callback */
  readonly onClose: (
    this: void,
    picker: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerDatePickerProps
    },
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** DatePicker 控件可绑定的事件及回调类型。 */
  readonly DatePicker: MakerDatePickerEvents
}
/** DatePicker 控件可配置的布局、样式和行为属性。 */
interface MakerDatePickerProps extends MakerWidgetProps, MakerEventFields<MakerDatePickerEvents> {
  // ---@field prevIcon? string Previous-month glyph; nil keeps the built-in triangle
  /** Previous-month glyph; nil keeps the built-in triangle */
  readonly prevIcon?: string
  // ---@field nextIcon? string Next-month glyph; nil keeps the built-in triangle
  /** Next-month glyph; nil keeps the built-in triangle */
  readonly nextIcon?: string
  // ---@field navIconSize? number Navigation glyph size in logical pixels; defaults to 75 percent of button size
  /** Navigation glyph size in logical pixels; defaults to 75 percent of button size */
  readonly navIconSize?: number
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
  // ---@field todayBtnFontFamily? string Today button font family; defaults to the field family.
  /** Today button font family; defaults to the field family. */
  readonly todayBtnFontFamily?: string
  // ---@field todayBtnFontWeight? string Today button font weight (default: bold).
  /** Today button font weight (default: bold). */
  readonly todayBtnFontWeight?: string
  // ---@field size? string "sm" | "md" | "lg" (default: "md")
  /** "sm" | "md" | "lg" (default: "md") */
  readonly size?: 'sm' | 'md' | 'lg'
  // ---@field placeholder? string Placeholder text (default: "Select date")
  /** Placeholder text (default: "Select date") */
  readonly placeholder?: string
  // ---@field format? string Date format string (default: "yyyy-mm-dd")
  /** Date format string (default: "yyyy-mm-dd") */
  readonly format?: string
  // ---@field variant? string "outlined" | "filled" | "standard" (default: "outlined")
  /** "outlined" | "filled" | "standard" (default: "outlined") */
  readonly variant?: 'outlined' | 'filled' | 'standard'
  // ---@field disabled? boolean Disable the picker
  /** Disable the picker */
  readonly disabled?: boolean
  // ---@field readOnly? boolean Read-only mode
  /** Read-only mode */
  readonly readOnly?: boolean
  // ---@field minDate? table Minimum date {year, month, day}
  /** Minimum date {year, month, day} */
  readonly minDate?: MakerUiTable
  // ---@field maxDate? table Maximum date {year, month, day}
  /** Maximum date {year, month, day} */
  readonly maxDate?: MakerUiTable
  // ---@field selectionMode? string "single" | "range" | "multiple" (default: "single")
  /** "single" | "range" | "multiple" (default: "single") */
  readonly selectionMode?: 'single' | 'range' | 'multiple'
  // ---@field value? table Initial value {year, month, day}
  /** Initial value {year, month, day} */
  readonly value?: MakerUiTable
  // ---@field selectedDate? table Alias for value
  /** Alias for value */
  readonly selectedDate?: MakerUiTable
  // ---@field rangeStart? table Range start date
  /** Range start date */
  readonly rangeStart?: MakerUiTable
  // ---@field rangeEnd? table Range end date
  /** Range end date */
  readonly rangeEnd?: MakerUiTable
  // ---@field selectedDates? table[] Multiple selected dates
  /** Multiple selected dates */
  readonly selectedDates?: ReadonlyArray<MakerUiTable>
  // ---@field primaryColor? RGBAColor|string Primary color override
  /** Primary color override */
  readonly primaryColor?: readonly [number, number, number, number?] | string
  // ---@field fontSize? number Custom font size
  /** Custom font size */
  readonly fontSize?: number
  // ---@field cellSize? number Calendar cell size
  /** Calendar cell size */
  readonly cellSize?: number
  // ---@field headerSize? number Calendar header (month/year) font size in pt
  /** Calendar header (month/year) font size in pt */
  readonly headerSize?: number
  // ---@field weekdayFontSize? number Popup weekday row font size in pt (default: field fontSize × 0.85)
  /** Popup weekday row font size in pt (default: field fontSize × 0.85) */
  readonly weekdayFontSize?: number
  // ---@field dayFontSize? number Popup day cell font size in pt (default: field fontSize)
  /** Popup day cell font size in pt (default: field fontSize) */
  readonly dayFontSize?: number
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
  // ---@field showIcon? boolean Show built-in field icon/dropdown affordance (default: false)
  /** Show built-in field icon/dropdown affordance (default: false) */
  readonly showIcon?: boolean
  // ---@field trailing? Widget|string Custom trailing content inside the field
  /** Custom trailing content inside the field */
  readonly trailing?: string
  // ---@field monthTitleFormat? string Popup month title format, e.g. yyyy年m月
  /** Popup month title format, e.g. yyyy年m月 */
  readonly monthTitleFormat?: string
  // ---@field monthNames? string[] Month names for popup title
  /** Month names for popup title */
  readonly monthNames?: ReadonlyArray<string>
  // ---@field monthNamesShort? string[] Short month names for popup title
  /** Short month names for popup title */
  readonly monthNamesShort?: ReadonlyArray<string>
  // ---@field weekdayNames? string[] Weekday labels for popup header
  /** Weekday labels for popup header */
  readonly weekdayNames?: ReadonlyArray<string>
  // ---@field monthFontWeight? string Font weight for month title (default: fontWeight)
  /** Font weight for month title (default: fontWeight) */
  readonly monthFontWeight?: string
  // ---@field weekdayFontWeight? string Font weight for weekday labels (default: fontWeight)
  /** Font weight for weekday labels (default: fontWeight) */
  readonly weekdayFontWeight?: string
  // ---@field dayFontWeight? string Font weight for day numbers (default: fontWeight)
  /** Font weight for day numbers (default: fontWeight) */
  readonly dayFontWeight?: string
  // ---@field selectedFontWeight? string Font weight for selected day (default: dayFontWeight or fontWeight)
  /** Font weight for selected day (default: dayFontWeight or fontWeight) */
  readonly selectedFontWeight?: string
  // ---@field todayBtnRadius? number|table Today button border radius (default: 4)
  /** Today button border radius (default: 4) */
  readonly todayBtnRadius?: number | MakerUiTable
  // ---@field todayLabel? string Today button text (default: Today)
  /** Today button text (default: Today) */
  readonly todayLabel?: string
  // ---@field todayBtnCornerShape? "round"|"bevel" Today button contour, sized by todayBtnRadius
  /** Today button contour, sized by todayBtnRadius */
  readonly todayBtnCornerShape?: 'round' | 'bevel'
  // ---@field todayIcon? Widget|string Today button leading icon widget or text
  /** Today button leading icon widget or text */
  readonly todayIcon?: string
  // ---@field todayIconColor? RGBAColor|string Today button icon color
  /** Today button icon color */
  readonly todayIconColor?: readonly [number, number, number, number?] | string
  // ---@field todayBtnBoxShadow? table|false Today button shadow; false disables shadow
  /** Today button shadow; false disables shadow */
  readonly todayBtnBoxShadow?: MakerUiTable | false
  // ---@field selectedDayBoxShadow? table|false Selected day cell shadow; false disables shadow
  /** Selected day cell shadow; false disables shadow */
  readonly selectedDayBoxShadow?: MakerUiTable | false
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
  // ---@field navBtnHoverBgColor? RGBAColor|string Navigation button hover background color
  /** Navigation button hover background color */
  readonly navBtnHoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field dayHoverBgColor? RGBAColor|string Day cell hover background color
  /** Day cell hover background color */
  readonly dayHoverBgColor?: readonly [number, number, number, number?] | string
}
/** 在 TSX 布局中声明 DatePicker 控件。 */
declare class DatePicker extends MakerWidgetComponent<MakerDatePickerProps> {}
