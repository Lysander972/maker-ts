// Widgets/Tabs.lua
/** Tabs 控件支持的事件回调。 */
interface MakerTabsEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(self: Tabs, tabId: string|number, tab: TabItem?) Tab change callback
  /** Tab change callback */
  readonly onChange: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTabsProps
    },
    tabId: string | number,
    tab: MakerTabItem | undefined,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Tabs 控件可绑定的事件及回调类型。 */
  readonly Tabs: MakerTabsEvents
}
/** Tabs 控件可配置的布局、样式和行为属性。 */
interface MakerTabsProps extends MakerWidgetProps, MakerEventFields<MakerTabsEvents> {
  // ---@field variantTabWidth? table Per-variant preferred horizontal tab width; shrinks to available space. Vertical headers use tabWidth.
  /** Per-variant preferred horizontal tab width; shrinks to available space. Vertical headers use tabWidth. */
  readonly variantTabWidth?: MakerUiTable
  // ---@field tabs? TabItem[] List of tabs
  /** List of tabs */
  readonly tabs?: ReadonlyArray<MakerTabItem>
  // ---@field activeTab? string|number Currently active tab ID
  /** Currently active tab ID */
  readonly activeTab?: string | number
  // ---@field variant? string "line" | "enclosed" | "pills" (default: "line")
  /** "line" | "enclosed" | "pills" (default: "line") */
  readonly variant?: 'line' | 'enclosed' | 'pills'
  // ---@field orientation? string "horizontal" | "vertical" (default: "horizontal")
  /** "horizontal" | "vertical" (default: "horizontal") */
  readonly orientation?: 'horizontal' | 'vertical'
  // ---@field tabHeight? number Tab height (default: 40)
  /** Tab height (default: 40) */
  readonly tabHeight?: number
  // ---@field tabWidth? number Tab width for vertical orientation (default: 120)
  /** Tab width for vertical orientation (default: 120) */
  readonly tabWidth?: number
  // ---@field activeTextColor? RGBAColor|string Active tab text color
  /** Active tab text color */
  readonly activeTextColor?: readonly [number, number, number, number?] | string
  // ---@field activeFontWeight? string Font weight for active tab (default: fontWeight)
  /** Font weight for active tab (default: fontWeight) */
  readonly activeFontWeight?: string
  // ---@field inactiveTextColor? RGBAColor|string Inactive tab text color (default: textSecondary)
  /** Inactive tab text color (default: textSecondary) */
  readonly inactiveTextColor?: readonly [number, number, number, number?] | string
  // ---@field lineBorderWidth? number Base line border width for line variant (default: 1)
  /** Base line border width for line variant (default: 1) */
  readonly lineBorderWidth?: number
  // ---@field lineBorderColor? RGBAColor|string Base line border color for line variant (default: border)
  /** Base line border color for line variant (default: border) */
  readonly lineBorderColor?: readonly [number, number, number, number?] | string
  // ---@field indicatorThickness? number Active indicator thickness for line variant (default: 3)
  /** Active indicator thickness for line variant (default: 3) */
  readonly indicatorThickness?: number
  // ---@field enclosedPadding? number Enclosed variant inner padding (default: 0)
  /** Enclosed variant inner padding (default: 0) */
  readonly enclosedPadding?: number
  // ---@field pillMargin? number|table Pills variant inset margin: number (uniform) or {top, right, bottom, left} (default: 4)
  /** Pills variant inset margin: number (uniform) or {top, right, bottom, left} (default: 4) */
  readonly pillMargin?: number | MakerUiTable
  // ---@field tabGap? number Gap between tabs (default: 0)
  /** Gap between tabs (default: 0) */
  readonly tabGap?: number
  // ---@field variantTabHeight? table Per-variant tab height { variant_name = number } (overrides tabHeight)
  /** Per-variant tab height { variant_name = number } (overrides tabHeight) */
  readonly variantTabHeight?: MakerUiTable
  // ---@field variantTabGap? table Per-variant tab gap { variant_name = number }
  /** Per-variant tab gap { variant_name = number } */
  readonly variantTabGap?: MakerUiTable
  // ---@field variantBoxShadow? table Per-variant active tab shadow { variant_name = boxShadow_array }
  /** Per-variant active tab shadow { variant_name = boxShadow_array } */
  readonly variantBoxShadow?: MakerUiTable
  // ---@field variantInactiveBoxShadow? table Per-variant inactive tab shadow { variant_name = boxShadow_array }
  /** Per-variant inactive tab shadow { variant_name = boxShadow_array } */
  readonly variantInactiveBoxShadow?: MakerUiTable
  // ---@field variantContainerBgColor? table Per-variant tab header container bg color { variant_name = color }
  /** Per-variant tab header container bg color { variant_name = color } */
  readonly variantContainerBgColor?: MakerUiTable
  // ---@field variantContainerBorderRadius? table Per-variant tab header container radius { variant_name = number|table }
  /** Per-variant tab header container radius { variant_name = number|table } */
  readonly variantContainerBorderRadius?: MakerUiTable
  // ---@field variantContainerBorderColor? table Per-variant tab header container border color { variant_name = color }
  /** Per-variant tab header container border color { variant_name = color } */
  readonly variantContainerBorderColor?: MakerUiTable
  // ---@field variantContainerBorderWidth? table|number Per-variant tab header container border width { variant_name = number }
  /** Per-variant tab header container border width { variant_name = number } */
  readonly variantContainerBorderWidth?: MakerUiTable | number
  // ---@field variantActiveBgColor? table Per-variant active tab bg color { variant_name = color }; line draws a fill only when its entry is set.
  /** Per-variant active tab bg color { variant_name = color }; line draws a fill only when its entry is set. */
  readonly variantActiveBgColor?: MakerUiTable
  // ---@field variantActiveBackgroundGradient? table Per-variant active tab background gradient { variant_name = gradient }
  /** Per-variant active tab background gradient { variant_name = gradient } */
  readonly variantActiveBackgroundGradient?: MakerUiTable
  // ---@field variantInactiveBgColor? table Per-variant inactive tab bg color { variant_name = color }
  /** Per-variant inactive tab bg color { variant_name = color } */
  readonly variantInactiveBgColor?: MakerUiTable
  // ---@field variantActiveTextColor? table Per-variant active tab text color { variant_name = color }
  /** Per-variant active tab text color { variant_name = color } */
  readonly variantActiveTextColor?: MakerUiTable
  // ---@field variantInactiveTextColor? table Per-variant inactive tab text color { variant_name = color }
  /** Per-variant inactive tab text color { variant_name = color } */
  readonly variantInactiveTextColor?: MakerUiTable
  // ---@field variantActiveBorderColor? table Per-variant active tab border color { variant_name = color }
  /** Per-variant active tab border color { variant_name = color } */
  readonly variantActiveBorderColor?: MakerUiTable
  // ---@field variantActiveBorderWidth? table|number Per-variant active tab border width; line requires an explicit table entry, preserving legacy numeric defaults.
  /** Per-variant active tab border width; line requires an explicit table entry, preserving legacy numeric defaults. */
  readonly variantActiveBorderWidth?: MakerUiTable | number
  // ---@field variantInactiveBorderColor? table Per-variant inactive tab border color { variant_name = color }
  /** Per-variant inactive tab border color { variant_name = color } */
  readonly variantInactiveBorderColor?: MakerUiTable
  // ---@field variantInactiveBorderWidth? table|number Per-variant inactive tab border width { variant_name = number }
  /** Per-variant inactive tab border width { variant_name = number } */
  readonly variantInactiveBorderWidth?: MakerUiTable | number
  // ---@field variantBorderInset? table|number Per-variant tab border path inset { variant_name = number }
  /** Per-variant tab border path inset { variant_name = number } */
  readonly variantBorderInset?: MakerUiTable | number
  // ---@field variantBorderRadius? table Per-variant tab border radius { variant_name = number|table }
  /** Per-variant tab border radius { variant_name = number|table } */
  readonly variantBorderRadius?: MakerUiTable
  // ---@field tabHoverBgColor? RGBAColor|string Line variant hover background color (default: {128,128,128,20})
  /** Line variant hover background color (default: {128,128,128,20}) */
  readonly tabHoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field tabHoverRadius? number|table Line variant hover border radius, supports per-corner table (default: 0)
  /** Line variant hover border radius, supports per-corner table (default: 0) */
  readonly tabHoverRadius?: number | MakerUiTable
  // ---@field tabHoverTextColor? RGBAColor|string Line variant hover text color (default: uses normal inactive color)
  /** Line variant hover text color (default: uses normal inactive color) */
  readonly tabHoverTextColor?: readonly [number, number, number, number?] | string
  // ---@field fontSize? number Tab text font size in pt (default: Theme.FontSizeOf("body"))
  /** Tab text font size in pt (default: Theme.FontSizeOf("body")) */
  readonly fontSize?: number
  // ---@field minFontSize? number Minimum auto-fit font size (default: 1)
  /** Minimum auto-fit font size (default: 1) */
  readonly minFontSize?: number
}
/** 在 TSX 布局中声明 Tabs 控件。 */
declare class Tabs extends MakerWidgetComponent<MakerTabsProps> {}
