// Widgets/Menu.lua
/** Menu 控件支持的事件回调。 */
interface MakerMenuEvents extends MakerWidgetEvents {
  // ---@field onItemClick? fun(self: Menu, item: MenuItem) Item click callback
  /** Item click callback */
  readonly onItemClick: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerMenuProps
    },
    item: MakerMenuItem,
    index: number,
  ) => void
  // ---@field onClose? fun(self: Menu) Close callback
  /** Close callback */
  readonly onClose: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerMenuProps
    },
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Menu 控件可绑定的事件及回调类型。 */
  readonly Menu: MakerMenuEvents
}
/** Menu 控件可配置的布局、样式和行为属性。 */
interface MakerMenuProps extends MakerWidgetProps, MakerEventFields<MakerMenuEvents> {
  // ---@field headerBgColor? RGBAColor|string Header row background; omitted leaves it transparent.
  /** Header row background; omitted leaves it transparent. */
  readonly headerBgColor?: readonly [number, number, number, number?] | string
  // ---@field headerFontSize? number Header row font size in points; defaults to 85% of item size.
  /** Header row font size in points; defaults to 85% of item size. */
  readonly headerFontSize?: number
  // ---@field headerFontWeight? string Header row weight; defaults to fontWeight.
  /** Header row weight; defaults to fontWeight. */
  readonly headerFontWeight?: string
  // ---@field headerTextColor? RGBAColor|string Header row text color; defaults to textSecondary.
  /** Header row text color; defaults to textSecondary. */
  readonly headerTextColor?: readonly [number, number, number, number?] | string
  // ---@field items? MenuItem[] Menu items
  /** Menu items */
  readonly items?: ReadonlyArray<MakerMenuItem>
  // ---@field size? string "sm" | "md" | "lg" (default: "md")
  /** "sm" | "md" | "lg" (default: "md") */
  readonly size?: 'sm' | 'md' | 'lg'
  // ---@field variant? string "elevated" | "outlined" | "flat" (default: "elevated")
  /** "elevated" | "outlined" | "flat" (default: "elevated") */
  readonly variant?: 'elevated' | 'outlined' | 'flat'
  // ---@field dense? boolean Use dense layout
  /** Use dense layout */
  readonly dense?: boolean
  // ---@field showIcons? boolean Show icons (default: true)
  /** Show icons (default: true) */
  readonly showIcons?: boolean
  // ---@field showShortcuts? boolean Show shortcuts (default: true)
  /** Show shortcuts (default: true) */
  readonly showShortcuts?: boolean
  // ---@field isOpen? boolean Menu open state
  /** Menu open state */
  readonly isOpen?: boolean
  // ---@field anchorX? number Anchor X position
  /** Anchor X position */
  readonly anchorX?: number
  // ---@field anchorY? number Anchor Y position
  /** Anchor Y position */
  readonly anchorY?: number
  // ---@field anchorOrigin? string Anchor origin "top-left" | "top-right" | "bottom-left" | "bottom-right"
  /** Anchor origin "top-left" | "top-right" | "bottom-left" | "bottom-right" */
  readonly anchorOrigin?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  // ---@field fontSize? number Custom font size
  /** Custom font size */
  readonly fontSize?: number
  // ---@field iconSize? number Custom icon size
  /** Custom icon size */
  readonly iconSize?: number
  // ---@field itemBgColor? RGBAColor|string|false Normal item background color; false disables fill
  /** Normal item background color; false disables fill */
  readonly itemBgColor?: readonly [number, number, number, number?] | string | false
  // ---@field itemBoxShadow? table|false Normal item shadow; false disables shadow
  /** Normal item shadow; false disables shadow */
  readonly itemBoxShadow?: MakerUiTable | false
  // ---@field itemHoverFontWeight? string Font weight for hovered/active menu item (default: fontWeight)
  /** Font weight for hovered/active menu item (default: fontWeight) */
  readonly itemHoverFontWeight?: string
  // ---@field itemDisabledTextColor? RGBAColor|string Disabled item text color
  /** Disabled item text color */
  readonly itemDisabledTextColor?: readonly [number, number, number, number?] | string
  // ---@field itemVerticalInset? number Vertical inset for items area from panel top/bottom edge (default: padding)
  /** Vertical inset for items area from panel top/bottom edge (default: padding) */
  readonly itemVerticalInset?: number
  // ---@field itemMargin? number|table Item outer margin: number for all sides or {top,right,bottom,left}
  /** Item outer margin: number for all sides or {top,right,bottom,left} */
  readonly itemMargin?: number | MakerUiTable
  // ---@field itemMarginX? number Item horizontal outer margin
  /** Item horizontal outer margin */
  readonly itemMarginX?: number
  // ---@field itemMarginY? number Item vertical outer margin
  /** Item vertical outer margin */
  readonly itemMarginY?: number
  // ---@field itemGap? number Gap between item/header rows
  /** Gap between item/header rows */
  readonly itemGap?: number
  // ---@field headerItemGap? number Gap after a header row before following items
  /** Gap after a header row before following items */
  readonly headerItemGap?: number
}
/** 在 TSX 布局中声明 Menu 控件。 */
declare class Menu extends MakerWidgetComponent<MakerMenuProps> {}
