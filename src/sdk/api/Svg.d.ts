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
    /** Whether the instance still owns this element generation. */
    valid: boolean
    /** Original SVG id; empty for anonymous or invalid elements. */
    id: string
    /** Parsed SVG tag name; empty after invalidation. */
    tagName: string
    /** Local SVG tag name; empty after invalidation. */
    localName: string
    /** Parent instance element; nil at the root or after invalidation. */
    parentElement: SvgElement
    /** Local script origin, excluding authored transforms; writes use SetTransformOrigin. */
    transformOrigin: Vector2
    /** Local script translation, excluding authored transforms; writes use SetTranslate. */
    translate: Vector2
    /** Script rotation in degrees, excluding authored transforms; writes use SetRotate. */
    rotate: number
    /** Script scale, excluding authored transforms; writes use SetScale. */
    scale: Vector2
    /** Evaluated CSS paint string; accepts colors, none, currentColor and local url(#id) with fallback. For Color use SetFill. */
    fill: string
    /** Evaluated CSS stroke paint string; same syntax as fill. For Color use SetStroke. */
    stroke: string
    /** Evaluated currentColor value copied as Color; writes use SetColor. Use SetColor(string) for CSS colors. */
    color: Color
    /** CSS color or currentColor string; for Color use SetStopColor. Other paint syntax is unsupported. */
    stopColor: string
    /** Finite stop opacity in [0,1]; invalid writes are ignored. */
    stopOpacity: number
    /** Gradient interpolation only; auto reads as sRGB, empty after invalidation. Invalid writes are ignored. */
    colorInterpolation: 'sRGB' | 'linearRGB' | 'auto' | ''
    /** Evaluated element opacity; writes use SetOpacity. */
    opacity: number
    /** Evaluated inline/none display eligibility; writes use SetDisplay. */
    display: string
    /** Evaluated visibility, independent of display; writes use SetVisibility. */
    visibility: string
    /** Hit-test eligibility; bounding-box is unsupported. Writes use SetPointerEvents; invalid writes are ignored. */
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
    /** Stroke endpoint shape. Writes use SetStrokeLinecap; invalid writes are ignored. */
    strokeLinecap: 'butt' | 'round' | 'square' | ''
    /** Stroke corner shape; arcs and miter-clip are unsupported. Writes use SetStrokeLinejoin; invalid writes are ignored. */
    strokeLinejoin: 'miter' | 'round' | 'bevel' | ''
    /** Fill winding rule. Writes use SetFillRule; invalid writes are ignored. */
    fillRule: 'nonzero' | 'evenodd' | ''
    /** Winding rule for geometry inside a clipPath. Writes use SetClipRule; invalid writes are ignored. */
    clipRule: 'nonzero' | 'evenodd' | ''
    /** Paint order; markers tokens are accepted but markers are not rendered. Reads normalize to fill stroke or stroke fill. Writes use SetPaintOrder; invalid writes are ignored. */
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
    /** Fill opacity in [0,1], excluding group compositing. Writes use SetFillOpacity; invalid writes are ignored. */
    fillOpacity: number
    /** Stroke opacity in [0,1], excluding group compositing. Writes use SetStrokeOpacity; invalid writes are ignored. */
    strokeOpacity: number
    /** Stroke miter limit, at least 1. Writes use SetStrokeMiterlimit; invalid writes are ignored. */
    strokeMiterlimit: number
    /** Evaluated none/url(#id); writes accept local references and resolve missing/wrong-type targets to none. */
    clipPath: string
    /** Evaluated nonnegative user-unit width; use SetStrokeWidth(string) for units and percentages. */
    strokeWidth: number
    /** Evaluated signed user-unit dash offset; use SetStrokeDashoffset(string) for units and percentages. */
    strokeDashoffset: number
    /** Copied user-unit lengths (at most 256 nonnegative values); empty means none. Use SetStrokeDasharray(string) for units. */
    strokeDasharray: ReadonlyArray<number>
    /** Viewport overflow; scroll reads as hidden and auto reads as visible. Empty after invalidation; invalid writes are ignored. */
    overflow: 'visible' | 'hidden' | 'scroll' | 'auto' | ''
    /** Normalized cubic points copied into a Lua array; writes use SetCubicPathPoints with fixed topology. */
    cubicPathPoints: ReadonlyArray<Vector2>
    /** Return false after the owning instance is destroyed, unloaded or reloaded. */
    IsValid(): boolean
    /** Return the original SVG id. */
    GetId(): string
    /** Return the parsed SVG tag name; empty after invalidation. */
    GetTagName(): string
    /** Return the local tag name; supported SVG element names have no prefix. */
    GetLocalName(): string
    /** Return the containing instance node, or nil at the root. */
    GetParentElement(): SvgElement
    /** Find a descendant within this group or use instance. */
    GetElementById(id: string): SvgElement
    /** Set the local script rotation/scale pivot. */
    SetTransformOrigin(x: number, y: number): boolean
    /** Set the local script rotation/scale origin through the scalar setter. */
    SetTransformOrigin(origin: Vector2): boolean
    /** Return the local script rotation/scale origin, excluding authored transforms; zero after invalidation. */
    GetTransformOrigin(): Vector2
    /** Set the local script translation modifier. */
    SetTranslate(x: number, y: number): boolean
    /** Set the local script translation modifier through the scalar setter. */
    SetTranslate(translate: Vector2): boolean
    /** Return the local script translation modifier, excluding authored transforms; zero after invalidation. */
    GetTranslate(): Vector2
    /** Set clockwise script rotation in degrees. */
    SetRotate(degrees: number): boolean
    /** Return script rotation in degrees, excluding authored transforms; zero after invalidation. */
    GetRotate(): number
    /** Set the local script scale modifier. */
    SetScale(x: number, y: number): boolean
    /** Set the local script scale modifier through the scalar setter. */
    SetScale(scale: Vector2): boolean
    /** Return the local script scale modifier, excluding authored transforms; one after invalidation. */
    GetScale(): Vector2
    /** Override the complete local matrix, preserving underlying animation. */
    SetTransformOverride(a: number, b: number, c: number, d: number, e: number, f: number): boolean
    /** Restore the animated matrix times the script modifier. */
    ClearTransformOverride(): boolean
    /** Override fill with a solid Color, including descendants that inherit fill. */
    SetFill(color: Color): boolean
    /**
     * Override fill with a CSS color, none, currentColor or url(#id) with an optional color/none fallback.
     * External paint servers are unsupported. Invalid input or handles return false without changes.
     */
    SetFill(value: string): boolean
    /** Return evaluated paint with symbolic values and fallback preserved; empty after invalidation. */
    GetFill(): string
    /** Override stroke with a finite solid color; invalid input or handles return false without changes. */
    SetStroke(color: Color): boolean
    /** Override stroke with the same supported syntax as SetFill(String). */
    SetStroke(value: string): boolean
    /** Return evaluated stroke paint; empty after invalidation. */
    GetStroke(): string
    /** Override inherited currentColor with a finite solid color; return false without changes on failure. */
    SetColor(color: Color): boolean
    /** Override inherited currentColor with a supported CSS color; CSS-wide keywords are not accepted. */
    SetColor(value: string): boolean
    /** Return evaluated currentColor, excluding paint opacity; transparent black after invalidation. */
    GetColor(): Color
    /** Override stop-color with a finite solid color, clearing currentColor; return false on failure. */
    SetStopColor(color: Color): boolean
    /** Override stop-color with a supported CSS color or currentColor; invalid values are rejected. */
    SetStopColor(value: string): boolean
    /** Return evaluated stop-color, preserving currentColor; empty after invalidation. */
    GetStopColor(): string
    /** Override stop opacity with a finite value in [0,1]; return false without changes on failure. */
    SetStopOpacity(value: number): boolean
    /** Return evaluated stop opacity, excluding the color's alpha; zero after invalidation. */
    GetStopOpacity(): number
    /**
     * Override inherited gradient interpolation with sRGB, linearRGB or auto (resolved to sRGB).
     * Return false for invalid input or handles; this does not enable other SVG interpolation effects.
     */
    SetColorInterpolation(value: 'sRGB' | 'linearRGB' | 'auto'): boolean
    /** Return evaluated sRGB/linearRGB gradient interpolation; empty after invalidation. */
    GetColorInterpolation(): 'sRGB' | 'linearRGB' | ''
    /** Remove fill override and restore the current animated/inherited value. */
    ClearFillOverride(): boolean
    /** Set element/group opacity in [0,1]. */
    SetOpacity(opacity: number): boolean
    /** Return evaluated element opacity, excluding ancestor group compositing; zero after invalidation. */
    GetOpacity(): number
    /** Set subtree display eligibility with inline or none; reject invalid values without changes. */
    SetDisplay(display: string): boolean
    /** Return evaluated subtree display eligibility as inline or none; empty after invalidation. */
    GetDisplay(): string
    /** Return evaluated visible/hidden, normalizing collapse to hidden; empty after invalidation. */
    GetVisibility(): string
    /** Override inherited/animated visibility with visible, hidden or collapse; reject invalid input/handles. */
    SetVisibility(visibility: string): boolean
    /**
     * Hit-test eligibility; bounding-box is unsupported.
     * Override this instance; invalid input/handles return false without changes.
     */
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
    /** Return the evaluated value; empty after invalidation. */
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
    /**
     * Stroke endpoint shape.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetStrokeLinecap(value: 'butt' | 'round' | 'square'): boolean
    /** Return the evaluated value; empty after invalidation. */
    GetStrokeLinecap(): 'butt' | 'round' | 'square' | ''
    /**
     * Stroke corner shape; arcs and miter-clip are unsupported.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetStrokeLinejoin(value: 'miter' | 'round' | 'bevel'): boolean
    /** Return the evaluated value; empty after invalidation. */
    GetStrokeLinejoin(): 'miter' | 'round' | 'bevel' | ''
    /**
     * Fill winding rule.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetFillRule(value: 'nonzero' | 'evenodd'): boolean
    /** Return the evaluated value; empty after invalidation. */
    GetFillRule(): 'nonzero' | 'evenodd' | ''
    /**
     * Winding rule for geometry inside a clipPath.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetClipRule(value: 'nonzero' | 'evenodd'): boolean
    /** Return the evaluated value; empty after invalidation. */
    GetClipRule(): 'nonzero' | 'evenodd' | ''
    /**
     * Paint order; markers tokens are accepted but markers are not rendered. Reads normalize to fill stroke or stroke fill.
     * Override this instance; invalid input/handles return false without changes.
     */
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
    /** Return the evaluated value; empty after invalidation. */
    GetPaintOrder(): 'fill stroke' | 'stroke fill' | ''
    /**
     * Fill opacity in [0,1], excluding group compositing.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetFillOpacity(value: number): boolean
    /** Return the evaluated value; zero after invalidation. */
    GetFillOpacity(): number
    /**
     * Stroke opacity in [0,1], excluding group compositing.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetStrokeOpacity(value: number): boolean
    /** Return the evaluated value; zero after invalidation. */
    GetStrokeOpacity(): number
    /**
     * Stroke miter limit, at least 1.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetStrokeMiterlimit(value: number): boolean
    /** Return the evaluated value; zero after invalidation. */
    GetStrokeMiterlimit(): number
    /**
     * Override clipping with none or a local url(#id), accepting optional quotes and whitespace.
     * Missing/non-clipPath targets resolve to none as during loading; malformed/external values are rejected.
     */
    SetClipPath(value: string): boolean
    /** Return evaluated none/url(#id), or empty after invalidation; clip-path does not inherit by default. */
    GetClipPath(): string
    /**
     * Override stroke width with a nonnegative length. Supports unitless, px/pt/pc/mm/cm/in/em/ex and percent.
     * Percentages follow the current viewport diagonal; em/ex use the declaring element's loaded font size.
     */
    SetStrokeWidth(value: string): boolean
    /** Override stroke width with finite nonnegative SVG user units; return false without changes on failure. */
    SetStrokeWidth(value: number): boolean
    /** Return evaluated stroke width in SVG user units; zero after invalidation. */
    GetStrokeWidth(): number
    /** Override dash offset with the same length syntax as stroke width, including negative lengths/percentages. */
    SetStrokeDashoffset(value: string): boolean
    /** Override dash offset with finite SVG user units, including negative values; return false on failure. */
    SetStrokeDashoffset(value: number): boolean
    /** Return evaluated dash offset in SVG user units; zero after invalidation. */
    GetStrokeDashoffset(): number
    /**
     * Override dashes with none or up to 256 comma/space-separated lengths using stroke width's units.
     * Retain percentages through inheritance and viewport changes; invalid input leaves the override unchanged.
     */
    SetStrokeDasharray(value: string): boolean
    /**
     * Override dashes with up to 256 finite nonnegative user-unit lengths; an empty array means none.
     * Odd lists repeat during stroking, and all-zero lists produce a solid stroke. Return false on failure.
     */
    SetStrokeDasharray(values: ReadonlyArray<number>): boolean
    /** Return a copy of evaluated dash lengths in user units; empty for none or after invalidation. */
    GetStrokeDasharray(): ReadonlyArray<number>
    /**
     * Override viewport overflow; scroll clips like hidden and auto resolves to visible. No scrolling UI is created.
     * Invalid input/handles return false without changes; only viewport containers clip.
     */
    SetOverflow(value: 'visible' | 'hidden' | 'scroll' | 'auto'): boolean
    /** Return evaluated visible/hidden overflow; empty after invalidation. */
    GetOverflow(): 'visible' | 'hidden' | ''
    /**
     * Remove one script override by its SVG property name, restoring authored/animated/inherited style.
     * Other overrides are retained; unsupported names or invalid handles return false.
     */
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
    /** Replace instance line geometry without changing the shared resource. */
    SetLine(x1: number, y1: number, x2: number, y2: number): boolean
    /** Return normalized cubic control points in subpath order. */
    GetCubicPathPoints(): ReadonlyArray<Vector2>
    /** Set points using exactly the current normalized subpath layout. */
    SetCubicPathPoints(points: ReadonlyArray<Vector2>): boolean
    /** Bind SVG values/keyTimes lists once for native sampling; no per-frame parsing. */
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
    /** Non-wrapped time in seconds; writes use SetCurrentTime without changing playback state. */
    currentTime: number
    /** Nonnegative timeline multiplier; writes use SetPlaybackRate. */
    playbackRate: number
    /** Whether timeline advancement is paused; use PauseAnimations/UnpauseAnimations to change it. */
    animationsPaused: boolean
    /** Whether a document is loaded. */
    loaded: boolean
    /** Most recent load or rendering error. */
    error: string
    /** Root viewport width in SVG logical units. */
    width: number
    /** Root viewport height in SVG logical units. */
    height: number
    /** Load a .svg resource; failure preserves the previous document and node handles. */
    Load(path: string): boolean
    /** Unload and invalidate all existing node handles. */
    Unload(): LuaMultiReturn<[undefined]>
    /** Advance the playing clock by nonnegative seconds. */
    Update(dt: number): LuaMultiReturn<[undefined]>
    /** Evaluate an absolute nonnegative time without changing playback state. */
    SetCurrentTime(seconds: number): boolean
    /** Resume Update-driven playback. */
    UnpauseAnimations(): LuaMultiReturn<[undefined]>
    /** PauseAnimations clock advancement. */
    PauseAnimations(): LuaMultiReturn<[undefined]>
    /** Set a finite nonnegative playback multiplier. */
    SetPlaybackRate(speed: number): boolean
    /** Return the nonnegative timeline multiplier. */
    GetPlaybackRate(): number
    /** Return the unwrapped time in seconds. */
    GetCurrentTime(): number
    /** Return whether timeline advancement is paused. */
    AnimationsPaused(): boolean
    /** Return whether a document is loaded. */
    IsLoaded(): boolean
    /** Return the most recent error. */
    GetError(): string
    /** Return the SVG viewport width. */
    GetWidth(): number
    /** Return the SVG viewport height. */
    GetHeight(): number
    /** Find an instance node by SVG id. */
    GetElementById(id: string): SvgElement
    /**
     * Pick in SVG viewport coordinates; tolerance is in viewport units and should account for display scale.
     * Return the first ElementsFromPoint result, including an eligible root SVG in blank space, or nil.
     * The viewport's right and bottom edges are excluded.
     * Hits inside a use instance return its outermost use host in the loaded document.
     * pointer-events="bounding-box" is unsupported; that declaration is ignored.
     */
    ElementFromPoint(x: number, y: number, tolerance?: number): SvgElement
    /**
     * Return all eligible elements, topmost first and without duplicates, using ElementFromPoint's content hit rules.
     * The root SVG viewport is included last, even in blank space, subject to display, visibility, pointer-events and clipping.
     * The viewport's right and bottom edges are excluded. pointer-events="bounding-box" is unsupported and ignored.
     * Each use instance contributes its outermost use host once, rather than its shadow-tree descendants.
     * Coordinates are in SVG viewport units; tolerance defaults to 0.1. No prior draw is required.
     * Return an empty array for no hits, an unloaded instance or invalid coordinates/tolerance.
     */
    ElementsFromPoint(x: number, y: number, tolerance?: number): ReadonlyArray<SvgElement>
  }
  const SvgInstance: {}
  /** Create an independent SVG instance, registering its resource type in the canvas's context if needed. */
  function nvgSvgCreate(ctx: NVGContextWrapper): SvgInstance
  /** Draw into an active NanoVG frame, preserving state but not an unfinished path. */
  function nvgSvgRender(ctx: NVGContextWrapper, instance: SvgInstance): boolean
}
