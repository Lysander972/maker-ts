// Components/VirtualList.lua
/** VirtualList 控件支持的事件回调。 */
interface MakerVirtualListEvents extends MakerWidgetEvents {
  // ---@field onItemClick? fun(data: any, index: integer, widget: Widget) Item click callback
  /** Item click callback */
  readonly onItemClick: (
    this: void,
    data: MakerUiData,
    index: number,
    widget: MakerRuntimeWidget,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** VirtualList 控件可绑定的事件及回调类型。 */
  readonly VirtualList: MakerVirtualListEvents
}
/** VirtualList 控件可配置的布局、样式和行为属性。 */
interface MakerVirtualListProps extends MakerWidgetProps, MakerEventFields<MakerVirtualListEvents> {
  // ---@field data? table Array of data items (default: empty)
  /** Array of data items (default: empty) */
  readonly data?: MakerUiTable
  // ---@field itemHeight number Height of each item row (required)
  /** Height of each item row (required) */
  readonly itemHeight: number
  // ---@field itemGap? number Gap between items (default: 0)
  /** Gap between items (default: 0) */
  readonly itemGap?: number
  // ---@field viewportHeight? number Viewport height in pixels (required if height is percentage) TODO: auto-delay pool init, remove this requirement
  /** Viewport height in pixels (required if height is percentage) TODO: auto-delay pool init, remove this requirement */
  readonly viewportHeight?: number
  // ---@field poolBuffer? number Extra items in pool beyond visible (default: 3)
  /** Extra items in pool beyond visible (default: 3) */
  readonly poolBuffer?: number
  // ---@field showScrollbar? boolean Show scrollbar (default: true)
  /** Show scrollbar (default: true) */
  readonly showScrollbar?: boolean
  // ---@field bounces? boolean Enable bounce effect (default: true)
  /** Enable bounce effect (default: true) */
  readonly bounces?: boolean
}
/** 在 TSX 布局中声明 VirtualList 控件。 */
declare class VirtualList extends MakerWidgetComponent<MakerVirtualListProps> {}
