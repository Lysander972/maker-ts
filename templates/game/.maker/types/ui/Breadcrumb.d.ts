// Widgets/Breadcrumb.lua
interface MakerBreadcrumbProps extends MakerWidgetProps {
  // ---@field items? table[] Breadcrumb items array {label, icon, onClick}
  readonly items?: ReadonlyArray<MakerUiTable>
  // ---@field separator? string "slash" | "arrow" | "chevron" | "dot" | "dash" (default: "slash")
  readonly separator?: string
  // ---@field size? string "sm" | "md" | "lg" (default: "md")
  readonly size?: string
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
