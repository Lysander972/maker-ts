// Widgets/Svg.lua
interface MakerSvgEvents extends MakerWidgetEvents {
  // ---@field onClick? fun(widget: Svg, event: PointerEvent)
  readonly onClick: (
    this: void,
    widget: MakerRuntimeWidget & { readonly props: MakerSvgProps },
    event?: MakerPointerEvent,
  ) => void
}
interface MakerEventSchema {
  readonly Svg: MakerSvgEvents
}
interface MakerSvgProps
  extends Omit<MakerWidgetProps, 'onClick'>, MakerEventFields<MakerSvgEvents> {
  // ---@field src? string Preloaded or explicitly downloaded SVG resource path.
  readonly src?: MakerAsset
  // ---@field objectFit? "contain"|"cover"|"fill"|"none" Centered fitting; defaults to contain.
  readonly objectFit?: 'contain' | 'cover' | 'fill' | 'none'
}
declare function Svg(props: MakerSvgProps): MakerUiPage
