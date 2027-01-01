// Widgets/Calendar.lua
/** Calendar 控件支持的事件回调。 */
interface MakerCalendarEvents extends MakerWidgetEvents {
  // ---@field onDateSelect? fun(calendar: Calendar, date: table) Date selection callback
  /** Date selection callback */
  readonly onDateSelect: (
    this: void,
    calendar: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerCalendarProps
    },
    date: MakerDate,
  ) => void
  // ---@field onMonthChange? fun(calendar: Calendar, year: number, month: number) Month change callback
  /** Month change callback */
  readonly onMonthChange: (
    this: void,
    calendar: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerCalendarProps
    },
    year: number,
    month: number,
  ) => void
  // ---@field onEventClick? fun(calendar: Calendar, events: table[], date: table) Event click callback
  /** Event click callback */
  readonly onEventClick: (
    this: void,
    calendar: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerCalendarProps
    },
    events: readonly MakerUiTable[],
    date: MakerDate,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Calendar 控件可绑定的事件及回调类型。 */
  readonly Calendar: MakerCalendarEvents
}
/** Calendar 控件可配置的布局、样式和行为属性。 */
interface MakerCalendarProps extends MakerWidgetProps, MakerEventFields<MakerCalendarEvents> {
  // ---@field prevIcon? string Previous-month glyph; nil keeps the built-in triangle
  /** Previous-month glyph; nil keeps the built-in triangle */
  readonly prevIcon?: string
  // ---@field nextIcon? string Next-month glyph; nil keeps the built-in triangle
  /** Next-month glyph; nil keeps the built-in triangle */
  readonly nextIcon?: string
  // ---@field navIconSize? number Navigation glyph size in logical pixels; defaults to 75 percent of button size
  /** Navigation glyph size in logical pixels; defaults to 75 percent of button size */
  readonly navIconSize?: number
  // ---@field navBtnBorderWidth? number Navigation button stroke width (default: 0).
  /** Navigation button stroke width (default: 0). */
  readonly navBtnBorderWidth?: number
  // ---@field navBtnBorderColor? RGBAColor|string Navigation stroke color; defaults to theme border.
  /** Navigation stroke color; defaults to theme border. */
  readonly navBtnBorderColor?: readonly [number, number, number, number?] | string
  // ---@field variant? string "default" | "compact" | "full" (default: "default")
  /** "default" | "compact" | "full" (default: "default") */
  readonly variant?: 'default' | 'compact' | 'full'
  // ---@field showWeekNumbers? boolean Show week numbers column
  /** Show week numbers column */
  readonly showWeekNumbers?: boolean
  // ---@field firstDayOfWeek? number 0 = Sunday, 1 = Monday (default: 0)
  /** 0 = Sunday, 1 = Monday (default: 0) */
  readonly firstDayOfWeek?: number
  // ---@field year? number Initial year
  /** Initial year */
  readonly year?: number
  // ---@field month? number Initial month
  /** Initial month */
  readonly month?: number
  // ---@field selectedDate? table Initial selected date {year, month, day}
  /** Initial selected date {year, month, day} */
  readonly selectedDate?: MakerUiTable
  // ---@field events? table[] Calendar events array
  /** Calendar events array */
  readonly events?: ReadonlyArray<MakerUiTable>
  // ---@field cellSize? number Cell size in pixels (default: 40)
  /** Cell size in pixels (default: 40) */
  readonly cellSize?: number
  // ---@field headerHeight? number Header height (default: 48)
  /** Header height (default: 48) */
  readonly headerHeight?: number
  // ---@field weekdayHeight? number Weekday row height (default: 32)
  /** Weekday row height (default: 32) */
  readonly weekdayHeight?: number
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
  // ---@field selectedDayBoxShadow? table|false Selected day cell shadow; false disables shadow
  /** Selected day cell shadow; false disables shadow */
  readonly selectedDayBoxShadow?: MakerUiTable | false
  // ---@field monthTitleFormat? string Month title format, e.g. yyyy年m月
  /** Month title format, e.g. yyyy年m月 */
  readonly monthTitleFormat?: string
  // ---@field monthNames? string[] Month names for title formatting
  /** Month names for title formatting */
  readonly monthNames?: ReadonlyArray<string>
  // ---@field weekdayNames? string[] Weekday labels for header
  /** Weekday labels for header */
  readonly weekdayNames?: ReadonlyArray<string>
  // ---@field cellBorderRadius? number Day cell border radius (default: circle)
  /** Day cell border radius (default: circle) */
  readonly cellBorderRadius?: number
}
/** 在 TSX 布局中声明 Calendar 控件。 */
declare class Calendar extends MakerWidgetComponent<MakerCalendarProps> {}
