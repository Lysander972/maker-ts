// Widgets/Alert.lua
interface MakerAlertEvents extends MakerWidgetEvents {
  // ---@field onClose? fun(self: Alert) Close callback
  readonly onClose: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerAlertProps },
  ) => void
}
interface MakerEventSchema {
  readonly Alert: MakerAlertEvents
}
interface MakerAlertProps extends MakerWidgetProps, MakerEventFields<MakerAlertEvents> {
  readonly title?: string
  readonly message?: string
  readonly variant?: 'filled' | 'outlined' | 'standard'
  readonly icon?: string

  // ---@field severity? string "info" | "success" | "warning" | "error" (default: "info")
  readonly severity?: 'info' | 'success' | 'warning' | 'error'
  // ---@field text? string Alias for message
  readonly text?: string
  // ---@field size? string "sm" | "md" | "lg" (default: "md")
  readonly size?: 'sm' | 'md' | 'lg'
  // ---@field closable? boolean Show close button
  readonly closable?: boolean
  // ---@field closeable? boolean Alias for closable
  readonly closeable?: boolean
  // ---@field dismissible? boolean Alias for closable
  readonly dismissible?: boolean
  // ---@field showIcon? boolean Show severity icon (default: true)
  readonly showIcon?: boolean
  // ---@field severityIcons? table Per-severity icon strings; icon overrides this map, absent entries keep built-in drawing
  readonly severityIcons?: MakerUiTable
  // ---@field iconSize? number Custom icon size
  readonly iconSize?: number
  // ---@field iconFontSize? number Custom icon glyph font size; defaults to iconSize * 0.8
  readonly iconFontSize?: number
  // ---@field fontSize? number Custom font size
  readonly fontSize?: number
  // ---@field titleSize? number Custom title font size
  readonly titleSize?: number
  // ---@field standardBgColor? RGBAColor|string Standard variant background color
  readonly standardBgColor?: readonly [number, number, number, number?] | string
  // ---@field standardSeverityBgColor? table Standard variant per-severity background color { severity = RGBAColor }
  readonly standardSeverityBgColor?: MakerUiTable
  // ---@field standardSeverityIconColor? table Standard variant per-severity icon color { severity = RGBAColor }
  readonly standardSeverityIconColor?: MakerUiTable
  // ---@field standardSeverityTitleColor? table Standard variant per-severity title color { severity = RGBAColor }
  readonly standardSeverityTitleColor?: MakerUiTable
  // ---@field standardSeverityTextColor? table Standard variant per-severity message color { severity = RGBAColor }
  readonly standardSeverityTextColor?: MakerUiTable
  // ---@field standardSeverityBorderColor? table Standard variant per-severity border color { severity = RGBAColor }
  readonly standardSeverityBorderColor?: MakerUiTable
  // ---@field action? AlertAction Action button {text, onClick}
  readonly action?: MakerAlertAction
}
declare function Alert(props: MakerAlertProps): MakerUiPage
