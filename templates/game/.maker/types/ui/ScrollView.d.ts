// Widgets/ScrollView.lua
interface MakerScrollViewProps extends MakerWidgetProps, MakerContainer {
  readonly scrollX?: boolean
  readonly scrollY?: boolean
  readonly showScrollbar?: boolean
  readonly scrollbarInteractive?: boolean
  readonly allowOverflow?: boolean

  // ---@field bounces? boolean Enable bounce effect at edges
  readonly bounces?: boolean
  // ---@field scrollSnapType? string "y mandatory" | "y proximity" | "x mandatory" | "x proximity"
  readonly scrollSnapType?: string
}
declare function ScrollView(props: MakerScrollViewProps): MakerUiPage
