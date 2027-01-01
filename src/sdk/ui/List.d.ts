// Widgets/List.lua
/** List 控件支持的事件回调。 */
interface MakerListEvents extends MakerWidgetEvents {
  // ---@field onSelect? fun(self: List, selected: table|nil) Selection change callback
  /** Selection change callback */
  readonly onSelect: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerListProps
    },
    selected: string | number | readonly (string | number)[] | undefined,
  ) => void
  // ---@field onItemClick? fun(self: List, item: UI.ListItemData) Item click callback
  /** Item click callback */
  readonly onItemClick: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerListProps
    },
    item: MakerListItemData,
  ) => void
  // ---@field onItemDoubleClick? fun(self: List, item: UI.ListItemData) Item double-click callback
  /** Item double-click callback */
  readonly onItemDoubleClick: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerListProps
    },
    item: MakerListItemData,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** List 控件可绑定的事件及回调类型。 */
  readonly List: MakerListEvents
}
/** List 控件可配置的布局、样式和行为属性。 */
interface MakerListProps extends MakerWidgetProps, MakerEventFields<MakerListEvents> {
  // ---@field itemSelectedFontWeight? string Selected enabled item font weight; defaults to fontWeight.
  /** Selected enabled item font weight; defaults to fontWeight. */
  readonly itemSelectedFontWeight?: string
  // ---@field items? UI.ListItemData[] List of items
  /** List of items */
  readonly items?: ReadonlyArray<MakerListItemData>
  // ---@field variant? string "simple" | "inset" | "dense" (default: "simple")
  /** "simple" | "inset" | "dense" (default: "simple") */
  readonly variant?: 'simple' | 'inset' | 'dense'
  // ---@field selectable? boolean Enable item selection
  /** Enable item selection */
  readonly selectable?: boolean
  // ---@field multiSelect? boolean Allow multiple selection
  /** Allow multiple selection */
  readonly multiSelect?: boolean
  // ---@field selected? table Selected item id(s)
  /** Selected item id(s) */
  readonly selected?: MakerUiTable
  // ---@field showDividers? boolean Show dividers between all items
  /** Show dividers between all items */
  readonly showDividers?: boolean
  // ---@field dividerInset? number Divider left/right inset (nil = item padding; 0 = flush to edges)
  /** Divider left/right inset (nil = item padding; 0 = flush to edges) */
  readonly dividerInset?: number
  // ---@field dividerColor? RGBAColor|string Divider line color (nil = Theme.Color("border") @ 20%)
  /** Divider line color (nil = Theme.Color("border") @ 20%) */
  readonly dividerColor?: readonly [number, number, number, number?] | string
  // ---@field expandable? boolean Enable nested list expansion
  /** Enable nested list expansion */
  readonly expandable?: boolean
  // ---@field selectedItemBorderRadius? number|table Radius for selected item background
  /** Radius for selected item background */
  readonly selectedItemBorderRadius?: number | MakerUiTable
  // ---@field fontSize? number Primary text font size in pt (default: variant preset)
  /** Primary text font size in pt (default: variant preset) */
  readonly fontSize?: number
  // ---@field secondaryFontSize? number Secondary text font size in pt (default: fontSize - 2 in base px)
  /** Secondary text font size in pt (default: fontSize - 2 in base px) */
  readonly secondaryFontSize?: number
}
/** 在 TSX 布局中声明 List 控件。 */
declare class List extends MakerWidgetComponent<MakerListProps> {}
