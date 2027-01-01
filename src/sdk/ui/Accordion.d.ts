// Widgets/Accordion.lua
/** Accordion 控件支持的事件回调。 */
interface MakerAccordionEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(self: Accordion, expandedItems: table) Expansion change callback
  /** Expansion change callback */
  readonly onChange: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerAccordionProps
    },
    expandedItems: readonly (string | number)[],
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Accordion 控件可绑定的事件及回调类型。 */
  readonly Accordion: MakerAccordionEvents
}
/** Accordion 控件可配置的布局、样式和行为属性。 */
interface MakerAccordionProps extends MakerWidgetProps, MakerEventFields<MakerAccordionEvents> {
  // ---@field items? AccordionItem[] Accordion items
  /** Accordion items */
  readonly items?: ReadonlyArray<MakerAccordionItem>
  // ---@field variant? string "default" | "outlined" | "separated" (default: "default")
  /** "default" | "outlined" | "separated" (default: "default") */
  readonly variant?: 'default' | 'outlined' | 'separated'
  // ---@field allowMultiple? boolean Allow multiple items expanded
  /** Allow multiple items expanded */
  readonly allowMultiple?: boolean
  // ---@field expandedItems? table List of expanded item ids
  /** List of expanded item ids */
  readonly expandedItems?: MakerUiTable
  // ---@field bgColor? RGBAColor|string Container background fill color
  /** Container background fill color */
  readonly bgColor?: readonly [number, number, number, number?] | string
  // ---@field headerExpandedBgColor? RGBAColor|string Expanded header background color
  /** Expanded header background color */
  readonly headerExpandedBgColor?: readonly [number, number, number, number?] | string
  // ---@field collapsedHeaderBgColor? RGBAColor|string Collapsed header background color
  /** Collapsed header background color */
  readonly collapsedHeaderBgColor?: readonly [number, number, number, number?] | string
  // ---@field hoverBgColor? RGBAColor|string Header hover background color
  /** Header hover background color */
  readonly hoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field expandedHoverBgColor? RGBAColor|string Expanded header hover color (defaults to hoverBgColor)
  /** Expanded header hover color (defaults to hoverBgColor) */
  readonly expandedHoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field expandIcon? string Glyph shown while collapsed (defaults to a drawn chevron)
  /** Glyph shown while collapsed (defaults to a drawn chevron) */
  readonly expandIcon?: string
  // ---@field collapseIcon? string Glyph shown while expanded (defaults to a drawn chevron)
  /** Glyph shown while expanded (defaults to a drawn chevron) */
  readonly collapseIcon?: string
  // ---@field indicatorSize? number Indicator size in logical pixels (default: 12)
  /** Indicator size in logical pixels (default: 12) */
  readonly indicatorSize?: number
  // ---@field expandedHeaderBorderRadius? number|table Radius for expanded header background
  /** Radius for expanded header background */
  readonly expandedHeaderBorderRadius?: number | MakerUiTable
  // ---@field lastHeaderBorderRadius? number|table Radius for bottom header/content background
  /** Radius for bottom header/content background */
  readonly lastHeaderBorderRadius?: number | MakerUiTable
  // ---@field headerFontSize? number Header text font size in pt (default: Theme.FontSizeOf("body"))
  /** Header text font size in pt (default: Theme.FontSizeOf("body")) */
  readonly headerFontSize?: number
  // ---@field headerFontWeight? string Font weight for header text (default: fontWeight)
  /** Font weight for header text (default: fontWeight) */
  readonly headerFontWeight?: string
  // ---@field indicatorCollapsedColor? RGBAColor|string Indicator color when item is collapsed
  /** Indicator color when item is collapsed */
  readonly indicatorCollapsedColor?: readonly [number, number, number, number?] | string
  // ---@field indicatorExpandedColor? RGBAColor|string Indicator color when item is expanded
  /** Indicator color when item is expanded */
  readonly indicatorExpandedColor?: readonly [number, number, number, number?] | string
  // ---@field contentTextColor? RGBAColor|string Text color for string content
  /** Text color for string content */
  readonly contentTextColor?: readonly [number, number, number, number?] | string
  // ---@field contentFontSize? number Font size for string content
  /** Font size for string content */
  readonly contentFontSize?: number
  // ---@field contentFontWeight? string Font weight for string content
  /** Font weight for string content */
  readonly contentFontWeight?: string
  // ---@field headerHeight? number Height of header (default: 48)
  /** Height of header (default: 48) */
  readonly headerHeight?: number
  // ---@field animationDuration? number Animation duration in seconds (default: 0.2)
  /** Animation duration in seconds (default: 0.2) */
  readonly animationDuration?: number
  // ---@field showDividers? boolean Show dividers between items (default: true)
  /** Show dividers between items (default: true) */
  readonly showDividers?: boolean
  // ---@field itemDividerColor? RGBAColor|string Divider color between accordion items
  /** Divider color between accordion items */
  readonly itemDividerColor?: readonly [number, number, number, number?] | string
  // ---@field headerDividerColor? RGBAColor|string Divider color below expanded header
  /** Divider color below expanded header */
  readonly headerDividerColor?: readonly [number, number, number, number?] | string
  // ---@field contentDividerColor? RGBAColor|string Divider color at top of expanded content
  /** Divider color at top of expanded content */
  readonly contentDividerColor?: readonly [number, number, number, number?] | string
  // ---@field dividerWidth? number Divider line width
  /** Divider line width */
  readonly dividerWidth?: number
}
/** 在 TSX 布局中声明 Accordion 控件。 */
declare class Accordion extends MakerWidgetComponent<MakerAccordionProps> {}
