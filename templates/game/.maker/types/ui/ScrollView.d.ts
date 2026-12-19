// Widgets/ScrollView.lua
interface MakerScrollViewEvents extends MakerWidgetEvents {
  // ---@field onScroll? fun(self: ScrollView, scrollX: number, scrollY: number) Scroll callback
  readonly onScroll: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerScrollViewProps },
    scrollX: number,
    scrollY: number,
  ) => void
}
interface MakerEventSchema {
  readonly ScrollView: MakerScrollViewEvents
}
interface MakerScrollViewProps
  extends MakerWidgetProps, MakerContainer, MakerEventFields<MakerScrollViewEvents> {
  readonly scrollX?: boolean
  readonly scrollY?: boolean
  readonly showScrollbar?: boolean
  readonly scrollbarInteractive?: boolean
  readonly allowOverflow?: boolean

  // ---@field bounces? boolean Enable bounce effect at edges
  readonly bounces?: boolean
  // ---@field scrollSnapType? string "y mandatory" | "y proximity" | "x mandatory" | "x proximity"
  readonly scrollSnapType?: 'y mandatory' | 'y proximity' | 'x mandatory' | 'x proximity'
}
declare function ScrollView(props: MakerScrollViewProps): MakerUiPage
