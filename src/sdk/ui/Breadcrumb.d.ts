// Widgets/Breadcrumb.lua
/** Breadcrumb 控件支持的事件回调。 */
interface MakerBreadcrumbEvents extends MakerWidgetEvents {
  // ---@field onItemClick? fun(breadcrumb: Breadcrumb, item: table, index: number) Item click callback
  /** Item click callback */
  readonly onItemClick: (
    this: void,
    breadcrumb: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerBreadcrumbProps
    },
    item: MakerUiTable,
    index: number,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Breadcrumb 控件可绑定的事件及回调类型。 */
  readonly Breadcrumb: MakerBreadcrumbEvents
}
/** Breadcrumb 控件可配置的布局、样式和行为属性。 */
interface MakerBreadcrumbProps extends MakerWidgetProps, MakerEventFields<MakerBreadcrumbEvents> {
  // ---@field items? table[] Breadcrumb items array {label, icon, onClick}
  /** Breadcrumb items array {label, icon, onClick} */
  readonly items?: ReadonlyArray<MakerUiTable>
  // ---@field separator? string "slash" | "arrow" | "chevron" | "dot" | "dash" (default: "slash")
  /** "slash" | "arrow" | "chevron" | "dot" | "dash" (default: "slash") */
  readonly separator?: 'slash' | 'arrow' | 'chevron' | 'dot' | 'dash'
  // ---@field size? string "sm" | "md" | "lg" (default: "md")
  /** "sm" | "md" | "lg" (default: "md") */
  readonly size?: 'sm' | 'md' | 'lg'
  // ---@field fontSize? number Custom font size
  /** Custom font size */
  readonly fontSize?: number
  // ---@field maxItems? number Max items before collapse (0 = no limit)
  /** Max items before collapse (0 = no limit) */
  readonly maxItems?: number
  // ---@field itemsBeforeCollapse? number Items to show before collapse (default: 1)
  /** Items to show before collapse (default: 1) */
  readonly itemsBeforeCollapse?: number
  // ---@field itemsAfterCollapse? number Items to show after collapse (default: 2)
  /** Items to show after collapse (default: 2) */
  readonly itemsAfterCollapse?: number
  // ---@field showHomeIcon? boolean Show home icon on first item (default: true)
  /** Show home icon on first item (default: true) */
  readonly showHomeIcon?: boolean
  // ---@field linkColor? RGBAColor|string Clickable link text color (default: textSecondary)
  /** Clickable link text color (default: textSecondary) */
  readonly linkColor?: readonly [number, number, number, number?] | string
  // ---@field hoverColor? RGBAColor|string Hovered link text color (default: primary)
  /** Hovered link text color (default: primary) */
  readonly hoverColor?: readonly [number, number, number, number?] | string
  // ---@field currentColor? RGBAColor|string Current page text color (default: text)
  /** Current page text color (default: text) */
  readonly currentColor?: readonly [number, number, number, number?] | string
  // ---@field separatorColor? RGBAColor|string Separator text color (default: textSecondary)
  /** Separator text color (default: textSecondary) */
  readonly separatorColor?: readonly [number, number, number, number?] | string
}
/** 在 TSX 布局中声明 Breadcrumb 控件。 */
declare class Breadcrumb extends MakerWidgetComponent<MakerBreadcrumbProps> {}
