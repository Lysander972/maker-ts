// Widgets/List.lua
interface MakerListEvents extends MakerWidgetEvents {
  // ---@field onSelect? fun(self: List, selected: table|nil) Selection change callback
  readonly onSelect: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerListProps },
    selected: string | number | readonly (string | number)[] | undefined,
  ) => void
  // ---@field onItemClick? fun(self: List, item: UI.ListItemData) Item click callback
  readonly onItemClick: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerListProps },
    item: MakerListItemData,
  ) => void
  // ---@field onItemDoubleClick? fun(self: List, item: UI.ListItemData) Item double-click callback
  readonly onItemDoubleClick: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerListProps },
    item: MakerListItemData,
  ) => void
}
interface MakerEventSchema {
  readonly List: MakerListEvents
}
interface MakerListProps extends MakerWidgetProps, MakerEventFields<MakerListEvents> {
  // ---@field itemSelectedFontWeight? string Selected enabled item font weight; defaults to fontWeight.
  readonly itemSelectedFontWeight?: string
  // ---@field items? UI.ListItemData[] List of items
  readonly items?: ReadonlyArray<MakerListItemData>
  // ---@field variant? string "simple" | "inset" | "dense" (default: "simple")
  readonly variant?: 'simple' | 'inset' | 'dense'
  // ---@field selectable? boolean Enable item selection
  readonly selectable?: boolean
  // ---@field multiSelect? boolean Allow multiple selection
  readonly multiSelect?: boolean
  // ---@field selected? table Selected item id(s)
  readonly selected?: MakerUiTable
  // ---@field showDividers? boolean Show dividers between all items
  readonly showDividers?: boolean
  // ---@field dividerInset? number Divider left/right inset (nil = item padding; 0 = flush to edges)
  readonly dividerInset?: number
  // ---@field dividerColor? RGBAColor|string Divider line color (nil = Theme.Color("border") @ 20%)
  readonly dividerColor?: readonly [number, number, number, number?] | string
  // ---@field expandable? boolean Enable nested list expansion
  readonly expandable?: boolean
  // ---@field selectedItemBorderRadius? number|table Radius for selected item background
  readonly selectedItemBorderRadius?: number | MakerUiTable
  // ---@field fontSize? number Primary text font size in pt (default: variant preset)
  readonly fontSize?: number
  // ---@field secondaryFontSize? number Secondary text font size in pt (default: fontSize - 2 in base px)
  readonly secondaryFontSize?: number
}
declare function List(props: MakerListProps): MakerUiPage
