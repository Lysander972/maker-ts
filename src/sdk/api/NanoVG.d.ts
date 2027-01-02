/** @noSelf */
declare module 'maker/internal' {
  /** NVGsizeMethod enum values */
  type NVGsizeMethod = number
  const NVG_SIZE_PIXEL: NVGsizeMethod
  const NVG_SIZE_CHAR: NVGsizeMethod
  /** NVGtextScaleMode enum values */
  type NVGtextScaleMode = number
  const NVG_TEXT_SCALE_FULL: NVGtextScaleMode
  const NVG_TEXT_SCALE_DPR_ONLY: NVGtextScaleMode
  /**
   * Create NanoVG context (automatically manages BGFX ViewId).
   * @param edgeAntiAlias - Enable edge anti-aliasing (0=off, 1=on)
   * @returns NanoVG context
   */
  function nvgCreate(edgeAntiAlias: number): NVGContextWrapper
  /**
   * Delete NanoVG context.
   * The handle is invalid afterwards; set the variable to nil. Calling nvgDelete on the same
   * handle again is ignored with a warning instead of freeing the context twice.
   * @param ctx - NanoVG context
   */
  function nvgDelete(ctx: NVGContextWrapper): LuaMultiReturn<[undefined]>
  /**
   * Set NanoVG bloom enable.
   * @param wrapper - Wrapped context
   * @param enable - Whether bloom is enabled
   */
  function nvgSetBloomEnabled(
    wrapper: NVGContextWrapper,
    enable: boolean,
  ): LuaMultiReturn<[undefined]>
  /**
   * Set NanoVG color space.
   * @param wrapper - Wrapped context
   * @param colorSpace - Color space to use
   */
  function nvgSetColorSpace(
    wrapper: NVGContextWrapper,
    colorSpace: NVGColorSpace,
  ): LuaMultiReturn<[undefined]>
  /**
   * Set NanoVG context render to texture.
   * @param ctx - Wrapped context
   * @param renderTarget - Render texture; pass nil explicitly to clear it
   */
  function nvgSetRenderTarget(
    ctx: NVGContextWrapper,
    renderTarget: Texture2D,
  ): LuaMultiReturn<[undefined]>
  /**
   * Set NanoVG render order (priority).
   * Lower values render first (at bottom), higher values render last (on top).
   * @param ctx - Wrapped context
   * @param renderOrder - Render priority value
   */
  function nvgSetRenderOrder(
    ctx: NVGContextWrapper,
    renderOrder: number,
  ): LuaMultiReturn<[undefined]>
  /**
   * Begin drawing a new frame (automatically sets ViewId from Graphics subsystem).
   * @param ctx - NanoVG context
   * @param windowWidth - Window width in pixels
   * @param windowHeight - Window height in pixels
   * @param devicePixelRatio - Device pixel ratio; defaults to 1
   */
  function nvgBeginFrame(
    ctx: NVGContextWrapper,
    windowWidth: number,
    windowHeight: number,
    devicePixelRatio?: number,
  ): LuaMultiReturn<[undefined]>
  /**
   * Cancel drawing the current frame.
   * @param ctx - NanoVG context
   */
  function nvgCancelFrame(ctx: NVGContextWrapper): LuaMultiReturn<[undefined]>
  /**
   * End drawing flushing remaining render state.
   * @param ctx - NanoVG context
   */
  function nvgEndFrame(ctx: NVGContextWrapper): LuaMultiReturn<[undefined]>
  /** Set the composite operation. */
  function nvgGlobalCompositeOperation(
    ctx: NVGContextWrapper,
    op: number,
  ): LuaMultiReturn<[undefined]>
  /** Set the composite operation with custom pixel arithmetic. */
  function nvgGlobalCompositeBlendFunc(
    ctx: NVGContextWrapper,
    sfactor: number,
    dfactor: number,
  ): LuaMultiReturn<[undefined]>
  /** Set the composite operation with custom pixel arithmetic for RGB and alpha separately. */
  function nvgGlobalCompositeBlendFuncSeparate(
    ctx: NVGContextWrapper,
    srcRGB: number,
    dstRGB: number,
    srcAlpha: number,
    dstAlpha: number,
  ): LuaMultiReturn<[undefined]>
  /** Push and save the current render state into a state stack. */
  function nvgSave(ctx: NVGContextWrapper): LuaMultiReturn<[undefined]>
  /** Pop and restore current render state. */
  function nvgRestore(ctx: NVGContextWrapper): LuaMultiReturn<[undefined]>
  /** Reset current render state to default values. */
  function nvgReset(ctx: NVGContextWrapper): LuaMultiReturn<[undefined]>
  /** Set whether to draw antialias for stroke and fill. */
  function nvgShapeAntiAlias(ctx: NVGContextWrapper, enabled: number): LuaMultiReturn<[undefined]>
  function nvgFillThinDedup(ctx: NVGContextWrapper, enabled: number): LuaMultiReturn<[undefined]>
  /** Set current stroke style to a solid color. */
  function nvgStrokeColor(ctx: NVGContextWrapper, color: NVGcolor): LuaMultiReturn<[undefined]>
  /** Set current stroke style to a paint. */
  function nvgStrokePaint(ctx: NVGContextWrapper, paint: NVGpaint): LuaMultiReturn<[undefined]>
  /** Set current fill style to a solid color. */
  function nvgFillColor(ctx: NVGContextWrapper, color: NVGcolor): LuaMultiReturn<[undefined]>
  /** Set current fill style to a paint. */
  function nvgFillPaint(ctx: NVGContextWrapper, paint: NVGpaint): LuaMultiReturn<[undefined]>
  /** Set the miter limit of the stroke style. */
  function nvgMiterLimit(ctx: NVGContextWrapper, limit: number): LuaMultiReturn<[undefined]>
  /** Set the stroke width of the stroke style. */
  function nvgStrokeWidth(ctx: NVGContextWrapper, size: number): LuaMultiReturn<[undefined]>
  /** Set how the end of the line (cap) is drawn. */
  function nvgLineCap(ctx: NVGContextWrapper, cap: number): LuaMultiReturn<[undefined]>
  /** Set how sharp path corners are drawn. */
  function nvgLineJoin(ctx: NVGContextWrapper, join: number): LuaMultiReturn<[undefined]>
  /** Set the transparency applied to all rendered shapes. */
  function nvgGlobalAlpha(ctx: NVGContextWrapper, alpha: number): LuaMultiReturn<[undefined]>
  /** Reset current transform to identity matrix. */
  function nvgResetTransform(ctx: NVGContextWrapper): LuaMultiReturn<[undefined]>
  /** Premultiply current coordinate system by specified matrix. */
  function nvgTransform(
    ctx: NVGContextWrapper,
    a: number,
    b: number,
    c: number,
    d: number,
    e: number,
    f: number,
  ): LuaMultiReturn<[undefined]>
  /** Translate current coordinate system. */
  function nvgTranslate(ctx: NVGContextWrapper, x: number, y: number): LuaMultiReturn<[undefined]>
  /** Rotate current coordinate system (angle in radians). */
  function nvgRotate(ctx: NVGContextWrapper, angle: number): LuaMultiReturn<[undefined]>
  /** Skew the current coordinate system along X axis (angle in radians). */
  function nvgSkewX(ctx: NVGContextWrapper, angle: number): LuaMultiReturn<[undefined]>
  /** Skew the current coordinate system along Y axis (angle in radians). */
  function nvgSkewY(ctx: NVGContextWrapper, angle: number): LuaMultiReturn<[undefined]>
  /** Scale the current coordinate system. */
  function nvgScale(ctx: NVGContextWrapper, x: number, y: number): LuaMultiReturn<[undefined]>
  /** Store the top part (a-f) of the current transformation matrix. */
  function nvgCurrentTransform(
    ctx: NVGContextWrapper,
    xform: Record<string | number, unknown>,
  ): LuaMultiReturn<[undefined]>
  /** Set the transform to identity matrix. */
  function nvgTransformIdentity(dst: Record<string | number, unknown>): LuaMultiReturn<[undefined]>
  /** Set the transform to translation matrix. */
  function nvgTransformTranslate(
    dst: Record<string | number, unknown>,
    tx: number,
    ty: number,
  ): LuaMultiReturn<[undefined]>
  /** Set the transform to scale matrix. */
  function nvgTransformScale(
    dst: Record<string | number, unknown>,
    sx: number,
    sy: number,
  ): LuaMultiReturn<[undefined]>
  /** Set the transform to rotate matrix (angle in radians). */
  function nvgTransformRotate(
    dst: Record<string | number, unknown>,
    a: number,
  ): LuaMultiReturn<[undefined]>
  /** Set the transform to skew-x matrix (angle in radians). */
  function nvgTransformSkewX(
    dst: Record<string | number, unknown>,
    a: number,
  ): LuaMultiReturn<[undefined]>
  /** Set the transform to skew-y matrix (angle in radians). */
  function nvgTransformSkewY(
    dst: Record<string | number, unknown>,
    a: number,
  ): LuaMultiReturn<[undefined]>
  /** Convert degrees to radians. */
  function nvgDegToRad(deg: number): number
  /** Convert radians to degrees. */
  function nvgRadToDeg(rad: number): number
  /**
   * Creates image by loading it from disk.
   * Supports all formats including GPU compressed textures (DDS, KTX, PVR, ETC, ASTC).
   * @param ctx - NanoVG context
   * @param path - File path to the image
   * @param imageFlags - Defaults to 0 (no flags). Image flags (combination of NVGimageFlags: NVG_IMAGE_GENERATE_MIPMAPS, NVG_IMAGE_REPEATX, NVG_IMAGE_REPEATY, NVG_IMAGE_FLIPY, NVG_IMAGE_PREMULTIPLIED, NVG_IMAGE_NEAREST)
   * @returns Image handle, or -1 on failure
   */
  function nvgCreateImage(ctx: NVGContextWrapper, path: string, imageFlags?: number): number
  /**
   * Returns the dimensions of a created image.
   * @param ctx - NanoVG context
   * @param image - Image handle
   * @returns w、h
   */
  function nvgImageSize(ctx: NVGContextWrapper, image: number): LuaMultiReturn<[number, number]>
  /**
   * Deletes created image.
   * @param image - Image handle to delete
   */
  function nvgDeleteImage(ctx: NVGContextWrapper, image: number): LuaMultiReturn<[undefined]>
  /**
   * Creates image from a Texture2D for video playback or render-target sampling.
   * Render targets are normalized to NanoVG image orientation internally.
   * @param ctx - NanoVG context
   * @param texture - Texture2D pointer to wrap as a NanoVG image
   * @returns Image handle, or 0 on failure/unsupported platform
   */
  function nvgCreateVideo(ctx: NVGContextWrapper, texture: Texture2D): number
  /**
   * Delete a video image created by nvgCreateVideo.
   * @param ctx - NanoVG context
   * @param image - Image handle to delete
   */
  function nvgDeleteVideo(ctx: NVGContextWrapper, image: number): LuaMultiReturn<[undefined]>
  /** Create and return a linear gradient. */
  function nvgLinearGradient(
    ctx: NVGContextWrapper,
    sx: number,
    sy: number,
    ex: number,
    ey: number,
    icol: NVGcolor,
    ocol: NVGcolor,
  ): NVGpaint
  /** Create and return a box gradient. */
  function nvgBoxGradient(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    f: number,
    icol: NVGcolor,
    ocol: NVGcolor,
  ): NVGpaint
  /** Create and return a box gradient with Gaussian (erf) falloff, matching CSS box-shadow / outer glow. */
  function nvgBoxGradientGaussian(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    f: number,
    icol: NVGcolor,
    ocol: NVGcolor,
  ): NVGpaint
  /** Create and return a radial gradient. */
  function nvgRadialGradient(
    ctx: NVGContextWrapper,
    cx: number,
    cy: number,
    inr: number,
    outr: number,
    icol: NVGcolor,
    ocol: NVGcolor,
  ): NVGpaint
  /** Create and return an image pattern. */
  function nvgImagePattern(
    ctx: NVGContextWrapper,
    ox: number,
    oy: number,
    ex: number,
    ey: number,
    angle: number,
    image: number,
    alpha: number,
  ): NVGpaint
  /** Create and return a tinted image pattern. The color tints the image (multiplied in shader). */
  function nvgImagePatternTinted(
    ctx: NVGContextWrapper,
    ox: number,
    oy: number,
    ex: number,
    ey: number,
    angle: number,
    image: number,
    color: NVGcolor,
  ): NVGpaint
  /** Set the current scissor rectangle. */
  function nvgScissor(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    w: number,
    h: number,
  ): LuaMultiReturn<[undefined]>
  /** Intersect current scissor rectangle with the specified rectangle. */
  function nvgIntersectScissor(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    w: number,
    h: number,
  ): LuaMultiReturn<[undefined]>
  /** Reset and disable scissoring. */
  function nvgResetScissor(ctx: NVGContextWrapper): LuaMultiReturn<[undefined]>
  /** Clear the current path and sub-paths. */
  function nvgBeginPath(ctx: NVGContextWrapper): LuaMultiReturn<[undefined]>
  /** Start new sub-path with specified point as first point. */
  function nvgMoveTo(ctx: NVGContextWrapper, x: number, y: number): LuaMultiReturn<[undefined]>
  /** Add line segment from the last point in the path to the specified point. */
  function nvgLineTo(ctx: NVGContextWrapper, x: number, y: number): LuaMultiReturn<[undefined]>
  /** Add cubic bezier segment from last point in the path. */
  function nvgBezierTo(
    ctx: NVGContextWrapper,
    c1x: number,
    c1y: number,
    c2x: number,
    c2y: number,
    x: number,
    y: number,
  ): LuaMultiReturn<[undefined]>
  /** Add quadratic bezier segment from last point in the path. */
  function nvgQuadTo(
    ctx: NVGContextWrapper,
    cx: number,
    cy: number,
    x: number,
    y: number,
  ): LuaMultiReturn<[undefined]>
  /** Add an arc segment at the corner defined by the last path point. */
  function nvgArcTo(
    ctx: NVGContextWrapper,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    radius: number,
  ): LuaMultiReturn<[undefined]>
  /** Close current sub-path with a line segment. */
  function nvgClosePath(ctx: NVGContextWrapper): LuaMultiReturn<[undefined]>
  /** Set the current sub-path winding. */
  function nvgPathWinding(ctx: NVGContextWrapper, dir: number): LuaMultiReturn<[undefined]>
  /** Create new circle arc shaped sub-path. */
  function nvgArc(
    ctx: NVGContextWrapper,
    cx: number,
    cy: number,
    r: number,
    a0: number,
    a1: number,
    dir: number,
  ): LuaMultiReturn<[undefined]>
  /** Create new ellipse arc shaped sub-path. */
  function nvgEllipseArc(
    ctx: NVGContextWrapper,
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    rotation: number,
    a0: number,
    a1: number,
    dir: number,
  ): LuaMultiReturn<[undefined]>
  /** Create new rectangle shaped sub-path. */
  function nvgRect(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    w: number,
    h: number,
  ): LuaMultiReturn<[undefined]>
  /** Create new rounded rectangle shaped sub-path. */
  function nvgRoundedRect(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
  ): LuaMultiReturn<[undefined]>
  /** Create new rounded rectangle shaped sub-path with varying radii for each corner. */
  function nvgRoundedRectVarying(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    w: number,
    h: number,
    radTopLeft: number,
    radTopRight: number,
    radBottomRight: number,
    radBottomLeft: number,
  ): LuaMultiReturn<[undefined]>
  /** Create new ellipse shaped sub-path. */
  function nvgEllipse(
    ctx: NVGContextWrapper,
    cx: number,
    cy: number,
    rx: number,
    ry: number,
  ): LuaMultiReturn<[undefined]>
  /** Create new circle shaped sub-path. */
  function nvgCircle(
    ctx: NVGContextWrapper,
    cx: number,
    cy: number,
    r: number,
  ): LuaMultiReturn<[undefined]>
  /** Fill the current path with current fill style. */
  function nvgFill(ctx: NVGContextWrapper): LuaMultiReturn<[undefined]>
  /** Stroke the current path with current stroke style. */
  function nvgStroke(ctx: NVGContextWrapper): LuaMultiReturn<[undefined]>
  /**
   * Create font by loading it from the disk. Returns handle to the font.
   * @param name - Name used to identify the font
   * @param filename - Resource path of the font file
   */
  function nvgCreateFont(ctx: NVGContextWrapper, name: string, filename: string): number
  /**
   * Delete a loaded font by handle. Returns 1 when deleted, or 0 for an invalid handle.
   * @param font - Font handle to delete
   */
  function nvgDeleteFont(ctx: NVGContextWrapper, font: number): number
  /** Find a loaded font of specified name. Returns handle to it, or -1 if not found. */
  function nvgFindFont(ctx: NVGContextWrapper, name: string): number
  /** Add a fallback font by handle. */
  function nvgAddFallbackFontId(
    ctx: NVGContextWrapper,
    baseFont: number,
    fallbackFont: number,
  ): number
  /** Add a fallback font by name. */
  function nvgAddFallbackFont(
    ctx: NVGContextWrapper,
    baseFont: string,
    fallbackFont: string,
  ): number
  /** Set the font size of current text style. */
  function nvgFontSize(ctx: NVGContextWrapper, size: number): LuaMultiReturn<[undefined]>
  /** Get the font size of current text style. */
  function nvgGetFontSize(ctx: NVGContextWrapper): number
  /** Set the blur of current text style. */
  function nvgFontBlur(ctx: NVGContextWrapper, blur: number): LuaMultiReturn<[undefined]>
  /** Set the letter spacing of current text style. */
  function nvgTextLetterSpacing(
    ctx: NVGContextWrapper,
    spacing: number,
  ): LuaMultiReturn<[undefined]>
  /** Set the proportional line height of current text style. */
  function nvgTextLineHeight(
    ctx: NVGContextWrapper,
    lineHeight: number,
  ): LuaMultiReturn<[undefined]>
  /** Set the text align of current text style. */
  function nvgTextAlign(ctx: NVGContextWrapper, align: number): LuaMultiReturn<[undefined]>
  /** Set the font face based on specified id of current text style. */
  function nvgFontFaceId(ctx: NVGContextWrapper, font: number): LuaMultiReturn<[undefined]>
  /** Set the font face based on specified name of current text style. */
  function nvgFontFace(ctx: NVGContextWrapper, font: string): LuaMultiReturn<[undefined]>
  /**
   * Set whether to use FreeType's auto-hinter (FT_LOAD_FORCE_AUTOHINT).
   * Default is disabled (0), which uses the font's built-in hints.
   */
  function nvgForceAutoHint(ctx: NVGContextWrapper, enabled: number): LuaMultiReturn<[undefined]>
  /** Get whether FreeType's auto-hinter is enabled. */
  function nvgGetForceAutoHint(ctx: NVGContextWrapper): number
  /**
   * Set the font size method for FreeType.
   * NVG_SIZE_PIXEL (0): Use FT_Set_Pixel_Sizes (default).
   * NVG_SIZE_CHAR (1): Use FT_Set_Char_Size with 96 DPI.
   */
  function nvgFontSizeMethod(ctx: NVGContextWrapper, method: number): LuaMultiReturn<[undefined]>
  /** Get the current font size method. */
  function nvgGetFontSizeMethod(ctx: NVGContextWrapper): number
  /**
   * Set the text scale mode. Controls how font size is computed when a widget has a transform.
   * NVG_TEXT_SCALE_FULL (0, default): fontSize includes xform scale - sharp but may jitter during animations.
   * NVG_TEXT_SCALE_DPR_ONLY (1): fontSize uses only DPR - smooth animations, slightly blurry when scaled.
   * This state is saved/restored with nvgSave/nvgRestore.
   */
  function nvgTextScaleMode(ctx: NVGContextWrapper, mode: number): LuaMultiReturn<[undefined]>
  /** Draw text string at specified location. Returns horizontal advance. */
  function nvgText(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    string: string,
    end_?: string,
  ): number
  /** Draw multi-line text string at specified location wrapped at the specified width. */
  function nvgTextBox(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    breakRowWidth: number,
    string: string,
    end_?: string,
  ): LuaMultiReturn<[undefined]>
  /**
   * Measure text string. If bounds table is passed, it is reused (no allocation).
   * @param bounds - Optional reusable bounds table
   * @returns advance、bounds {xmin, ymin, xmax, ymax}
   * @luaParameterTypes NVGContextWrapper,number,number,string,nil,number[]
   */
  function nvgTextBounds(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    string: string,
    endStr?: undefined,
    bounds?: ReadonlyArray<number>,
  ): LuaMultiReturn<[number, ReadonlyArray<number> | undefined]>
  /**
   * Measure text string. If bounds table is passed, it is reused (no allocation).
   * @param bounds - Optional reusable bounds table
   * @returns advance、bounds {xmin, ymin, xmax, ymax}
   */
  function nvgTextBounds(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    string: string,
    bounds?: ReadonlyArray<number>,
  ): LuaMultiReturn<[number, ReadonlyArray<number> | undefined]>
  /**
   * Measure multi-line text string. If bounds table is passed, it is reused (no allocation).
   * @param bounds - Optional reusable bounds table
   * @returns bounds {xmin, ymin, xmax, ymax}
   * @luaParameterTypes NVGContextWrapper,number,number,number,string,nil,number[]
   */
  function nvgTextBoxBounds(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    breakRowWidth: number,
    string: string,
    endStr: undefined,
    bounds: ReadonlyArray<number>,
  ): ReadonlyArray<number>
  /**
   * Measure multi-line text string. If bounds table is passed, it is reused (no allocation).
   * @param bounds - Optional reusable bounds table
   * @returns bounds {xmin, ymin, xmax, ymax}
   */
  function nvgTextBoxBounds(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    breakRowWidth: number,
    string: string,
    bounds?: ReadonlyArray<number>,
  ): ReadonlyArray<number>
  /**
   * Returns the vertical metrics based on the current text style.
   * @returns ascender、descender、lineHeight
   */
  function nvgTextMetrics(ctx: NVGContextWrapper): LuaMultiReturn<[number, number, number]>
}
