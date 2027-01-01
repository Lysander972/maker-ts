import * as ApiRendering from './rendering.js'
import * as Raw from 'maker/internal'
import { checkSdkReturn } from './checkSdkReturn.js'
import { Option } from 'static-oop-for-aot'
import { type Texture2D, type SvgInstance, SvgInstanceInstance } from './resources.js'

/**
 * NanoVG context wrapper (manages BGFX integration)
 * Inherits from Object so it can be used with SubscribeToEvent
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class NVGContextWrapperInstance {
  /** @internal */
  public readonly native: Raw.NVGContextWrapper
  private constructor(value: Raw.NVGContextWrapper) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.NVGContextWrapper): NVGContextWrapperInstance {
    return new NVGContextWrapperInstance(value)
  }
}
/**
 * NanoVG context wrapper (manages BGFX integration)
 * Inherits from Object so it can be used with SubscribeToEvent
 */
export type NVGContextWrapper = NVGContextWrapperInstance

/**
 * NanoVG 使用的红、绿、蓝和透明度颜色分量。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class NVGcolorInstance {
  /** @internal */
  public readonly native: Raw.NVGcolor
  private constructor(value: Raw.NVGcolor) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.NVGcolor): NVGcolorInstance {
    return new NVGcolorInstance(value)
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
/** NanoVG 使用的红、绿、蓝和透明度颜色分量。 */
export type NVGcolor = NVGcolorInstance

/**
 * NanoVG 图案或渐变的变换、范围与内外颜色。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class NVGpaintInstance {
  /** @internal */
  public readonly native: Raw.NVGpaint
  private constructor(value: Raw.NVGpaint) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.NVGpaint): NVGpaintInstance {
    return new NVGpaintInstance(value)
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
    return NVGcolorInstance.wrap(this.native.innerColor)
  }
  /** Outer color */
  public get outerColor(): NVGcolor {
    return NVGcolorInstance.wrap(this.native.outerColor)
  }
  /** Image handle */
  public get image(): number {
    return this.native.image
  }
}
/** NanoVG 图案或渐变的变换、范围与内外颜色。 */
export type NVGpaint = NVGpaintInstance

/**
 * Yoga layout node reference
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class YGNodeRefInstance {
  /** @internal */
  public readonly native: Raw.YGNodeRef
  private constructor(value: Raw.YGNodeRef) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.YGNodeRef): YGNodeRefInstance {
    return new YGNodeRefInstance(value)
  }
}
/** Yoga layout node reference */
export type YGNodeRef = YGNodeRefInstance

/**
 * Yoga configuration reference
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class YGConfigRefInstance {
  /** @internal */
  public readonly native: Raw.YGConfigRef
  private constructor(value: Raw.YGConfigRef) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.YGConfigRef): YGConfigRefInstance {
    return new YGConfigRefInstance(value)
  }
}
/** Yoga configuration reference */
export type YGConfigRef = YGConfigRefInstance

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
 * Create NanoVG context (automatically manages BGFX ViewId).
 * @param edgeAntiAlias - Enable edge anti-aliasing (0=off, 1=on)
 * @returns NanoVG context
 */
export function nvgCreate(edgeAntiAlias: number): NVGContextWrapper {
  return NVGContextWrapperInstance.wrap(
    checkSdkReturn(Raw.nvgCreate(edgeAntiAlias), 'nvgCreate .emmylua/NanoVG.d.lua:24 #1', {
      kind: 'NVGContextWrapper',
      classes: ['NVGContextWrapper'],
    }),
  )
}
/**
 * 释放 NanoVG 上下文。释放后的句柄失效，重复释放只会记录警告。
 * @param ctx - NanoVG context
 */
export function nvgDelete(ctx: NVGContextWrapper): void {
  const [result] = Raw.nvgDelete(ctx.native satisfies Raw.NVGcontext)
  checkSdkReturn(result, 'nvgDelete .emmylua/NanoVG.d.lua:31 #1', {
    kind: 'nil',
  })
}
/**
 * Set NanoVG bloom enable.
 * @param wrapper - Wrapped context
 * @param enable - Whether bloom is enabled
 */
export function nvgSetBloomEnabled(wrapper: NVGContextWrapper, enable: boolean): void {
  const [result] = Raw.nvgSetBloomEnabled(wrapper.native, enable)
  checkSdkReturn(result, 'nvgSetBloomEnabled .emmylua/NanoVG.d.lua:37 #1', { kind: 'nil' })
}
/**
 * Set NanoVG color space.
 * @param wrapper - Wrapped context
 * @param colorSpace - Color space to use
 */
export function nvgSetColorSpace(wrapper: NVGContextWrapper, colorSpace: number): void {
  const [result] = Raw.nvgSetColorSpace(wrapper.native, colorSpace)
  checkSdkReturn(result, 'nvgSetColorSpace .emmylua/NanoVG.d.lua:43 #1', { kind: 'nil' })
}
/**
 * Set NanoVG context render to texture.
 * @param ctx - Wrapped context
 * @param renderTarget - Render texture; pass None explicitly to clear it
 */
export function nvgSetRenderTarget(ctx: NVGContextWrapper, renderTarget: Texture2D): void {
  const [result] = Raw.nvgSetRenderTarget(ctx.native, renderTarget.native)
  checkSdkReturn(result, 'nvgSetRenderTarget .emmylua/NanoVG.d.lua:49 #1', { kind: 'nil' })
}
/**
 * Set NanoVG render order (priority).
 * Lower values render first (at bottom), higher values render last (on top).
 * @param ctx - Wrapped context
 * @param renderOrder - Render priority value
 */
export function nvgSetRenderOrder(ctx: NVGContextWrapper, renderOrder: number): void {
  const [result] = Raw.nvgSetRenderOrder(ctx.native, renderOrder)
  checkSdkReturn(result, 'nvgSetRenderOrder .emmylua/NanoVG.d.lua:56 #1', { kind: 'nil' })
}
/**
 * Begin drawing a new frame (automatically sets ViewId from Graphics subsystem).
 * @param ctx - NanoVG context
 * @param windowWidth - Window width in pixels
 * @param windowHeight - Window height in pixels
 * @param options - devicePixelRatio — Device pixel ratio; defaults to 1
 */
export function nvgBeginFrame(
  ctx: NVGContextWrapper,
  windowWidth: number,
  windowHeight: number,
  ...options: [devicePixelRatio?: number]
): void {
  const [result] = Raw.nvgBeginFrame(ctx.native, windowWidth, windowHeight, ...options)
  checkSdkReturn(result, 'nvgBeginFrame .emmylua/NanoVG.d.lua:64 #1', { kind: 'nil' })
}
/**
 * Cancel drawing the current frame.
 * @param ctx - NanoVG context
 */
export function nvgCancelFrame(ctx: NVGContextWrapper): void {
  const [result] = Raw.nvgCancelFrame(ctx.native)
  checkSdkReturn(result, 'nvgCancelFrame .emmylua/NanoVG.d.lua:69 #1', {
    kind: 'nil',
  })
}
/**
 * End drawing flushing remaining render state.
 * @param ctx - NanoVG context
 */
