// Widgets/Alert.lua
/** Alert 控件支持的事件回调。 */
interface MakerAlertEvents extends MakerWidgetEvents {
  // ---@field onClose? fun(self: Alert) Close callback
  /** Close callback */
  readonly onClose: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerAlertProps
    },
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Alert 控件可绑定的事件及回调类型。 */
  readonly Alert: MakerAlertEvents
}
/** Alert 控件可配置的布局、样式和行为属性。 */
interface MakerAlertProps extends MakerWidgetProps, MakerEventFields<MakerAlertEvents> {
  /** Title for Alert. */
  readonly title?: string
  /** Message for Alert. */
  readonly message?: string
  /** Variant for Alert. */
  readonly variant?: 'filled' | 'outlined' | 'standard'
  /** Icon for Alert. */
  readonly icon?: string

  // ---@field severity? string "info" | "success" | "warning" | "error" (default: "info")
  /** "info" | "success" | "warning" | "error" (default: "info") */
  readonly severity?: 'info' | 'success' | 'warning' | 'error'
  // ---@field text? string Alias for message
  /** Alias for message */
  readonly text?: string
  // ---@field size? string "sm" | "md" | "lg" (default: "md")
  /** "sm" | "md" | "lg" (default: "md") */
  readonly size?: 'sm' | 'md' | 'lg'
  // ---@field closable? boolean Show close button
  /** Show close button */
  readonly closable?: boolean
  // ---@field closeable? boolean Alias for closable
  /** Alias for closable */
  readonly closeable?: boolean
  // ---@field dismissible? boolean Alias for closable
  /** Alias for closable */
  readonly dismissible?: boolean
  // ---@field showIcon? boolean Show severity icon (default: true)
  /** Show severity icon (default: true) */
  readonly showIcon?: boolean
  // ---@field severityIcons? table Per-severity icon strings; icon overrides this map, absent entries keep built-in drawing
  /** Per-severity icon strings; icon overrides this map, absent entries keep built-in drawing */
  readonly severityIcons?: MakerUiTable
  // ---@field iconSize? number Custom icon size
  /** Custom icon size */
  readonly iconSize?: number
  // ---@field iconFontSize? number Custom icon glyph font size; defaults to iconSize * 0.8
  /** Custom icon glyph font size; defaults to iconSize * 0.8 */
  readonly iconFontSize?: number
  // ---@field fontSize? number Custom font size
  /** Custom font size */
  readonly fontSize?: number
  // ---@field titleSize? number Custom title font size
  /** Custom title font size */
  readonly titleSize?: number
  // ---@field standardBgColor? RGBAColor|string Standard variant background color
  /** Standard variant background color */
  readonly standardBgColor?: readonly [number, number, number, number?] | string
  // ---@field standardSeverityBgColor? table Standard variant per-severity background color { severity = RGBAColor }
  /** Standard variant per-severity background color { severity = RGBAColor } */
  readonly standardSeverityBgColor?: MakerUiTable
  // ---@field standardSeverityIconColor? table Standard variant per-severity icon color { severity = RGBAColor }
  /** Standard variant per-severity icon color { severity = RGBAColor } */
  readonly standardSeverityIconColor?: MakerUiTable
  // ---@field standardSeverityTitleColor? table Standard variant per-severity title color { severity = RGBAColor }
  /** Standard variant per-severity title color { severity = RGBAColor } */
  readonly standardSeverityTitleColor?: MakerUiTable
  // ---@field standardSeverityTextColor? table Standard variant per-severity message color { severity = RGBAColor }
  /** Standard variant per-severity message color { severity = RGBAColor } */
  readonly standardSeverityTextColor?: MakerUiTable
  // ---@field standardSeverityBorderColor? table Standard variant per-severity border color { severity = RGBAColor }
  /** Standard variant per-severity border color { severity = RGBAColor } */
  readonly standardSeverityBorderColor?: MakerUiTable
  // ---@field action? AlertAction Action button {text, onClick}
  /** Action button {text, onClick} */
  readonly action?: MakerAlertAction
}
/** 在 TSX 布局中声明 Alert 控件。 */
declare class Alert extends MakerWidgetComponent<MakerAlertProps> {}
