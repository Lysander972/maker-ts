// Core/Widget.lua
/** 统一的圆角半径，或横纵方向各自的半径。 */
type MakerCorner = number | readonly [number, number]
/** Widget 控件支持的事件回调。 */
interface MakerWidgetEvents {
  // ---@field onPointerEnter? fun(event: PointerEvent, widget: Widget)
  /** 指针进入控件时触发。 */
  readonly onPointerEnter: (
    this: void,
    event: MakerPointerEvent,
    widget: MakerRuntimeWidget,
  ) => void
  // ---@field onPointerLeave? fun(event: PointerEvent, widget: Widget)
  /** 指针离开控件时触发。 */
  readonly onPointerLeave: (
    this: void,
    event: MakerPointerEvent,
    widget: MakerRuntimeWidget,
  ) => void
  // ---@field onPointerDown? fun(event: PointerEvent, widget: Widget)
  /** 指针按下时触发。 */
  readonly onPointerDown: (this: void, event: MakerPointerEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPointerUp? fun(event: PointerEvent, widget: Widget)
  /** 指针松开时触发。 */
  readonly onPointerUp: (this: void, event: MakerPointerEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPointerMove? fun(event: PointerEvent, widget: Widget)
  /** 指针位置改变时触发。 */
  readonly onPointerMove: (this: void, event: MakerPointerEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPointerCancel? fun(event: PointerEvent, widget: Widget)
  /** 当前指针操作被取消时触发。 */
  readonly onPointerCancel: (
    this: void,
    event: MakerPointerEvent,
    widget: MakerRuntimeWidget,
  ) => void
  // ---@field onClick? fun(widget: Widget, event?: PointerEvent)
  /** 点击控件时触发，回调接收控件实例和可选指针事件。 */
  readonly onClick: (this: void, widget: MakerRuntimeWidget, event?: MakerPointerEvent) => void
  // ---@field onTap? fun(event: GestureEvent, widget: Widget)
  /** 识别到轻触手势时触发。 */
  readonly onTap: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onDoubleTap? fun(event: GestureEvent, widget: Widget)
  /** 识别到连续两次轻触时触发。 */
  readonly onDoubleTap: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onLongPress? fun(event: GestureEvent, widget: Widget)
  /** 识别到长按手势时触发。 */
  readonly onLongPress: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onLongPressStart? fun(event: GestureEvent, widget: Widget)
  /** Called on long press start. */
  readonly onLongPressStart: (
    this: void,
    event: MakerGestureEvent,
    widget: MakerRuntimeWidget,
  ) => void
  // ---@field onLongPressEnd? fun(event: GestureEvent, widget: Widget)
  /** Called on long press end. */
  readonly onLongPressEnd: (
    this: void,
    event: MakerGestureEvent,
    widget: MakerRuntimeWidget,
  ) => void
  // ---@field onSwipe? fun(event: GestureEvent, widget: Widget)
  /** Called on swipe. */
  readonly onSwipe: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onSwipeLeft? fun(event: GestureEvent, widget: Widget)
  /** Called on swipe left. */
  readonly onSwipeLeft: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onSwipeRight? fun(event: GestureEvent, widget: Widget)
  /** Called on swipe right. */
  readonly onSwipeRight: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onSwipeUp? fun(event: GestureEvent, widget: Widget)
  /** Called on swipe up. */
  readonly onSwipeUp: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onSwipeDown? fun(event: GestureEvent, widget: Widget)
  /** Called on swipe down. */
  readonly onSwipeDown: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPan? fun(event: GestureEvent, widget: Widget)
  /** Called on pan. */
  readonly onPan: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPanStart? fun(event: GestureEvent, widget: Widget)
  /** Called on pan start. */
  readonly onPanStart: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPanMove? fun(event: GestureEvent, widget: Widget)
  /** Called on pan move. */
  readonly onPanMove: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPanEnd? fun(event: GestureEvent, widget: Widget)
  /** Called on pan end. */
  readonly onPanEnd: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPinch? fun(event: GestureEvent, widget: Widget)
  /** Called on pinch. */
  readonly onPinch: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPinchStart? fun(event: GestureEvent, widget: Widget)
  /** Called on pinch start. */
  readonly onPinchStart: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPinchMove? fun(event: GestureEvent, widget: Widget)
  /** Called on pinch move. */
  readonly onPinchMove: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onPinchEnd? fun(event: GestureEvent, widget: Widget)
  /** Called on pinch end. */
  readonly onPinchEnd: (this: void, event: MakerGestureEvent, widget: MakerRuntimeWidget) => void
  // ---@field onFocus? fun(widget: Widget)
  /** 获得输入焦点时触发。 */
  readonly onFocus: (this: void, widget: MakerRuntimeWidget) => void
  // ---@field onBlur? fun(widget: Widget)
  /** 失去输入焦点时触发。 */
  readonly onBlur: (this: void, widget: MakerRuntimeWidget) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Widget 控件可绑定的事件及回调类型。 */
  readonly Widget: MakerWidgetEvents
}
/** Widget 控件可配置的布局、样式和行为属性。 */
interface MakerWidgetProps extends MakerEventFields<MakerWidgetEvents> {
  /** 页面中的控件标识，可通过页面实例的 Find 查找。 */
  readonly id?: string
  /** 控制该控件是否显示。 */
  readonly visible?: boolean
  /** 布局宽度，可指定基础像素、百分比或自动尺寸。 */
  readonly width?: number | `${number}%` | 'auto'
  /** 布局高度，可指定基础像素、百分比或自动尺寸。 */
  readonly height?: number | `${number}%` | 'auto'
  /** 允许的最小宽度。 */
  readonly minWidth?: number | `${number}%` | 'auto'
  /** 允许的最大宽度。 */
  readonly maxWidth?: number | `${number}%` | 'auto'
  /** 允许的最小高度。 */
  readonly minHeight?: number | `${number}%` | 'auto'
  /** 允许的最大高度。 */
  readonly maxHeight?: number | `${number}%` | 'auto'
  /** 分配主轴剩余空间的弹性布局参数。 */
  readonly flex?: number
  /** 弹性伸缩前在主轴上的基础尺寸。 */
  readonly flexBasis?: number | `${number}%` | 'auto'
  /** 布局宽度与高度的比例。 */
  readonly aspectRatio?: number
  /** 当前位置。 */
  readonly position?: 'relative' | 'absolute' | 'sticky'
  /** 左边界。 */
  readonly left?: number | `${number}%` | 'auto'
  /** 上边界。 */
  readonly top?: number | `${number}%` | 'auto'
  /** 右边界。 */
  readonly right?: number | `${number}%` | 'auto'
  /** 下边界。 */
  readonly bottom?: number | `${number}%` | 'auto'
  /** 控件与相邻元素之间的外边距。 */
  readonly margin?:
    | number
    | readonly [number, number]
    | readonly [number, number, number, number]
    | `${number}%`
    | 'auto'
  /** Margin top for Widget. */
  readonly marginTop?: number | `${number}%` | 'auto'
  /** Margin right for Widget. */
  readonly marginRight?: number | `${number}%` | 'auto'
  /** Margin bottom for Widget. */
  readonly marginBottom?: number | `${number}%` | 'auto'
  /** Margin left for Widget. */
  readonly marginLeft?: number | `${number}%` | 'auto'
  /** Margin horizontal for Widget. */
  readonly marginHorizontal?: number | `${number}%` | 'auto'
  /** Margin vertical for Widget. */
  readonly marginVertical?: number | `${number}%` | 'auto'
  /** 内容到控件边界之间的内边距。 */
  readonly padding?:
    number | readonly [number, number] | readonly [number, number, number, number] | `${number}%`
  /** Padding top for Widget. */
  readonly paddingTop?: number | `${number}%` | 'auto'
  /** Padding right for Widget. */
  readonly paddingRight?: number | `${number}%` | 'auto'
  /** Padding bottom for Widget. */
  readonly paddingBottom?: number | `${number}%` | 'auto'
  /** Padding left for Widget. */
  readonly paddingLeft?: number | `${number}%` | 'auto'
  /** Padding horizontal for Widget. */
  readonly paddingHorizontal?: number | `${number}%` | 'auto'
  /** Padding vertical for Widget. */
  readonly paddingVertical?: number | `${number}%` | 'auto'
  /** 子节点沿主轴排列的方向。 */
  readonly flexDirection?: 'row' | 'column' | 'row-reverse' | 'column-reverse'
  /** 子节点在主轴上的排列和间距分配方式。 */
  readonly justifyContent?:
    'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly'
  /** 子节点在交叉轴上的默认对齐方式。 */
  readonly alignItems?: 'stretch' | 'flex-start' | 'center' | 'flex-end' | 'baseline'
  /** 当前节点在交叉轴上使用的独立对齐方式。 */
  readonly alignSelf?: 'auto' | 'stretch' | 'flex-start' | 'center' | 'flex-end' | 'baseline'
  /** 多行内容在交叉轴上的对齐方式。 */
  readonly alignContent?:
    'stretch' | 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around'
  /** 有剩余空间时相对其他子项的伸展权重。 */
  readonly flexGrow?: number
  /** 空间不足时相对其他子项的收缩权重。 */
  readonly flexShrink?: number
  /** 主轴空间不足时的换行方式。 */
  readonly flexWrap?: 'no-wrap' | 'wrap' | 'wrap-reverse'
  /** 相邻行与列之间的间距。 */
  readonly gap?: number | `${number}%`
  /** 相邻行之间的间距。 */
  readonly rowGap?: number | `${number}%`
  /** 相邻列之间的间距。 */
  readonly columnGap?: number | `${number}%`
  /** 控件背景填充色。 */
  readonly backgroundColor?: string | readonly [number, number, number, number?] | false
  /** 控件背景图像。 */
  readonly backgroundImage?: MakerAsset
  /** Background fit for Widget. */
  readonly backgroundFit?: 'cover' | 'contain' | 'fill' | 'none' | 'sliced'
  /** Image tint for Widget. */
  readonly imageTint?: string | readonly [number, number, number, number?]
  /** Border color for Widget. */
  readonly borderColor?: string | readonly [number, number, number, number?]
  /** Border width for Widget. */
  readonly borderWidth?:
    number | readonly [number, number] | readonly [number, number, number, number]
  /** 控件边框的圆角半径。 */
  readonly borderRadius?: number | readonly [MakerCorner, MakerCorner, MakerCorner, MakerCorner]
  /** 控件整体不透明度。 */
  readonly opacity?: number
  /** 重叠控件之间的绘制层级。 */
  readonly zIndex?: number
  /** 子节点超出控件边界时的显示方式。 */
  readonly overflow?: 'visible' | 'hidden' | 'scroll'
  /** 指定控件及子节点参与指针命中测试的方式。 */
  readonly pointerEvents?: 'auto' | 'none' | 'box-none' | 'box-only'
  /** 指针悬停时的光标样式。 */
  readonly cursor?:
    'default' | 'pointer' | 'move' | 'text' | 'grab' | 'grabbing' | 'not-allowed' | 'crosshair'
  /** 界面或手势的缩放倍数。 */
  readonly scale?: number
  /** Rotate for Widget. */
  readonly rotate?: number
  /** Translate X for Widget. */
  readonly translateX?: number
  /** Translate Y for Widget. */
  readonly translateY?: number

  // ---@field backgroundImageOpacity? number Background image opacity, 0-1 (default: 1)
  /** Background image opacity, 0-1 (default: 1) */
  readonly backgroundImageOpacity?: number
  // ---@field clipDecorations? boolean Clip theme-injected decoration children to this widget border-box
  /** Clip theme-injected decoration children to this widget border-box */
  readonly clipDecorations?: boolean
  // ---@field backgroundSlice? table 9-slice numeric array {top, right, bottom, left}; source pixels and destination base pixels
  /** 9-slice numeric array {top, right, bottom, left}; source pixels and destination base pixels */
  readonly backgroundSlice?: readonly [top: number, right: number, bottom: number, left: number]
  // ---@field cornerShape? "round"|"bevel" CSS corner shape; bevel uses borderRadius. Background/uniform borders only, not child clipping or shadows.
  /** CSS corner shape; bevel uses borderRadius. Background/uniform borders only, not child clipping or shadows. */
  readonly cornerShape?: 'round' | 'bevel'
  // ---@field borderRadiusTopLeft? number Top-left corner radius (overrides borderRadius)
  /** Top-left corner radius (overrides borderRadius) */
  readonly borderRadiusTopLeft?: number
  // ---@field borderRadiusTopRight? number Top-right corner radius (overrides borderRadius)
  /** Top-right corner radius (overrides borderRadius) */
  readonly borderRadiusTopRight?: number
  // ---@field borderRadiusBottomRight? number Bottom-right corner radius (overrides borderRadius)
  /** Bottom-right corner radius (overrides borderRadius) */
  readonly borderRadiusBottomRight?: number
  // ---@field borderRadiusBottomLeft? number Bottom-left corner radius (overrides borderRadius)
  /** Bottom-left corner radius (overrides borderRadius) */
  readonly borderRadiusBottomLeft?: number
  // ---@field borderAlign? "center"|"inside"|"outside" Border stroke alignment. Visual only; does not affect Yoga layout.
  /** Border stroke alignment. Visual only; does not affect Yoga layout. */
  readonly borderAlign?: 'center' | 'inside' | 'outside'
  // ---@field borderTopWidth? number Top border width
  /** Top border width */
  readonly borderTopWidth?: number
  // ---@field borderTopColor? RGBAColor|string Top border color
  /** Top border color */
  readonly borderTopColor?: readonly [number, number, number, number?] | string
  // ---@field borderBottomWidth? number Bottom border width
  /** Bottom border width */
  readonly borderBottomWidth?: number
  // ---@field borderBottomColor? RGBAColor|string Bottom border color
  /** Bottom border color */
  readonly borderBottomColor?: readonly [number, number, number, number?] | string
  // ---@field borderLeftWidth? number Left border width
  /** Left border width */
  readonly borderLeftWidth?: number
  // ---@field borderLeftColor? RGBAColor|string Left border color
  /** Left border color */
  readonly borderLeftColor?: readonly [number, number, number, number?] | string
  // ---@field borderRightWidth? number Right border width
  /** Right border width */
  readonly borderRightWidth?: number
  // ---@field borderRightColor? RGBAColor|string Right border color
  /** Right border color */
  readonly borderRightColor?: readonly [number, number, number, number?] | string
  // ---@field shape? string "rounded" | "square" | "circle" | "ellipse". Use cornerShape="bevel" for cut corners; shadows, per-side borders and child clipping are not supported for bevel.
  /** "rounded" | "square" | "circle" | "ellipse". Use cornerShape="bevel" for cut corners; shadows, per-side borders and child clipping are not supported for bevel. */
  readonly shape?: 'rounded' | 'square' | 'circle' | 'ellipse'
  // ---@field backgroundGradient? table { type="linear"|"radial", direction, from={RGBA}, to={RGBA} }
  /** { type="linear"|"radial", direction, from={RGBA}, to={RGBA} } */
  readonly backgroundGradient?: MakerUiTable
  // ---@field backdropBlur? number Backdrop blur intensity (visual approximation, not true Gaussian)
  /** Backdrop blur intensity (visual approximation, not true Gaussian) */
  readonly backdropBlur?: number
  // ---@field boxShadow? table|false Enhanced shadow array of NAMED-field entries: { {x=0, y=4, blur=12, spread=0, color={0,0,0,60}, inset=false, side="bottom", curve="microVolume"}, ... }; positional arrays and "#hex" color strings are auto-normalized at prop ingestion (#2090); false disables fallback shadow
  /** Enhanced shadow array of NAMED-field entries: { {x=0, y=4, blur=12, spread=0, color={0,0,0,60}, inset=false, side="bottom", curve="microVolume"}, ... }; positional arrays and "#hex" color strings are auto-normalized at prop ingestion (#2090); false disables fallback shadow */
  readonly boxShadow?: MakerUiTable | false
  // ---@field shadowBlur? number Shadow blur radius (legacy, use boxShadow for advanced)
  /** Shadow blur radius (legacy, use boxShadow for advanced) */
  readonly shadowBlur?: number
  // ---@field shadowX? number Shadow X offset
  /** Shadow X offset */
  readonly shadowX?: number
  // ---@field shadowY? number Shadow Y offset
  /** Shadow Y offset */
  readonly shadowY?: number
  // ---@field shadowColor? RGBAColor|string Shadow color
  /** Shadow color */
  readonly shadowColor?: readonly [number, number, number, number?] | string
  // ---@field allowOverflow? boolean Allow content to overflow bounds
  /** Allow content to overflow bounds */
  readonly allowOverflow?: boolean
  // ---@field fontFamily? string Font family name
  /** Font family name */
  readonly fontFamily?: string
  // ---@field transition? table|string Transition config: { properties, duration, easing } or "all 0.3s easeOut"
  /** Transition config: { properties, duration, easing } or "all 0.3s easeOut" */
  readonly transition?: MakerUiTable | string
  // ---@field transformOrigin? string|table "center" | "top-left" | { x, y } (default: "center")
  /** "center" | "top-left" | { x, y } (default: "center") */
  readonly transformOrigin?: string | MakerUiTable
  // ---@field visibility? string "visible" | "hidden" (default: "visible", hidden keeps layout space)
  /** "visible" | "hidden" (default: "visible", hidden keeps layout space) */
  readonly visibility?: 'visible' | 'hidden'
  // ---@field stickyOffset? number Offset from top when sticky (default: 0)
  /** Offset from top when sticky (default: 0) */
  readonly stickyOffset?: number
  // ---@field clipPath? string|table Clip shape: "circle"|"ellipse"|{type="circle",radius=N}|{type="ellipse",rx=N,ry=N}
  /** Clip shape: "circle"|"ellipse"|{type="circle",radius=N}|{type="ellipse",rx=N,ry=N} */
  readonly clipPath?: string | MakerUiTable
}
/** 在 TSX 布局中声明 Widget 控件。 */
declare class Widget extends MakerWidgetComponent<MakerWidgetProps> {}
