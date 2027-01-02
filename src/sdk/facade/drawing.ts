import { EngineObject, type Texture2D, SvgInstance } from './resources.js'
import * as ApiRendering from './rendering.js'
import * as Raw from 'maker/internal'
import { SdkReturn } from './checkSdkReturn.js'
import { Option } from 'static-oop-for-aot'

/**
 * NanoVG context wrapper (manages BGFX integration)
 * Inherits from Object so it can be used with SubscribeToEvent
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class NVGContextWrapper {
  declare private readonly __NVGContextWrapper: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.NVGContextWrapper
  private constructor(value: Raw.NVGContextWrapper) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.NVGContextWrapper): NVGContextWrapper {
    return new NVGContextWrapper(value)
  }
}

/**
 * NanoVG 使用的红、绿、蓝和透明度颜色分量。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class NVGcolor {
  declare private readonly __NVGcolor: never
  /** @internal */
  public readonly native: Raw.NVGcolor
  private constructor(value: Raw.NVGcolor) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.NVGcolor): NVGcolor {
    return new NVGcolor(value)
  }
  /** Red component (0.0-1.0) */
  public get r(): number {
    return this.native.r
  }
  /** Green component (0.0-1.0) */
  public get g(): number {
    return this.native.g
  }
  /** Blue component (0.0-1.0) */
  public get b(): number {
    return this.native.b
  }
  /** Alpha component (0.0-1.0) */
  public get a(): number {
    return this.native.a
  }
}

/**
 * NanoVG 图案或渐变的变换、范围与内外颜色。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class NVGpaint {
  declare private readonly __NVGpaint: never
  /** @internal */
  public readonly native: Raw.NVGpaint
  private constructor(value: Raw.NVGpaint) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.NVGpaint): NVGpaint {
    return new NVGpaint(value)
  }
  /** Transform matrix (6 floats) */
  public get xform(): ReadonlyArray<number> {
    return this.native.xform
  }
  /** Extent (2 floats: width, height) */
  public get extent(): ReadonlyArray<number> {
    return this.native.extent
  }
  /** Radius */
  public get radius(): number {
    return this.native.radius
  }
  /** Feather */
  public get feather(): number {
    return this.native.feather
  }
  /** Inner color (for image pattern: tints the image via multiply in shader) */
  public get innerColor(): NVGcolor {
    return NVGcolor.wrap(this.native.innerColor)
  }
  /** Outer color */
  public get outerColor(): NVGcolor {
    return NVGcolor.wrap(this.native.outerColor)
  }
  /** Image handle */
  public get image(): number {
    return this.native.image
  }
}

/**
 * Yoga layout node reference
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class YGNodeRef {
  declare private readonly __YGNodeRef: never
  /** @internal */
  public readonly native: Raw.YGNodeRef
  private constructor(value: Raw.YGNodeRef) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.YGNodeRef): YGNodeRef {
    return new YGNodeRef(value)
  }
}

/**
 * Yoga configuration reference
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class YGConfigRef {
  declare private readonly __YGConfigRef: never
  /** @internal */
  public readonly native: Raw.YGConfigRef
  private constructor(value: Raw.YGConfigRef) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.YGConfigRef): YGConfigRef {
    return new YGConfigRef(value)
  }
}

/**
 * 布局尺寸及其对应的 Yoga 单位。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export interface YogaValue {
  /** 当前值。 */
  readonly value: number
  /** The YogaValue unit. */
  readonly unit: number
}

/**
 * 创建和使用 NanoVG 绘图上下文，绘制路径、图像和文本。
 * @need implementation: impl-sdk-typed-facade
 */
