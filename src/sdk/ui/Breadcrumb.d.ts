// Widgets/Breadcrumb.lua
interface MakerBreadcrumbEvents extends MakerWidgetEvents {
  // ---@field onItemClick? fun(breadcrumb: Breadcrumb, item: table, index: number) Item click callback
  readonly onItemClick: (
    this: void,
    breadcrumb: MakerRuntimeWidget & { readonly props: MakerBreadcrumbProps },
    item: MakerUiTable,
    index: number,
  ) => void
}
interface MakerEventSchema {
  readonly Breadcrumb: MakerBreadcrumbEvents
}
interface MakerBreadcrumbProps extends MakerWidgetProps, MakerEventFields<MakerBreadcrumbEvents> {
  // ---@field items? table[] Breadcrumb items array {label, icon, onClick}
  readonly items?: ReadonlyArray<MakerUiTable>
  // ---@field separator? string "slash" | "arrow" | "chevron" | "dot" | "dash" (default: "slash")
  readonly separator?: 'slash' | 'arrow' | 'chevron' | 'dot' | 'dash'
  // ---@field size? string "sm" | "md" | "lg" (default: "md")
  readonly size?: 'sm' | 'md' | 'lg'
  // ---@field fontSize? number Custom font size
  readonly fontSize?: number
  // ---@field maxItems? number Max items before collapse (0 = no limit)
  readonly maxItems?: number
  // ---@field itemsBeforeCollapse? number Items to show before collapse (default: 1)
  readonly itemsBeforeCollapse?: number
  // ---@field itemsAfterCollapse? number Items to show after collapse (default: 2)
  readonly itemsAfterCollapse?: number
  // ---@field showHomeIcon? boolean Show home icon on first item (default: true)
  readonly showHomeIcon?: boolean
  // ---@field linkColor? RGBAColor|string Clickable link text color (default: textSecondary)
  readonly linkColor?: readonly [number, number, number, number?] | string
  // ---@field hoverColor? RGBAColor|string Hovered link text color (default: primary)
  readonly hoverColor?: readonly [number, number, number, number?] | string
  // ---@field currentColor? RGBAColor|string Current page text color (default: text)
  readonly currentColor?: readonly [number, number, number, number?] | string
  // ---@field separatorColor? RGBAColor|string Separator text color (default: textSecondary)
  readonly separatorColor?: readonly [number, number, number, number?] | string
}
declare function Breadcrumb(props: MakerBreadcrumbProps): MakerUiPage
