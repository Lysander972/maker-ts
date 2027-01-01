// Widgets/ScrollView.lua
/** ScrollView 控件支持的事件回调。 */
interface MakerScrollViewEvents extends MakerWidgetEvents {
  // ---@field onScroll? fun(self: ScrollView, scrollX: number, scrollY: number) Scroll callback
  /** Scroll callback */
  readonly onScroll: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerScrollViewProps
    },
    scrollX: number,
    scrollY: number,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** ScrollView 控件可绑定的事件及回调类型。 */
  readonly ScrollView: MakerScrollViewEvents
}
/** ScrollView 控件可配置的布局、样式和行为属性。 */
interface MakerScrollViewProps
  extends MakerWidgetProps, MakerContainer, MakerEventFields<MakerScrollViewEvents> {
  /** Scroll X for ScrollView. */
  readonly scrollX?: boolean
  /** Scroll Y for ScrollView. */
  readonly scrollY?: boolean
  /** Show scrollbar for ScrollView. */
  readonly showScrollbar?: boolean
  /** Scrollbar interactive for ScrollView. */
  readonly scrollbarInteractive?: boolean
  /** Allow overflow for ScrollView. */
  readonly allowOverflow?: boolean

  // ---@field bounces? boolean Enable bounce effect at edges
  /** Enable bounce effect at edges */
  readonly bounces?: boolean
  // ---@field scrollSnapType? string "y mandatory" | "y proximity" | "x mandatory" | "x proximity"
  /** "y mandatory" | "y proximity" | "x mandatory" | "x proximity" */
  readonly scrollSnapType?: 'y mandatory' | 'y proximity' | 'x mandatory' | 'x proximity'
}
/** 在 TSX 布局中声明 ScrollView 控件。 */
declare class ScrollView extends MakerWidgetComponent<MakerScrollViewProps> {}
