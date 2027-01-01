// Widgets/Svg.lua
/** Svg 控件支持的事件回调。 */
interface MakerSvgEvents extends MakerWidgetEvents {
  // ---@field onClick? fun(widget: Svg, event: PointerEvent)
  /** 点击控件时触发，回调接收控件实例和可选指针事件。 */
  readonly onClick: (
    this: void,
    widget: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerSvgProps
    },
    event?: MakerPointerEvent,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Svg 控件可绑定的事件及回调类型。 */
  readonly Svg: MakerSvgEvents
}
/** Svg 控件可配置的布局、样式和行为属性。 */
interface MakerSvgProps
  extends Omit<MakerWidgetProps, 'onClick'>, MakerEventFields<MakerSvgEvents> {
  // ---@field src? string Preloaded or explicitly downloaded SVG resource path.
  /** Preloaded or explicitly downloaded SVG resource path. */
  readonly src?: MakerAsset
  // ---@field objectFit? "contain"|"cover"|"fill"|"none" Centered fitting; defaults to contain.
  /** Centered fitting; defaults to contain. */
  readonly objectFit?: 'contain' | 'cover' | 'fill' | 'none'
}
/** 在 TSX 布局中声明 Svg 控件。 */
declare class Svg extends MakerWidgetComponent<MakerSvgProps> {}
