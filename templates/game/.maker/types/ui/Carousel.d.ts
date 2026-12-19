// Widgets/Carousel.lua
interface MakerCarouselEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(carousel: Carousel, index: number) Slide change callback
  readonly onChange: (
    this: void,
    carousel: MakerRuntimeWidget & { readonly props: MakerCarouselProps },
    index: number,
  ) => void
  // ---@field onSlideStart? fun(carousel: Carousel, from: number, to: number) Slide animation start callback
  readonly onSlideStart: (
    this: void,
    carousel: MakerRuntimeWidget & { readonly props: MakerCarouselProps },
    from: number,
    to: number,
  ) => void
  // ---@field onSlideEnd? fun(carousel: Carousel, from: number, to: number) Slide animation end callback
  readonly onSlideEnd: (
    this: void,
    carousel: MakerRuntimeWidget & { readonly props: MakerCarouselProps },
    from: number,
    to: number,
  ) => void
}
interface MakerEventSchema {
  readonly Carousel: MakerCarouselEvents
}
interface MakerCarouselProps
  extends MakerWidgetProps, MakerContainer, MakerEventFields<MakerCarouselEvents> {
  readonly transition?: 'slide' | 'fade' | 'none'
  // ---@field items? table[] Carousel slide items array
  readonly items?: ReadonlyArray<MakerUiTable>
  // ---@field initialIndex? number Initial slide index (default: 1)
  readonly initialIndex?: number
  // ---@field autoPlay? boolean Enable auto-play
  readonly autoPlay?: boolean
  // ---@field autoPlayInterval? number Auto-play interval in seconds (default: 3)
  readonly autoPlayInterval?: number
  // ---@field pauseOnHover? boolean Pause auto-play on hover (default: true)
  readonly pauseOnHover?: boolean
  // ---@field showArrows? boolean Show navigation arrows (default: true)
  readonly showArrows?: boolean
  // ---@field showIndicators? boolean Show page indicators (default: true)
  readonly showIndicators?: boolean
  // ---@field indicatorPosition? string "bottom" | "top" (default: "bottom")
  readonly indicatorPosition?: 'bottom' | 'top'
  // ---@field arrowStyle? string "inside" | "outside" (default: "inside")
  readonly arrowStyle?: 'inside' | 'outside'
  // ---@field transitionDuration? number Transition duration in seconds (default: 0.3)
  readonly transitionDuration?: number
  // ---@field loop? boolean Enable infinite loop (default: true)
  readonly loop?: boolean
  // ---@field arrowSize? number Arrow button size (default: 40)
  readonly arrowSize?: number
  // ---@field indicatorSize? number Indicator dot size (default: 10)
  readonly indicatorSize?: number
  // ---@field indicatorGap? number Gap between indicators (default: 8)
  readonly indicatorGap?: number
  // ---@field indicatorBorderRadius? number Indicator dot corner radius (default: borderRadius or size/2)
  readonly indicatorBorderRadius?: number
  // ---@field dotColor? RGBAColor|string Inactive dot color (default: {255,255,255,100})
  readonly dotColor?: readonly [number, number, number, number?] | string
  // ---@field activeDotColor? RGBAColor|string Active dot color (default: {255,255,255,255})
  readonly activeDotColor?: readonly [number, number, number, number?] | string
  // ---@field dotActiveColor? RGBAColor|string Legacy alias for activeDotColor
  readonly dotActiveColor?: readonly [number, number, number, number?] | string
  // ---@field arrowBorderColor? RGBAColor|string Arrow button border color (default: Theme.Color("border"))
  readonly arrowBorderColor?: readonly [number, number, number, number?] | string
  // ---@field arrowBorderWidth? number|table Arrow button border width: number (uniform) or {top,right,bottom,left} for depth
  readonly arrowBorderWidth?: number | MakerUiTable
  // ---@field arrowPadding? number|table Arrow icon inset; vertical offset lifts the chevron for depth
  readonly arrowPadding?: number | MakerUiTable
  // ---@field arrowBorderRadius? number Arrow button border radius (default: size/2 = circle)
  readonly arrowBorderRadius?: number
  // ---@field arrowBoxShadow? table Arrow button shadow
  readonly arrowBoxShadow?: MakerUiTable
  // ---@field arrowHoverBoxShadow? table Arrow button hover shadow
  readonly arrowHoverBoxShadow?: MakerUiTable
  // ---@field arrowIconColor? RGBAColor|string Arrow icon (chevron) color (default: white)
  readonly arrowIconColor?: readonly [number, number, number, number?] | string
}
declare function Carousel(props: MakerCarouselProps): MakerUiPage
