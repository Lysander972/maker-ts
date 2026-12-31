/** @noSelf */
declare module 'maker/internal' {
  type NVGsizeMethod = number
  const NVG_SIZE_PIXEL: NVGsizeMethod
  const NVG_SIZE_CHAR: NVGsizeMethod
  type NVGtextScaleMode = number
  const NVG_TEXT_SCALE_FULL: NVGtextScaleMode
  const NVG_TEXT_SCALE_DPR_ONLY: NVGtextScaleMode
  function nvgCreate(edgeAntiAlias: number): NVGContextWrapper
  function nvgDelete(ctx: NVGContextWrapper): undefined
  function nvgSetBloomEnabled(wrapper: NVGContextWrapper, enable: boolean): undefined
  function nvgSetColorSpace(wrapper: NVGContextWrapper, colorSpace: NVGColorSpace): undefined
  function nvgSetRenderTarget(ctx: NVGContextWrapper, renderTarget: Texture2D): undefined
  function nvgSetRenderOrder(ctx: NVGContextWrapper, renderOrder: number): undefined
  function nvgBeginFrame(
    ctx: NVGContextWrapper,
    windowWidth: number,
    windowHeight: number,
    devicePixelRatio?: number,
  ): undefined
  function nvgCancelFrame(ctx: NVGContextWrapper): undefined
  function nvgEndFrame(ctx: NVGContextWrapper): undefined
  function nvgGlobalCompositeOperation(ctx: NVGContextWrapper, op: number): undefined
  function nvgGlobalCompositeBlendFunc(
    ctx: NVGContextWrapper,
    sfactor: number,
    dfactor: number,
  ): undefined
  function nvgGlobalCompositeBlendFuncSeparate(
    ctx: NVGContextWrapper,
    srcRGB: number,
    dstRGB: number,
    srcAlpha: number,
    dstAlpha: number,
  ): undefined
  function nvgSave(ctx: NVGContextWrapper): undefined
  function nvgRestore(ctx: NVGContextWrapper): undefined
  function nvgReset(ctx: NVGContextWrapper): undefined
  function nvgShapeAntiAlias(ctx: NVGContextWrapper, enabled: number): undefined
  function nvgFillThinDedup(ctx: NVGContextWrapper, enabled: number): undefined
  function nvgStrokeColor(ctx: NVGContextWrapper, color: NVGcolor): undefined
  function nvgStrokePaint(ctx: NVGContextWrapper, paint: NVGpaint): undefined
  function nvgFillColor(ctx: NVGContextWrapper, color: NVGcolor): undefined
  function nvgFillPaint(ctx: NVGContextWrapper, paint: NVGpaint): undefined
  function nvgMiterLimit(ctx: NVGContextWrapper, limit: number): undefined
  function nvgStrokeWidth(ctx: NVGContextWrapper, size: number): undefined
  function nvgLineCap(ctx: NVGContextWrapper, cap: number): undefined
  function nvgLineJoin(ctx: NVGContextWrapper, join: number): undefined
  function nvgGlobalAlpha(ctx: NVGContextWrapper, alpha: number): undefined
  function nvgResetTransform(ctx: NVGContextWrapper): undefined
  function nvgTransform(
    ctx: NVGContextWrapper,
    a: number,
    b: number,
    c: number,
    d: number,
    e: number,
    f: number,
  ): undefined
  function nvgTranslate(ctx: NVGContextWrapper, x: number, y: number): undefined
  function nvgRotate(ctx: NVGContextWrapper, angle: number): undefined
  function nvgSkewX(ctx: NVGContextWrapper, angle: number): undefined
  function nvgSkewY(ctx: NVGContextWrapper, angle: number): undefined
  function nvgScale(ctx: NVGContextWrapper, x: number, y: number): undefined
  function nvgCurrentTransform(
    ctx: NVGContextWrapper,
    xform: Record<string | number, unknown>,
  ): undefined
  function nvgTransformIdentity(dst: Record<string | number, unknown>): undefined
  function nvgTransformTranslate(
    dst: Record<string | number, unknown>,
    tx: number,
    ty: number,
  ): undefined
  function nvgTransformScale(
    dst: Record<string | number, unknown>,
    sx: number,
    sy: number,
  ): undefined
  function nvgTransformRotate(dst: Record<string | number, unknown>, a: number): undefined
  function nvgTransformSkewX(dst: Record<string | number, unknown>, a: number): undefined
  function nvgTransformSkewY(dst: Record<string | number, unknown>, a: number): undefined
  function nvgDegToRad(deg: number): number
  function nvgRadToDeg(rad: number): number
  function nvgCreateImage(ctx: NVGContextWrapper, path: string, imageFlags?: number): number
  function nvgImageSize(ctx: NVGContextWrapper, image: number): LuaMultiReturn<[number, number]>
  function nvgDeleteImage(ctx: NVGContextWrapper, image: number): undefined
  function nvgCreateVideo(ctx: NVGContextWrapper, texture: Texture2D): number
  function nvgDeleteVideo(ctx: NVGContextWrapper, image: number): undefined
  function nvgLinearGradient(
    ctx: NVGContextWrapper,
    sx: number,
    sy: number,
    ex: number,
    ey: number,
    icol: NVGcolor,
    ocol: NVGcolor,
  ): NVGpaint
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
  function nvgRadialGradient(
    ctx: NVGContextWrapper,
    cx: number,
    cy: number,
    inr: number,
    outr: number,
    icol: NVGcolor,
    ocol: NVGcolor,
  ): NVGpaint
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
  function nvgScissor(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number): undefined
  function nvgIntersectScissor(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    w: number,
    h: number,
  ): undefined
  function nvgResetScissor(ctx: NVGContextWrapper): undefined
  function nvgBeginPath(ctx: NVGContextWrapper): undefined
  function nvgMoveTo(ctx: NVGContextWrapper, x: number, y: number): undefined
  function nvgLineTo(ctx: NVGContextWrapper, x: number, y: number): undefined
  function nvgBezierTo(
    ctx: NVGContextWrapper,
    c1x: number,
    c1y: number,
    c2x: number,
    c2y: number,
    x: number,
    y: number,
  ): undefined
  function nvgQuadTo(
    ctx: NVGContextWrapper,
    cx: number,
    cy: number,
    x: number,
    y: number,
  ): undefined
  function nvgArcTo(
    ctx: NVGContextWrapper,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    radius: number,
  ): undefined
  function nvgClosePath(ctx: NVGContextWrapper): undefined
  function nvgPathWinding(ctx: NVGContextWrapper, dir: number): undefined
  function nvgArc(
    ctx: NVGContextWrapper,
    cx: number,
    cy: number,
    r: number,
    a0: number,
    a1: number,
    dir: number,
  ): undefined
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
  ): undefined
  function nvgRect(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number): undefined
  function nvgRoundedRect(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
  ): undefined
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
  ): undefined
  function nvgEllipse(
    ctx: NVGContextWrapper,
    cx: number,
    cy: number,
    rx: number,
    ry: number,
  ): undefined
  function nvgCircle(ctx: NVGContextWrapper, cx: number, cy: number, r: number): undefined
  function nvgFill(ctx: NVGContextWrapper): undefined
  function nvgStroke(ctx: NVGContextWrapper): undefined
  function nvgCreateFont(ctx: NVGContextWrapper, name: string, filename: string): number
  function nvgDeleteFont(ctx: NVGContextWrapper, font: number): number
  function nvgFindFont(ctx: NVGContextWrapper, name: string): number
  function nvgAddFallbackFontId(
    ctx: NVGContextWrapper,
    baseFont: number,
    fallbackFont: number,
  ): number
  function nvgAddFallbackFont(
    ctx: NVGContextWrapper,
    baseFont: string,
    fallbackFont: string,
  ): number
  function nvgFontSize(ctx: NVGContextWrapper, size: number): undefined
  function nvgGetFontSize(ctx: NVGContextWrapper): number
  function nvgFontBlur(ctx: NVGContextWrapper, blur: number): undefined
  function nvgTextLetterSpacing(ctx: NVGContextWrapper, spacing: number): undefined
  function nvgTextLineHeight(ctx: NVGContextWrapper, lineHeight: number): undefined
  function nvgTextAlign(ctx: NVGContextWrapper, align: number): undefined
  function nvgFontFaceId(ctx: NVGContextWrapper, font: number): undefined
  function nvgFontFace(ctx: NVGContextWrapper, font: string): undefined
  function nvgForceAutoHint(ctx: NVGContextWrapper, enabled: number): undefined
  function nvgGetForceAutoHint(ctx: NVGContextWrapper): number
  function nvgFontSizeMethod(ctx: NVGContextWrapper, method: number): undefined
  function nvgGetFontSizeMethod(ctx: NVGContextWrapper): number
  function nvgTextScaleMode(ctx: NVGContextWrapper, mode: number): undefined
  function nvgText(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    string: string,
    end_?: string,
  ): number
  function nvgTextBox(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    breakRowWidth: number,
    string: string,
    end_?: string,
  ): undefined
  function nvgTextBounds(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    string: string,
    endStr?: undefined,
    bounds?: ReadonlyArray<number>,
  ): LuaMultiReturn<[number, ReadonlyArray<number> | undefined]>
  function nvgTextBounds(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    string: string,
    bounds?: ReadonlyArray<number>,
  ): LuaMultiReturn<[number, ReadonlyArray<number> | undefined]>
  function nvgTextBoxBounds(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    breakRowWidth: number,
    string: string,
    endStr: undefined,
    bounds: ReadonlyArray<number>,
  ): ReadonlyArray<number>
  function nvgTextBoxBounds(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    breakRowWidth: number,
    string: string,
    bounds?: ReadonlyArray<number>,
  ): ReadonlyArray<number>
  function nvgTextMetrics(ctx: NVGContextWrapper): LuaMultiReturn<[number, number, number]>
}
