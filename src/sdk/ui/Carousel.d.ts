// Widgets/Carousel.lua
/** Carousel 控件支持的事件回调。 */
interface MakerCarouselEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(carousel: Carousel, index: number) Slide change callback
  /** Slide change callback */
  readonly onChange: (
    this: void,
    carousel: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerCarouselProps
    },
    index: number,
  ) => void
  // ---@field onSlideStart? fun(carousel: Carousel, from: number, to: number) Slide animation start callback
  /** Slide animation start callback */
  readonly onSlideStart: (
    this: void,
    carousel: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerCarouselProps
    },
    from: number,
    to: number,
  ) => void
  // ---@field onSlideEnd? fun(carousel: Carousel, from: number, to: number) Slide animation end callback
  /** Slide animation end callback */
  readonly onSlideEnd: (
    this: void,
    carousel: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerCarouselProps
    },
    from: number,
    to: number,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Carousel 控件可绑定的事件及回调类型。 */
  readonly Carousel: MakerCarouselEvents
}
/** Carousel 控件可配置的布局、样式和行为属性。 */
interface MakerCarouselProps
  extends MakerWidgetProps, MakerContainer, MakerEventFields<MakerCarouselEvents> {
  /** Transition for Carousel. */
  readonly transition?: 'slide' | 'fade' | 'none'
  // ---@field items? table[] Carousel slide items array
  /** Carousel slide items array */
  readonly items?: ReadonlyArray<MakerUiTable>
  // ---@field initialIndex? number Initial slide index (default: 1)
  /** Initial slide index (default: 1) */
  readonly initialIndex?: number
  // ---@field autoPlay? boolean Enable auto-play
  /** Enable auto-play */
  readonly autoPlay?: boolean
  // ---@field autoPlayInterval? number Auto-play interval in seconds (default: 3)
  /** Auto-play interval in seconds (default: 3) */
  readonly autoPlayInterval?: number
  // ---@field pauseOnHover? boolean Pause auto-play on hover (default: true)
  /** Pause auto-play on hover (default: true) */
  readonly pauseOnHover?: boolean
  // ---@field showArrows? boolean Show navigation arrows (default: true)
  /** Show navigation arrows (default: true) */
  readonly showArrows?: boolean
  // ---@field showIndicators? boolean Show page indicators (default: true)
  /** Show page indicators (default: true) */
  readonly showIndicators?: boolean
  // ---@field indicatorPosition? string "bottom" | "top" (default: "bottom")
  /** "bottom" | "top" (default: "bottom") */
  readonly indicatorPosition?: 'bottom' | 'top'
  // ---@field arrowStyle? string "inside" | "outside" (default: "inside")
  /** "inside" | "outside" (default: "inside") */
  readonly arrowStyle?: 'inside' | 'outside'
  // ---@field transitionDuration? number Transition duration in seconds (default: 0.3)
  /** Transition duration in seconds (default: 0.3) */
  readonly transitionDuration?: number
  // ---@field loop? boolean Enable infinite loop (default: true)
  /** Enable infinite loop (default: true) */
  readonly loop?: boolean
  // ---@field arrowSize? number Arrow button size (default: 40)
  /** Arrow button size (default: 40) */
  readonly arrowSize?: number
  // ---@field indicatorSize? number Indicator dot size (default: 10)
  /** Indicator dot size (default: 10) */
  readonly indicatorSize?: number
  // ---@field indicatorGap? number Gap between indicators (default: 8)
  /** Gap between indicators (default: 8) */
  readonly indicatorGap?: number
  // ---@field indicatorBorderRadius? number Indicator dot corner radius (default: borderRadius or size/2)
  /** Indicator dot corner radius (default: borderRadius or size/2) */
  readonly indicatorBorderRadius?: number
  // ---@field dotColor? RGBAColor|string Inactive dot color (default: {255,255,255,100})
  /** Inactive dot color (default: {255,255,255,100}) */
  readonly dotColor?: readonly [number, number, number, number?] | string
  // ---@field activeDotColor? RGBAColor|string Active dot color (default: {255,255,255,255})
  /** Active dot color (default: {255,255,255,255}) */
  readonly activeDotColor?: readonly [number, number, number, number?] | string
  // ---@field dotActiveColor? RGBAColor|string Legacy alias for activeDotColor
  /** Legacy alias for activeDotColor */
  readonly dotActiveColor?: readonly [number, number, number, number?] | string
  // ---@field arrowBorderColor? RGBAColor|string Arrow button border color (default: Theme.Color("border"))
  /** Arrow button border color (default: Theme.Color("border")) */
  readonly arrowBorderColor?: readonly [number, number, number, number?] | string
  // ---@field arrowBorderWidth? number|table Arrow button border width: number (uniform) or {top,right,bottom,left} for depth
  /** Arrow button border width: number (uniform) or {top,right,bottom,left} for depth */
  readonly arrowBorderWidth?: number | MakerUiTable
  // ---@field arrowPadding? number|table Arrow icon inset; vertical offset lifts the chevron for depth
  /** Arrow icon inset; vertical offset lifts the chevron for depth */
  readonly arrowPadding?: number | MakerUiTable
  // ---@field arrowBorderRadius? number Arrow button border radius (default: size/2 = circle)
  /** Arrow button border radius (default: size/2 = circle) */
  readonly arrowBorderRadius?: number
  // ---@field arrowBoxShadow? table Arrow button shadow
  /** Arrow button shadow */
  readonly arrowBoxShadow?: MakerUiTable
  // ---@field arrowHoverBoxShadow? table Arrow button hover shadow
  /** Arrow button hover shadow */
  readonly arrowHoverBoxShadow?: MakerUiTable
  // ---@field arrowIconColor? RGBAColor|string Arrow icon (chevron) color (default: white)
  /** Arrow icon (chevron) color (default: white) */
  readonly arrowIconColor?: readonly [number, number, number, number?] | string
}
/** 在 TSX 布局中声明 Carousel 控件。 */
declare class Carousel extends MakerWidgetComponent<MakerCarouselProps> {}