export function nvgEndFrame(ctx: NVGContextWrapper): void {
  const [result] = Raw.nvgEndFrame(ctx.native)
  checkSdkReturn(result, 'nvgEndFrame .emmylua/NanoVG.d.lua:74 #1', {
    kind: 'nil',
  })
}
/** Set the composite operation. */
export function nvgGlobalCompositeOperation(ctx: NVGContextWrapper, op: number): void {
  const [result] = Raw.nvgGlobalCompositeOperation(ctx.native, op)
  checkSdkReturn(result, 'nvgGlobalCompositeOperation .emmylua/NanoVG.d.lua:80 #1', { kind: 'nil' })
}
/** Set the composite operation with custom pixel arithmetic. */
export function nvgGlobalCompositeBlendFunc(
  ctx: NVGContextWrapper,
  sfactor: number,
  dfactor: number,
): void {
  const [result] = Raw.nvgGlobalCompositeBlendFunc(ctx.native, sfactor, dfactor)
  checkSdkReturn(result, 'nvgGlobalCompositeBlendFunc .emmylua/NanoVG.d.lua:87 #1', { kind: 'nil' })
}
/** Set the composite operation with custom pixel arithmetic for RGB and alpha separately. */
export function nvgGlobalCompositeBlendFuncSeparate(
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
  checkSdkReturn(result, 'nvgGlobalCompositeBlendFuncSeparate .emmylua/NanoVG.d.lua:96 #1', {
    kind: 'nil',
  })
}
/** Push and save the current render state into a state stack. */
export function nvgSave(ctx: NVGContextWrapper): void {
  const [result] = Raw.nvgSave(ctx.native)
  checkSdkReturn(result, 'nvgSave .emmylua/NanoVG.d.lua:101 #1', { kind: 'nil' })
}
/** Pop and restore current render state. */
export function nvgRestore(ctx: NVGContextWrapper): void {
  const [result] = Raw.nvgRestore(ctx.native)
  checkSdkReturn(result, 'nvgRestore .emmylua/NanoVG.d.lua:106 #1', {
    kind: 'nil',
  })
}
/** Reset current render state to default values. */
export function nvgReset(ctx: NVGContextWrapper): void {
  const [result] = Raw.nvgReset(ctx.native)
  checkSdkReturn(result, 'nvgReset .emmylua/NanoVG.d.lua:111 #1', { kind: 'nil' })
}
/** Set whether to draw antialias for stroke and fill. */
export function nvgShapeAntiAlias(ctx: NVGContextWrapper, enabled: number): void {
  const [result] = Raw.nvgShapeAntiAlias(ctx.native, enabled)
  checkSdkReturn(result, 'nvgShapeAntiAlias .emmylua/NanoVG.d.lua:117 #1', { kind: 'nil' })
}
/** Nvg fill thin dedup using ctx, enabled. */
export function nvgFillThinDedup(ctx: NVGContextWrapper, enabled: number): void {
  const [result] = Raw.nvgFillThinDedup(ctx.native, enabled)
  checkSdkReturn(result, 'nvgFillThinDedup .emmylua/NanoVG.d.lua:122 #1', { kind: 'nil' })
}
/** Set current stroke style to a solid color. */
export function nvgStrokeColor(ctx: NVGContextWrapper, color: NVGcolor): void {
  const [result] = Raw.nvgStrokeColor(ctx.native, color.native)
  checkSdkReturn(result, 'nvgStrokeColor .emmylua/NanoVG.d.lua:128 #1', { kind: 'nil' })
}
/** Set current stroke style to a paint. */
export function nvgStrokePaint(ctx: NVGContextWrapper, paint: NVGpaint): void {
  const [result] = Raw.nvgStrokePaint(ctx.native, paint.native)
  checkSdkReturn(result, 'nvgStrokePaint .emmylua/NanoVG.d.lua:134 #1', { kind: 'nil' })
}
/** Set current fill style to a solid color. */
export function nvgFillColor(ctx: NVGContextWrapper, color: NVGcolor): void {
  const [result] = Raw.nvgFillColor(ctx.native, color.native)
  checkSdkReturn(result, 'nvgFillColor .emmylua/NanoVG.d.lua:140 #1', { kind: 'nil' })
}
/** Set current fill style to a paint. */
export function nvgFillPaint(ctx: NVGContextWrapper, paint: NVGpaint): void {
  const [result] = Raw.nvgFillPaint(ctx.native, paint.native)
  checkSdkReturn(result, 'nvgFillPaint .emmylua/NanoVG.d.lua:146 #1', { kind: 'nil' })
}
/** Set the miter limit of the stroke style. */
export function nvgMiterLimit(ctx: NVGContextWrapper, limit: number): void {
  const [result] = Raw.nvgMiterLimit(ctx.native, limit)
  checkSdkReturn(result, 'nvgMiterLimit .emmylua/NanoVG.d.lua:152 #1', { kind: 'nil' })
}
/** Set the stroke width of the stroke style. */
export function nvgStrokeWidth(ctx: NVGContextWrapper, size: number): void {
  const [result] = Raw.nvgStrokeWidth(ctx.native, size)
  checkSdkReturn(result, 'nvgStrokeWidth .emmylua/NanoVG.d.lua:158 #1', { kind: 'nil' })
}
/** Set how the end of the line (cap) is drawn. */
export function nvgLineCap(ctx: NVGContextWrapper, cap: number): void {
  const [result] = Raw.nvgLineCap(ctx.native, cap)
  checkSdkReturn(result, 'nvgLineCap .emmylua/NanoVG.d.lua:164 #1', {
    kind: 'nil',
  })
}
/** Set how sharp path corners are drawn. */
export function nvgLineJoin(ctx: NVGContextWrapper, join: number): void {
  const [result] = Raw.nvgLineJoin(ctx.native, join)
  checkSdkReturn(result, 'nvgLineJoin .emmylua/NanoVG.d.lua:170 #1', {
    kind: 'nil',
  })
}
/** Set the transparency applied to all rendered shapes. */
export function nvgGlobalAlpha(ctx: NVGContextWrapper, alpha: number): void {
  const [result] = Raw.nvgGlobalAlpha(ctx.native, alpha)
  checkSdkReturn(result, 'nvgGlobalAlpha .emmylua/NanoVG.d.lua:176 #1', { kind: 'nil' })
}
/** Reset current transform to identity matrix. */
export function nvgResetTransform(ctx: NVGContextWrapper): void {
  const [result] = Raw.nvgResetTransform(ctx.native)
  checkSdkReturn(result, 'nvgResetTransform .emmylua/NanoVG.d.lua:181 #1', { kind: 'nil' })
}
/** Premultiply current coordinate system by specified matrix. */
export function nvgTransform(
  ctx: NVGContextWrapper,
  a: number,
  b: number,
  c: number,
  d: number,
  e: number,
  f: number,
): void {
  const [result] = Raw.nvgTransform(ctx.native, a, b, c, d, e, f)
  checkSdkReturn(result, 'nvgTransform .emmylua/NanoVG.d.lua:192 #1', { kind: 'nil' })
}
/** Translate current coordinate system. */
export function nvgTranslate(ctx: NVGContextWrapper, x: number, y: number): void {
  const [result] = Raw.nvgTranslate(ctx.native, x, y)
  checkSdkReturn(result, 'nvgTranslate .emmylua/NanoVG.d.lua:199 #1', {
    kind: 'nil',
  })
}
/** Rotate current coordinate system (angle in radians). */
export function nvgRotate(ctx: NVGContextWrapper, angle: number): void {
  const [result] = Raw.nvgRotate(ctx.native, angle)
  checkSdkReturn(result, 'nvgRotate .emmylua/NanoVG.d.lua:205 #1', {
    kind: 'nil',
  })
}
/** Skew the current coordinate system along X axis (angle in radians). */
export function nvgSkewX(ctx: NVGContextWrapper, angle: number): void {
  const [result] = Raw.nvgSkewX(ctx.native, angle)
  checkSdkReturn(result, 'nvgSkewX .emmylua/NanoVG.d.lua:211 #1', {
    kind: 'nil',
  })
}
/** Skew the current coordinate system along Y axis (angle in radians). */
export function nvgSkewY(ctx: NVGContextWrapper, angle: number): void {
  const [result] = Raw.nvgSkewY(ctx.native, angle)
  checkSdkReturn(result, 'nvgSkewY .emmylua/NanoVG.d.lua:217 #1', {
    kind: 'nil',
  })
}
/** Scale the current coordinate system. */
export function nvgScale(ctx: NVGContextWrapper, x: number, y: number): void {
  const [result] = Raw.nvgScale(ctx.native, x, y)
  checkSdkReturn(result, 'nvgScale .emmylua/NanoVG.d.lua:224 #1', {
    kind: 'nil',
  })
}
/** Store the top part (a-f) of the current transformation matrix. */
export function nvgCurrentTransform(ctx: NVGContextWrapper, xform: Record<number, number>): void {
  const [result] = Raw.nvgCurrentTransform(ctx.native, xform)
  checkSdkReturn(result, 'nvgCurrentTransform .emmylua/NanoVG.d.lua:230 #1', { kind: 'nil' })
}
/** Set the transform to identity matrix. */
export function nvgTransformIdentity(dst: Record<number, number>): void {
  const [result] = Raw.nvgTransformIdentity(dst)
  checkSdkReturn(result, 'nvgTransformIdentity .emmylua/NanoVG.d.lua:235 #1', { kind: 'nil' })
}
/** Set the transform to translation matrix. */
export function nvgTransformTranslate(dst: Record<number, number>, tx: number, ty: number): void {
  const [result] = Raw.nvgTransformTranslate(dst, tx, ty)
  checkSdkReturn(result, 'nvgTransformTranslate .emmylua/NanoVG.d.lua:242 #1', { kind: 'nil' })
}
/** Set the transform to scale matrix. */
export function nvgTransformScale(dst: Record<number, number>, sx: number, sy: number): void {
  const [result] = Raw.nvgTransformScale(dst, sx, sy)
  checkSdkReturn(result, 'nvgTransformScale .emmylua/NanoVG.d.lua:249 #1', { kind: 'nil' })
}
/** Set the transform to rotate matrix (angle in radians). */
export function nvgTransformRotate(dst: Record<number, number>, a: number): void {
  const [result] = Raw.nvgTransformRotate(dst, a)
  checkSdkReturn(result, 'nvgTransformRotate .emmylua/NanoVG.d.lua:255 #1', { kind: 'nil' })
}
/** Set the transform to skew-x matrix (angle in radians). */
export function nvgTransformSkewX(dst: Record<number, number>, a: number): void {
  const [result] = Raw.nvgTransformSkewX(dst, a)
  checkSdkReturn(result, 'nvgTransformSkewX .emmylua/NanoVG.d.lua:261 #1', {
    kind: 'nil',
  })
}
/** Set the transform to skew-y matrix (angle in radians). */
export function nvgTransformSkewY(dst: Record<number, number>, a: number): void {
  const [result] = Raw.nvgTransformSkewY(dst, a)
  checkSdkReturn(result, 'nvgTransformSkewY .emmylua/NanoVG.d.lua:267 #1', {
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
export function nvgCreateImage(
  ctx: NVGContextWrapper,
  path: string,
  ...options: [imageFlags?: number]
): number {
  return checkSdkReturn(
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
export function nvgImageSize(
  ctx: NVGContextWrapper,
  image: number,
): [width: number, height: number] {
  const [width, height] = Raw.nvgImageSize(ctx.native, image)
  return [
    checkSdkReturn(width, 'nvgImageSize .emmylua/NanoVG.d.lua:291 #1', { kind: 'integer' }),
    checkSdkReturn(height, 'nvgImageSize .emmylua/NanoVG.d.lua:292 #2', { kind: 'integer' }),
  ]
}
/**
 * Deletes created image.
 * @param image - Image handle to delete
 */
export function nvgDeleteImage(ctx: NVGContextWrapper, image: number): void {
  const [result] = Raw.nvgDeleteImage(ctx.native, image)
  checkSdkReturn(result, 'nvgDeleteImage .emmylua/NanoVG.d.lua:298 #1', { kind: 'nil' })
}
/**
 * Creates image from a Texture2D for video playback or render-target sampling.
 * Render targets are normalized to NanoVG image orientation internally.
 * @param ctx - NanoVG context
 * @param texture - Texture2D pointer to wrap as a NanoVG image
 * @returns Image handle, or 0 on failure/unsupported platform
 */
export function nvgCreateVideo(ctx: NVGContextWrapper, texture: Texture2D): number {
  return checkSdkReturn(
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
export function nvgDeleteVideo(ctx: NVGContextWrapper, image: number): void {
  const [result] = Raw.nvgDeleteVideo(ctx.native, image)
  checkSdkReturn(result, 'nvgDeleteVideo .emmylua/NanoVG.d.lua:311 #1', { kind: 'nil' })
}
/** Create and return a linear gradient. */
export function nvgLinearGradient(
  ctx: NVGContextWrapper,
  sx: number,
  sy: number,
  ex: number,
  ey: number,
  icol: NVGcolor,
  ocol: NVGcolor,
): NVGpaint {
  return NVGpaintInstance.wrap(
    checkSdkReturn(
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
export function nvgBoxGradient(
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
  return NVGpaintInstance.wrap(
    checkSdkReturn(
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
export function nvgBoxGradientGaussian(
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
  return NVGpaintInstance.wrap(
    checkSdkReturn(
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
export function nvgRadialGradient(
  ctx: NVGContextWrapper,
  cx: number,
  cy: number,
  inr: number,
  outr: number,
  icol: NVGcolor,
  ocol: NVGcolor,
): NVGpaint {
  return NVGpaintInstance.wrap(
    checkSdkReturn(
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
export function nvgImagePattern(
  ctx: NVGContextWrapper,
  ox: number,
  oy: number,
  ex: number,
  ey: number,
  angle: number,
  image: number,
  alpha: number,
): NVGpaint {
  return NVGpaintInstance.wrap(
    checkSdkReturn(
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
export function nvgImagePatternTinted(
  ctx: NVGContextWrapper,
  ox: number,
  oy: number,
  ex: number,
  ey: number,
  angle: number,
  image: number,
  color: NVGcolor,
): NVGpaint {
  return NVGpaintInstance.wrap(
    checkSdkReturn(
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
export function nvgScissor(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  const [result] = Raw.nvgScissor(ctx.native, x, y, w, h)
  checkSdkReturn(result, 'nvgScissor .emmylua/NanoVG.d.lua:392 #1', { kind: 'nil' })
}
/** Intersect current scissor rectangle with the specified rectangle. */
export function nvgIntersectScissor(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  const [result] = Raw.nvgIntersectScissor(ctx.native, x, y, w, h)
  checkSdkReturn(result, 'nvgIntersectScissor .emmylua/NanoVG.d.lua:401 #1', { kind: 'nil' })
}
/** Reset and disable scissoring. */
export function nvgResetScissor(ctx: NVGContextWrapper): void {
  const [result] = Raw.nvgResetScissor(ctx.native)
  checkSdkReturn(result, 'nvgResetScissor .emmylua/NanoVG.d.lua:406 #1', {
    kind: 'nil',
  })
}
/** Clear the current path and sub-paths. */
export function nvgBeginPath(ctx: NVGContextWrapper): void {
  const [result] = Raw.nvgBeginPath(ctx.native)
  checkSdkReturn(result, 'nvgBeginPath .emmylua/NanoVG.d.lua:411 #1', {
    kind: 'nil',
  })
}
/** Start new sub-path with specified point as first point. */
export function nvgMoveTo(ctx: NVGContextWrapper, x: number, y: number): void {
  const [result] = Raw.nvgMoveTo(ctx.native, x, y)
  checkSdkReturn(result, 'nvgMoveTo .emmylua/NanoVG.d.lua:418 #1', {
    kind: 'nil',
  })
}
/** Add line segment from the last point in the path to the specified point. */
export function nvgLineTo(ctx: NVGContextWrapper, x: number, y: number): void {
  const [result] = Raw.nvgLineTo(ctx.native, x, y)
  checkSdkReturn(result, 'nvgLineTo .emmylua/NanoVG.d.lua:425 #1', {
    kind: 'nil',
  })
}
/** Add cubic bezier segment from last point in the path. */
export function nvgBezierTo(
  ctx: NVGContextWrapper,
  c1x: number,
  c1y: number,
  c2x: number,
  c2y: number,
  x: number,
  y: number,
): void {
  const [result] = Raw.nvgBezierTo(ctx.native, c1x, c1y, c2x, c2y, x, y)
  checkSdkReturn(result, 'nvgBezierTo .emmylua/NanoVG.d.lua:436 #1', { kind: 'nil' })
}
/** Add quadratic bezier segment from last point in the path. */
export function nvgQuadTo(
  ctx: NVGContextWrapper,
  cx: number,
  cy: number,
  x: number,
  y: number,
): void {
  const [result] = Raw.nvgQuadTo(ctx.native, cx, cy, x, y)
  checkSdkReturn(result, 'nvgQuadTo .emmylua/NanoVG.d.lua:445 #1', { kind: 'nil' })
}
/** Add an arc segment at the corner defined by the last path point. */
export function nvgArcTo(
  ctx: NVGContextWrapper,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  radius: number,
): void {
  const [result] = Raw.nvgArcTo(ctx.native, x1, y1, x2, y2, radius)
  checkSdkReturn(result, 'nvgArcTo .emmylua/NanoVG.d.lua:455 #1', { kind: 'nil' })
}
/** Close current sub-path with a line segment. */
export function nvgClosePath(ctx: NVGContextWrapper): void {
  const [result] = Raw.nvgClosePath(ctx.native)
  checkSdkReturn(result, 'nvgClosePath .emmylua/NanoVG.d.lua:460 #1', {
    kind: 'nil',
  })
}
/** Set the current sub-path winding. */
export function nvgPathWinding(ctx: NVGContextWrapper, dir: number): void {
  const [result] = Raw.nvgPathWinding(ctx.native, dir)
  checkSdkReturn(result, 'nvgPathWinding .emmylua/NanoVG.d.lua:466 #1', { kind: 'nil' })
}
/** Create new circle arc shaped sub-path. */
export function nvgArc(
  ctx: NVGContextWrapper,
  cx: number,
  cy: number,
  r: number,
  a0: number,
  a1: number,
  dir: number,
): void {
  const [result] = Raw.nvgArc(ctx.native, cx, cy, r, a0, a1, dir)
  checkSdkReturn(result, 'nvgArc .emmylua/NanoVG.d.lua:477 #1', { kind: 'nil' })
}
/** Create new ellipse arc shaped sub-path. */
export function nvgEllipseArc(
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
  checkSdkReturn(result, 'nvgEllipseArc .emmylua/NanoVG.d.lua:490 #1', { kind: 'nil' })
}
/** Create new rectangle shaped sub-path. */
export function nvgRect(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number): void {
  const [result] = Raw.nvgRect(ctx.native, x, y, w, h)
  checkSdkReturn(result, 'nvgRect .emmylua/NanoVG.d.lua:499 #1', {
    kind: 'nil',
  })
}
/** Create new rounded rectangle shaped sub-path. */
export function nvgRoundedRect(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const [result] = Raw.nvgRoundedRect(ctx.native, x, y, w, h, r)
  checkSdkReturn(result, 'nvgRoundedRect .emmylua/NanoVG.d.lua:509 #1', { kind: 'nil' })
}
/** Create new rounded rectangle shaped sub-path with varying radii for each corner. */
export function nvgRoundedRectVarying(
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
  checkSdkReturn(result, 'nvgRoundedRectVarying .emmylua/NanoVG.d.lua:522 #1', { kind: 'nil' })
}
/** Create new ellipse shaped sub-path. */
export function nvgEllipse(
  ctx: NVGContextWrapper,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
): void {
  const [result] = Raw.nvgEllipse(ctx.native, cx, cy, rx, ry)
  checkSdkReturn(result, 'nvgEllipse .emmylua/NanoVG.d.lua:531 #1', { kind: 'nil' })
}
/** Create new circle shaped sub-path. */
export function nvgCircle(ctx: NVGContextWrapper, cx: number, cy: number, r: number): void {
  const [result] = Raw.nvgCircle(ctx.native, cx, cy, r)
  checkSdkReturn(result, 'nvgCircle .emmylua/NanoVG.d.lua:539 #1', {
    kind: 'nil',
  })
}
/** Fill the current path with current fill style. */
export function nvgFill(ctx: NVGContextWrapper): void {
  const [result] = Raw.nvgFill(ctx.native)
  checkSdkReturn(result, 'nvgFill .emmylua/NanoVG.d.lua:544 #1', { kind: 'nil' })
}
/** Stroke the current path with current stroke style. */
export function nvgStroke(ctx: NVGContextWrapper): void {
  const [result] = Raw.nvgStroke(ctx.native)
  checkSdkReturn(result, 'nvgStroke .emmylua/NanoVG.d.lua:549 #1', {
    kind: 'nil',
  })
}
/**
 * Create font by loading it from the disk. Returns handle to the font.
 * @param name - Name used to identify the font
 * @param filename - Resource path of the font file
 */
export function nvgCreateFont(ctx: NVGContextWrapper, name: string, filename: string): number {
  return checkSdkReturn(
    Raw.nvgCreateFont(ctx.native, name, filename),
    'nvgCreateFont .emmylua/NanoVG.d.lua:556 #1',
    { kind: 'integer' },
  )
}
/**
 * Delete a loaded font by handle. Returns 1 when deleted, or 0 for an invalid handle.
 * @param font - Font handle to delete
 */
export function nvgDeleteFont(ctx: NVGContextWrapper, font: number): number {
  return checkSdkReturn(
    Raw.nvgDeleteFont(ctx.native, font),
    'nvgDeleteFont .emmylua/NanoVG.d.lua:562 #1',
    { kind: 'integer' },
  )
}
/** Find a loaded font of specified name. Returns handle to it, or -1 if not found. */
export function nvgFindFont(ctx: NVGContextWrapper, name: string): number {
  return checkSdkReturn(
    Raw.nvgFindFont(ctx.native, name),
    'nvgFindFont .emmylua/NanoVG.d.lua:568 #1',
    { kind: 'integer' },
  )
}
/** Add a fallback font by handle. */
export function nvgAddFallbackFontId(
  ctx: NVGContextWrapper,
  baseFont: number,
  fallbackFont: number,
): number {
  return checkSdkReturn(
    Raw.nvgAddFallbackFontId(ctx.native, baseFont, fallbackFont),
    'nvgAddFallbackFontId .emmylua/NanoVG.d.lua:575 #1',
    { kind: 'integer' },
  )
}
/** Add a fallback font by name. */
export function nvgAddFallbackFont(
  ctx: NVGContextWrapper,
  baseFont: string,
  fallbackFont: string,
): number {
  return checkSdkReturn(
    Raw.nvgAddFallbackFont(ctx.native, baseFont, fallbackFont),
    'nvgAddFallbackFont .emmylua/NanoVG.d.lua:582 #1',
    { kind: 'integer' },
  )
}
/** Set the font size of current text style. */
export function nvgFontSize(ctx: NVGContextWrapper, size: number): void {
  const [result] = Raw.nvgFontSize(ctx.native, size)
  checkSdkReturn(result, 'nvgFontSize .emmylua/NanoVG.d.lua:588 #1', {
    kind: 'nil',
  })
}
/** Get the font size of current text style. */
export function nvgGetFontSize(ctx: NVGContextWrapper): number {
  return checkSdkReturn(
    Raw.nvgGetFontSize(ctx.native),
    'nvgGetFontSize .emmylua/NanoVG.d.lua:593 #1',
    { kind: 'number' },
  )
}
/** Set the blur of current text style. */
export function nvgFontBlur(ctx: NVGContextWrapper, blur: number): void {
  const [result] = Raw.nvgFontBlur(ctx.native, blur)
  checkSdkReturn(result, 'nvgFontBlur .emmylua/NanoVG.d.lua:599 #1', {
    kind: 'nil',
  })
}
/** Set the letter spacing of current text style. */
export function nvgTextLetterSpacing(ctx: NVGContextWrapper, spacing: number): void {
  const [result] = Raw.nvgTextLetterSpacing(ctx.native, spacing)
  checkSdkReturn(result, 'nvgTextLetterSpacing .emmylua/NanoVG.d.lua:605 #1', { kind: 'nil' })
}
/** Set the proportional line height of current text style. */
export function nvgTextLineHeight(ctx: NVGContextWrapper, lineHeight: number): void {
  const [result] = Raw.nvgTextLineHeight(ctx.native, lineHeight)
  checkSdkReturn(result, 'nvgTextLineHeight .emmylua/NanoVG.d.lua:611 #1', { kind: 'nil' })
}
/** Set the text align of current text style. */
export function nvgTextAlign(ctx: NVGContextWrapper, align: number): void {
  const [result] = Raw.nvgTextAlign(ctx.native, align)
  checkSdkReturn(result, 'nvgTextAlign .emmylua/NanoVG.d.lua:617 #1', {
    kind: 'nil',
  })
}
/** Set the font face based on specified id of current text style. */
export function nvgFontFaceId(ctx: NVGContextWrapper, font: number): void {
  const [result] = Raw.nvgFontFaceId(ctx.native, font)
  checkSdkReturn(result, 'nvgFontFaceId .emmylua/NanoVG.d.lua:623 #1', { kind: 'nil' })
}
/** Set the font face based on specified name of current text style. */
export function nvgFontFace(ctx: NVGContextWrapper, font: string): void {
  const [result] = Raw.nvgFontFace(ctx.native, font)
  checkSdkReturn(result, 'nvgFontFace .emmylua/NanoVG.d.lua:629 #1', {
    kind: 'nil',
  })
}
/**
 * Set whether to use FreeType's auto-hinter (FT_LOAD_FORCE_AUTOHINT).
 * Default is disabled (0), which uses the font's built-in hints.
 */
export function nvgForceAutoHint(ctx: NVGContextWrapper, enabled: number): void {
  const [result] = Raw.nvgForceAutoHint(ctx.native, enabled)
  checkSdkReturn(result, 'nvgForceAutoHint .emmylua/NanoVG.d.lua:636 #1', { kind: 'nil' })
}
/** Get whether FreeType's auto-hinter is enabled. */
export function nvgGetForceAutoHint(ctx: NVGContextWrapper): number {
  return checkSdkReturn(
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
export function nvgFontSizeMethod(ctx: NVGContextWrapper, method: number): void {
  const [result] = Raw.nvgFontSizeMethod(ctx.native, method)
  checkSdkReturn(result, 'nvgFontSizeMethod .emmylua/NanoVG.d.lua:649 #1', { kind: 'nil' })
}
/** Get the current font size method. */
export function nvgGetFontSizeMethod(ctx: NVGContextWrapper): number {
  return checkSdkReturn(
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
export function nvgTextScaleMode(ctx: NVGContextWrapper, mode: number): void {
  const [result] = Raw.nvgTextScaleMode(ctx.native, mode)
  checkSdkReturn(result, 'nvgTextScaleMode .emmylua/NanoVG.d.lua:663 #1', { kind: 'nil' })
}
/** Draw text string at specified location. Returns horizontal advance. */
export function nvgText(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  stringValue: string,
  ...options: [end_?: string]
): number {
  return checkSdkReturn(
    Raw.nvgText(ctx.native, x, y, stringValue, ...options),
    'nvgText .emmylua/NanoVG.d.lua:672 #1',
    { kind: 'number' },
  )
}
/** Draw multi-line text string at specified location wrapped at the specified width. */
export function nvgTextBox(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  breakRowWidth: number,
  stringValue: string,
  ...options: [end_?: string]
): void {
  const [result] = Raw.nvgTextBox(ctx.native, x, y, breakRowWidth, stringValue, ...options)
  checkSdkReturn(result, 'nvgTextBox .emmylua/NanoVG.d.lua:682 #1', { kind: 'nil' })
}
/**
 * Returns the vertical metrics based on the current text style.
 * @returns ascender、descender、lineHeight
 */
export function nvgTextMetrics(
  ctx: NVGContextWrapper,
): [ascender: number, descender: number, lineHeight: number] {
  const [ascender, descender, lineHeight] = Raw.nvgTextMetrics(ctx.native)
  return [
    checkSdkReturn(ascender, 'nvgTextMetrics .emmylua/NanoVG.d.lua:709 #1', { kind: 'number' }),
    checkSdkReturn(descender, 'nvgTextMetrics .emmylua/NanoVG.d.lua:710 #2', { kind: 'number' }),
    checkSdkReturn(lineHeight, 'nvgTextMetrics .emmylua/NanoVG.d.lua:711 #3', { kind: 'number' }),
  ]
}
/** Get or create the global NanoVG context (lazy singleton, AI-friendly alias for nvgCreate). */
export function GetNanoVGContext(): NVGContextWrapper {
  return NVGContextWrapperInstance.wrap(
    checkSdkReturn(Raw.GetNanoVGContext(), 'GetNanoVGContext .emmylua/NanoVG.manual.d.lua:17 #1', {
      kind: 'NVGContextWrapper',
      classes: ['NVGContextWrapper'],
    }),
  )
}
/**
 * Create color from RGB values (0-255). Alpha will be set to 255.
 * @param r - unsigned char
 * @param g - unsigned char
 * @param b - unsigned char
 */
export function nvgRGB(r: number, g: number, b: number): NVGcolor {
  return NVGcolorInstance.wrap(
    checkSdkReturn(Raw.nvgRGB(r, g, b), 'nvgRGB .emmylua/NanoVGTypes.d.lua:47 #1', {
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
export function nvgRGBf(r: number, g: number, b: number): NVGcolor {
  return NVGcolorInstance.wrap(
    checkSdkReturn(Raw.nvgRGBf(r, g, b), 'nvgRGBf .emmylua/NanoVGTypes.d.lua:54 #1', {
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
export function nvgRGBA(r: number, g: number, b: number, a: number): NVGcolor {
  return NVGcolorInstance.wrap(
    checkSdkReturn(Raw.nvgRGBA(r, g, b, a), 'nvgRGBA .emmylua/NanoVGTypes.d.lua:62 #1', {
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
export function nvgRGBAf(r: number, g: number, b: number, a: number): NVGcolor {
  return NVGcolorInstance.wrap(
    checkSdkReturn(Raw.nvgRGBAf(r, g, b, a), 'nvgRGBAf .emmylua/NanoVGTypes.d.lua:70 #1', {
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
export function nvgLerpRGBA(c0: NVGcolor, c1: NVGcolor, u: number): NVGcolor {
  return NVGcolorInstance.wrap(
    checkSdkReturn(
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
export function nvgTransRGBA(c0: NVGcolor, a: number): NVGcolor {
  return NVGcolorInstance.wrap(
    checkSdkReturn(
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
export function nvgTransRGBAf(c0: NVGcolor, a: number): NVGcolor {
  return NVGcolorInstance.wrap(
    checkSdkReturn(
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
export function nvgHSL(h: number, s: number, l: number): NVGcolor {
  return NVGcolorInstance.wrap(
    checkSdkReturn(Raw.nvgHSL(h, s, l), 'nvgHSL .emmylua/NanoVGTypes.d.lua:96 #1', {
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
export function nvgHSLA(h: number, s: number, l: number, a: number): NVGcolor {
  return NVGcolorInstance.wrap(
    checkSdkReturn(Raw.nvgHSLA(h, s, l, a), 'nvgHSLA .emmylua/NanoVGTypes.d.lua:104 #1', {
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
/** Get the default Yoga configuration. */
export function YGConfigGetDefault(): YGConfigRef {
  return YGConfigRefInstance.wrap(
    checkSdkReturn(Raw.YGConfigGetDefault(), 'YGConfigGetDefault .emmylua/YogaLayout.d.lua:7 #1', {
      kind: 'YGConfigRef',
      classes: ['YGConfigRef'],
    }),
  )
}
/**
 * Set the point scale factor for layout rounding.
 * This controls the density of the grid used for layout rounding.
 * Set to scale factor (e.g. 2.0 for 2x displays) to ensure pixel-perfect alignment.
 */
export function YGConfigSetPointScaleFactor(config: YGConfigRef, pixelsInPoint: number): void {
  const [result] = Raw.YGConfigSetPointScaleFactor(config.native, pixelsInPoint)
  checkSdkReturn(result, 'YGConfigSetPointScaleFactor .emmylua/YogaLayout.d.lua:15 #1', {
    kind: 'nil',
  })
}
/** Get the current point scale factor. */
export function YGConfigGetPointScaleFactor(config: YGConfigRef): number {
  return checkSdkReturn(
    Raw.YGConfigGetPointScaleFactor(config.native),
    'YGConfigGetPointScaleFactor .emmylua/YogaLayout.d.lua:20 #1',
    { kind: 'number' },
  )
}
/** Create a new Yoga layout node. */
export function YGNodeNew(): YGNodeRef {
  return YGNodeRefInstance.wrap(
    checkSdkReturn(Raw.YGNodeNew(), 'YGNodeNew .emmylua/YogaLayout.d.lua:24 #1', {
      kind: 'YGNodeRef',
      classes: ['YGNodeRef'],
    }),
  )
}
/** Free a Yoga node and all its children recursively. */
export function YGNodeFreeRecursive(node: YGNodeRef): void {
  const [result] = Raw.YGNodeFreeRecursive(node.native)
  checkSdkReturn(result, 'YGNodeFreeRecursive .emmylua/YogaLayout.d.lua:29 #1', { kind: 'nil' })
}
/** Free a single Yoga node (does not free children). */
export function YGNodeFree(node: YGNodeRef): void {
  const [result] = Raw.YGNodeFree(node.native)
  checkSdkReturn(result, 'YGNodeFree .emmylua/YogaLayout.d.lua:34 #1', {
    kind: 'nil',
  })
}
/** Reset node to default state. */
export function YGNodeReset(node: YGNodeRef): void {
  const [result] = Raw.YGNodeReset(node.native)
  checkSdkReturn(result, 'YGNodeReset .emmylua/YogaLayout.d.lua:39 #1', {
    kind: 'nil',
  })
}
/** Insert a child node at the given index. */
export function YGNodeInsertChild(node: YGNodeRef, child: YGNodeRef, index: number): void {
  const [result] = Raw.YGNodeInsertChild(node.native, child.native, index)
  checkSdkReturn(result, 'YGNodeInsertChild .emmylua/YogaLayout.d.lua:46 #1', { kind: 'nil' })
}
/** Remove a child node. */
export function YGNodeRemoveChild(node: YGNodeRef, child: YGNodeRef): void {
  const [result] = Raw.YGNodeRemoveChild(node.native, child.native)
  checkSdkReturn(result, 'YGNodeRemoveChild .emmylua/YogaLayout.d.lua:52 #1', { kind: 'nil' })
}
/** Remove all children from a node. */
export function YGNodeRemoveAllChildren(node: YGNodeRef): void {
  const [result] = Raw.YGNodeRemoveAllChildren(node.native)
  checkSdkReturn(result, 'YGNodeRemoveAllChildren .emmylua/YogaLayout.d.lua:57 #1', { kind: 'nil' })
}
/** Get child node at index. */
export function YGNodeGetChild(node: YGNodeRef, index: number): YGNodeRef {
  return YGNodeRefInstance.wrap(
    checkSdkReturn(
      Raw.YGNodeGetChild(node.native, index),
      'YGNodeGetChild .emmylua/YogaLayout.d.lua:63 #1',
      { kind: 'YGNodeRef', classes: ['YGNodeRef'] },
    ),
  )
}
/** Get the number of children. */
export function YGNodeGetChildCount(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeGetChildCount(node.native),
    'YGNodeGetChildCount .emmylua/YogaLayout.d.lua:68 #1',
    { kind: 'integer' },
  )
}
/** Get the parent of a node. */
export function YGNodeGetParent(node: YGNodeRef): YGNodeRef {
  return YGNodeRefInstance.wrap(
    checkSdkReturn(
      Raw.YGNodeGetParent(node.native),
      'YGNodeGetParent .emmylua/YogaLayout.d.lua:73 #1',
      { kind: 'YGNodeRef', classes: ['YGNodeRef'] },
    ),
  )
}
/** Calculate layout for the tree rooted at node. */
export function YGNodeCalculateLayout(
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
  checkSdkReturn(result, 'YGNodeCalculateLayout .emmylua/YogaLayout.d.lua:81 #1', { kind: 'nil' })
}
/** Mark the node as dirty (needs recalculation). */
export function YGNodeMarkDirty(node: YGNodeRef): void {
  const [result] = Raw.YGNodeMarkDirty(node.native)
  checkSdkReturn(result, 'YGNodeMarkDirty .emmylua/YogaLayout.d.lua:86 #1', { kind: 'nil' })
}
/** Check if node is dirty. */
export function YGNodeIsDirty(node: YGNodeRef): boolean {
  return checkSdkReturn(
    Raw.YGNodeIsDirty(node.native),
    'YGNodeIsDirty .emmylua/YogaLayout.d.lua:91 #1',
    { kind: 'boolean' },
  )
}
/** Get computed left position. */
export function YGNodeLayoutGetLeft(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetLeft(node.native),
    'YGNodeLayoutGetLeft .emmylua/YogaLayout.d.lua:96 #1',
    { kind: 'number' },
  )
}
/** Get computed top position. */
export function YGNodeLayoutGetTop(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetTop(node.native),
    'YGNodeLayoutGetTop .emmylua/YogaLayout.d.lua:101 #1',
    { kind: 'number' },
  )
}
/** Get computed right position. */
export function YGNodeLayoutGetRight(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetRight(node.native),
    'YGNodeLayoutGetRight .emmylua/YogaLayout.d.lua:106 #1',
    { kind: 'number' },
  )
}
/** Get computed bottom position. */
export function YGNodeLayoutGetBottom(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetBottom(node.native),
    'YGNodeLayoutGetBottom .emmylua/YogaLayout.d.lua:111 #1',
    { kind: 'number' },
  )
}
/** Get computed width. */
export function YGNodeLayoutGetWidth(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetWidth(node.native),
    'YGNodeLayoutGetWidth .emmylua/YogaLayout.d.lua:116 #1',
    { kind: 'number' },
  )
}
/** Get computed height. */
export function YGNodeLayoutGetHeight(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetHeight(node.native),
    'YGNodeLayoutGetHeight .emmylua/YogaLayout.d.lua:121 #1',
    { kind: 'number' },
  )
}
/** Get computed margin for an edge. */
export function YGNodeLayoutGetMargin(node: YGNodeRef, edge: number): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetMargin(node.native, edge),
    'YGNodeLayoutGetMargin .emmylua/YogaLayout.d.lua:127 #1',
    { kind: 'number' },
  )
}
/** Get computed padding for an edge. */
export function YGNodeLayoutGetPadding(node: YGNodeRef, edge: number): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetPadding(node.native, edge),
    'YGNodeLayoutGetPadding .emmylua/YogaLayout.d.lua:133 #1',
    { kind: 'number' },
  )
}
/** Get computed border for an edge. */
export function YGNodeLayoutGetBorder(node: YGNodeRef, edge: number): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetBorder(node.native, edge),
    'YGNodeLayoutGetBorder .emmylua/YogaLayout.d.lua:139 #1',
    { kind: 'number' },
  )
}
/** Set the direction. */
export function YGNodeStyleSetDirection(node: YGNodeRef, direction: number): void {
  const [result] = Raw.YGNodeStyleSetDirection(node.native, direction)
  checkSdkReturn(result, 'YGNodeStyleSetDirection .emmylua/YogaLayout.d.lua:145 #1', {
    kind: 'nil',
  })
}
/** Set the flex direction. */
export function YGNodeStyleSetFlexDirection(node: YGNodeRef, flexDirection: number): void {
  const [result] = Raw.YGNodeStyleSetFlexDirection(node.native, flexDirection)
  checkSdkReturn(result, 'YGNodeStyleSetFlexDirection .emmylua/YogaLayout.d.lua:151 #1', {
    kind: 'nil',
  })
}
/** Set justify content. */
export function YGNodeStyleSetJustifyContent(node: YGNodeRef, justifyContent: number): void {
  const [result] = Raw.YGNodeStyleSetJustifyContent(node.native, justifyContent)
  checkSdkReturn(result, 'YGNodeStyleSetJustifyContent .emmylua/YogaLayout.d.lua:157 #1', {
    kind: 'nil',
  })
}
/** Set align content. */
export function YGNodeStyleSetAlignContent(node: YGNodeRef, alignContent: number): void {
  const [result] = Raw.YGNodeStyleSetAlignContent(node.native, alignContent)
  checkSdkReturn(result, 'YGNodeStyleSetAlignContent .emmylua/YogaLayout.d.lua:163 #1', {
    kind: 'nil',
  })
}
/** Set align items. */
export function YGNodeStyleSetAlignItems(node: YGNodeRef, alignItems: number): void {
  const [result] = Raw.YGNodeStyleSetAlignItems(node.native, alignItems)
  checkSdkReturn(result, 'YGNodeStyleSetAlignItems .emmylua/YogaLayout.d.lua:169 #1', {
    kind: 'nil',
  })
}
/** Set align self. */
export function YGNodeStyleSetAlignSelf(node: YGNodeRef, alignSelf: number): void {
  const [result] = Raw.YGNodeStyleSetAlignSelf(node.native, alignSelf)
  checkSdkReturn(result, 'YGNodeStyleSetAlignSelf .emmylua/YogaLayout.d.lua:175 #1', {
    kind: 'nil',
  })
}
/** Set position type. */
export function YGNodeStyleSetPositionType(node: YGNodeRef, positionType: number): void {
  const [result] = Raw.YGNodeStyleSetPositionType(node.native, positionType)
  checkSdkReturn(result, 'YGNodeStyleSetPositionType .emmylua/YogaLayout.d.lua:181 #1', {
    kind: 'nil',
  })
}
/** Set flex wrap. */
export function YGNodeStyleSetFlexWrap(node: YGNodeRef, flexWrap: number): void {
  const [result] = Raw.YGNodeStyleSetFlexWrap(node.native, flexWrap)
  checkSdkReturn(result, 'YGNodeStyleSetFlexWrap .emmylua/YogaLayout.d.lua:187 #1', { kind: 'nil' })
}
/** Set overflow. */
export function YGNodeStyleSetOverflow(node: YGNodeRef, overflow: number): void {
  const [result] = Raw.YGNodeStyleSetOverflow(node.native, overflow)
  checkSdkReturn(result, 'YGNodeStyleSetOverflow .emmylua/YogaLayout.d.lua:193 #1', { kind: 'nil' })
}
/** Set display. */
export function YGNodeStyleSetDisplay(node: YGNodeRef, display: number): void {
  const [result] = Raw.YGNodeStyleSetDisplay(node.native, display)
  checkSdkReturn(result, 'YGNodeStyleSetDisplay .emmylua/YogaLayout.d.lua:199 #1', { kind: 'nil' })
}
/** Set flex value. */
export function YGNodeStyleSetFlex(node: YGNodeRef, flex: number): void {
  const [result] = Raw.YGNodeStyleSetFlex(node.native, flex)
  checkSdkReturn(result, 'YGNodeStyleSetFlex .emmylua/YogaLayout.d.lua:205 #1', { kind: 'nil' })
}
/** Set flex grow. */
export function YGNodeStyleSetFlexGrow(node: YGNodeRef, flexGrow: number): void {
  const [result] = Raw.YGNodeStyleSetFlexGrow(node.native, flexGrow)
  checkSdkReturn(result, 'YGNodeStyleSetFlexGrow .emmylua/YogaLayout.d.lua:211 #1', { kind: 'nil' })
}
/** Set flex shrink. */
export function YGNodeStyleSetFlexShrink(node: YGNodeRef, flexShrink: number): void {
  const [result] = Raw.YGNodeStyleSetFlexShrink(node.native, flexShrink)
  checkSdkReturn(result, 'YGNodeStyleSetFlexShrink .emmylua/YogaLayout.d.lua:217 #1', {
    kind: 'nil',
  })
}
/** Set flex basis (point value). */
export function YGNodeStyleSetFlexBasis(node: YGNodeRef, flexBasis: number): void {
  const [result] = Raw.YGNodeStyleSetFlexBasis(node.native, flexBasis)
  checkSdkReturn(result, 'YGNodeStyleSetFlexBasis .emmylua/YogaLayout.d.lua:223 #1', {
    kind: 'nil',
  })
}
/** Set flex basis (percent value). */
export function YGNodeStyleSetFlexBasisPercent(node: YGNodeRef, flexBasis: number): void {
  const [result] = Raw.YGNodeStyleSetFlexBasisPercent(node.native, flexBasis)
  checkSdkReturn(result, 'YGNodeStyleSetFlexBasisPercent .emmylua/YogaLayout.d.lua:229 #1', {
    kind: 'nil',
  })
}
/** Set flex basis to auto. */
export function YGNodeStyleSetFlexBasisAuto(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetFlexBasisAuto(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetFlexBasisAuto .emmylua/YogaLayout.d.lua:234 #1', {
    kind: 'nil',
  })
}
/** Set flex basis to max-content. */
export function YGNodeStyleSetFlexBasisMaxContent(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetFlexBasisMaxContent(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetFlexBasisMaxContent .emmylua/YogaLayout.d.lua:239 #1', {
    kind: 'nil',
  })
}
/** Set flex basis to fit-content. */
export function YGNodeStyleSetFlexBasisFitContent(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetFlexBasisFitContent(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetFlexBasisFitContent .emmylua/YogaLayout.d.lua:244 #1', {
    kind: 'nil',
  })
}
/** Set flex basis to stretch. */
export function YGNodeStyleSetFlexBasisStretch(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetFlexBasisStretch(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetFlexBasisStretch .emmylua/YogaLayout.d.lua:249 #1', {
    kind: 'nil',
  })
}
/** Set position (point value). */
export function YGNodeStyleSetPosition(node: YGNodeRef, edge: number, position: number): void {
  const [result] = Raw.YGNodeStyleSetPosition(node.native, edge, position)
  checkSdkReturn(result, 'YGNodeStyleSetPosition .emmylua/YogaLayout.d.lua:256 #1', { kind: 'nil' })
}
/** Set position (percent value). */
export function YGNodeStyleSetPositionPercent(
  node: YGNodeRef,
  edge: number,
  position: number,
): void {
  const [result] = Raw.YGNodeStyleSetPositionPercent(node.native, edge, position)
  checkSdkReturn(result, 'YGNodeStyleSetPositionPercent .emmylua/YogaLayout.d.lua:263 #1', {
    kind: 'nil',
  })
}
/** Set margin (point value). */
export function YGNodeStyleSetMargin(node: YGNodeRef, edge: number, margin: number): void {
  const [result] = Raw.YGNodeStyleSetMargin(node.native, edge, margin)
  checkSdkReturn(result, 'YGNodeStyleSetMargin .emmylua/YogaLayout.d.lua:270 #1', { kind: 'nil' })
}
/** Set margin (percent value). */
export function YGNodeStyleSetMarginPercent(node: YGNodeRef, edge: number, margin: number): void {
  const [result] = Raw.YGNodeStyleSetMarginPercent(node.native, edge, margin)
  checkSdkReturn(result, 'YGNodeStyleSetMarginPercent .emmylua/YogaLayout.d.lua:277 #1', {
    kind: 'nil',
  })
}
/** Set margin to auto. */
export function YGNodeStyleSetMarginAuto(node: YGNodeRef, edge: number): void {
  const [result] = Raw.YGNodeStyleSetMarginAuto(node.native, edge)
  checkSdkReturn(result, 'YGNodeStyleSetMarginAuto .emmylua/YogaLayout.d.lua:283 #1', {
    kind: 'nil',
  })
}
/** Set padding (point value). */
export function YGNodeStyleSetPadding(node: YGNodeRef, edge: number, padding: number): void {
  const [result] = Raw.YGNodeStyleSetPadding(node.native, edge, padding)
  checkSdkReturn(result, 'YGNodeStyleSetPadding .emmylua/YogaLayout.d.lua:290 #1', { kind: 'nil' })
}
/** Set padding (percent value). */
export function YGNodeStyleSetPaddingPercent(node: YGNodeRef, edge: number, padding: number): void {
  const [result] = Raw.YGNodeStyleSetPaddingPercent(node.native, edge, padding)
  checkSdkReturn(result, 'YGNodeStyleSetPaddingPercent .emmylua/YogaLayout.d.lua:297 #1', {
    kind: 'nil',
  })
}
/** Set border width. */
export function YGNodeStyleSetBorder(node: YGNodeRef, edge: number, border: number): void {
  const [result] = Raw.YGNodeStyleSetBorder(node.native, edge, border)
  checkSdkReturn(result, 'YGNodeStyleSetBorder .emmylua/YogaLayout.d.lua:304 #1', { kind: 'nil' })
}
/** Set width (point value). */
export function YGNodeStyleSetWidth(node: YGNodeRef, width: number): void {
  const [result] = Raw.YGNodeStyleSetWidth(node.native, width)
  checkSdkReturn(result, 'YGNodeStyleSetWidth .emmylua/YogaLayout.d.lua:310 #1', { kind: 'nil' })
}
/** Set width (percent value). */
export function YGNodeStyleSetWidthPercent(node: YGNodeRef, width: number): void {
  const [result] = Raw.YGNodeStyleSetWidthPercent(node.native, width)
  checkSdkReturn(result, 'YGNodeStyleSetWidthPercent .emmylua/YogaLayout.d.lua:316 #1', {
    kind: 'nil',
  })
}
/** Set width to auto. */
export function YGNodeStyleSetWidthAuto(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetWidthAuto(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetWidthAuto .emmylua/YogaLayout.d.lua:321 #1', {
    kind: 'nil',
  })
}
/** Set height (point value). */
export function YGNodeStyleSetHeight(node: YGNodeRef, height: number): void {
  const [result] = Raw.YGNodeStyleSetHeight(node.native, height)
  checkSdkReturn(result, 'YGNodeStyleSetHeight .emmylua/YogaLayout.d.lua:327 #1', { kind: 'nil' })
}
/** Set height (percent value). */
export function YGNodeStyleSetHeightPercent(node: YGNodeRef, height: number): void {
  const [result] = Raw.YGNodeStyleSetHeightPercent(node.native, height)
  checkSdkReturn(result, 'YGNodeStyleSetHeightPercent .emmylua/YogaLayout.d.lua:333 #1', {
    kind: 'nil',
  })
}
/** Set height to auto. */
export function YGNodeStyleSetHeightAuto(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetHeightAuto(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetHeightAuto .emmylua/YogaLayout.d.lua:338 #1', {
    kind: 'nil',
  })
}
/** Set min width. */
export function YGNodeStyleSetMinWidth(node: YGNodeRef, minWidth: number): void {
  const [result] = Raw.YGNodeStyleSetMinWidth(node.native, minWidth)
  checkSdkReturn(result, 'YGNodeStyleSetMinWidth .emmylua/YogaLayout.d.lua:344 #1', { kind: 'nil' })
}
/** Set min width (percent). */
export function YGNodeStyleSetMinWidthPercent(node: YGNodeRef, minWidth: number): void {
  const [result] = Raw.YGNodeStyleSetMinWidthPercent(node.native, minWidth)
  checkSdkReturn(result, 'YGNodeStyleSetMinWidthPercent .emmylua/YogaLayout.d.lua:350 #1', {
    kind: 'nil',
  })
}
/** Set min width to max-content. */
export function YGNodeStyleSetMinWidthMaxContent(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetMinWidthMaxContent(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetMinWidthMaxContent .emmylua/YogaLayout.d.lua:355 #1', {
    kind: 'nil',
  })
}
/** Set min width to fit-content. */
export function YGNodeStyleSetMinWidthFitContent(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetMinWidthFitContent(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetMinWidthFitContent .emmylua/YogaLayout.d.lua:360 #1', {
    kind: 'nil',
  })
}
/** Set min width to stretch. */
export function YGNodeStyleSetMinWidthStretch(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetMinWidthStretch(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetMinWidthStretch .emmylua/YogaLayout.d.lua:365 #1', {
    kind: 'nil',
  })
}
/** Set min height. */
export function YGNodeStyleSetMinHeight(node: YGNodeRef, minHeight: number): void {
  const [result] = Raw.YGNodeStyleSetMinHeight(node.native, minHeight)
  checkSdkReturn(result, 'YGNodeStyleSetMinHeight .emmylua/YogaLayout.d.lua:371 #1', {
    kind: 'nil',
  })
}
/** Set min height (percent). */
export function YGNodeStyleSetMinHeightPercent(node: YGNodeRef, minHeight: number): void {
  const [result] = Raw.YGNodeStyleSetMinHeightPercent(node.native, minHeight)
  checkSdkReturn(result, 'YGNodeStyleSetMinHeightPercent .emmylua/YogaLayout.d.lua:377 #1', {
    kind: 'nil',
  })
}
/** Set min height to max-content. */
export function YGNodeStyleSetMinHeightMaxContent(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetMinHeightMaxContent(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetMinHeightMaxContent .emmylua/YogaLayout.d.lua:382 #1', {
    kind: 'nil',
  })
}
/** Set min height to fit-content. */
export function YGNodeStyleSetMinHeightFitContent(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetMinHeightFitContent(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetMinHeightFitContent .emmylua/YogaLayout.d.lua:387 #1', {
    kind: 'nil',
  })
}
/** Set min height to stretch. */
export function YGNodeStyleSetMinHeightStretch(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetMinHeightStretch(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetMinHeightStretch .emmylua/YogaLayout.d.lua:392 #1', {
    kind: 'nil',
  })
}
/** Set max width. */
export function YGNodeStyleSetMaxWidth(node: YGNodeRef, maxWidth: number): void {
  const [result] = Raw.YGNodeStyleSetMaxWidth(node.native, maxWidth)
  checkSdkReturn(result, 'YGNodeStyleSetMaxWidth .emmylua/YogaLayout.d.lua:398 #1', { kind: 'nil' })
}
/** Set max width (percent). */
export function YGNodeStyleSetMaxWidthPercent(node: YGNodeRef, maxWidth: number): void {
  const [result] = Raw.YGNodeStyleSetMaxWidthPercent(node.native, maxWidth)
  checkSdkReturn(result, 'YGNodeStyleSetMaxWidthPercent .emmylua/YogaLayout.d.lua:404 #1', {
    kind: 'nil',
  })
}
/** Set max width to max-content. */
export function YGNodeStyleSetMaxWidthMaxContent(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetMaxWidthMaxContent(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetMaxWidthMaxContent .emmylua/YogaLayout.d.lua:409 #1', {
    kind: 'nil',
  })
}
/** Set max width to fit-content. */
export function YGNodeStyleSetMaxWidthFitContent(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetMaxWidthFitContent(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetMaxWidthFitContent .emmylua/YogaLayout.d.lua:414 #1', {
    kind: 'nil',
  })
}
/** Set max width to stretch. */
export function YGNodeStyleSetMaxWidthStretch(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetMaxWidthStretch(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetMaxWidthStretch .emmylua/YogaLayout.d.lua:419 #1', {
    kind: 'nil',
  })
}
/** Set max height. */
export function YGNodeStyleSetMaxHeight(node: YGNodeRef, maxHeight: number): void {
  const [result] = Raw.YGNodeStyleSetMaxHeight(node.native, maxHeight)
  checkSdkReturn(result, 'YGNodeStyleSetMaxHeight .emmylua/YogaLayout.d.lua:425 #1', {
    kind: 'nil',
  })
}
/** Set max height (percent). */
export function YGNodeStyleSetMaxHeightPercent(node: YGNodeRef, maxHeight: number): void {
  const [result] = Raw.YGNodeStyleSetMaxHeightPercent(node.native, maxHeight)
  checkSdkReturn(result, 'YGNodeStyleSetMaxHeightPercent .emmylua/YogaLayout.d.lua:431 #1', {
    kind: 'nil',
  })
}
/** Set max height to max-content. */
export function YGNodeStyleSetMaxHeightMaxContent(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetMaxHeightMaxContent(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetMaxHeightMaxContent .emmylua/YogaLayout.d.lua:436 #1', {
    kind: 'nil',
  })
}
/** Set max height to fit-content. */
export function YGNodeStyleSetMaxHeightFitContent(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetMaxHeightFitContent(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetMaxHeightFitContent .emmylua/YogaLayout.d.lua:441 #1', {
    kind: 'nil',
  })
}
/** Set max height to stretch. */
export function YGNodeStyleSetMaxHeightStretch(node: YGNodeRef): void {
  const [result] = Raw.YGNodeStyleSetMaxHeightStretch(node.native)
  checkSdkReturn(result, 'YGNodeStyleSetMaxHeightStretch .emmylua/YogaLayout.d.lua:446 #1', {
    kind: 'nil',
  })
}
/** Set aspect ratio. */
export function YGNodeStyleSetAspectRatio(node: YGNodeRef, aspectRatio: number): void {
  const [result] = Raw.YGNodeStyleSetAspectRatio(node.native, aspectRatio)
  checkSdkReturn(result, 'YGNodeStyleSetAspectRatio .emmylua/YogaLayout.d.lua:452 #1', {
    kind: 'nil',
  })
}
/** Set gap (point value). */
export function YGNodeStyleSetGap(node: YGNodeRef, gutter: number, gapLength: number): void {
  const [result] = Raw.YGNodeStyleSetGap(node.native, gutter, gapLength)
  checkSdkReturn(result, 'YGNodeStyleSetGap .emmylua/YogaLayout.d.lua:459 #1', { kind: 'nil' })
}
/** Set gap (percent value). */
export function YGNodeStyleSetGapPercent(node: YGNodeRef, gutter: number, gapLength: number): void {
  const [result] = Raw.YGNodeStyleSetGapPercent(node.native, gutter, gapLength)
  checkSdkReturn(result, 'YGNodeStyleSetGapPercent .emmylua/YogaLayout.d.lua:466 #1', {
    kind: 'nil',
  })
}
/** Get flex direction. */
export function YGNodeStyleGetFlexDirection(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetFlexDirection(node.native),
    'YGNodeStyleGetFlexDirection .emmylua/YogaLayout.d.lua:471 #1',
    { kind: 'integer' },
  )
}
/** Get justify content. */
export function YGNodeStyleGetJustifyContent(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetJustifyContent(node.native),
    'YGNodeStyleGetJustifyContent .emmylua/YogaLayout.d.lua:476 #1',
    { kind: 'integer' },
  )
}
/** Get align items. */
export function YGNodeStyleGetAlignItems(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetAlignItems(node.native),
    'YGNodeStyleGetAlignItems .emmylua/YogaLayout.d.lua:481 #1',
    { kind: 'integer' },
  )
}
/** Get align self. */
export function YGNodeStyleGetAlignSelf(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetAlignSelf(node.native),
    'YGNodeStyleGetAlignSelf .emmylua/YogaLayout.d.lua:486 #1',
    { kind: 'integer' },
  )
}
/** Get position type. */
export function YGNodeStyleGetPositionType(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetPositionType(node.native),
    'YGNodeStyleGetPositionType .emmylua/YogaLayout.d.lua:491 #1',
    { kind: 'integer' },
  )
}
/** Get flex wrap. */
export function YGNodeStyleGetFlexWrap(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetFlexWrap(node.native),
    'YGNodeStyleGetFlexWrap .emmylua/YogaLayout.d.lua:496 #1',
    { kind: 'integer' },
  )
}
/** Get flex grow. */
export function YGNodeStyleGetFlexGrow(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetFlexGrow(node.native),
    'YGNodeStyleGetFlexGrow .emmylua/YogaLayout.d.lua:501 #1',
    { kind: 'number' },
  )
}
/** Get flex shrink. */
export function YGNodeStyleGetFlexShrink(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetFlexShrink(node.native),
    'YGNodeStyleGetFlexShrink .emmylua/YogaLayout.d.lua:506 #1',
    { kind: 'number' },
  )
}
/** Get flex basis (returns table {value, unit}). */
export function YGNodeStyleGetFlexBasis(node: YGNodeRef): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetFlexBasis(node.native),
    'YGNodeStyleGetFlexBasis .emmylua/YogaLayout.d.lua:511 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
/** Get width (returns table {value, unit}). */
export function YGNodeStyleGetWidth(node: YGNodeRef): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetWidth(node.native),
    'YGNodeStyleGetWidth .emmylua/YogaLayout.d.lua:516 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
/** Get height (returns table {value, unit}). */
export function YGNodeStyleGetHeight(node: YGNodeRef): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetHeight(node.native),
    'YGNodeStyleGetHeight .emmylua/YogaLayout.d.lua:521 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
/** Get min width (returns table {value, unit}). */
export function YGNodeStyleGetMinWidth(node: YGNodeRef): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetMinWidth(node.native),
    'YGNodeStyleGetMinWidth .emmylua/YogaLayout.d.lua:526 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
/** Get min height (returns table {value, unit}). */
export function YGNodeStyleGetMinHeight(node: YGNodeRef): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetMinHeight(node.native),
    'YGNodeStyleGetMinHeight .emmylua/YogaLayout.d.lua:531 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
/** Get max width (returns table {value, unit}). */
export function YGNodeStyleGetMaxWidth(node: YGNodeRef): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetMaxWidth(node.native),
    'YGNodeStyleGetMaxWidth .emmylua/YogaLayout.d.lua:536 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
/** Get max height (returns table {value, unit}). */
export function YGNodeStyleGetMaxHeight(node: YGNodeRef): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetMaxHeight(node.native),
    'YGNodeStyleGetMaxHeight .emmylua/YogaLayout.d.lua:541 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
/** Get position (returns table {value, unit}). */
export function YGNodeStyleGetPosition(node: YGNodeRef, edge: number): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetPosition(node.native, edge),
    'YGNodeStyleGetPosition .emmylua/YogaLayout.d.lua:547 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
/** Get margin (returns table {value, unit}). */
export function YGNodeStyleGetMargin(node: YGNodeRef, edge: number): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetMargin(node.native, edge),
    'YGNodeStyleGetMargin .emmylua/YogaLayout.d.lua:553 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
/** Get padding (returns table {value, unit}). */
export function YGNodeStyleGetPadding(node: YGNodeRef, edge: number): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetPadding(node.native, edge),
    'YGNodeStyleGetPadding .emmylua/YogaLayout.d.lua:559 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
/** Get gap (returns table {value, unit}). */
export function YGNodeStyleGetGap(node: YGNodeRef, gutter: number): YogaValue {
  return checkSdkReturn(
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
export function YGNodeSetBaselineValue(node: YGNodeRef, baseline: number): void {
  const [result] = Raw.YGNodeSetBaselineValue(node.native, baseline)
  checkSdkReturn(result, 'YGNodeSetBaselineValue .emmylua/YogaLayout.d.lua:581 #1', { kind: 'nil' })
}
/**
 * Clear the baseline value for a node (disables baseline alignment).
 * @param node - The Yoga node
 */
export function YGNodeClearBaselineValue(node: YGNodeRef): void {
  const [result] = Raw.YGNodeClearBaselineValue(node.native)
  checkSdkReturn(result, 'YGNodeClearBaselineValue .emmylua/YogaLayout.d.lua:586 #1', {
    kind: 'nil',
  })
}

/**
 * Measure text string. If bounds table is passed, it is reused (no allocation).
 * @param options - bounds — Optional reusable bounds table
 * @returns advance、bounds {xmin, ymin, xmax, ymax}
 */
export function nvgTextBounds(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  text: string,
  ...options: [bounds?: ReadonlyArray<number>]
): [number, Option<ReadonlyArray<number>>] {
  const [advance, bounds] = Raw.nvgTextBounds(ctx.native, x, y, text, ...options)
  return [
    checkSdkReturn(advance, 'nvgTextBounds .emmylua/NanoVG.d.lua:691 #1', { kind: 'number' }),
    Option.fromUndefined(
      checkSdkReturn(bounds, 'nvgTextBounds .emmylua/NanoVG.d.lua:692 #2', {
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
export function nvgTextBoxBounds(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  width: number,
  text: string,
  ...options: [bounds?: ReadonlyArray<number>]
): ReadonlyArray<number> {
  return checkSdkReturn(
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

export function nvgSvgCreate(ctx: NVGContextWrapper): SvgInstance {
  return SvgInstanceInstance.wrap(
    checkSdkReturn(Raw.nvgSvgCreate(ctx.native), 'nvgSvgCreate .emmylua/Svg.d.lua:536 #1', {
      kind: 'SvgInstance',
      classes: ['SvgInstance'],
    }),
  )
}
/** Draw into an active NanoVG frame, preserving state but not an unfinished path. */
export function nvgSvgRender(ctx: NVGContextWrapper, svg: SvgInstance): boolean {
  return checkSdkReturn(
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
export function nvgSpineCreate(ctx: NVGContextWrapperInstance): ApiRendering.SpineInstanceInstance {
  return ApiRendering.SpineInstanceInstance.wrap(
    checkSdkReturn(Raw.nvgSpineCreate(ctx.native), 'nvgSpineCreate .emmylua/Spine.d.lua:341 #1', {
      kind: 'SpineInstance',
      classes: ['SpineInstance'],
    }),
  )
}

/**
 * Render a SpineInstance into the NanoVG command queue.
 * Must be called between nvgBeginFrame/nvgEndFrame.
 * @param ctx - NanoVG context
 * @param instance - SpineInstance to render
 */
export function nvgSpineRender(
  ctx: NVGContextWrapperInstance,
  instance: ApiRendering.SpineInstanceInstance,
): void {
  const [result] = Raw.nvgSpineRender(ctx.native, instance.native)
  checkSdkReturn(result, 'nvgSpineRender .emmylua/Spine.d.lua:348 #1', { kind: 'nil' })
}

/**
 * Get NanoVG render stats from last frame.
 * @returns drawCalls, vertexCount
 */
export function nvgGetRenderStats(ctx: NVGContextWrapperInstance): number {
  return checkSdkReturn(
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
export function measureTextInto(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  text: string,
  bounds: number[],
): [number, Option<ReadonlyArray<number>>] {
  const [advance, result] = Raw.nvgTextBounds(ctx.native, x, y, text, undefined, bounds)
  return [
    checkSdkReturn(advance, 'nvgTextBounds .emmylua/NanoVG.d.lua:693 #1', { kind: 'number' }),
    Option.fromUndefined(
      checkSdkReturn(result, 'nvgTextBounds .emmylua/NanoVG.d.lua:693 #2', {
        kind: 'union',
        alternatives: [{ kind: 'array', element: { kind: 'number' } }, { kind: 'nil' }],
      }),
    ),
  ]
}
/** Measure text box into using ctx, x, y, width, text, bounds. */
export function measureTextBoxInto(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  width: number,
  text: string,
  bounds: number[],
): ReadonlyArray<number> {
  return checkSdkReturn(
    Raw.nvgTextBoxBounds(ctx.native, x, y, width, text, undefined, bounds),
    'nvgTextBoxBounds .emmylua/NanoVG.d.lua:704 #1',
    { kind: 'array', element: { kind: 'number' } },
  )
}
