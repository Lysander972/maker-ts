// Widgets/Accordion.lua
interface MakerAccordionEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(self: Accordion, expandedItems: table) Expansion change callback
  readonly onChange: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerAccordionProps },
    expandedItems: readonly (string | number)[],
  ) => void
}
interface MakerEventSchema {
  readonly Accordion: MakerAccordionEvents
}
interface MakerAccordionProps extends MakerWidgetProps, MakerEventFields<MakerAccordionEvents> {
  // ---@field items? AccordionItem[] Accordion items
  readonly items?: ReadonlyArray<MakerAccordionItem>
  // ---@field variant? string "default" | "outlined" | "separated" (default: "default")
  readonly variant?: 'default' | 'outlined' | 'separated'
  // ---@field allowMultiple? boolean Allow multiple items expanded
  readonly allowMultiple?: boolean
  // ---@field expandedItems? table List of expanded item ids
  readonly expandedItems?: MakerUiTable
  // ---@field bgColor? RGBAColor|string Container background fill color
  readonly bgColor?: readonly [number, number, number, number?] | string
  // ---@field headerExpandedBgColor? RGBAColor|string Expanded header background color
  readonly headerExpandedBgColor?: readonly [number, number, number, number?] | string
  // ---@field collapsedHeaderBgColor? RGBAColor|string Collapsed header background color
  readonly collapsedHeaderBgColor?: readonly [number, number, number, number?] | string
  // ---@field hoverBgColor? RGBAColor|string Header hover background color
  readonly hoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field expandedHoverBgColor? RGBAColor|string Expanded header hover color (defaults to hoverBgColor)
  readonly expandedHoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field expandIcon? string Glyph shown while collapsed (defaults to a drawn chevron)
  readonly expandIcon?: string
  // ---@field collapseIcon? string Glyph shown while expanded (defaults to a drawn chevron)
  readonly collapseIcon?: string
  // ---@field indicatorSize? number Indicator size in logical pixels (default: 12)
  readonly indicatorSize?: number
  // ---@field expandedHeaderBorderRadius? number|table Radius for expanded header background
  readonly expandedHeaderBorderRadius?: number | MakerUiTable
  // ---@field lastHeaderBorderRadius? number|table Radius for bottom header/content background
  readonly lastHeaderBorderRadius?: number | MakerUiTable
  // ---@field headerFontSize? number Header text font size in pt (default: Theme.FontSizeOf("body"))
  readonly headerFontSize?: number
  // ---@field headerFontWeight? string Font weight for header text (default: fontWeight)
  readonly headerFontWeight?: string
  // ---@field indicatorCollapsedColor? RGBAColor|string Indicator color when item is collapsed
  readonly indicatorCollapsedColor?: readonly [number, number, number, number?] | string
  // ---@field indicatorExpandedColor? RGBAColor|string Indicator color when item is expanded
  readonly indicatorExpandedColor?: readonly [number, number, number, number?] | string
  // ---@field contentTextColor? RGBAColor|string Text color for string content
  readonly contentTextColor?: readonly [number, number, number, number?] | string
  // ---@field contentFontSize? number Font size for string content
  readonly contentFontSize?: number
  // ---@field contentFontWeight? string Font weight for string content
  readonly contentFontWeight?: string
  // ---@field headerHeight? number Height of header (default: 48)
  readonly headerHeight?: number
  // ---@field animationDuration? number Animation duration in seconds (default: 0.2)
  readonly animationDuration?: number
  // ---@field showDividers? boolean Show dividers between items (default: true)
  readonly showDividers?: boolean
  // ---@field itemDividerColor? RGBAColor|string Divider color between accordion items
  readonly itemDividerColor?: readonly [number, number, number, number?] | string
  // ---@field headerDividerColor? RGBAColor|string Divider color below expanded header
  readonly headerDividerColor?: readonly [number, number, number, number?] | string
  // ---@field contentDividerColor? RGBAColor|string Divider color at top of expanded content
  readonly contentDividerColor?: readonly [number, number, number, number?] | string
  // ---@field dividerWidth? number Divider line width
  readonly dividerWidth?: number
}
declare function Accordion(props: MakerAccordionProps): MakerUiPage
