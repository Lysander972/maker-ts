// Components/VirtualList.lua
interface MakerVirtualListEvents extends MakerWidgetEvents {
  // ---@field onItemClick? fun(data: any, index: integer, widget: Widget) Item click callback
  readonly onItemClick: (
    this: void,
    data: MakerUiData,
    index: number,
    widget: MakerRuntimeWidget,
  ) => void
}
interface MakerEventSchema {
  readonly VirtualList: MakerVirtualListEvents
}
interface MakerVirtualListProps extends MakerWidgetProps, MakerEventFields<MakerVirtualListEvents> {
  // ---@field data? table Array of data items (default: empty)
  readonly data?: MakerUiTable
  // ---@field itemHeight number Height of each item row (required)
  readonly itemHeight: number
  // ---@field itemGap? number Gap between items (default: 0)
  readonly itemGap?: number
  // ---@field viewportHeight? number Viewport height in pixels (required if height is percentage) TODO: auto-delay pool init, remove this requirement
  readonly viewportHeight?: number
  // ---@field poolBuffer? number Extra items in pool beyond visible (default: 3)
  readonly poolBuffer?: number
  // ---@field showScrollbar? boolean Show scrollbar (default: true)
  readonly showScrollbar?: boolean
  // ---@field bounces? boolean Enable bounce effect (default: true)
  readonly bounces?: boolean
}
declare function VirtualList(props: MakerVirtualListProps): MakerUiPage