export class NanoVG {
  private constructor() {}
  /**
   * Create NanoVG context (automatically manages BGFX ViewId).
   * @param edgeAntiAlias - Enable edge anti-aliasing (0=off, 1=on)
   * @returns NanoVG context
   */
  public static Create(edgeAntiAlias: number): NVGContextWrapper {
    return NVGContextWrapper.wrap(
      SdkReturn.check(Raw.nvgCreate(edgeAntiAlias), 'nvgCreate .emmylua/NanoVG.d.lua:24 #1', {
        kind: 'NVGContextWrapper',
        classes: ['NVGContextWrapper'],
      }),
    )
  }
  /**
   * 释放 NanoVG 上下文。释放后的句柄失效，重复释放只会记录警告。
   * @param ctx - NanoVG context
   */
  public static Delete(ctx: NVGContextWrapper): void {
    const [result] = Raw.nvgDelete(ctx.native satisfies Raw.NVGcontext)
    SdkReturn.check(result, 'nvgDelete .emmylua/NanoVG.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  /**
   * Set NanoVG bloom enable.
   * @param wrapper - Wrapped context
   * @param enable - Whether bloom is enabled
   */
  public static SetBloomEnabled(wrapper: NVGContextWrapper, enable: boolean): void {
    const [result] = Raw.nvgSetBloomEnabled(wrapper.native, enable)
    SdkReturn.check(result, 'nvgSetBloomEnabled .emmylua/NanoVG.d.lua:37 #1', { kind: 'nil' })
  }
  /**
   * Set NanoVG color space.
   * @param wrapper - Wrapped context
   * @param colorSpace - Color space to use
   */
  public static SetColorSpace(wrapper: NVGContextWrapper, colorSpace: number): void {
    const [result] = Raw.nvgSetColorSpace(wrapper.native, colorSpace)
    SdkReturn.check(result, 'nvgSetColorSpace .emmylua/NanoVG.d.lua:43 #1', { kind: 'nil' })
  }
  /**
   * Set NanoVG context render to texture.
   * @param ctx - Wrapped context
   * @param renderTarget - Render texture; pass None explicitly to clear it
   */
  public static SetRenderTarget(ctx: NVGContextWrapper, renderTarget: Texture2D): void {
    const [result] = Raw.nvgSetRenderTarget(ctx.native, renderTarget.native)
    SdkReturn.check(result, 'nvgSetRenderTarget .emmylua/NanoVG.d.lua:49 #1', { kind: 'nil' })
  }
  /**
   * Set NanoVG render order (priority).
   * Lower values render first (at bottom), higher values render last (on top).
   * @param ctx - Wrapped context
   * @param renderOrder - Render priority value
   */
  public static SetRenderOrder(ctx: NVGContextWrapper, renderOrder: number): void {
    const [result] = Raw.nvgSetRenderOrder(ctx.native, renderOrder)
    SdkReturn.check(result, 'nvgSetRenderOrder .emmylua/NanoVG.d.lua:56 #1', { kind: 'nil' })
  }
  /**
   * Begin drawing a new frame (automatically sets ViewId from Graphics subsystem).
   * @param ctx - NanoVG context
   * @param windowWidth - Window width in pixels
   * @param windowHeight - Window height in pixels
   * @param options - devicePixelRatio — Device pixel ratio; defaults to 1
   */
  public static BeginFrame(
    ctx: NVGContextWrapper,
    windowWidth: number,
    windowHeight: number,
    ...options: [devicePixelRatio?: number]
  ): void {
    const [result] = Raw.nvgBeginFrame(ctx.native, windowWidth, windowHeight, ...options)
    SdkReturn.check(result, 'nvgBeginFrame .emmylua/NanoVG.d.lua:64 #1', { kind: 'nil' })
  }
  /**
   * Cancel drawing the current frame.
   * @param ctx - NanoVG context
   */
  public static CancelFrame(ctx: NVGContextWrapper): void {
    const [result] = Raw.nvgCancelFrame(ctx.native)
    SdkReturn.check(result, 'nvgCancelFrame .emmylua/NanoVG.d.lua:69 #1', {
      kind: 'nil',
    })
  }
  /**
   * End drawing flushing remaining render state.
   * @param ctx - NanoVG context
   */
  public static EndFrame(ctx: NVGContextWrapper): void {
    const [result] = Raw.nvgEndFrame(ctx.native)
    SdkReturn.check(result, 'nvgEndFrame .emmylua/NanoVG.d.lua:74 #1', {
      kind: 'nil',
    })
  }
  /** Set the composite operation. */
  public static GlobalCompositeOperation(ctx: NVGContextWrapper, op: number): void {
    const [result] = Raw.nvgGlobalCompositeOperation(ctx.native, op)
    SdkReturn.check(result, 'nvgGlobalCompositeOperation .emmylua/NanoVG.d.lua:80 #1', {
      kind: 'nil',
    })
  }
  /** Set the composite operation with custom pixel arithmetic. */
  public static GlobalCompositeBlendFunc(
    ctx: NVGContextWrapper,
    sfactor: number,
    dfactor: number,
  ): void {
    const [result] = Raw.nvgGlobalCompositeBlendFunc(ctx.native, sfactor, dfactor)
    SdkReturn.check(result, 'nvgGlobalCompositeBlendFunc .emmylua/NanoVG.d.lua:87 #1', {
      kind: 'nil',
    })
  }
  /** Set the composite operation with custom pixel arithmetic for RGB and alpha separately. */
  public static GlobalCompositeBlendFuncSeparate(
    ctx: NVGContextWrapper,
    srcRGB: number,
    dstRGB: number,
    srcAlpha: number,
    dstAlpha: number,
  ): void {
    const [result] = Raw.nvgGlobalCompositeBlendFuncSeparate(
      ctx.native,
      srcRGB,
      dstRGB,
      srcAlpha,
      dstAlpha,
    )
    SdkReturn.check(result, 'nvgGlobalCompositeBlendFuncSeparate .emmylua/NanoVG.d.lua:96 #1', {
      kind: 'nil',
    })
  }
  /** Push and save the current render state into a state stack. */
  public static Save(ctx: NVGContextWrapper): void {
    const [result] = Raw.nvgSave(ctx.native)
    SdkReturn.check(result, 'nvgSave .emmylua/NanoVG.d.lua:101 #1', { kind: 'nil' })
  }
  /** Pop and restore current render state. */
  public static Restore(ctx: NVGContextWrapper): void {
    const [result] = Raw.nvgRestore(ctx.native)
    SdkReturn.check(result, 'nvgRestore .emmylua/NanoVG.d.lua:106 #1', {
      kind: 'nil',
    })
  }
  /** Reset current render state to default values. */
  public static Reset(ctx: NVGContextWrapper): void {
    const [result] = Raw.nvgReset(ctx.native)
    SdkReturn.check(result, 'nvgReset .emmylua/NanoVG.d.lua:111 #1', { kind: 'nil' })
  }
  /** Set whether to draw antialias for stroke and fill. */
  public static ShapeAntiAlias(ctx: NVGContextWrapper, enabled: number): void {
    const [result] = Raw.nvgShapeAntiAlias(ctx.native, enabled)
    SdkReturn.check(result, 'nvgShapeAntiAlias .emmylua/NanoVG.d.lua:117 #1', { kind: 'nil' })
  }
  /** Nvg fill thin dedup using ctx, enabled. */
  public static FillThinDedup(ctx: NVGContextWrapper, enabled: number): void {
    const [result] = Raw.nvgFillThinDedup(ctx.native, enabled)
    SdkReturn.check(result, 'nvgFillThinDedup .emmylua/NanoVG.d.lua:122 #1', { kind: 'nil' })
  }
  /** Set current stroke style to a solid color. */
  public static StrokeColor(ctx: NVGContextWrapper, color: NVGcolor): void {
    const [result] = Raw.nvgStrokeColor(ctx.native, color.native)
    SdkReturn.check(result, 'nvgStrokeColor .emmylua/NanoVG.d.lua:128 #1', { kind: 'nil' })
  }
  /** Set current stroke style to a paint. */
  public static StrokePaint(ctx: NVGContextWrapper, paint: NVGpaint): void {
    const [result] = Raw.nvgStrokePaint(ctx.native, paint.native)
    SdkReturn.check(result, 'nvgStrokePaint .emmylua/NanoVG.d.lua:134 #1', { kind: 'nil' })
  }
  /** Set current fill style to a solid color. */
  public static FillColor(ctx: NVGContextWrapper, color: NVGcolor): void {
    const [result] = Raw.nvgFillColor(ctx.native, color.native)
    SdkReturn.check(result, 'nvgFillColor .emmylua/NanoVG.d.lua:140 #1', { kind: 'nil' })
  }
  /** Set current fill style to a paint. */
  public static FillPaint(ctx: NVGContextWrapper, paint: NVGpaint): void {
    const [result] = Raw.nvgFillPaint(ctx.native, paint.native)
    SdkReturn.check(result, 'nvgFillPaint .emmylua/NanoVG.d.lua:146 #1', { kind: 'nil' })
  }
  /** Set the miter limit of the stroke style. */
  public static MiterLimit(ctx: NVGContextWrapper, limit: number): void {
    const [result] = Raw.nvgMiterLimit(ctx.native, limit)
    SdkReturn.check(result, 'nvgMiterLimit .emmylua/NanoVG.d.lua:152 #1', { kind: 'nil' })
  }
  /** Set the stroke width of the stroke style. */
  public static StrokeWidth(ctx: NVGContextWrapper, size: number): void {
    const [result] = Raw.nvgStrokeWidth(ctx.native, size)
    SdkReturn.check(result, 'nvgStrokeWidth .emmylua/NanoVG.d.lua:158 #1', { kind: 'nil' })
  }
  /** Set how the end of the line (cap) is drawn. */
  public static LineCap(ctx: NVGContextWrapper, cap: number): void {
    const [result] = Raw.nvgLineCap(ctx.native, cap)
    SdkReturn.check(result, 'nvgLineCap .emmylua/NanoVG.d.lua:164 #1', {
      kind: 'nil',
    })
  }
  /** Set how sharp path corners are drawn. */
  public static LineJoin(ctx: NVGContextWrapper, join: number): void {
    const [result] = Raw.nvgLineJoin(ctx.native, join)
    SdkReturn.check(result, 'nvgLineJoin .emmylua/NanoVG.d.lua:170 #1', {
      kind: 'nil',
    })
  }
  /** Set the transparency applied to all rendered shapes. */
  public static GlobalAlpha(ctx: NVGContextWrapper, alpha: number): void {
    const [result] = Raw.nvgGlobalAlpha(ctx.native, alpha)
    SdkReturn.check(result, 'nvgGlobalAlpha .emmylua/NanoVG.d.lua:176 #1', { kind: 'nil' })
  }
  /** Reset current transform to identity matrix. */
  public static ResetTransform(ctx: NVGContextWrapper): void {
    const [result] = Raw.nvgResetTransform(ctx.native)
    SdkReturn.check(result, 'nvgResetTransform .emmylua/NanoVG.d.lua:181 #1', { kind: 'nil' })
  }
  /** Premultiply current coordinate system by specified matrix. */
  public static Transform(
    ctx: NVGContextWrapper,
    a: number,
    b: number,
    c: number,
    d: number,
    e: number,
    f: number,
  ): void {
    const [result] = Raw.nvgTransform(ctx.native, a, b, c, d, e, f)
    SdkReturn.check(result, 'nvgTransform .emmylua/NanoVG.d.lua:192 #1', { kind: 'nil' })
  }
  /** Translate current coordinate system. */
  public static Translate(ctx: NVGContextWrapper, x: number, y: number): void {
    const [result] = Raw.nvgTranslate(ctx.native, x, y)
    SdkReturn.check(result, 'nvgTranslate .emmylua/NanoVG.d.lua:199 #1', {
      kind: 'nil',
    })
  }
  /** Rotate current coordinate system (angle in radians). */
  public static Rotate(ctx: NVGContextWrapper, angle: number): void {
    const [result] = Raw.nvgRotate(ctx.native, angle)
    SdkReturn.check(result, 'nvgRotate .emmylua/NanoVG.d.lua:205 #1', {
      kind: 'nil',
    })
  }
  /** Skew the current coordinate system along X axis (angle in radians). */
  public static SkewX(ctx: NVGContextWrapper, angle: number): void {
    const [result] = Raw.nvgSkewX(ctx.native, angle)
    SdkReturn.check(result, 'nvgSkewX .emmylua/NanoVG.d.lua:211 #1', {
      kind: 'nil',
    })
  }
  /** Skew the current coordinate system along Y axis (angle in radians). */
  public static SkewY(ctx: NVGContextWrapper, angle: number): void {
    const [result] = Raw.nvgSkewY(ctx.native, angle)
    SdkReturn.check(result, 'nvgSkewY .emmylua/NanoVG.d.lua:217 #1', {
      kind: 'nil',
    })
  }
  /** Scale the current coordinate system. */
  public static Scale(ctx: NVGContextWrapper, x: number, y: number): void {
    const [result] = Raw.nvgScale(ctx.native, x, y)
    SdkReturn.check(result, 'nvgScale .emmylua/NanoVG.d.lua:224 #1', {
      kind: 'nil',
    })
  }
  /** Store the top part (a-f) of the current transformation matrix. */
  public static CurrentTransform(ctx: NVGContextWrapper, xform: Record<number, number>): void {
    const [result] = Raw.nvgCurrentTransform(ctx.native, xform)
    SdkReturn.check(result, 'nvgCurrentTransform .emmylua/NanoVG.d.lua:230 #1', { kind: 'nil' })
  }
  /** Set the transform to identity matrix. */
  public static TransformIdentity(dst: Record<number, number>): void {
    const [result] = Raw.nvgTransformIdentity(dst)
    SdkReturn.check(result, 'nvgTransformIdentity .emmylua/NanoVG.d.lua:235 #1', { kind: 'nil' })
  }
  /** Set the transform to translation matrix. */
  public static TransformTranslate(dst: Record<number, number>, tx: number, ty: number): void {
    const [result] = Raw.nvgTransformTranslate(dst, tx, ty)
    SdkReturn.check(result, 'nvgTransformTranslate .emmylua/NanoVG.d.lua:242 #1', { kind: 'nil' })
  }
  /** Set the transform to scale matrix. */
  public static TransformScale(dst: Record<number, number>, sx: number, sy: number): void {
    const [result] = Raw.nvgTransformScale(dst, sx, sy)
    SdkReturn.check(result, 'nvgTransformScale .emmylua/NanoVG.d.lua:249 #1', { kind: 'nil' })
  }
  /** Set the transform to rotate matrix (angle in radians). */
  public static TransformRotate(dst: Record<number, number>, a: number): void {
    const [result] = Raw.nvgTransformRotate(dst, a)
    SdkReturn.check(result, 'nvgTransformRotate .emmylua/NanoVG.d.lua:255 #1', { kind: 'nil' })
  }
  /** Set the transform to skew-x matrix (angle in radians). */
  public static TransformSkewX(dst: Record<number, number>, a: number): void {
    const [result] = Raw.nvgTransformSkewX(dst, a)
    SdkReturn.check(result, 'nvgTransformSkewX .emmylua/NanoVG.d.lua:261 #1', {
      kind: 'nil',
    })
  }
  /** Set the transform to skew-y matrix (angle in radians). */
  public static TransformSkewY(dst: Record<number, number>, a: number): void {
    const [result] = Raw.nvgTransformSkewY(dst, a)
    SdkReturn.check(result, 'nvgTransformSkewY .emmylua/NanoVG.d.lua:267 #1', {
      kind: 'nil',
    })
  }
  /**
   * Creates image by loading it from disk.
   * Supports all formats including GPU compressed textures (DDS, KTX, PVR, ETC, ASTC).
   * @param ctx - NanoVG context
   * @param path - File path to the image
   * @param options - imageFlags — Defaults to 0 (no flags). Image flags (combination of NVGimageFlags: NVG_IMAGE_GENERATE_MIPMAPS, NVG_IMAGE_REPEATX, NVG_IMAGE_REPEATY, NVG_IMAGE_FLIPY, NVG_IMAGE_PREMULTIPLIED, NVG_IMAGE_NEAREST)
   * @returns Image handle, or -1 on failure
   */
  public static CreateImage(
    ctx: NVGContextWrapper,
    path: string,
    ...options: [imageFlags?: number]
  ): number {
    return SdkReturn.check(
      Raw.nvgCreateImage(ctx.native, path, ...options),
      'nvgCreateImage .emmylua/NanoVG.d.lua:285 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Returns the dimensions of a created image.
   * @param ctx - NanoVG context
   * @param image - Image handle
   * @returns w、h
   */
  public static ImageSize(ctx: NVGContextWrapper, image: number): [width: number, height: number] {
    const [width, height] = Raw.nvgImageSize(ctx.native, image)
    return [
      SdkReturn.check(width, 'nvgImageSize .emmylua/NanoVG.d.lua:291 #1', { kind: 'integer' }),
      SdkReturn.check(height, 'nvgImageSize .emmylua/NanoVG.d.lua:292 #2', { kind: 'integer' }),
    ]
  }
  /**
   * Deletes created image.
   * @param image - Image handle to delete
   */
  public static DeleteImage(ctx: NVGContextWrapper, image: number): void {
    const [result] = Raw.nvgDeleteImage(ctx.native, image)
    SdkReturn.check(result, 'nvgDeleteImage .emmylua/NanoVG.d.lua:298 #1', { kind: 'nil' })
  }
  /**
   * Creates image from a Texture2D for video playback or render-target sampling.
   * Render targets are normalized to NanoVG image orientation internally.
   * @param ctx - NanoVG context
   * @param texture - Texture2D pointer to wrap as a NanoVG image
   * @returns Image handle, or 0 on failure/unsupported platform
   */
  public static CreateVideo(ctx: NVGContextWrapper, texture: Texture2D): number {
    return SdkReturn.check(
      Raw.nvgCreateVideo(ctx.native, texture.native),
      'nvgCreateVideo .emmylua/NanoVG.d.lua:305 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Delete a video image created by nvgCreateVideo.
   * @param ctx - NanoVG context
   * @param image - Image handle to delete
   */
  public static DeleteVideo(ctx: NVGContextWrapper, image: number): void {
    const [result] = Raw.nvgDeleteVideo(ctx.native, image)
    SdkReturn.check(result, 'nvgDeleteVideo .emmylua/NanoVG.d.lua:311 #1', { kind: 'nil' })
  }
  /** Create and return a linear gradient. */
  public static LinearGradient(
    ctx: NVGContextWrapper,
    sx: number,
    sy: number,
    ex: number,
    ey: number,
    icol: NVGcolor,
    ocol: NVGcolor,
  ): NVGpaint {
    return NVGpaint.wrap(
      SdkReturn.check(
        Raw.nvgLinearGradient(ctx.native, sx, sy, ex, ey, icol.native, ocol.native),
        'nvgLinearGradient .emmylua/NanoVG.d.lua:322 #1',
        {
          kind: 'NVGpaint',
          classes: ['NVGpaint'],
          fields: {
            xform: { kind: 'array', element: { kind: 'number' } },
            extent: { kind: 'array', element: { kind: 'number' } },
            radius: { kind: 'number' },
            feather: { kind: 'number' },
            innerColor: {
              kind: 'NVGcolor',
              classes: ['NVGcolor'],
              fields: {
                r: { kind: 'number' },
                g: { kind: 'number' },
                b: { kind: 'number' },
                a: { kind: 'number' },
              },
            },
            outerColor: {
              kind: 'NVGcolor',
              classes: ['NVGcolor'],
              fields: {
                r: { kind: 'number' },
                g: { kind: 'number' },
                b: { kind: 'number' },
                a: { kind: 'number' },
              },
            },
            image: { kind: 'integer' },
          },
        },
      ),
    )
  }
  /** Create and return a box gradient. */
  public static BoxGradient(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    f: number,
    icol: NVGcolor,
    ocol: NVGcolor,
  ): NVGpaint {
    return NVGpaint.wrap(
      SdkReturn.check(
        Raw.nvgBoxGradient(ctx.native, x, y, w, h, r, f, icol.native, ocol.native),
        'nvgBoxGradient .emmylua/NanoVG.d.lua:335 #1',
        {
          kind: 'NVGpaint',
          classes: ['NVGpaint'],
          fields: {
            xform: { kind: 'array', element: { kind: 'number' } },
            extent: { kind: 'array', element: { kind: 'number' } },
            radius: { kind: 'number' },
            feather: { kind: 'number' },
            innerColor: {
              kind: 'NVGcolor',
              classes: ['NVGcolor'],
              fields: {
                r: { kind: 'number' },
                g: { kind: 'number' },
                b: { kind: 'number' },
                a: { kind: 'number' },
              },
            },
            outerColor: {
              kind: 'NVGcolor',
              classes: ['NVGcolor'],
              fields: {
                r: { kind: 'number' },
                g: { kind: 'number' },
                b: { kind: 'number' },
                a: { kind: 'number' },
              },
            },
            image: { kind: 'integer' },
          },
        },
      ),
    )
  }
  /** Create and return a box gradient with Gaussian (erf) falloff, matching CSS box-shadow / outer glow. */
  public static BoxGradientGaussian(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    f: number,
    icol: NVGcolor,
    ocol: NVGcolor,
  ): NVGpaint {
    return NVGpaint.wrap(
      SdkReturn.check(
        Raw.nvgBoxGradientGaussian(ctx.native, x, y, w, h, r, f, icol.native, ocol.native),
        'nvgBoxGradientGaussian .emmylua/NanoVG.d.lua:348 #1',
        {
          kind: 'NVGpaint',
          classes: ['NVGpaint'],
          fields: {
            xform: { kind: 'array', element: { kind: 'number' } },
            extent: { kind: 'array', element: { kind: 'number' } },
            radius: { kind: 'number' },
            feather: { kind: 'number' },
            innerColor: {
              kind: 'NVGcolor',
              classes: ['NVGcolor'],
              fields: {
                r: { kind: 'number' },
                g: { kind: 'number' },
                b: { kind: 'number' },
                a: { kind: 'number' },
              },
            },
            outerColor: {
              kind: 'NVGcolor',
              classes: ['NVGcolor'],
              fields: {
                r: { kind: 'number' },
                g: { kind: 'number' },
                b: { kind: 'number' },
                a: { kind: 'number' },
              },
            },
            image: { kind: 'integer' },
          },
        },
      ),
    )
  }
  /** Create and return a radial gradient. */
  public static RadialGradient(
    ctx: NVGContextWrapper,
    cx: number,
    cy: number,
    inr: number,
    outr: number,
    icol: NVGcolor,
    ocol: NVGcolor,
  ): NVGpaint {
    return NVGpaint.wrap(
      SdkReturn.check(
        Raw.nvgRadialGradient(ctx.native, cx, cy, inr, outr, icol.native, ocol.native),
        'nvgRadialGradient .emmylua/NanoVG.d.lua:359 #1',
        {
          kind: 'NVGpaint',
          classes: ['NVGpaint'],
          fields: {
            xform: { kind: 'array', element: { kind: 'number' } },
            extent: { kind: 'array', element: { kind: 'number' } },
            radius: { kind: 'number' },
            feather: { kind: 'number' },
            innerColor: {
              kind: 'NVGcolor',
              classes: ['NVGcolor'],
              fields: {
                r: { kind: 'number' },
                g: { kind: 'number' },
                b: { kind: 'number' },
                a: { kind: 'number' },
              },
            },
            outerColor: {
              kind: 'NVGcolor',
              classes: ['NVGcolor'],
              fields: {
                r: { kind: 'number' },
                g: { kind: 'number' },
                b: { kind: 'number' },
                a: { kind: 'number' },
              },
            },
            image: { kind: 'integer' },
          },
        },
      ),
    )
  }
  /** Create and return an image pattern. */
  public static ImagePattern(
    ctx: NVGContextWrapper,
    ox: number,
    oy: number,
    ex: number,
    ey: number,
    angle: number,
    image: number,
    alpha: number,
  ): NVGpaint {
    return NVGpaint.wrap(
      SdkReturn.check(
        Raw.nvgImagePattern(ctx.native, ox, oy, ex, ey, angle, image, alpha),
        'nvgImagePattern .emmylua/NanoVG.d.lua:371 #1',
        {
          kind: 'NVGpaint',
          classes: ['NVGpaint'],
          fields: {
            xform: { kind: 'array', element: { kind: 'number' } },
            extent: { kind: 'array', element: { kind: 'number' } },
            radius: { kind: 'number' },
            feather: { kind: 'number' },
            innerColor: {
              kind: 'NVGcolor',
              classes: ['NVGcolor'],
              fields: {
                r: { kind: 'number' },
                g: { kind: 'number' },
                b: { kind: 'number' },
                a: { kind: 'number' },
              },
            },
            outerColor: {
              kind: 'NVGcolor',
              classes: ['NVGcolor'],
              fields: {
                r: { kind: 'number' },
                g: { kind: 'number' },
                b: { kind: 'number' },
                a: { kind: 'number' },
              },
            },
            image: { kind: 'integer' },
          },
        },
      ),
    )
  }
  /** Create and return a tinted image pattern. The color tints the image (multiplied in shader). */
  public static ImagePatternTinted(
    ctx: NVGContextWrapper,
    ox: number,
    oy: number,
    ex: number,
    ey: number,
    angle: number,
    image: number,
    color: NVGcolor,
  ): NVGpaint {
    return NVGpaint.wrap(
      SdkReturn.check(
        Raw.nvgImagePatternTinted(ctx.native, ox, oy, ex, ey, angle, image, color.native),
        'nvgImagePatternTinted .emmylua/NanoVG.d.lua:383 #1',
        {
          kind: 'NVGpaint',
          classes: ['NVGpaint'],
          fields: {
            xform: { kind: 'array', element: { kind: 'number' } },
            extent: { kind: 'array', element: { kind: 'number' } },
            radius: { kind: 'number' },
            feather: { kind: 'number' },
            innerColor: {
              kind: 'NVGcolor',
              classes: ['NVGcolor'],
              fields: {
                r: { kind: 'number' },
                g: { kind: 'number' },
                b: { kind: 'number' },
                a: { kind: 'number' },
              },
            },
            outerColor: {
              kind: 'NVGcolor',
              classes: ['NVGcolor'],
              fields: {
                r: { kind: 'number' },
                g: { kind: 'number' },
                b: { kind: 'number' },
                a: { kind: 'number' },
              },
            },
            image: { kind: 'integer' },
          },
        },
      ),
    )
  }
  /** Set the current scissor rectangle. */
  public static Scissor(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number): void {
    const [result] = Raw.nvgScissor(ctx.native, x, y, w, h)
    SdkReturn.check(result, 'nvgScissor .emmylua/NanoVG.d.lua:392 #1', { kind: 'nil' })
  }
  /** Intersect current scissor rectangle with the specified rectangle. */
  public static IntersectScissor(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    w: number,
    h: number,
  ): void {
    const [result] = Raw.nvgIntersectScissor(ctx.native, x, y, w, h)
    SdkReturn.check(result, 'nvgIntersectScissor .emmylua/NanoVG.d.lua:401 #1', { kind: 'nil' })
  }
  /** Reset and disable scissoring. */
  public static ResetScissor(ctx: NVGContextWrapper): void {
    const [result] = Raw.nvgResetScissor(ctx.native)
    SdkReturn.check(result, 'nvgResetScissor .emmylua/NanoVG.d.lua:406 #1', {
      kind: 'nil',
    })
  }
  /** Clear the current path and sub-paths. */
  public static BeginPath(ctx: NVGContextWrapper): void {
    const [result] = Raw.nvgBeginPath(ctx.native)
    SdkReturn.check(result, 'nvgBeginPath .emmylua/NanoVG.d.lua:411 #1', {
      kind: 'nil',
    })
  }
  /** Start new sub-path with specified point as first point. */
  public static MoveTo(ctx: NVGContextWrapper, x: number, y: number): void {
    const [result] = Raw.nvgMoveTo(ctx.native, x, y)
    SdkReturn.check(result, 'nvgMoveTo .emmylua/NanoVG.d.lua:418 #1', {
      kind: 'nil',
    })
  }
  /** Add line segment from the last point in the path to the specified point. */
  public static LineTo(ctx: NVGContextWrapper, x: number, y: number): void {
    const [result] = Raw.nvgLineTo(ctx.native, x, y)
    SdkReturn.check(result, 'nvgLineTo .emmylua/NanoVG.d.lua:425 #1', {
      kind: 'nil',
    })
  }
  /** Add cubic bezier segment from last point in the path. */
  public static BezierTo(
    ctx: NVGContextWrapper,
    c1x: number,
    c1y: number,
    c2x: number,
    c2y: number,
    x: number,
    y: number,
  ): void {
    const [result] = Raw.nvgBezierTo(ctx.native, c1x, c1y, c2x, c2y, x, y)
    SdkReturn.check(result, 'nvgBezierTo .emmylua/NanoVG.d.lua:436 #1', { kind: 'nil' })
  }
  /** Add quadratic bezier segment from last point in the path. */
  public static QuadTo(ctx: NVGContextWrapper, cx: number, cy: number, x: number, y: number): void {
    const [result] = Raw.nvgQuadTo(ctx.native, cx, cy, x, y)
    SdkReturn.check(result, 'nvgQuadTo .emmylua/NanoVG.d.lua:445 #1', { kind: 'nil' })
  }
  /** Add an arc segment at the corner defined by the last path point. */
  public static ArcTo(
    ctx: NVGContextWrapper,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    radius: number,
  ): void {
    const [result] = Raw.nvgArcTo(ctx.native, x1, y1, x2, y2, radius)
    SdkReturn.check(result, 'nvgArcTo .emmylua/NanoVG.d.lua:455 #1', { kind: 'nil' })
  }
  /** Close current sub-path with a line segment. */
  public static ClosePath(ctx: NVGContextWrapper): void {
    const [result] = Raw.nvgClosePath(ctx.native)
    SdkReturn.check(result, 'nvgClosePath .emmylua/NanoVG.d.lua:460 #1', {
      kind: 'nil',
    })
  }
  /** Set the current sub-path winding. */
  public static PathWinding(ctx: NVGContextWrapper, dir: number): void {
    const [result] = Raw.nvgPathWinding(ctx.native, dir)
    SdkReturn.check(result, 'nvgPathWinding .emmylua/NanoVG.d.lua:466 #1', { kind: 'nil' })
  }
  /** Create new circle arc shaped sub-path. */
  public static Arc(
    ctx: NVGContextWrapper,
    cx: number,
    cy: number,
    r: number,
    a0: number,
    a1: number,
    dir: number,
  ): void {
    const [result] = Raw.nvgArc(ctx.native, cx, cy, r, a0, a1, dir)
    SdkReturn.check(result, 'nvgArc .emmylua/NanoVG.d.lua:477 #1', { kind: 'nil' })
  }
  /** Create new ellipse arc shaped sub-path. */
  public static EllipseArc(
    ctx: NVGContextWrapper,
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    rotation: number,
    a0: number,
    a1: number,
    dir: number,
  ): void {
    const [result] = Raw.nvgEllipseArc(ctx.native, cx, cy, rx, ry, rotation, a0, a1, dir)
    SdkReturn.check(result, 'nvgEllipseArc .emmylua/NanoVG.d.lua:490 #1', { kind: 'nil' })
  }
  /** Create new rectangle shaped sub-path. */
  public static Rect(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number): void {
    const [result] = Raw.nvgRect(ctx.native, x, y, w, h)
    SdkReturn.check(result, 'nvgRect .emmylua/NanoVG.d.lua:499 #1', {
      kind: 'nil',
    })
  }
  /** Create new rounded rectangle shaped sub-path. */
  public static RoundedRect(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
  ): void {
    const [result] = Raw.nvgRoundedRect(ctx.native, x, y, w, h, r)
    SdkReturn.check(result, 'nvgRoundedRect .emmylua/NanoVG.d.lua:509 #1', { kind: 'nil' })
  }
  /** Create new rounded rectangle shaped sub-path with varying radii for each corner. */
  public static RoundedRectVarying(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    w: number,
    h: number,
    radTopLeft: number,
    radTopRight: number,
    radBottomRight: number,
    radBottomLeft: number,
  ): void {
    const [result] = Raw.nvgRoundedRectVarying(
      ctx.native,
      x,
      y,
      w,
      h,
      radTopLeft,
      radTopRight,
      radBottomRight,
      radBottomLeft,
    )
    SdkReturn.check(result, 'nvgRoundedRectVarying .emmylua/NanoVG.d.lua:522 #1', { kind: 'nil' })
  }
  /** Create new ellipse shaped sub-path. */
  public static Ellipse(
    ctx: NVGContextWrapper,
    cx: number,
    cy: number,
    rx: number,
    ry: number,
  ): void {
    const [result] = Raw.nvgEllipse(ctx.native, cx, cy, rx, ry)
    SdkReturn.check(result, 'nvgEllipse .emmylua/NanoVG.d.lua:531 #1', { kind: 'nil' })
  }
  /** Create new circle shaped sub-path. */
  public static Circle(ctx: NVGContextWrapper, cx: number, cy: number, r: number): void {
    const [result] = Raw.nvgCircle(ctx.native, cx, cy, r)
    SdkReturn.check(result, 'nvgCircle .emmylua/NanoVG.d.lua:539 #1', {
      kind: 'nil',
    })
  }
  /** Fill the current path with current fill style. */
  public static Fill(ctx: NVGContextWrapper): void {
    const [result] = Raw.nvgFill(ctx.native)
    SdkReturn.check(result, 'nvgFill .emmylua/NanoVG.d.lua:544 #1', { kind: 'nil' })
  }
  /** Stroke the current path with current stroke style. */
  public static Stroke(ctx: NVGContextWrapper): void {
    const [result] = Raw.nvgStroke(ctx.native)
    SdkReturn.check(result, 'nvgStroke .emmylua/NanoVG.d.lua:549 #1', {
      kind: 'nil',
    })
  }
  /**
   * Create font by loading it from the disk. Returns handle to the font.
   * @param name - Name used to identify the font
   * @param filename - Resource path of the font file
   */
  public static CreateFont(ctx: NVGContextWrapper, name: string, filename: string): number {
    return SdkReturn.check(
      Raw.nvgCreateFont(ctx.native, name, filename),
      'nvgCreateFont .emmylua/NanoVG.d.lua:556 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Delete a loaded font by handle. Returns 1 when deleted, or 0 for an invalid handle.
   * @param font - Font handle to delete
   */
  public static DeleteFont(ctx: NVGContextWrapper, font: number): number {
    return SdkReturn.check(
      Raw.nvgDeleteFont(ctx.native, font),
      'nvgDeleteFont .emmylua/NanoVG.d.lua:562 #1',
      { kind: 'integer' },
    )
  }
  /** Find a loaded font of specified name. Returns handle to it, or -1 if not found. */
  public static FindFont(ctx: NVGContextWrapper, name: string): number {
    return SdkReturn.check(
      Raw.nvgFindFont(ctx.native, name),
      'nvgFindFont .emmylua/NanoVG.d.lua:568 #1',
      { kind: 'integer' },
    )
  }
  /** Add a fallback font by handle. */
  public static AddFallbackFontId(
    ctx: NVGContextWrapper,
    baseFont: number,
    fallbackFont: number,
  ): number {
    return SdkReturn.check(
      Raw.nvgAddFallbackFontId(ctx.native, baseFont, fallbackFont),
      'nvgAddFallbackFontId .emmylua/NanoVG.d.lua:575 #1',
      { kind: 'integer' },
    )
  }
  /** Add a fallback font by name. */
  public static AddFallbackFont(
    ctx: NVGContextWrapper,
    baseFont: string,
    fallbackFont: string,
  ): number {
    return SdkReturn.check(
      Raw.nvgAddFallbackFont(ctx.native, baseFont, fallbackFont),
      'nvgAddFallbackFont .emmylua/NanoVG.d.lua:582 #1',
      { kind: 'integer' },
    )
  }
  /** Set the font size of current text style. */
  public static FontSize(ctx: NVGContextWrapper, size: number): void {
    const [result] = Raw.nvgFontSize(ctx.native, size)
    SdkReturn.check(result, 'nvgFontSize .emmylua/NanoVG.d.lua:588 #1', {
      kind: 'nil',
    })
  }
  /** Get the font size of current text style. */
  public static GetFontSize(ctx: NVGContextWrapper): number {
    return SdkReturn.check(
      Raw.nvgGetFontSize(ctx.native),
      'nvgGetFontSize .emmylua/NanoVG.d.lua:593 #1',
      { kind: 'number' },
    )
  }
  /** Set the blur of current text style. */
  public static FontBlur(ctx: NVGContextWrapper, blur: number): void {
    const [result] = Raw.nvgFontBlur(ctx.native, blur)
    SdkReturn.check(result, 'nvgFontBlur .emmylua/NanoVG.d.lua:599 #1', {
      kind: 'nil',
    })
  }
  /** Set the letter spacing of current text style. */
  public static TextLetterSpacing(ctx: NVGContextWrapper, spacing: number): void {
    const [result] = Raw.nvgTextLetterSpacing(ctx.native, spacing)
    SdkReturn.check(result, 'nvgTextLetterSpacing .emmylua/NanoVG.d.lua:605 #1', { kind: 'nil' })
  }
  /** Set the proportional line height of current text style. */
  public static TextLineHeight(ctx: NVGContextWrapper, lineHeight: number): void {
    const [result] = Raw.nvgTextLineHeight(ctx.native, lineHeight)
    SdkReturn.check(result, 'nvgTextLineHeight .emmylua/NanoVG.d.lua:611 #1', { kind: 'nil' })
  }
  /** Set the text align of current text style. */
  public static TextAlign(ctx: NVGContextWrapper, align: number): void {
    const [result] = Raw.nvgTextAlign(ctx.native, align)
    SdkReturn.check(result, 'nvgTextAlign .emmylua/NanoVG.d.lua:617 #1', {
      kind: 'nil',
    })
  }
  /** Set the font face based on specified id of current text style. */
  public static FontFaceId(ctx: NVGContextWrapper, font: number): void {
    const [result] = Raw.nvgFontFaceId(ctx.native, font)
    SdkReturn.check(result, 'nvgFontFaceId .emmylua/NanoVG.d.lua:623 #1', { kind: 'nil' })
  }
  /** Set the font face based on specified name of current text style. */
  public static FontFace(ctx: NVGContextWrapper, font: string): void {
    const [result] = Raw.nvgFontFace(ctx.native, font)
    SdkReturn.check(result, 'nvgFontFace .emmylua/NanoVG.d.lua:629 #1', {
      kind: 'nil',
    })
  }
  /**
   * Set whether to use FreeType's auto-hinter (FT_LOAD_FORCE_AUTOHINT).
   * Default is disabled (0), which uses the font's built-in hints.
   */
  public static ForceAutoHint(ctx: NVGContextWrapper, enabled: number): void {
    const [result] = Raw.nvgForceAutoHint(ctx.native, enabled)
    SdkReturn.check(result, 'nvgForceAutoHint .emmylua/NanoVG.d.lua:636 #1', { kind: 'nil' })
  }
  /** Get whether FreeType's auto-hinter is enabled. */
  public static GetForceAutoHint(ctx: NVGContextWrapper): number {
    return SdkReturn.check(
      Raw.nvgGetForceAutoHint(ctx.native),
      'nvgGetForceAutoHint .emmylua/NanoVG.d.lua:641 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Set the font size method for FreeType.
   * NVG_SIZE_PIXEL (0): Use FT_Set_Pixel_Sizes (default).
   * NVG_SIZE_CHAR (1): Use FT_Set_Char_Size with 96 DPI.
   */
  public static FontSizeMethod(ctx: NVGContextWrapper, method: number): void {
    const [result] = Raw.nvgFontSizeMethod(ctx.native, method)
    SdkReturn.check(result, 'nvgFontSizeMethod .emmylua/NanoVG.d.lua:649 #1', { kind: 'nil' })
  }
  /** Get the current font size method. */
  public static GetFontSizeMethod(ctx: NVGContextWrapper): number {
    return SdkReturn.check(
      Raw.nvgGetFontSizeMethod(ctx.native),
      'nvgGetFontSizeMethod .emmylua/NanoVG.d.lua:654 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Set the text scale mode. Controls how font size is computed when a widget has a transform.
   * NVG_TEXT_SCALE_FULL (0, default): fontSize includes xform scale - sharp but may jitter during animations.
   * NVG_TEXT_SCALE_DPR_ONLY (1): fontSize uses only DPR - smooth animations, slightly blurry when scaled.
   * This state is saved/restored with nvgSave/nvgRestore.
   */
  public static TextScaleMode(ctx: NVGContextWrapper, mode: number): void {
    const [result] = Raw.nvgTextScaleMode(ctx.native, mode)
    SdkReturn.check(result, 'nvgTextScaleMode .emmylua/NanoVG.d.lua:663 #1', { kind: 'nil' })
  }
  /** Draw text string at specified location. Returns horizontal advance. */
  public static Text(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    stringValue: string,
    ...options: [end_?: string]
  ): number {
    return SdkReturn.check(
      Raw.nvgText(ctx.native, x, y, stringValue, ...options),
      'nvgText .emmylua/NanoVG.d.lua:672 #1',
      { kind: 'number' },
    )
  }
  /** Draw multi-line text string at specified location wrapped at the specified width. */
  public static TextBox(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    breakRowWidth: number,
    stringValue: string,
    ...options: [end_?: string]
  ): void {
    const [result] = Raw.nvgTextBox(ctx.native, x, y, breakRowWidth, stringValue, ...options)
    SdkReturn.check(result, 'nvgTextBox .emmylua/NanoVG.d.lua:682 #1', { kind: 'nil' })
  }
  /**
   * Returns the vertical metrics based on the current text style.
   * @returns ascender、descender、lineHeight
   */
  public static TextMetrics(
    ctx: NVGContextWrapper,
  ): [ascender: number, descender: number, lineHeight: number] {
    const [ascender, descender, lineHeight] = Raw.nvgTextMetrics(ctx.native)
    return [
      SdkReturn.check(ascender, 'nvgTextMetrics .emmylua/NanoVG.d.lua:709 #1', { kind: 'number' }),
      SdkReturn.check(descender, 'nvgTextMetrics .emmylua/NanoVG.d.lua:710 #2', { kind: 'number' }),
      SdkReturn.check(lineHeight, 'nvgTextMetrics .emmylua/NanoVG.d.lua:711 #3', {
        kind: 'number',
      }),
    ]
  }
  /** Get or create the global NanoVG context (lazy singleton, AI-friendly alias for nvgCreate). */
  public static GetContext(): NVGContextWrapper {
    return NVGContextWrapper.wrap(
      SdkReturn.check(
        Raw.GetNanoVGContext(),
        'GetNanoVGContext .emmylua/NanoVG.manual.d.lua:17 #1',
        {
          kind: 'NVGContextWrapper',
          classes: ['NVGContextWrapper'],
        },
      ),
    )
  }
  /**
   * Create color from RGB values (0-255). Alpha will be set to 255.
   * @param r - unsigned char
   * @param g - unsigned char
   * @param b - unsigned char
   */
  public static RGB(r: number, g: number, b: number): NVGcolor {
    return NVGcolor.wrap(
      SdkReturn.check(Raw.nvgRGB(r, g, b), 'nvgRGB .emmylua/NanoVGTypes.d.lua:47 #1', {
        kind: 'NVGcolor',
        classes: ['NVGcolor'],
        fields: {
          r: { kind: 'number' },
          g: { kind: 'number' },
          b: { kind: 'number' },
          a: { kind: 'number' },
        },
      }),
    )
  }
  /** Create color from RGB float values (0.0-1.0). Alpha will be set to 1.0. */
  public static RGBf(r: number, g: number, b: number): NVGcolor {
    return NVGcolor.wrap(
      SdkReturn.check(Raw.nvgRGBf(r, g, b), 'nvgRGBf .emmylua/NanoVGTypes.d.lua:54 #1', {
        kind: 'NVGcolor',
        classes: ['NVGcolor'],
        fields: {
          r: { kind: 'number' },
          g: { kind: 'number' },
          b: { kind: 'number' },
          a: { kind: 'number' },
        },
      }),
    )
  }
  /**
   * Create color from RGBA values (0-255).
   * @param r - unsigned char
   * @param g - unsigned char
   * @param b - unsigned char
   * @param a - unsigned char
   */
  public static RGBA(r: number, g: number, b: number, a: number): NVGcolor {
    return NVGcolor.wrap(
      SdkReturn.check(Raw.nvgRGBA(r, g, b, a), 'nvgRGBA .emmylua/NanoVGTypes.d.lua:62 #1', {
        kind: 'NVGcolor',
        classes: ['NVGcolor'],
        fields: {
          r: { kind: 'number' },
          g: { kind: 'number' },
          b: { kind: 'number' },
          a: { kind: 'number' },
        },
      }),
    )
  }
  /** Create color from RGBA float values (0.0-1.0). */
  public static RGBAf(r: number, g: number, b: number, a: number): NVGcolor {
    return NVGcolor.wrap(
      SdkReturn.check(Raw.nvgRGBAf(r, g, b, a), 'nvgRGBAf .emmylua/NanoVGTypes.d.lua:70 #1', {
        kind: 'NVGcolor',
        classes: ['NVGcolor'],
        fields: {
          r: { kind: 'number' },
          g: { kind: 'number' },
          b: { kind: 'number' },
          a: { kind: 'number' },
        },
      }),
    )
  }
  /** Linearly interpolate from color c0 to c1. */
  public static LerpRGBA(c0: NVGcolor, c1: NVGcolor, u: number): NVGcolor {
    return NVGcolor.wrap(
      SdkReturn.check(
        Raw.nvgLerpRGBA(c0.native, c1.native, u),
        'nvgLerpRGBA .emmylua/NanoVGTypes.d.lua:77 #1',
        {
          kind: 'NVGcolor',
          classes: ['NVGcolor'],
          fields: {
            r: { kind: 'number' },
            g: { kind: 'number' },
            b: { kind: 'number' },
            a: { kind: 'number' },
          },
        },
      ),
    )
  }
  /**
   * Set transparency of a color (0-255).
   * @param a - unsigned char
   */
  public static TransRGBA(c0: NVGcolor, a: number): NVGcolor {
    return NVGcolor.wrap(
      SdkReturn.check(
        Raw.nvgTransRGBA(c0.native, a),
        'nvgTransRGBA .emmylua/NanoVGTypes.d.lua:83 #1',
        {
          kind: 'NVGcolor',
          classes: ['NVGcolor'],
          fields: {
            r: { kind: 'number' },
            g: { kind: 'number' },
            b: { kind: 'number' },
            a: { kind: 'number' },
          },
        },
      ),
    )
  }
  /** Set transparency of a color (0.0-1.0). */
  public static TransRGBAf(c0: NVGcolor, a: number): NVGcolor {
    return NVGcolor.wrap(
      SdkReturn.check(
        Raw.nvgTransRGBAf(c0.native, a),
        'nvgTransRGBAf .emmylua/NanoVGTypes.d.lua:89 #1',
        {
          kind: 'NVGcolor',
          classes: ['NVGcolor'],
          fields: {
            r: { kind: 'number' },
            g: { kind: 'number' },
            b: { kind: 'number' },
            a: { kind: 'number' },
          },
        },
      ),
    )
  }
  /** Create color from HSL (0.0-1.0). Alpha will be set to 255. */
  public static HSL(h: number, s: number, l: number): NVGcolor {
    return NVGcolor.wrap(
      SdkReturn.check(Raw.nvgHSL(h, s, l), 'nvgHSL .emmylua/NanoVGTypes.d.lua:96 #1', {
        kind: 'NVGcolor',
        classes: ['NVGcolor'],
        fields: {
          r: { kind: 'number' },
          g: { kind: 'number' },
          b: { kind: 'number' },
          a: { kind: 'number' },
        },
      }),
    )
  }
  /**
   * Create color from HSLA. HSL in range [0.0-1.0], alpha in range [0-255].
   * @param a - unsigned char
   */
  public static HSLA(h: number, s: number, l: number, a: number): NVGcolor {
    return NVGcolor.wrap(
      SdkReturn.check(Raw.nvgHSLA(h, s, l, a), 'nvgHSLA .emmylua/NanoVGTypes.d.lua:104 #1', {
        kind: 'NVGcolor',
        classes: ['NVGcolor'],
        fields: {
          r: { kind: 'number' },
          g: { kind: 'number' },
          b: { kind: 'number' },
          a: { kind: 'number' },
        },
      }),
    )
  }
  /**
   * Measure text string. If bounds table is passed, it is reused (no allocation).
   * @param options - bounds — Optional reusable bounds table
   * @returns advance、bounds {xmin, ymin, xmax, ymax}
   */
  public static TextBounds(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    text: string,
    ...options: [bounds?: ReadonlyArray<number>]
  ): [number, Option<ReadonlyArray<number>>] {
    const [advance, bounds] = Raw.nvgTextBounds(ctx.native, x, y, text, ...options)
    return [
      SdkReturn.check(advance, 'nvgTextBounds .emmylua/NanoVG.d.lua:691 #1', { kind: 'number' }),
      Option.fromUndefined(
        SdkReturn.check(bounds, 'nvgTextBounds .emmylua/NanoVG.d.lua:692 #2', {
          kind: 'union',
          alternatives: [{ kind: 'array', element: { kind: 'number' } }, { kind: 'nil' }],
        }),
      ),
    ]
  }
  /**
   * Measure multi-line text string. If bounds table is passed, it is reused (no allocation).
   * @param options - bounds — Optional reusable bounds table
   * @returns bounds {xmin, ymin, xmax, ymax}
   */
  public static TextBoxBounds(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    width: number,
    text: string,
    ...options: [bounds?: ReadonlyArray<number>]
  ): ReadonlyArray<number> {
    return SdkReturn.check(
      Raw.nvgTextBoxBounds(ctx.native, x, y, width, text, ...options),
      'nvgTextBoxBounds .emmylua/NanoVG.d.lua:703 #1',
      { kind: 'array', element: { kind: 'number' } },
    )
  }
  /**
   * Create an independent SVG instance, registering its resource type in the canvas's context if needed.
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */

  public static SvgCreate(ctx: NVGContextWrapper): SvgInstance {
    return SvgInstance.wrap(
      SdkReturn.check(Raw.nvgSvgCreate(ctx.native), 'nvgSvgCreate .emmylua/Svg.d.lua:536 #1', {
        kind: 'SvgInstance',
        classes: ['SvgInstance'],
      }),
    )
  }
  /** Draw into an active NanoVG frame, preserving state but not an unfinished path. */
  public static SvgRender(ctx: NVGContextWrapper, svg: SvgInstance): boolean {
    return SdkReturn.check(
      Raw.nvgSvgRender(ctx.native, svg.native),
      'nvgSvgRender .emmylua/Svg.d.lua:542 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Create a new SpineInstance.
   * @param ctx - NanoVG context (used only for context acquisition, not stored)
   * @returns SpineInstance object
   */
  public static SpineCreate(ctx: NVGContextWrapper): ApiRendering.SpineInstance {
    return ApiRendering.SpineInstance.wrap(
      SdkReturn.check(
        Raw.nvgSpineCreate(ctx.native),
        'nvgSpineCreate .emmylua/Spine.d.lua:341 #1',
        {
          kind: 'SpineInstance',
          classes: ['SpineInstance'],
        },
      ),
    )
  }
  /**
   * Render a SpineInstance into the NanoVG command queue.
   * Must be called between nvgBeginFrame/nvgEndFrame.
   * @param ctx - NanoVG context
   * @param instance - SpineInstance to render
   */
  public static SpineRender(ctx: NVGContextWrapper, instance: ApiRendering.SpineInstance): void {
    const [result] = Raw.nvgSpineRender(ctx.native, instance.native)
    SdkReturn.check(result, 'nvgSpineRender .emmylua/Spine.d.lua:348 #1', { kind: 'nil' })
  }
  /**
   * Get NanoVG render stats from last frame.
   * @returns drawCalls, vertexCount
   */
  public static GetRenderStats(ctx: NVGContextWrapper): number {
    return SdkReturn.check(
      Raw.nvgGetRenderStats(ctx.native),
      'nvgGetRenderStats .emmylua/Spine.d.lua:353 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Measure text into using ctx, x, y, text, bounds.
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static measureTextInto(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    text: string,
    bounds: number[],
  ): [number, Option<ReadonlyArray<number>>] {
    const [advance, result] = Raw.nvgTextBounds(ctx.native, x, y, text, undefined, bounds)
    return [
      SdkReturn.check(advance, 'nvgTextBounds .emmylua/NanoVG.d.lua:693 #1', { kind: 'number' }),
      Option.fromUndefined(
        SdkReturn.check(result, 'nvgTextBounds .emmylua/NanoVG.d.lua:693 #2', {
          kind: 'union',
          alternatives: [{ kind: 'array', element: { kind: 'number' } }, { kind: 'nil' }],
        }),
      ),
    ]
  }
  /** Measure text box into using ctx, x, y, width, text, bounds. */
  public static measureTextBoxInto(
    ctx: NVGContextWrapper,
    x: number,
    y: number,
    width: number,
    text: string,
    bounds: number[],
  ): ReadonlyArray<number> {
    return SdkReturn.check(
      Raw.nvgTextBoxBounds(ctx.native, x, y, width, text, undefined, bounds),
      'nvgTextBoxBounds .emmylua/NanoVG.d.lua:704 #1',
      { kind: 'array', element: { kind: 'number' } },
    )
  }
  /** Convert degrees to radians. */
  public static DegToRad(deg: number): number {
    return SdkReturn.check(Raw.nvgDegToRad(deg), 'nvgDegToRad .emmylua/NanoVG.d.lua:272 #1', {
      kind: 'number',
    })
  }
  /** Convert radians to degrees. */
  public static RadToDeg(rad: number): number {
    return SdkReturn.check(Raw.nvgRadToDeg(rad), 'nvgRadToDeg .emmylua/NanoVG.d.lua:277 #1', {
      kind: 'number',
    })
  }
}

/**
 * 创建布局节点、设置样式并计算 Yoga 布局。
 * @need implementation: impl-sdk-typed-facade
 */
export class Yoga {
  private constructor() {}
  /** Get the default Yoga configuration. */
  public static ConfigGetDefault(): YGConfigRef {
    return YGConfigRef.wrap(
      SdkReturn.check(
        Raw.YGConfigGetDefault(),
        'YGConfigGetDefault .emmylua/YogaLayout.d.lua:7 #1',
        {
          kind: 'YGConfigRef',
          classes: ['YGConfigRef'],
        },
      ),
    )
  }
  /**
   * Set the point scale factor for layout rounding.
   * This controls the density of the grid used for layout rounding.
   * Set to scale factor (e.g. 2.0 for 2x displays) to ensure pixel-perfect alignment.
   */
  public static ConfigSetPointScaleFactor(config: YGConfigRef, pixelsInPoint: number): void {
    const [result] = Raw.YGConfigSetPointScaleFactor(config.native, pixelsInPoint)
    SdkReturn.check(result, 'YGConfigSetPointScaleFactor .emmylua/YogaLayout.d.lua:15 #1', {
      kind: 'nil',
    })
  }
  /** Get the current point scale factor. */
  public static ConfigGetPointScaleFactor(config: YGConfigRef): number {
    return SdkReturn.check(
      Raw.YGConfigGetPointScaleFactor(config.native),
      'YGConfigGetPointScaleFactor .emmylua/YogaLayout.d.lua:20 #1',
      { kind: 'number' },
    )
  }
  /** Create a new Yoga layout node. */
  public static NodeNew(): YGNodeRef {
    return YGNodeRef.wrap(
      SdkReturn.check(Raw.YGNodeNew(), 'YGNodeNew .emmylua/YogaLayout.d.lua:24 #1', {
        kind: 'YGNodeRef',
        classes: ['YGNodeRef'],
      }),
    )
  }
  /** Free a Yoga node and all its children recursively. */
  public static NodeFreeRecursive(node: YGNodeRef): void {
    const [result] = Raw.YGNodeFreeRecursive(node.native)
    SdkReturn.check(result, 'YGNodeFreeRecursive .emmylua/YogaLayout.d.lua:29 #1', { kind: 'nil' })
  }
  /** Free a single Yoga node (does not free children). */
  public static NodeFree(node: YGNodeRef): void {
    const [result] = Raw.YGNodeFree(node.native)
    SdkReturn.check(result, 'YGNodeFree .emmylua/YogaLayout.d.lua:34 #1', {
      kind: 'nil',
    })
  }
  /** Reset node to default state. */
  public static NodeReset(node: YGNodeRef): void {
    const [result] = Raw.YGNodeReset(node.native)
    SdkReturn.check(result, 'YGNodeReset .emmylua/YogaLayout.d.lua:39 #1', {
      kind: 'nil',
    })
  }
  /** Insert a child node at the given index. */
  public static NodeInsertChild(node: YGNodeRef, child: YGNodeRef, index: number): void {
    const [result] = Raw.YGNodeInsertChild(node.native, child.native, index)
    SdkReturn.check(result, 'YGNodeInsertChild .emmylua/YogaLayout.d.lua:46 #1', { kind: 'nil' })
  }
  /** Remove a child node. */
  public static NodeRemoveChild(node: YGNodeRef, child: YGNodeRef): void {
    const [result] = Raw.YGNodeRemoveChild(node.native, child.native)
    SdkReturn.check(result, 'YGNodeRemoveChild .emmylua/YogaLayout.d.lua:52 #1', { kind: 'nil' })
  }
  /** Remove all children from a node. */
  public static NodeRemoveAllChildren(node: YGNodeRef): void {
    const [result] = Raw.YGNodeRemoveAllChildren(node.native)
    SdkReturn.check(result, 'YGNodeRemoveAllChildren .emmylua/YogaLayout.d.lua:57 #1', {
      kind: 'nil',
    })
  }
  /** Get child node at index. */
  public static NodeGetChild(node: YGNodeRef, index: number): YGNodeRef {
    return YGNodeRef.wrap(
      SdkReturn.check(
        Raw.YGNodeGetChild(node.native, index),
        'YGNodeGetChild .emmylua/YogaLayout.d.lua:63 #1',
        { kind: 'YGNodeRef', classes: ['YGNodeRef'] },
      ),
    )
  }
  /** Get the number of children. */
  public static NodeGetChildCount(node: YGNodeRef): number {
    return SdkReturn.check(
      Raw.YGNodeGetChildCount(node.native),
      'YGNodeGetChildCount .emmylua/YogaLayout.d.lua:68 #1',
      { kind: 'integer' },
    )
  }
  /** Get the parent of a node. */
  public static NodeGetParent(node: YGNodeRef): YGNodeRef {
    return YGNodeRef.wrap(
      SdkReturn.check(
        Raw.YGNodeGetParent(node.native),
        'YGNodeGetParent .emmylua/YogaLayout.d.lua:73 #1',
        { kind: 'YGNodeRef', classes: ['YGNodeRef'] },
      ),
    )
  }
  /** Calculate layout for the tree rooted at node. */
  public static NodeCalculateLayout(
    node: YGNodeRef,
    availableWidth: number,
    availableHeight: number,
    ...options: [direction?: number]
  ): void {
    const [result] = Raw.YGNodeCalculateLayout(
      node.native,
      availableWidth,
      availableHeight,
      ...options,
    )
    SdkReturn.check(result, 'YGNodeCalculateLayout .emmylua/YogaLayout.d.lua:81 #1', {
      kind: 'nil',
    })
  }
  /** Mark the node as dirty (needs recalculation). */
  public static NodeMarkDirty(node: YGNodeRef): void {
    const [result] = Raw.YGNodeMarkDirty(node.native)
    SdkReturn.check(result, 'YGNodeMarkDirty .emmylua/YogaLayout.d.lua:86 #1', { kind: 'nil' })
  }
  /** Check if node is dirty. */
  public static NodeIsDirty(node: YGNodeRef): boolean {
    return SdkReturn.check(
      Raw.YGNodeIsDirty(node.native),
      'YGNodeIsDirty .emmylua/YogaLayout.d.lua:91 #1',
      { kind: 'boolean' },
    )
  }
  /** Get computed left position. */
  public static NodeLayoutGetLeft(node: YGNodeRef): number {
    return SdkReturn.check(
      Raw.YGNodeLayoutGetLeft(node.native),
      'YGNodeLayoutGetLeft .emmylua/YogaLayout.d.lua:96 #1',
      { kind: 'number' },
    )
  }
  /** Get computed top position. */
  public static NodeLayoutGetTop(node: YGNodeRef): number {
    return SdkReturn.check(
      Raw.YGNodeLayoutGetTop(node.native),
      'YGNodeLayoutGetTop .emmylua/YogaLayout.d.lua:101 #1',
      { kind: 'number' },
    )
  }
  /** Get computed right position. */
  public static NodeLayoutGetRight(node: YGNodeRef): number {
    return SdkReturn.check(
      Raw.YGNodeLayoutGetRight(node.native),
      'YGNodeLayoutGetRight .emmylua/YogaLayout.d.lua:106 #1',
      { kind: 'number' },
    )
  }
  /** Get computed bottom position. */
  public static NodeLayoutGetBottom(node: YGNodeRef): number {
    return SdkReturn.check(
      Raw.YGNodeLayoutGetBottom(node.native),
      'YGNodeLayoutGetBottom .emmylua/YogaLayout.d.lua:111 #1',
      { kind: 'number' },
    )
  }
  /** Get computed width. */
  public static NodeLayoutGetWidth(node: YGNodeRef): number {
    return SdkReturn.check(
      Raw.YGNodeLayoutGetWidth(node.native),
      'YGNodeLayoutGetWidth .emmylua/YogaLayout.d.lua:116 #1',
      { kind: 'number' },
    )
  }
  /** Get computed height. */
  public static NodeLayoutGetHeight(node: YGNodeRef): number {
    return SdkReturn.check(
      Raw.YGNodeLayoutGetHeight(node.native),
      'YGNodeLayoutGetHeight .emmylua/YogaLayout.d.lua:121 #1',
      { kind: 'number' },
    )
  }
  /** Get computed margin for an edge. */
  public static NodeLayoutGetMargin(node: YGNodeRef, edge: number): number {
    return SdkReturn.check(
      Raw.YGNodeLayoutGetMargin(node.native, edge),
      'YGNodeLayoutGetMargin .emmylua/YogaLayout.d.lua:127 #1',
      { kind: 'number' },
    )
  }
  /** Get computed padding for an edge. */
  public static NodeLayoutGetPadding(node: YGNodeRef, edge: number): number {
    return SdkReturn.check(
      Raw.YGNodeLayoutGetPadding(node.native, edge),
      'YGNodeLayoutGetPadding .emmylua/YogaLayout.d.lua:133 #1',
      { kind: 'number' },
    )
  }
  /** Get computed border for an edge. */
  public static NodeLayoutGetBorder(node: YGNodeRef, edge: number): number {
    return SdkReturn.check(
      Raw.YGNodeLayoutGetBorder(node.native, edge),
      'YGNodeLayoutGetBorder .emmylua/YogaLayout.d.lua:139 #1',
      { kind: 'number' },
    )
  }
  /** Set the direction. */
  public static NodeStyleSetDirection(node: YGNodeRef, direction: number): void {
    const [result] = Raw.YGNodeStyleSetDirection(node.native, direction)
    SdkReturn.check(result, 'YGNodeStyleSetDirection .emmylua/YogaLayout.d.lua:145 #1', {
      kind: 'nil',
    })
  }
  /** Set the flex direction. */
  public static NodeStyleSetFlexDirection(node: YGNodeRef, flexDirection: number): void {
    const [result] = Raw.YGNodeStyleSetFlexDirection(node.native, flexDirection)
    SdkReturn.check(result, 'YGNodeStyleSetFlexDirection .emmylua/YogaLayout.d.lua:151 #1', {
      kind: 'nil',
    })
  }
  /** Set justify content. */
  public static NodeStyleSetJustifyContent(node: YGNodeRef, justifyContent: number): void {
    const [result] = Raw.YGNodeStyleSetJustifyContent(node.native, justifyContent)
    SdkReturn.check(result, 'YGNodeStyleSetJustifyContent .emmylua/YogaLayout.d.lua:157 #1', {
      kind: 'nil',
    })
  }
  /** Set align content. */
  public static NodeStyleSetAlignContent(node: YGNodeRef, alignContent: number): void {
    const [result] = Raw.YGNodeStyleSetAlignContent(node.native, alignContent)
    SdkReturn.check(result, 'YGNodeStyleSetAlignContent .emmylua/YogaLayout.d.lua:163 #1', {
      kind: 'nil',
    })
  }
  /** Set align items. */
  public static NodeStyleSetAlignItems(node: YGNodeRef, alignItems: number): void {
    const [result] = Raw.YGNodeStyleSetAlignItems(node.native, alignItems)
    SdkReturn.check(result, 'YGNodeStyleSetAlignItems .emmylua/YogaLayout.d.lua:169 #1', {
      kind: 'nil',
    })
  }
  /** Set align self. */
  public static NodeStyleSetAlignSelf(node: YGNodeRef, alignSelf: number): void {
    const [result] = Raw.YGNodeStyleSetAlignSelf(node.native, alignSelf)
    SdkReturn.check(result, 'YGNodeStyleSetAlignSelf .emmylua/YogaLayout.d.lua:175 #1', {
      kind: 'nil',
    })
  }
  /** Set position type. */
  public static NodeStyleSetPositionType(node: YGNodeRef, positionType: number): void {
    const [result] = Raw.YGNodeStyleSetPositionType(node.native, positionType)
    SdkReturn.check(result, 'YGNodeStyleSetPositionType .emmylua/YogaLayout.d.lua:181 #1', {
      kind: 'nil',
    })
  }
  /** Set flex wrap. */
  public static NodeStyleSetFlexWrap(node: YGNodeRef, flexWrap: number): void {
    const [result] = Raw.YGNodeStyleSetFlexWrap(node.native, flexWrap)
    SdkReturn.check(result, 'YGNodeStyleSetFlexWrap .emmylua/YogaLayout.d.lua:187 #1', {
      kind: 'nil',
    })
  }
  /** Set overflow. */
  public static NodeStyleSetOverflow(node: YGNodeRef, overflow: number): void {
    const [result] = Raw.YGNodeStyleSetOverflow(node.native, overflow)
    SdkReturn.check(result, 'YGNodeStyleSetOverflow .emmylua/YogaLayout.d.lua:193 #1', {
      kind: 'nil',
    })
  }
  /** Set display. */
  public static NodeStyleSetDisplay(node: YGNodeRef, display: number): void {
    const [result] = Raw.YGNodeStyleSetDisplay(node.native, display)
    SdkReturn.check(result, 'YGNodeStyleSetDisplay .emmylua/YogaLayout.d.lua:199 #1', {
      kind: 'nil',
    })
  }
  /** Set flex value. */
  public static NodeStyleSetFlex(node: YGNodeRef, flex: number): void {
    const [result] = Raw.YGNodeStyleSetFlex(node.native, flex)
    SdkReturn.check(result, 'YGNodeStyleSetFlex .emmylua/YogaLayout.d.lua:205 #1', { kind: 'nil' })
  }
  /** Set flex grow. */
  public static NodeStyleSetFlexGrow(node: YGNodeRef, flexGrow: number): void {
    const [result] = Raw.YGNodeStyleSetFlexGrow(node.native, flexGrow)
    SdkReturn.check(result, 'YGNodeStyleSetFlexGrow .emmylua/YogaLayout.d.lua:211 #1', {
      kind: 'nil',
    })
  }
  /** Set flex shrink. */
  public static NodeStyleSetFlexShrink(node: YGNodeRef, flexShrink: number): void {
    const [result] = Raw.YGNodeStyleSetFlexShrink(node.native, flexShrink)
    SdkReturn.check(result, 'YGNodeStyleSetFlexShrink .emmylua/YogaLayout.d.lua:217 #1', {
      kind: 'nil',
    })
  }
  /** Set flex basis (point value). */
  public static NodeStyleSetFlexBasis(node: YGNodeRef, flexBasis: number): void {
    const [result] = Raw.YGNodeStyleSetFlexBasis(node.native, flexBasis)
    SdkReturn.check(result, 'YGNodeStyleSetFlexBasis .emmylua/YogaLayout.d.lua:223 #1', {
      kind: 'nil',
    })
  }
  /** Set flex basis (percent value). */
  public static NodeStyleSetFlexBasisPercent(node: YGNodeRef, flexBasis: number): void {
    const [result] = Raw.YGNodeStyleSetFlexBasisPercent(node.native, flexBasis)
    SdkReturn.check(result, 'YGNodeStyleSetFlexBasisPercent .emmylua/YogaLayout.d.lua:229 #1', {
      kind: 'nil',
    })
  }
  /** Set flex basis to auto. */
  public static NodeStyleSetFlexBasisAuto(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetFlexBasisAuto(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetFlexBasisAuto .emmylua/YogaLayout.d.lua:234 #1', {
      kind: 'nil',
    })
  }
  /** Set flex basis to max-content. */
  public static NodeStyleSetFlexBasisMaxContent(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetFlexBasisMaxContent(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetFlexBasisMaxContent .emmylua/YogaLayout.d.lua:239 #1', {
      kind: 'nil',
    })
  }
  /** Set flex basis to fit-content. */
  public static NodeStyleSetFlexBasisFitContent(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetFlexBasisFitContent(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetFlexBasisFitContent .emmylua/YogaLayout.d.lua:244 #1', {
      kind: 'nil',
    })
  }
  /** Set flex basis to stretch. */
  public static NodeStyleSetFlexBasisStretch(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetFlexBasisStretch(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetFlexBasisStretch .emmylua/YogaLayout.d.lua:249 #1', {
      kind: 'nil',
    })
  }
  /** Set position (point value). */
  public static NodeStyleSetPosition(node: YGNodeRef, edge: number, position: number): void {
    const [result] = Raw.YGNodeStyleSetPosition(node.native, edge, position)
    SdkReturn.check(result, 'YGNodeStyleSetPosition .emmylua/YogaLayout.d.lua:256 #1', {
      kind: 'nil',
    })
  }
  /** Set position (percent value). */
  public static NodeStyleSetPositionPercent(node: YGNodeRef, edge: number, position: number): void {
    const [result] = Raw.YGNodeStyleSetPositionPercent(node.native, edge, position)
    SdkReturn.check(result, 'YGNodeStyleSetPositionPercent .emmylua/YogaLayout.d.lua:263 #1', {
      kind: 'nil',
    })
  }
  /** Set margin (point value). */
  public static NodeStyleSetMargin(node: YGNodeRef, edge: number, margin: number): void {
    const [result] = Raw.YGNodeStyleSetMargin(node.native, edge, margin)
    SdkReturn.check(result, 'YGNodeStyleSetMargin .emmylua/YogaLayout.d.lua:270 #1', {
      kind: 'nil',
    })
  }
  /** Set margin (percent value). */
  public static NodeStyleSetMarginPercent(node: YGNodeRef, edge: number, margin: number): void {
    const [result] = Raw.YGNodeStyleSetMarginPercent(node.native, edge, margin)
    SdkReturn.check(result, 'YGNodeStyleSetMarginPercent .emmylua/YogaLayout.d.lua:277 #1', {
      kind: 'nil',
    })
  }
  /** Set margin to auto. */
  public static NodeStyleSetMarginAuto(node: YGNodeRef, edge: number): void {
    const [result] = Raw.YGNodeStyleSetMarginAuto(node.native, edge)
    SdkReturn.check(result, 'YGNodeStyleSetMarginAuto .emmylua/YogaLayout.d.lua:283 #1', {
      kind: 'nil',
    })
  }
  /** Set padding (point value). */
  public static NodeStyleSetPadding(node: YGNodeRef, edge: number, padding: number): void {
    const [result] = Raw.YGNodeStyleSetPadding(node.native, edge, padding)
    SdkReturn.check(result, 'YGNodeStyleSetPadding .emmylua/YogaLayout.d.lua:290 #1', {
      kind: 'nil',
    })
  }
  /** Set padding (percent value). */
  public static NodeStyleSetPaddingPercent(node: YGNodeRef, edge: number, padding: number): void {
    const [result] = Raw.YGNodeStyleSetPaddingPercent(node.native, edge, padding)
    SdkReturn.check(result, 'YGNodeStyleSetPaddingPercent .emmylua/YogaLayout.d.lua:297 #1', {
      kind: 'nil',
    })
  }
  /** Set border width. */
  public static NodeStyleSetBorder(node: YGNodeRef, edge: number, border: number): void {
    const [result] = Raw.YGNodeStyleSetBorder(node.native, edge, border)
    SdkReturn.check(result, 'YGNodeStyleSetBorder .emmylua/YogaLayout.d.lua:304 #1', {
      kind: 'nil',
    })
  }
  /** Set width (point value). */
  public static NodeStyleSetWidth(node: YGNodeRef, width: number): void {
    const [result] = Raw.YGNodeStyleSetWidth(node.native, width)
    SdkReturn.check(result, 'YGNodeStyleSetWidth .emmylua/YogaLayout.d.lua:310 #1', { kind: 'nil' })
  }
  /** Set width (percent value). */
  public static NodeStyleSetWidthPercent(node: YGNodeRef, width: number): void {
    const [result] = Raw.YGNodeStyleSetWidthPercent(node.native, width)
    SdkReturn.check(result, 'YGNodeStyleSetWidthPercent .emmylua/YogaLayout.d.lua:316 #1', {
      kind: 'nil',
    })
  }
  /** Set width to auto. */
  public static NodeStyleSetWidthAuto(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetWidthAuto(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetWidthAuto .emmylua/YogaLayout.d.lua:321 #1', {
      kind: 'nil',
    })
  }
  /** Set height (point value). */
  public static NodeStyleSetHeight(node: YGNodeRef, height: number): void {
    const [result] = Raw.YGNodeStyleSetHeight(node.native, height)
    SdkReturn.check(result, 'YGNodeStyleSetHeight .emmylua/YogaLayout.d.lua:327 #1', {
      kind: 'nil',
    })
  }
  /** Set height (percent value). */
  public static NodeStyleSetHeightPercent(node: YGNodeRef, height: number): void {
    const [result] = Raw.YGNodeStyleSetHeightPercent(node.native, height)
    SdkReturn.check(result, 'YGNodeStyleSetHeightPercent .emmylua/YogaLayout.d.lua:333 #1', {
      kind: 'nil',
    })
  }
  /** Set height to auto. */
  public static NodeStyleSetHeightAuto(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetHeightAuto(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetHeightAuto .emmylua/YogaLayout.d.lua:338 #1', {
      kind: 'nil',
    })
  }
  /** Set min width. */
  public static NodeStyleSetMinWidth(node: YGNodeRef, minWidth: number): void {
    const [result] = Raw.YGNodeStyleSetMinWidth(node.native, minWidth)
    SdkReturn.check(result, 'YGNodeStyleSetMinWidth .emmylua/YogaLayout.d.lua:344 #1', {
      kind: 'nil',
    })
  }
  /** Set min width (percent). */
  public static NodeStyleSetMinWidthPercent(node: YGNodeRef, minWidth: number): void {
    const [result] = Raw.YGNodeStyleSetMinWidthPercent(node.native, minWidth)
    SdkReturn.check(result, 'YGNodeStyleSetMinWidthPercent .emmylua/YogaLayout.d.lua:350 #1', {
      kind: 'nil',
    })
  }
  /** Set min width to max-content. */
  public static NodeStyleSetMinWidthMaxContent(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetMinWidthMaxContent(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetMinWidthMaxContent .emmylua/YogaLayout.d.lua:355 #1', {
      kind: 'nil',
    })
  }
  /** Set min width to fit-content. */
  public static NodeStyleSetMinWidthFitContent(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetMinWidthFitContent(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetMinWidthFitContent .emmylua/YogaLayout.d.lua:360 #1', {
      kind: 'nil',
    })
  }
  /** Set min width to stretch. */
  public static NodeStyleSetMinWidthStretch(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetMinWidthStretch(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetMinWidthStretch .emmylua/YogaLayout.d.lua:365 #1', {
      kind: 'nil',
    })
  }
  /** Set min height. */
  public static NodeStyleSetMinHeight(node: YGNodeRef, minHeight: number): void {
    const [result] = Raw.YGNodeStyleSetMinHeight(node.native, minHeight)
    SdkReturn.check(result, 'YGNodeStyleSetMinHeight .emmylua/YogaLayout.d.lua:371 #1', {
      kind: 'nil',
    })
  }
  /** Set min height (percent). */
  public static NodeStyleSetMinHeightPercent(node: YGNodeRef, minHeight: number): void {
    const [result] = Raw.YGNodeStyleSetMinHeightPercent(node.native, minHeight)
    SdkReturn.check(result, 'YGNodeStyleSetMinHeightPercent .emmylua/YogaLayout.d.lua:377 #1', {
      kind: 'nil',
    })
  }
  /** Set min height to max-content. */
  public static NodeStyleSetMinHeightMaxContent(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetMinHeightMaxContent(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetMinHeightMaxContent .emmylua/YogaLayout.d.lua:382 #1', {
      kind: 'nil',
    })
  }
  /** Set min height to fit-content. */
  public static NodeStyleSetMinHeightFitContent(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetMinHeightFitContent(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetMinHeightFitContent .emmylua/YogaLayout.d.lua:387 #1', {
      kind: 'nil',
    })
  }
  /** Set min height to stretch. */
  public static NodeStyleSetMinHeightStretch(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetMinHeightStretch(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetMinHeightStretch .emmylua/YogaLayout.d.lua:392 #1', {
      kind: 'nil',
    })
  }
  /** Set max width. */
  public static NodeStyleSetMaxWidth(node: YGNodeRef, maxWidth: number): void {
    const [result] = Raw.YGNodeStyleSetMaxWidth(node.native, maxWidth)
    SdkReturn.check(result, 'YGNodeStyleSetMaxWidth .emmylua/YogaLayout.d.lua:398 #1', {
      kind: 'nil',
    })
  }
  /** Set max width (percent). */
  public static NodeStyleSetMaxWidthPercent(node: YGNodeRef, maxWidth: number): void {
    const [result] = Raw.YGNodeStyleSetMaxWidthPercent(node.native, maxWidth)
    SdkReturn.check(result, 'YGNodeStyleSetMaxWidthPercent .emmylua/YogaLayout.d.lua:404 #1', {
      kind: 'nil',
    })
  }
  /** Set max width to max-content. */
  public static NodeStyleSetMaxWidthMaxContent(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetMaxWidthMaxContent(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetMaxWidthMaxContent .emmylua/YogaLayout.d.lua:409 #1', {
      kind: 'nil',
    })
  }
  /** Set max width to fit-content. */
  public static NodeStyleSetMaxWidthFitContent(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetMaxWidthFitContent(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetMaxWidthFitContent .emmylua/YogaLayout.d.lua:414 #1', {
      kind: 'nil',
    })
  }
  /** Set max width to stretch. */
  public static NodeStyleSetMaxWidthStretch(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetMaxWidthStretch(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetMaxWidthStretch .emmylua/YogaLayout.d.lua:419 #1', {
      kind: 'nil',
    })
  }
  /** Set max height. */
  public static NodeStyleSetMaxHeight(node: YGNodeRef, maxHeight: number): void {
    const [result] = Raw.YGNodeStyleSetMaxHeight(node.native, maxHeight)
    SdkReturn.check(result, 'YGNodeStyleSetMaxHeight .emmylua/YogaLayout.d.lua:425 #1', {
      kind: 'nil',
    })
  }
  /** Set max height (percent). */
  public static NodeStyleSetMaxHeightPercent(node: YGNodeRef, maxHeight: number): void {
    const [result] = Raw.YGNodeStyleSetMaxHeightPercent(node.native, maxHeight)
    SdkReturn.check(result, 'YGNodeStyleSetMaxHeightPercent .emmylua/YogaLayout.d.lua:431 #1', {
      kind: 'nil',
    })
  }
  /** Set max height to max-content. */
  public static NodeStyleSetMaxHeightMaxContent(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetMaxHeightMaxContent(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetMaxHeightMaxContent .emmylua/YogaLayout.d.lua:436 #1', {
      kind: 'nil',
    })
  }
  /** Set max height to fit-content. */
  public static NodeStyleSetMaxHeightFitContent(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetMaxHeightFitContent(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetMaxHeightFitContent .emmylua/YogaLayout.d.lua:441 #1', {
      kind: 'nil',
    })
  }
  /** Set max height to stretch. */
  public static NodeStyleSetMaxHeightStretch(node: YGNodeRef): void {
    const [result] = Raw.YGNodeStyleSetMaxHeightStretch(node.native)
    SdkReturn.check(result, 'YGNodeStyleSetMaxHeightStretch .emmylua/YogaLayout.d.lua:446 #1', {
      kind: 'nil',
    })
  }
  /** Set aspect ratio. */
  public static NodeStyleSetAspectRatio(node: YGNodeRef, aspectRatio: number): void {
    const [result] = Raw.YGNodeStyleSetAspectRatio(node.native, aspectRatio)
    SdkReturn.check(result, 'YGNodeStyleSetAspectRatio .emmylua/YogaLayout.d.lua:452 #1', {
      kind: 'nil',
    })
  }
  /** Set gap (point value). */
  public static NodeStyleSetGap(node: YGNodeRef, gutter: number, gapLength: number): void {
    const [result] = Raw.YGNodeStyleSetGap(node.native, gutter, gapLength)
    SdkReturn.check(result, 'YGNodeStyleSetGap .emmylua/YogaLayout.d.lua:459 #1', { kind: 'nil' })
  }
  /** Set gap (percent value). */
  public static NodeStyleSetGapPercent(node: YGNodeRef, gutter: number, gapLength: number): void {
    const [result] = Raw.YGNodeStyleSetGapPercent(node.native, gutter, gapLength)
    SdkReturn.check(result, 'YGNodeStyleSetGapPercent .emmylua/YogaLayout.d.lua:466 #1', {
      kind: 'nil',
    })
  }
  /** Get flex direction. */
  public static NodeStyleGetFlexDirection(node: YGNodeRef): number {
    return SdkReturn.check(
      Raw.YGNodeStyleGetFlexDirection(node.native),
      'YGNodeStyleGetFlexDirection .emmylua/YogaLayout.d.lua:471 #1',
      { kind: 'integer' },
    )
  }
  /** Get justify content. */
  public static NodeStyleGetJustifyContent(node: YGNodeRef): number {
    return SdkReturn.check(
      Raw.YGNodeStyleGetJustifyContent(node.native),
      'YGNodeStyleGetJustifyContent .emmylua/YogaLayout.d.lua:476 #1',
      { kind: 'integer' },
    )
  }
  /** Get align items. */
  public static NodeStyleGetAlignItems(node: YGNodeRef): number {
    return SdkReturn.check(
      Raw.YGNodeStyleGetAlignItems(node.native),
      'YGNodeStyleGetAlignItems .emmylua/YogaLayout.d.lua:481 #1',
      { kind: 'integer' },
    )
  }
  /** Get align self. */
  public static NodeStyleGetAlignSelf(node: YGNodeRef): number {
    return SdkReturn.check(
      Raw.YGNodeStyleGetAlignSelf(node.native),
      'YGNodeStyleGetAlignSelf .emmylua/YogaLayout.d.lua:486 #1',
      { kind: 'integer' },
    )
  }
  /** Get position type. */
  public static NodeStyleGetPositionType(node: YGNodeRef): number {
    return SdkReturn.check(
      Raw.YGNodeStyleGetPositionType(node.native),
      'YGNodeStyleGetPositionType .emmylua/YogaLayout.d.lua:491 #1',
      { kind: 'integer' },
    )
  }
  /** Get flex wrap. */
  public static NodeStyleGetFlexWrap(node: YGNodeRef): number {
    return SdkReturn.check(
      Raw.YGNodeStyleGetFlexWrap(node.native),
      'YGNodeStyleGetFlexWrap .emmylua/YogaLayout.d.lua:496 #1',
      { kind: 'integer' },
    )
  }
  /** Get flex grow. */
  public static NodeStyleGetFlexGrow(node: YGNodeRef): number {
    return SdkReturn.check(
      Raw.YGNodeStyleGetFlexGrow(node.native),
      'YGNodeStyleGetFlexGrow .emmylua/YogaLayout.d.lua:501 #1',
      { kind: 'number' },
    )
  }
  /** Get flex shrink. */
  public static NodeStyleGetFlexShrink(node: YGNodeRef): number {
    return SdkReturn.check(
      Raw.YGNodeStyleGetFlexShrink(node.native),
      'YGNodeStyleGetFlexShrink .emmylua/YogaLayout.d.lua:506 #1',
      { kind: 'number' },
    )
  }
  /** Get flex basis (returns table {value, unit}). */
  public static NodeStyleGetFlexBasis(node: YGNodeRef): YogaValue {
    return SdkReturn.check(
      Raw.YGNodeStyleGetFlexBasis(node.native),
      'YGNodeStyleGetFlexBasis .emmylua/YogaLayout.d.lua:511 #1',
      { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
    )
  }
  /** Get width (returns table {value, unit}). */
  public static NodeStyleGetWidth(node: YGNodeRef): YogaValue {
    return SdkReturn.check(
      Raw.YGNodeStyleGetWidth(node.native),
      'YGNodeStyleGetWidth .emmylua/YogaLayout.d.lua:516 #1',
      { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
    )
  }
  /** Get height (returns table {value, unit}). */
  public static NodeStyleGetHeight(node: YGNodeRef): YogaValue {
    return SdkReturn.check(
      Raw.YGNodeStyleGetHeight(node.native),
      'YGNodeStyleGetHeight .emmylua/YogaLayout.d.lua:521 #1',
      { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
    )
  }
  /** Get min width (returns table {value, unit}). */
  public static NodeStyleGetMinWidth(node: YGNodeRef): YogaValue {
    return SdkReturn.check(
      Raw.YGNodeStyleGetMinWidth(node.native),
      'YGNodeStyleGetMinWidth .emmylua/YogaLayout.d.lua:526 #1',
      { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
    )
  }
  /** Get min height (returns table {value, unit}). */
  public static NodeStyleGetMinHeight(node: YGNodeRef): YogaValue {
    return SdkReturn.check(
      Raw.YGNodeStyleGetMinHeight(node.native),
      'YGNodeStyleGetMinHeight .emmylua/YogaLayout.d.lua:531 #1',
      { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
    )
  }
  /** Get max width (returns table {value, unit}). */
  public static NodeStyleGetMaxWidth(node: YGNodeRef): YogaValue {
    return SdkReturn.check(
      Raw.YGNodeStyleGetMaxWidth(node.native),
      'YGNodeStyleGetMaxWidth .emmylua/YogaLayout.d.lua:536 #1',
      { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
    )
  }
  /** Get max height (returns table {value, unit}). */
  public static NodeStyleGetMaxHeight(node: YGNodeRef): YogaValue {
    return SdkReturn.check(
      Raw.YGNodeStyleGetMaxHeight(node.native),
      'YGNodeStyleGetMaxHeight .emmylua/YogaLayout.d.lua:541 #1',
      { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
    )
  }
  /** Get position (returns table {value, unit}). */
  public static NodeStyleGetPosition(node: YGNodeRef, edge: number): YogaValue {
    return SdkReturn.check(
      Raw.YGNodeStyleGetPosition(node.native, edge),
      'YGNodeStyleGetPosition .emmylua/YogaLayout.d.lua:547 #1',
      { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
    )
  }
  /** Get margin (returns table {value, unit}). */
  public static NodeStyleGetMargin(node: YGNodeRef, edge: number): YogaValue {
    return SdkReturn.check(
      Raw.YGNodeStyleGetMargin(node.native, edge),
      'YGNodeStyleGetMargin .emmylua/YogaLayout.d.lua:553 #1',
      { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
    )
  }
  /** Get padding (returns table {value, unit}). */
  public static NodeStyleGetPadding(node: YGNodeRef, edge: number): YogaValue {
    return SdkReturn.check(
      Raw.YGNodeStyleGetPadding(node.native, edge),
      'YGNodeStyleGetPadding .emmylua/YogaLayout.d.lua:559 #1',
      { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
    )
  }
  /** Get gap (returns table {value, unit}). */
  public static NodeStyleGetGap(node: YGNodeRef, gutter: number): YogaValue {
    return SdkReturn.check(
      Raw.YGNodeStyleGetGap(node.native, gutter),
      'YGNodeStyleGetGap .emmylua/YogaLayout.d.lua:565 #1',
      { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
    )
  }
  /**
   * Set a fixed baseline value for a node.
   * Enables alignItems="baseline" alignment by telling Yoga the text baseline offset.
   * @param node - The Yoga node
   * @param baseline - The baseline offset from the top of the node (paddingTop + ascender)
   */
  public static NodeSetBaselineValue(node: YGNodeRef, baseline: number): void {
    const [result] = Raw.YGNodeSetBaselineValue(node.native, baseline)
    SdkReturn.check(result, 'YGNodeSetBaselineValue .emmylua/YogaLayout.d.lua:581 #1', {
      kind: 'nil',
    })
  }
  /**
   * Clear the baseline value for a node (disables baseline alignment).
   * @param node - The Yoga node
   */
  public static NodeClearBaselineValue(node: YGNodeRef): void {
    const [result] = Raw.YGNodeClearBaselineValue(node.native)
    SdkReturn.check(result, 'YGNodeClearBaselineValue .emmylua/YogaLayout.d.lua:586 #1', {
      kind: 'nil',
    })
  }
  /** Get the number of live YGNode instances (for debugging). */
  public static NodeGetLiveCount(): number {
    return SdkReturn.check(
      Raw.YGNodeGetLiveCount(),
      'YGNodeGetLiveCount .emmylua/YogaLayout.d.lua:569 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Get the YGUndefined value (NaN).
   * Used to specify unconstrained dimensions in YGNodeCalculateLayout.
   */
  public static GetUndefined(): number {
    return SdkReturn.check(
      Raw.YGGetUndefined(),
      'YGGetUndefined .emmylua/YogaLayout.d.lua:574 #1',
      {
        kind: 'number',
      },
    )
  }
}
