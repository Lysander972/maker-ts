// Core/Widget.lua
type MakerCorner = number | readonly [number, number]
interface MakerWidgetEvents {
  // ---@field onPointerEnter? fun(event: PointerEvent, widget: Widget)
  readonly onPointerEnter: (
    this: void,
    event: MakerPointerEvent,
    widget: MakerRuntimeWidget,
  ) => void
  // ---@field onPointerLeave? fun(event: PointerEvent, widget: Widget)
  readonly onPointerLeave: (
    this: void,
    event: MakerPointerEvent,
    widget: MakerRuntimeWidget,
  ) => void
  // ---@field onPointerDown? fun(event: PointerEvent, widget: Widget)
  readonly onPointerDown: (this: void, event: MakerPointerEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPointerUp? fun(event: PointerEvent, widget: Widget)
  readonly onPointerUp: (this: void, event: MakerPointerEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPointerMove? fun(event: PointerEvent, widget: Widget)
  readonly onPointerMove: (this: void, event: MakerPointerEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPointerCancel? fun(event: PointerEvent, widget: Widget)
  readonly onPointerCancel: (
    this: void,
    event: MakerPointerEvent,
    widget: MakerRuntimeWidget,
  ) => void
  // ---@field onClick? fun(widget: Widget, event?: PointerEvent)
  readonly onClick: (this: void, widget: MakerRuntimeWidget, event?: MakerPointerEvent) => void
  // ---@field onTap? fun(event: GestureEvent, widget: Widget)
  readonly onTap: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onDoubleTap? fun(event: GestureEvent, widget: Widget)
  readonly onDoubleTap: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onLongPress? fun(event: GestureEvent, widget: Widget)
  readonly onLongPress: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onLongPressStart? fun(event: GestureEvent, widget: Widget)
  readonly onLongPressStart: (
    this: void,
    event: MakerGestureEvent,
    widget: MakerRuntimeWidget,
  ) => void
  // ---@field onLongPressEnd? fun(event: GestureEvent, widget: Widget)
  readonly onLongPressEnd: (
    this: void,
    event: MakerGestureEvent,
    widget: MakerRuntimeWidget,
  ) => void
  // ---@field onSwipe? fun(event: GestureEvent, widget: Widget)
  readonly onSwipe: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onSwipeLeft? fun(event: GestureEvent, widget: Widget)
  readonly onSwipeLeft: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onSwipeRight? fun(event: GestureEvent, widget: Widget)
  readonly onSwipeRight: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onSwipeUp? fun(event: GestureEvent, widget: Widget)
  readonly onSwipeUp: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onSwipeDown? fun(event: GestureEvent, widget: Widget)
  readonly onSwipeDown: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPan? fun(event: GestureEvent, widget: Widget)
  readonly onPan: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPanStart? fun(event: GestureEvent, widget: Widget)
  readonly onPanStart: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPanMove? fun(event: GestureEvent, widget: Widget)
  readonly onPanMove: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPanEnd? fun(event: GestureEvent, widget: Widget)
  readonly onPanEnd: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPinch? fun(event: GestureEvent, widget: Widget)
  readonly onPinch: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPinchStart? fun(event: GestureEvent, widget: Widget)
  readonly onPinchStart: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPinchMove? fun(event: GestureEvent, widget: Widget)
  readonly onPinchMove: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPinchEnd? fun(event: GestureEvent, widget: Widget)
  readonly onPinchEnd: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onFocus? fun(widget: Widget)
  readonly onFocus: (this: void, widget: MakerRuntimeWidget) => void
  // ---@field onBlur? fun(widget: Widget)
  readonly onBlur: (this: void, widget: MakerRuntimeWidget) => void
}
interface MakerEventSchema {
  readonly Widget: MakerWidgetEvents
}
interface MakerWidgetProps extends MakerEventFields<MakerWidgetEvents> {
  readonly id?: string
  readonly visible?: boolean
  readonly width?: number | `${number}%` | 'auto'
  readonly height?: number | `${number}%` | 'auto'
  readonly minWidth?: number | `${number}%` | 'auto'
  readonly maxWidth?: number | `${number}%` | 'auto'
  readonly minHeight?: number | `${number}%` | 'auto'
  readonly maxHeight?: number | `${number}%` | 'auto'
  readonly flex?: number
  readonly flexBasis?: number | `${number}%` | 'auto'
  readonly aspectRatio?: number
  readonly position?: 'relative' | 'absolute' | 'sticky'
  readonly left?: number | `${number}%` | 'auto'
  readonly top?: number | `${number}%` | 'auto'
  readonly right?: number | `${number}%` | 'auto'
  readonly bottom?: number | `${number}%` | 'auto'
  readonly margin?:
    | number
    | readonly [number, number]
    | readonly [number, number, number, number]
    | `${number}%`
    | 'auto'
  readonly marginTop?: number | `${number}%` | 'auto'
  readonly marginRight?: number | `${number}%` | 'auto'
  readonly marginBottom?: number | `${number}%` | 'auto'
  readonly marginLeft?: number | `${number}%` | 'auto'
  readonly marginHorizontal?: number | `${number}%` | 'auto'
  readonly marginVertical?: number | `${number}%` | 'auto'
  readonly padding?:
    number | readonly [number, number] | readonly [number, number, number, number] | `${number}%`
  readonly paddingTop?: number | `${number}%` | 'auto'
  readonly paddingRight?: number | `${number}%` | 'auto'
  readonly paddingBottom?: number | `${number}%` | 'auto'
  readonly paddingLeft?: number | `${number}%` | 'auto'
  readonly paddingHorizontal?: number | `${number}%` | 'auto'
  readonly paddingVertical?: number | `${number}%` | 'auto'
  readonly flexDirection?: 'row' | 'column' | 'row-reverse' | 'column-reverse'
  readonly justifyContent?:
    'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly'
  readonly alignItems?: 'stretch' | 'flex-start' | 'center' | 'flex-end' | 'baseline'
  readonly alignSelf?: 'auto' | 'stretch' | 'flex-start' | 'center' | 'flex-end' | 'baseline'
  readonly alignContent?:
    'stretch' | 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around'
  readonly flexGrow?: number
  readonly flexShrink?: number
  readonly flexWrap?: 'no-wrap' | 'wrap' | 'wrap-reverse'
  readonly gap?: number | `${number}%`
  readonly rowGap?: number | `${number}%`
  readonly columnGap?: number | `${number}%`
  readonly backgroundColor?: string | readonly [number, number, number, number?] | false
  readonly backgroundImage?: MakerAsset
  readonly backgroundFit?: 'cover' | 'contain' | 'fill' | 'none' | 'sliced'
  readonly imageTint?: string | readonly [number, number, number, number?]
  readonly borderColor?: string | readonly [number, number, number, number?]
  readonly borderWidth?:
    number | readonly [number, number] | readonly [number, number, number, number]
  readonly borderRadius?: number | readonly [MakerCorner, MakerCorner, MakerCorner, MakerCorner]
  readonly opacity?: number
  readonly zIndex?: number
  readonly overflow?: 'visible' | 'hidden' | 'scroll'
  readonly pointerEvents?: 'auto' | 'none' | 'box-none' | 'box-only'
  readonly cursor?:
    'default' | 'pointer' | 'move' | 'text' | 'grab' | 'grabbing' | 'not-allowed' | 'crosshair'
  readonly scale?: number
  readonly rotate?: number
  readonly translateX?: number
  readonly translateY?: number

  // ---@field backgroundImageOpacity? number Background image opacity, 0-1 (default: 1)
  readonly backgroundImageOpacity?: number
  // ---@field clipDecorations? boolean Clip theme-injected decoration children to this widget border-box
  readonly clipDecorations?: boolean
  // ---@field backgroundSlice? table 9-slice numeric array {top, right, bottom, left}; source pixels and destination base pixels
  readonly backgroundSlice?: readonly [top: number, right: number, bottom: number, left: number]
  // ---@field cornerShape? "round"|"bevel" CSS corner shape; bevel uses borderRadius. Background/uniform borders only, not child clipping or shadows.
  readonly cornerShape?: 'round' | 'bevel'
  // ---@field borderRadiusTopLeft? number Top-left corner radius (overrides borderRadius)
  readonly borderRadiusTopLeft?: number
  // ---@field borderRadiusTopRight? number Top-right corner radius (overrides borderRadius)
  readonly borderRadiusTopRight?: number
  // ---@field borderRadiusBottomRight? number Bottom-right corner radius (overrides borderRadius)
  readonly borderRadiusBottomRight?: number
  // ---@field borderRadiusBottomLeft? number Bottom-left corner radius (overrides borderRadius)
  readonly borderRadiusBottomLeft?: number
  // ---@field borderAlign? "center"|"inside"|"outside" Border stroke alignment. Visual only; does not affect Yoga layout.
  readonly borderAlign?: 'center' | 'inside' | 'outside'
  // ---@field borderTopWidth? number Top border width
  readonly borderTopWidth?: number
  // ---@field borderTopColor? RGBAColor|string Top border color
  readonly borderTopColor?: readonly [number, number, number, number?] | string
  // ---@field borderBottomWidth? number Bottom border width
  readonly borderBottomWidth?: number
  // ---@field borderBottomColor? RGBAColor|string Bottom border color
  readonly borderBottomColor?: readonly [number, number, number, number?] | string
  // ---@field borderLeftWidth? number Left border width
  readonly borderLeftWidth?: number
  // ---@field borderLeftColor? RGBAColor|string Left border color
  readonly borderLeftColor?: readonly [number, number, number, number?] | string
  // ---@field borderRightWidth? number Right border width
  readonly borderRightWidth?: number
  // ---@field borderRightColor? RGBAColor|string Right border color
  readonly borderRightColor?: readonly [number, number, number, number?] | string
  // ---@field shape? string "rounded" | "square" | "circle" | "ellipse". Use cornerShape="bevel" for cut corners; shadows, per-side borders and child clipping are not supported for bevel.
  readonly shape?: 'rounded' | 'square' | 'circle' | 'ellipse'
  // ---@field backgroundGradient? table { type="linear"|"radial", direction, from={RGBA}, to={RGBA} }
  readonly backgroundGradient?: MakerUiTable
  // ---@field backdropBlur? number Backdrop blur intensity (visual approximation, not true Gaussian)
  readonly backdropBlur?: number
  // ---@field boxShadow? table|false Enhanced shadow array of NAMED-field entries: { {x=0, y=4, blur=12, spread=0, color={0,0,0,60}, inset=false, side="bottom", curve="microVolume"}, ... }; positional arrays and "#hex" color strings are auto-normalized at prop ingestion (#2090); false disables fallback shadow
  readonly boxShadow?: MakerUiTable | false
  // ---@field shadowBlur? number Shadow blur radius (legacy, use boxShadow for advanced)
  readonly shadowBlur?: number
  // ---@field shadowX? number Shadow X offset
  readonly shadowX?: number
  // ---@field shadowY? number Shadow Y offset
  readonly shadowY?: number
  // ---@field shadowColor? RGBAColor|string Shadow color
  readonly shadowColor?: readonly [number, number, number, number?] | string
  // ---@field allowOverflow? boolean Allow content to overflow bounds
  readonly allowOverflow?: boolean
  // ---@field fontFamily? string Font family name
  readonly fontFamily?: string
  // ---@field transition? table|string Transition config: { properties, duration, easing } or "all 0.3s easeOut"
  readonly transition?: MakerUiTable | string
  // ---@field transformOrigin? string|table "center" | "top-left" | { x, y } (default: "center")
  readonly transformOrigin?: string | MakerUiTable
  // ---@field visibility? string "visible" | "hidden" (default: "visible", hidden keeps layout space)
  readonly visibility?: 'visible' | 'hidden'
  // ---@field stickyOffset? number Offset from top when sticky (default: 0)
  readonly stickyOffset?: number
  // ---@field clipPath? string|table Clip shape: "circle"|"ellipse"|{type="circle",radius=N}|{type="ellipse",rx=N,ry=N}
  readonly clipPath?: string | MakerUiTable
}
declare function Widget(props: MakerWidgetProps): MakerUiPage
