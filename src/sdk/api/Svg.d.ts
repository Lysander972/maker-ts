/** @noSelf */
declare module 'maker/internal' {
  interface SvgResource extends Omit<Resource, never> {}
  const SvgResource: {}
  interface SvgElement extends Omit<
    RefCounted,
    | 'valid'
    | 'id'
    | 'tagName'
    | 'localName'
    | 'parentElement'
    | 'transformOrigin'
    | 'translate'
    | 'rotate'
    | 'scale'
    | 'fill'
    | 'stroke'
    | 'color'
    | 'stopColor'
    | 'stopOpacity'
    | 'colorInterpolation'
    | 'opacity'
    | 'display'
    | 'visibility'
    | 'pointerEvents'
    | 'strokeLinecap'
    | 'strokeLinejoin'
    | 'fillRule'
    | 'clipRule'
    | 'paintOrder'
    | 'fillOpacity'
    | 'strokeOpacity'
    | 'strokeMiterlimit'
    | 'clipPath'
    | 'strokeWidth'
    | 'strokeDashoffset'
    | 'strokeDasharray'
    | 'overflow'
    | 'cubicPathPoints'
    | 'IsValid'
    | 'GetId'
    | 'GetTagName'
    | 'GetLocalName'
    | 'GetParentElement'
    | 'GetElementById'
    | 'SetTransformOrigin'
    | 'SetTransformOrigin'
    | 'GetTransformOrigin'
    | 'SetTranslate'
    | 'SetTranslate'
    | 'GetTranslate'
    | 'SetRotate'
    | 'GetRotate'
    | 'SetScale'
    | 'SetScale'
    | 'GetScale'
    | 'SetTransformOverride'
    | 'ClearTransformOverride'
    | 'SetFill'
    | 'SetFill'
    | 'GetFill'
    | 'SetStroke'
    | 'SetStroke'
    | 'GetStroke'
    | 'SetColor'
    | 'SetColor'
    | 'GetColor'
    | 'SetStopColor'
    | 'SetStopColor'
    | 'GetStopColor'
    | 'SetStopOpacity'
    | 'GetStopOpacity'
    | 'SetColorInterpolation'
    | 'GetColorInterpolation'
    | 'ClearFillOverride'
    | 'SetOpacity'
    | 'GetOpacity'
    | 'SetDisplay'
    | 'GetDisplay'
    | 'GetVisibility'
    | 'SetVisibility'
    | 'SetPointerEvents'
    | 'GetPointerEvents'
    | 'SetStrokeLinecap'
    | 'GetStrokeLinecap'
    | 'SetStrokeLinejoin'
    | 'GetStrokeLinejoin'
    | 'SetFillRule'
    | 'GetFillRule'
    | 'SetClipRule'
    | 'GetClipRule'
    | 'SetPaintOrder'
    | 'GetPaintOrder'
    | 'SetFillOpacity'
    | 'GetFillOpacity'
    | 'SetStrokeOpacity'
    | 'GetStrokeOpacity'
    | 'SetStrokeMiterlimit'
    | 'GetStrokeMiterlimit'
    | 'SetClipPath'
    | 'GetClipPath'
    | 'SetStrokeWidth'
    | 'SetStrokeWidth'
    | 'GetStrokeWidth'
    | 'SetStrokeDashoffset'
    | 'SetStrokeDashoffset'
    | 'GetStrokeDashoffset'
    | 'SetStrokeDasharray'
    | 'SetStrokeDasharray'
    | 'GetStrokeDasharray'
    | 'SetOverflow'
    | 'GetOverflow'
    | 'ClearStyleOverride'
    | 'SetLine'
    | 'GetCubicPathPoints'
    | 'SetCubicPathPoints'
    | 'BindKeyframes'
  > {
    valid: boolean
    id: string
    tagName: string
    localName: string
    parentElement: SvgElement
    transformOrigin: Vector2
    translate: Vector2
    rotate: number
    scale: Vector2
    fill: string
    stroke: string
    color: Color
    stopColor: string
    stopOpacity: number
    colorInterpolation: 'sRGB' | 'linearRGB' | 'auto' | ''
    opacity: number
    display: string
    visibility: string
    pointerEvents:
      | 'none'
      | 'auto'
      | 'visiblePainted'
      | 'visibleFill'
      | 'visibleStroke'
      | 'visible'
      | 'painted'
      | 'fill'
      | 'stroke'
      | 'all'
      | ''
    strokeLinecap: 'butt' | 'round' | 'square' | ''
    strokeLinejoin: 'miter' | 'round' | 'bevel' | ''
    fillRule: 'nonzero' | 'evenodd' | ''
    clipRule: 'nonzero' | 'evenodd' | ''
    paintOrder:
      | 'normal'
      | 'fill'
      | 'stroke'
      | 'markers'
      | 'fill stroke'
      | 'fill markers'
      | 'stroke fill'
      | 'stroke markers'
      | 'markers fill'
      | 'markers stroke'
      | 'fill stroke markers'
      | 'fill markers stroke'
      | 'stroke fill markers'
      | 'stroke markers fill'
      | 'markers fill stroke'
      | 'markers stroke fill'
      | ''
    fillOpacity: number
    strokeOpacity: number
    strokeMiterlimit: number
    clipPath: string
    strokeWidth: number
    strokeDashoffset: number
    strokeDasharray: ReadonlyArray<number>
    overflow: 'visible' | 'hidden' | 'scroll' | 'auto' | ''
    cubicPathPoints: ReadonlyArray<Vector2>
    IsValid(): boolean
    GetId(): string
    GetTagName(): string
    GetLocalName(): string
    GetParentElement(): SvgElement
    GetElementById(id: string): SvgElement
    SetTransformOrigin(x: number, y: number): boolean
    SetTransformOrigin(origin: Vector2): boolean
    GetTransformOrigin(): Vector2
    SetTranslate(x: number, y: number): boolean
    SetTranslate(translate: Vector2): boolean
    GetTranslate(): Vector2
    SetRotate(degrees: number): boolean
    GetRotate(): number
    SetScale(x: number, y: number): boolean
    SetScale(scale: Vector2): boolean
    GetScale(): Vector2
    SetTransformOverride(a: number, b: number, c: number, d: number, e: number, f: number): boolean
    ClearTransformOverride(): boolean
    SetFill(color: Color): boolean
    SetFill(value: string): boolean
    GetFill(): string
    SetStroke(color: Color): boolean
    SetStroke(value: string): boolean
    GetStroke(): string
    SetColor(color: Color): boolean
    SetColor(value: string): boolean
    GetColor(): Color
    SetStopColor(color: Color): boolean
    SetStopColor(value: string): boolean
    GetStopColor(): string
    SetStopOpacity(value: number): boolean
    GetStopOpacity(): number
    SetColorInterpolation(value: 'sRGB' | 'linearRGB' | 'auto'): boolean
    GetColorInterpolation(): 'sRGB' | 'linearRGB' | ''
    ClearFillOverride(): boolean
    SetOpacity(opacity: number): boolean
    GetOpacity(): number
    SetDisplay(display: string): boolean
    GetDisplay(): string
    GetVisibility(): string
    SetVisibility(visibility: string): boolean
    SetPointerEvents(
      value:
        | 'none'
        | 'auto'
        | 'visiblePainted'
        | 'visibleFill'
        | 'visibleStroke'
        | 'visible'
        | 'painted'
        | 'fill'
        | 'stroke'
        | 'all',
    ): boolean
    GetPointerEvents():
      | 'none'
      | 'auto'
      | 'visiblePainted'
      | 'visibleFill'
      | 'visibleStroke'
      | 'visible'
      | 'painted'
      | 'fill'
      | 'stroke'
      | 'all'
      | ''
    SetStrokeLinecap(value: 'butt' | 'round' | 'square'): boolean
    GetStrokeLinecap(): 'butt' | 'round' | 'square' | ''
    SetStrokeLinejoin(value: 'miter' | 'round' | 'bevel'): boolean
    GetStrokeLinejoin(): 'miter' | 'round' | 'bevel' | ''
    SetFillRule(value: 'nonzero' | 'evenodd'): boolean
    GetFillRule(): 'nonzero' | 'evenodd' | ''
    SetClipRule(value: 'nonzero' | 'evenodd'): boolean
    GetClipRule(): 'nonzero' | 'evenodd' | ''
    SetPaintOrder(
      value:
        | 'normal'
        | 'fill'
        | 'stroke'
        | 'markers'
        | 'fill stroke'
        | 'fill markers'
        | 'stroke fill'
        | 'stroke markers'
        | 'markers fill'
        | 'markers stroke'
        | 'fill stroke markers'
        | 'fill markers stroke'
        | 'stroke fill markers'
        | 'stroke markers fill'
        | 'markers fill stroke'
        | 'markers stroke fill',
    ): boolean
    GetPaintOrder(): 'fill stroke' | 'stroke fill' | ''
    SetFillOpacity(value: number): boolean
    GetFillOpacity(): number
    SetStrokeOpacity(value: number): boolean
    GetStrokeOpacity(): number
    SetStrokeMiterlimit(value: number): boolean
    GetStrokeMiterlimit(): number
    SetClipPath(value: string): boolean
    GetClipPath(): string
    SetStrokeWidth(value: string): boolean
    SetStrokeWidth(value: number): boolean
    GetStrokeWidth(): number
    SetStrokeDashoffset(value: string): boolean
    SetStrokeDashoffset(value: number): boolean
    GetStrokeDashoffset(): number
    SetStrokeDasharray(value: string): boolean
    SetStrokeDasharray(values: ReadonlyArray<number>): boolean
    GetStrokeDasharray(): ReadonlyArray<number>
    SetOverflow(value: 'visible' | 'hidden' | 'scroll' | 'auto'): boolean
    GetOverflow(): 'visible' | 'hidden' | ''
    ClearStyleOverride(
      property:
        | 'fill'
        | 'stroke'
        | 'color'
        | 'opacity'
        | 'fill-opacity'
        | 'stroke-opacity'
        | 'stroke-width'
        | 'stroke-miterlimit'
        | 'stroke-dasharray'
        | 'stroke-dashoffset'
        | 'paint-order'
        | 'stroke-linecap'
        | 'stroke-linejoin'
        | 'fill-rule'
        | 'clip-rule'
        | 'visibility'
        | 'display'
        | 'clip-path'
        | 'pointer-events'
        | 'stop-color'
        | 'stop-opacity'
        | 'overflow'
        | 'color-interpolation',
    ): boolean
    SetLine(x1: number, y1: number, x2: number, y2: number): boolean
    GetCubicPathPoints(): ReadonlyArray<Vector2>
    SetCubicPathPoints(points: ReadonlyArray<Vector2>): boolean
    BindKeyframes(
      property: string,
      values: string,
      keyTimes: string,
      duration: number,
      loop: boolean,
      transformType?: string,
    ): boolean
  }
  const SvgElement: {}
  interface SvgInstance extends Omit<
    Object,
    | 'currentTime'
    | 'playbackRate'
    | 'animationsPaused'
    | 'loaded'
    | 'error'
    | 'width'
    | 'height'
    | 'Load'
    | 'Unload'
    | 'Update'
    | 'SetCurrentTime'
    | 'UnpauseAnimations'
    | 'PauseAnimations'
    | 'SetPlaybackRate'
    | 'GetPlaybackRate'
    | 'GetCurrentTime'
    | 'AnimationsPaused'
    | 'IsLoaded'
    | 'GetError'
    | 'GetWidth'
    | 'GetHeight'
    | 'GetElementById'
    | 'ElementFromPoint'
    | 'ElementsFromPoint'
  > {
    currentTime: number
    playbackRate: number
    animationsPaused: boolean
    loaded: boolean
    error: string
    width: number
    height: number
    Load(path: string): boolean
    Unload(): LuaMultiReturn<[undefined]>
    Update(dt: number): LuaMultiReturn<[undefined]>
    SetCurrentTime(seconds: number): boolean
    UnpauseAnimations(): LuaMultiReturn<[undefined]>
    PauseAnimations(): LuaMultiReturn<[undefined]>
    SetPlaybackRate(speed: number): boolean
    GetPlaybackRate(): number
    GetCurrentTime(): number
    AnimationsPaused(): boolean
    IsLoaded(): boolean
    GetError(): string
    GetWidth(): number
    GetHeight(): number
    GetElementById(id: string): SvgElement
    ElementFromPoint(x: number, y: number, tolerance?: number): SvgElement
    ElementsFromPoint(x: number, y: number, tolerance?: number): ReadonlyArray<SvgElement>
  }
  const SvgInstance: {}
  function nvgSvgCreate(ctx: NVGContextWrapper): SvgInstance
  function nvgSvgRender(ctx: NVGContextWrapper, instance: SvgInstance): boolean
}
