import * as ApiRendering from './rendering.js'
import * as Raw from 'maker/internal'
import { checkSdkReturn } from './checkSdkReturn.js'
import { Option } from 'static-oop-for-aot'
import { type Texture2D, type SvgInstance, SvgInstanceInstance } from './resources.js'

/**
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
export type NVGContextWrapper = NVGContextWrapperInstance

/**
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
  public get r(): number {
    return this.native.r
  }
  public get g(): number {
    return this.native.g
  }
  public get b(): number {
    return this.native.b
  }
  public get a(): number {
    return this.native.a
  }
}
export type NVGcolor = NVGcolorInstance

/**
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
  public get xform(): ReadonlyArray<number> {
    return this.native.xform
  }
  public get extent(): ReadonlyArray<number> {
    return this.native.extent
  }
  public get radius(): number {
    return this.native.radius
  }
  public get feather(): number {
    return this.native.feather
  }
  public get innerColor(): NVGcolor {
    return NVGcolorInstance.wrap(this.native.innerColor)
  }
  public get outerColor(): NVGcolor {
    return NVGcolorInstance.wrap(this.native.outerColor)
  }
  public get image(): number {
    return this.native.image
  }
}
export type NVGpaint = NVGpaintInstance

/**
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
export type YGNodeRef = YGNodeRefInstance

/**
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
export type YGConfigRef = YGConfigRefInstance

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export interface YogaValue {
  readonly value: number
  readonly unit: number
}
export function nvgCreate(edgeAntiAlias: number): NVGContextWrapper {
  return NVGContextWrapperInstance.wrap(
    checkSdkReturn(Raw.nvgCreate(edgeAntiAlias), 'nvgCreate .emmylua/NanoVG.d.lua:24 #1', {
      kind: 'NVGContextWrapper',
      classes: ['NVGContextWrapper'],
    }),
  )
}
export function nvgDelete(ctx: NVGContextWrapper): void {
  checkSdkReturn(
    Raw.nvgDelete(ctx.native satisfies Raw.NVGcontext),
    'nvgDelete .emmylua/NanoVG.d.lua:31 #1',
    {
      kind: 'nil',
    },
  )
}
export function nvgSetBloomEnabled(wrapper: NVGContextWrapper, enable: boolean): void {
  checkSdkReturn(
    Raw.nvgSetBloomEnabled(wrapper.native, enable),
    'nvgSetBloomEnabled .emmylua/NanoVG.d.lua:37 #1',
    { kind: 'nil' },
  )
}
export function nvgSetColorSpace(wrapper: NVGContextWrapper, colorSpace: number): void {
  checkSdkReturn(
    Raw.nvgSetColorSpace(wrapper.native, colorSpace),
    'nvgSetColorSpace .emmylua/NanoVG.d.lua:43 #1',
    { kind: 'nil' },
  )
}
export function nvgSetRenderTarget(ctx: NVGContextWrapper, renderTarget: Texture2D): void {
  checkSdkReturn(
    Raw.nvgSetRenderTarget(ctx.native, renderTarget.native),
    'nvgSetRenderTarget .emmylua/NanoVG.d.lua:49 #1',
    { kind: 'nil' },
  )
}
export function nvgSetRenderOrder(ctx: NVGContextWrapper, renderOrder: number): void {
  checkSdkReturn(
    Raw.nvgSetRenderOrder(ctx.native, renderOrder),
    'nvgSetRenderOrder .emmylua/NanoVG.d.lua:56 #1',
    { kind: 'nil' },
  )
}
export function nvgBeginFrame(
  ctx: NVGContextWrapper,
  windowWidth: number,
  windowHeight: number,
  ...options: [devicePixelRatio?: number]
): void {
  checkSdkReturn(
    Raw.nvgBeginFrame(ctx.native, windowWidth, windowHeight, ...options),
    'nvgBeginFrame .emmylua/NanoVG.d.lua:64 #1',
    { kind: 'nil' },
  )
}
export function nvgCancelFrame(ctx: NVGContextWrapper): void {
  checkSdkReturn(Raw.nvgCancelFrame(ctx.native), 'nvgCancelFrame .emmylua/NanoVG.d.lua:69 #1', {
    kind: 'nil',
  })
}
export function nvgEndFrame(ctx: NVGContextWrapper): void {
  checkSdkReturn(Raw.nvgEndFrame(ctx.native), 'nvgEndFrame .emmylua/NanoVG.d.lua:74 #1', {
    kind: 'nil',
  })
}
export function nvgGlobalCompositeOperation(ctx: NVGContextWrapper, op: number): void {
  checkSdkReturn(
    Raw.nvgGlobalCompositeOperation(ctx.native, op),
    'nvgGlobalCompositeOperation .emmylua/NanoVG.d.lua:80 #1',
    { kind: 'nil' },
  )
}
export function nvgGlobalCompositeBlendFunc(
  ctx: NVGContextWrapper,
  sfactor: number,
  dfactor: number,
): void {
  checkSdkReturn(
    Raw.nvgGlobalCompositeBlendFunc(ctx.native, sfactor, dfactor),
    'nvgGlobalCompositeBlendFunc .emmylua/NanoVG.d.lua:87 #1',
    { kind: 'nil' },
  )
}
export function nvgGlobalCompositeBlendFuncSeparate(
  ctx: NVGContextWrapper,
  srcRGB: number,
  dstRGB: number,
  srcAlpha: number,
  dstAlpha: number,
): void {
  checkSdkReturn(
    Raw.nvgGlobalCompositeBlendFuncSeparate(ctx.native, srcRGB, dstRGB, srcAlpha, dstAlpha),
    'nvgGlobalCompositeBlendFuncSeparate .emmylua/NanoVG.d.lua:96 #1',
    { kind: 'nil' },
  )
}
export function nvgSave(ctx: NVGContextWrapper): void {
  checkSdkReturn(Raw.nvgSave(ctx.native), 'nvgSave .emmylua/NanoVG.d.lua:101 #1', { kind: 'nil' })
}
export function nvgRestore(ctx: NVGContextWrapper): void {
  checkSdkReturn(Raw.nvgRestore(ctx.native), 'nvgRestore .emmylua/NanoVG.d.lua:106 #1', {
    kind: 'nil',
  })
}
export function nvgReset(ctx: NVGContextWrapper): void {
  checkSdkReturn(Raw.nvgReset(ctx.native), 'nvgReset .emmylua/NanoVG.d.lua:111 #1', { kind: 'nil' })
}
export function nvgShapeAntiAlias(ctx: NVGContextWrapper, enabled: number): void {
  checkSdkReturn(
    Raw.nvgShapeAntiAlias(ctx.native, enabled),
    'nvgShapeAntiAlias .emmylua/NanoVG.d.lua:117 #1',
    { kind: 'nil' },
  )
}
export function nvgFillThinDedup(ctx: NVGContextWrapper, enabled: number): void {
  checkSdkReturn(
    Raw.nvgFillThinDedup(ctx.native, enabled),
    'nvgFillThinDedup .emmylua/NanoVG.d.lua:122 #1',
    { kind: 'nil' },
  )
}
export function nvgStrokeColor(ctx: NVGContextWrapper, color: NVGcolor): void {
  checkSdkReturn(
    Raw.nvgStrokeColor(ctx.native, color.native),
    'nvgStrokeColor .emmylua/NanoVG.d.lua:128 #1',
    { kind: 'nil' },
  )
}
export function nvgStrokePaint(ctx: NVGContextWrapper, paint: NVGpaint): void {
  checkSdkReturn(
    Raw.nvgStrokePaint(ctx.native, paint.native),
    'nvgStrokePaint .emmylua/NanoVG.d.lua:134 #1',
    { kind: 'nil' },
  )
}
export function nvgFillColor(ctx: NVGContextWrapper, color: NVGcolor): void {
  checkSdkReturn(
    Raw.nvgFillColor(ctx.native, color.native),
    'nvgFillColor .emmylua/NanoVG.d.lua:140 #1',
    { kind: 'nil' },
  )
}
export function nvgFillPaint(ctx: NVGContextWrapper, paint: NVGpaint): void {
  checkSdkReturn(
    Raw.nvgFillPaint(ctx.native, paint.native),
    'nvgFillPaint .emmylua/NanoVG.d.lua:146 #1',
    { kind: 'nil' },
  )
}
export function nvgMiterLimit(ctx: NVGContextWrapper, limit: number): void {
  checkSdkReturn(
    Raw.nvgMiterLimit(ctx.native, limit),
    'nvgMiterLimit .emmylua/NanoVG.d.lua:152 #1',
    { kind: 'nil' },
  )
}
export function nvgStrokeWidth(ctx: NVGContextWrapper, size: number): void {
  checkSdkReturn(
    Raw.nvgStrokeWidth(ctx.native, size),
    'nvgStrokeWidth .emmylua/NanoVG.d.lua:158 #1',
    { kind: 'nil' },
  )
}
export function nvgLineCap(ctx: NVGContextWrapper, cap: number): void {
  checkSdkReturn(Raw.nvgLineCap(ctx.native, cap), 'nvgLineCap .emmylua/NanoVG.d.lua:164 #1', {
    kind: 'nil',
  })
}
export function nvgLineJoin(ctx: NVGContextWrapper, join: number): void {
  checkSdkReturn(Raw.nvgLineJoin(ctx.native, join), 'nvgLineJoin .emmylua/NanoVG.d.lua:170 #1', {
    kind: 'nil',
  })
}
export function nvgGlobalAlpha(ctx: NVGContextWrapper, alpha: number): void {
  checkSdkReturn(
    Raw.nvgGlobalAlpha(ctx.native, alpha),
    'nvgGlobalAlpha .emmylua/NanoVG.d.lua:176 #1',
    { kind: 'nil' },
  )
}
export function nvgResetTransform(ctx: NVGContextWrapper): void {
  checkSdkReturn(
    Raw.nvgResetTransform(ctx.native),
    'nvgResetTransform .emmylua/NanoVG.d.lua:181 #1',
    { kind: 'nil' },
  )
}
export function nvgTransform(
  ctx: NVGContextWrapper,
  a: number,
  b: number,
  c: number,
  d: number,
  e: number,
  f: number,
): void {
  checkSdkReturn(
    Raw.nvgTransform(ctx.native, a, b, c, d, e, f),
    'nvgTransform .emmylua/NanoVG.d.lua:192 #1',
    { kind: 'nil' },
  )
}
export function nvgTranslate(ctx: NVGContextWrapper, x: number, y: number): void {
  checkSdkReturn(Raw.nvgTranslate(ctx.native, x, y), 'nvgTranslate .emmylua/NanoVG.d.lua:199 #1', {
    kind: 'nil',
  })
}
export function nvgRotate(ctx: NVGContextWrapper, angle: number): void {
  checkSdkReturn(Raw.nvgRotate(ctx.native, angle), 'nvgRotate .emmylua/NanoVG.d.lua:205 #1', {
    kind: 'nil',
  })
}
export function nvgSkewX(ctx: NVGContextWrapper, angle: number): void {
  checkSdkReturn(Raw.nvgSkewX(ctx.native, angle), 'nvgSkewX .emmylua/NanoVG.d.lua:211 #1', {
    kind: 'nil',
  })
}
export function nvgSkewY(ctx: NVGContextWrapper, angle: number): void {
  checkSdkReturn(Raw.nvgSkewY(ctx.native, angle), 'nvgSkewY .emmylua/NanoVG.d.lua:217 #1', {
    kind: 'nil',
  })
}
export function nvgScale(ctx: NVGContextWrapper, x: number, y: number): void {
  checkSdkReturn(Raw.nvgScale(ctx.native, x, y), 'nvgScale .emmylua/NanoVG.d.lua:224 #1', {
    kind: 'nil',
  })
}
export function nvgCurrentTransform(ctx: NVGContextWrapper, xform: Record<number, number>): void {
  checkSdkReturn(
    Raw.nvgCurrentTransform(ctx.native, xform),
    'nvgCurrentTransform .emmylua/NanoVG.d.lua:230 #1',
    { kind: 'nil' },
  )
}
export function nvgTransformIdentity(dst: Record<number, number>): void {
  checkSdkReturn(
    Raw.nvgTransformIdentity(dst),
    'nvgTransformIdentity .emmylua/NanoVG.d.lua:235 #1',
    { kind: 'nil' },
  )
}
export function nvgTransformTranslate(dst: Record<number, number>, tx: number, ty: number): void {
  checkSdkReturn(
    Raw.nvgTransformTranslate(dst, tx, ty),
    'nvgTransformTranslate .emmylua/NanoVG.d.lua:242 #1',
    { kind: 'nil' },
  )
}
export function nvgTransformScale(dst: Record<number, number>, sx: number, sy: number): void {
  checkSdkReturn(
    Raw.nvgTransformScale(dst, sx, sy),
    'nvgTransformScale .emmylua/NanoVG.d.lua:249 #1',
    { kind: 'nil' },
  )
}
export function nvgTransformRotate(dst: Record<number, number>, a: number): void {
  checkSdkReturn(
    Raw.nvgTransformRotate(dst, a),
    'nvgTransformRotate .emmylua/NanoVG.d.lua:255 #1',
    { kind: 'nil' },
  )
}
export function nvgTransformSkewX(dst: Record<number, number>, a: number): void {
  checkSdkReturn(Raw.nvgTransformSkewX(dst, a), 'nvgTransformSkewX .emmylua/NanoVG.d.lua:261 #1', {
    kind: 'nil',
  })
}
export function nvgTransformSkewY(dst: Record<number, number>, a: number): void {
  checkSdkReturn(Raw.nvgTransformSkewY(dst, a), 'nvgTransformSkewY .emmylua/NanoVG.d.lua:267 #1', {
    kind: 'nil',
  })
}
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
export function nvgDeleteImage(ctx: NVGContextWrapper, image: number): void {
  checkSdkReturn(
    Raw.nvgDeleteImage(ctx.native, image),
    'nvgDeleteImage .emmylua/NanoVG.d.lua:298 #1',
    { kind: 'nil' },
  )
}
export function nvgCreateVideo(ctx: NVGContextWrapper, texture: Texture2D): number {
  return checkSdkReturn(
    Raw.nvgCreateVideo(ctx.native, texture.native),
    'nvgCreateVideo .emmylua/NanoVG.d.lua:305 #1',
    { kind: 'integer' },
  )
}
export function nvgDeleteVideo(ctx: NVGContextWrapper, image: number): void {
  checkSdkReturn(
    Raw.nvgDeleteVideo(ctx.native, image),
    'nvgDeleteVideo .emmylua/NanoVG.d.lua:311 #1',
    { kind: 'nil' },
  )
}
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
export function nvgScissor(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  checkSdkReturn(
    Raw.nvgScissor(ctx.native, x, y, w, h),
    'nvgScissor .emmylua/NanoVG.d.lua:392 #1',
    { kind: 'nil' },
  )
}
export function nvgIntersectScissor(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  checkSdkReturn(
    Raw.nvgIntersectScissor(ctx.native, x, y, w, h),
    'nvgIntersectScissor .emmylua/NanoVG.d.lua:401 #1',
    { kind: 'nil' },
  )
}
export function nvgResetScissor(ctx: NVGContextWrapper): void {
  checkSdkReturn(Raw.nvgResetScissor(ctx.native), 'nvgResetScissor .emmylua/NanoVG.d.lua:406 #1', {
    kind: 'nil',
  })
}
export function nvgBeginPath(ctx: NVGContextWrapper): void {
  checkSdkReturn(Raw.nvgBeginPath(ctx.native), 'nvgBeginPath .emmylua/NanoVG.d.lua:411 #1', {
    kind: 'nil',
  })
}
export function nvgMoveTo(ctx: NVGContextWrapper, x: number, y: number): void {
  checkSdkReturn(Raw.nvgMoveTo(ctx.native, x, y), 'nvgMoveTo .emmylua/NanoVG.d.lua:418 #1', {
    kind: 'nil',
  })
}
export function nvgLineTo(ctx: NVGContextWrapper, x: number, y: number): void {
  checkSdkReturn(Raw.nvgLineTo(ctx.native, x, y), 'nvgLineTo .emmylua/NanoVG.d.lua:425 #1', {
    kind: 'nil',
  })
}
export function nvgBezierTo(
  ctx: NVGContextWrapper,
  c1x: number,
  c1y: number,
  c2x: number,
  c2y: number,
  x: number,
  y: number,
): void {
  checkSdkReturn(
    Raw.nvgBezierTo(ctx.native, c1x, c1y, c2x, c2y, x, y),
    'nvgBezierTo .emmylua/NanoVG.d.lua:436 #1',
    { kind: 'nil' },
  )
}
export function nvgQuadTo(
  ctx: NVGContextWrapper,
  cx: number,
  cy: number,
  x: number,
  y: number,
): void {
  checkSdkReturn(
    Raw.nvgQuadTo(ctx.native, cx, cy, x, y),
    'nvgQuadTo .emmylua/NanoVG.d.lua:445 #1',
    { kind: 'nil' },
  )
}
export function nvgArcTo(
  ctx: NVGContextWrapper,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  radius: number,
): void {
  checkSdkReturn(
    Raw.nvgArcTo(ctx.native, x1, y1, x2, y2, radius),
    'nvgArcTo .emmylua/NanoVG.d.lua:455 #1',
    { kind: 'nil' },
  )
}
export function nvgClosePath(ctx: NVGContextWrapper): void {
  checkSdkReturn(Raw.nvgClosePath(ctx.native), 'nvgClosePath .emmylua/NanoVG.d.lua:460 #1', {
    kind: 'nil',
  })
}
export function nvgPathWinding(ctx: NVGContextWrapper, dir: number): void {
  checkSdkReturn(
    Raw.nvgPathWinding(ctx.native, dir),
    'nvgPathWinding .emmylua/NanoVG.d.lua:466 #1',
    { kind: 'nil' },
  )
}
export function nvgArc(
  ctx: NVGContextWrapper,
  cx: number,
  cy: number,
  r: number,
  a0: number,
  a1: number,
  dir: number,
): void {
  checkSdkReturn(
    Raw.nvgArc(ctx.native, cx, cy, r, a0, a1, dir),
    'nvgArc .emmylua/NanoVG.d.lua:477 #1',
    { kind: 'nil' },
  )
}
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
  checkSdkReturn(
    Raw.nvgEllipseArc(ctx.native, cx, cy, rx, ry, rotation, a0, a1, dir),
    'nvgEllipseArc .emmylua/NanoVG.d.lua:490 #1',
    { kind: 'nil' },
  )
}
export function nvgRect(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number): void {
  checkSdkReturn(Raw.nvgRect(ctx.native, x, y, w, h), 'nvgRect .emmylua/NanoVG.d.lua:499 #1', {
    kind: 'nil',
  })
}
export function nvgRoundedRect(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  checkSdkReturn(
    Raw.nvgRoundedRect(ctx.native, x, y, w, h, r),
    'nvgRoundedRect .emmylua/NanoVG.d.lua:509 #1',
    { kind: 'nil' },
  )
}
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
  checkSdkReturn(
    Raw.nvgRoundedRectVarying(
      ctx.native,
      x,
      y,
      w,
      h,
      radTopLeft,
      radTopRight,
      radBottomRight,
      radBottomLeft,
    ),
    'nvgRoundedRectVarying .emmylua/NanoVG.d.lua:522 #1',
    { kind: 'nil' },
  )
}
export function nvgEllipse(
  ctx: NVGContextWrapper,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
): void {
  checkSdkReturn(
    Raw.nvgEllipse(ctx.native, cx, cy, rx, ry),
    'nvgEllipse .emmylua/NanoVG.d.lua:531 #1',
    { kind: 'nil' },
  )
}
export function nvgCircle(ctx: NVGContextWrapper, cx: number, cy: number, r: number): void {
  checkSdkReturn(Raw.nvgCircle(ctx.native, cx, cy, r), 'nvgCircle .emmylua/NanoVG.d.lua:539 #1', {
    kind: 'nil',
  })
}
export function nvgFill(ctx: NVGContextWrapper): void {
  checkSdkReturn(Raw.nvgFill(ctx.native), 'nvgFill .emmylua/NanoVG.d.lua:544 #1', { kind: 'nil' })
}
export function nvgStroke(ctx: NVGContextWrapper): void {
  checkSdkReturn(Raw.nvgStroke(ctx.native), 'nvgStroke .emmylua/NanoVG.d.lua:549 #1', {
    kind: 'nil',
  })
}
export function nvgCreateFont(ctx: NVGContextWrapper, name: string, filename: string): number {
  return checkSdkReturn(
    Raw.nvgCreateFont(ctx.native, name, filename),
    'nvgCreateFont .emmylua/NanoVG.d.lua:556 #1',
    { kind: 'integer' },
  )
}
export function nvgDeleteFont(ctx: NVGContextWrapper, font: number): number {
  return checkSdkReturn(
    Raw.nvgDeleteFont(ctx.native, font),
    'nvgDeleteFont .emmylua/NanoVG.d.lua:562 #1',
    { kind: 'integer' },
  )
}
export function nvgFindFont(ctx: NVGContextWrapper, name: string): number {
  return checkSdkReturn(
    Raw.nvgFindFont(ctx.native, name),
    'nvgFindFont .emmylua/NanoVG.d.lua:568 #1',
    { kind: 'integer' },
  )
}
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
export function nvgFontSize(ctx: NVGContextWrapper, size: number): void {
  checkSdkReturn(Raw.nvgFontSize(ctx.native, size), 'nvgFontSize .emmylua/NanoVG.d.lua:588 #1', {
    kind: 'nil',
  })
}
export function nvgGetFontSize(ctx: NVGContextWrapper): number {
  return checkSdkReturn(
    Raw.nvgGetFontSize(ctx.native),
    'nvgGetFontSize .emmylua/NanoVG.d.lua:593 #1',
    { kind: 'number' },
  )
}
export function nvgFontBlur(ctx: NVGContextWrapper, blur: number): void {
  checkSdkReturn(Raw.nvgFontBlur(ctx.native, blur), 'nvgFontBlur .emmylua/NanoVG.d.lua:599 #1', {
    kind: 'nil',
  })
}
export function nvgTextLetterSpacing(ctx: NVGContextWrapper, spacing: number): void {
  checkSdkReturn(
    Raw.nvgTextLetterSpacing(ctx.native, spacing),
    'nvgTextLetterSpacing .emmylua/NanoVG.d.lua:605 #1',
    { kind: 'nil' },
  )
}
export function nvgTextLineHeight(ctx: NVGContextWrapper, lineHeight: number): void {
  checkSdkReturn(
    Raw.nvgTextLineHeight(ctx.native, lineHeight),
    'nvgTextLineHeight .emmylua/NanoVG.d.lua:611 #1',
    { kind: 'nil' },
  )
}
export function nvgTextAlign(ctx: NVGContextWrapper, align: number): void {
  checkSdkReturn(Raw.nvgTextAlign(ctx.native, align), 'nvgTextAlign .emmylua/NanoVG.d.lua:617 #1', {
    kind: 'nil',
  })
}
export function nvgFontFaceId(ctx: NVGContextWrapper, font: number): void {
  checkSdkReturn(
    Raw.nvgFontFaceId(ctx.native, font),
    'nvgFontFaceId .emmylua/NanoVG.d.lua:623 #1',
    { kind: 'nil' },
  )
}
export function nvgFontFace(ctx: NVGContextWrapper, font: string): void {
  checkSdkReturn(Raw.nvgFontFace(ctx.native, font), 'nvgFontFace .emmylua/NanoVG.d.lua:629 #1', {
    kind: 'nil',
  })
}
export function nvgForceAutoHint(ctx: NVGContextWrapper, enabled: number): void {
  checkSdkReturn(
    Raw.nvgForceAutoHint(ctx.native, enabled),
    'nvgForceAutoHint .emmylua/NanoVG.d.lua:636 #1',
    { kind: 'nil' },
  )
}
export function nvgGetForceAutoHint(ctx: NVGContextWrapper): number {
  return checkSdkReturn(
    Raw.nvgGetForceAutoHint(ctx.native),
    'nvgGetForceAutoHint .emmylua/NanoVG.d.lua:641 #1',
    { kind: 'integer' },
  )
}
export function nvgFontSizeMethod(ctx: NVGContextWrapper, method: number): void {
  checkSdkReturn(
    Raw.nvgFontSizeMethod(ctx.native, method),
    'nvgFontSizeMethod .emmylua/NanoVG.d.lua:649 #1',
    { kind: 'nil' },
  )
}
export function nvgGetFontSizeMethod(ctx: NVGContextWrapper): number {
  return checkSdkReturn(
    Raw.nvgGetFontSizeMethod(ctx.native),
    'nvgGetFontSizeMethod .emmylua/NanoVG.d.lua:654 #1',
    { kind: 'integer' },
  )
}
export function nvgTextScaleMode(ctx: NVGContextWrapper, mode: number): void {
  checkSdkReturn(
    Raw.nvgTextScaleMode(ctx.native, mode),
    'nvgTextScaleMode .emmylua/NanoVG.d.lua:663 #1',
    { kind: 'nil' },
  )
}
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
export function nvgTextBox(
  ctx: NVGContextWrapper,
  x: number,
  y: number,
  breakRowWidth: number,
  stringValue: string,
  ...options: [end_?: string]
): void {
  checkSdkReturn(
    Raw.nvgTextBox(ctx.native, x, y, breakRowWidth, stringValue, ...options),
    'nvgTextBox .emmylua/NanoVG.d.lua:682 #1',
    { kind: 'nil' },
  )
}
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
export function GetNanoVGContext(): NVGContextWrapper {
  return NVGContextWrapperInstance.wrap(
    checkSdkReturn(Raw.GetNanoVGContext(), 'GetNanoVGContext .emmylua/NanoVG.manual.d.lua:17 #1', {
      kind: 'NVGContextWrapper',
      classes: ['NVGContextWrapper'],
    }),
  )
}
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
export function YGConfigGetDefault(): YGConfigRef {
  return YGConfigRefInstance.wrap(
    checkSdkReturn(Raw.YGConfigGetDefault(), 'YGConfigGetDefault .emmylua/YogaLayout.d.lua:7 #1', {
      kind: 'YGConfigRef',
      classes: ['YGConfigRef'],
    }),
  )
}
export function YGConfigSetPointScaleFactor(config: YGConfigRef, pixelsInPoint: number): void {
  checkSdkReturn(
    Raw.YGConfigSetPointScaleFactor(config.native, pixelsInPoint),
    'YGConfigSetPointScaleFactor .emmylua/YogaLayout.d.lua:15 #1',
    { kind: 'nil' },
  )
}
export function YGConfigGetPointScaleFactor(config: YGConfigRef): number {
  return checkSdkReturn(
    Raw.YGConfigGetPointScaleFactor(config.native),
    'YGConfigGetPointScaleFactor .emmylua/YogaLayout.d.lua:20 #1',
    { kind: 'number' },
  )
}
export function YGNodeNew(): YGNodeRef {
  return YGNodeRefInstance.wrap(
    checkSdkReturn(Raw.YGNodeNew(), 'YGNodeNew .emmylua/YogaLayout.d.lua:24 #1', {
      kind: 'YGNodeRef',
      classes: ['YGNodeRef'],
    }),
  )
}
export function YGNodeFreeRecursive(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeFreeRecursive(node.native),
    'YGNodeFreeRecursive .emmylua/YogaLayout.d.lua:29 #1',
    { kind: 'nil' },
  )
}
export function YGNodeFree(node: YGNodeRef): void {
  checkSdkReturn(Raw.YGNodeFree(node.native), 'YGNodeFree .emmylua/YogaLayout.d.lua:34 #1', {
    kind: 'nil',
  })
}
export function YGNodeReset(node: YGNodeRef): void {
  checkSdkReturn(Raw.YGNodeReset(node.native), 'YGNodeReset .emmylua/YogaLayout.d.lua:39 #1', {
    kind: 'nil',
  })
}
export function YGNodeInsertChild(node: YGNodeRef, child: YGNodeRef, index: number): void {
  checkSdkReturn(
    Raw.YGNodeInsertChild(node.native, child.native, index),
    'YGNodeInsertChild .emmylua/YogaLayout.d.lua:46 #1',
    { kind: 'nil' },
  )
}
export function YGNodeRemoveChild(node: YGNodeRef, child: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeRemoveChild(node.native, child.native),
    'YGNodeRemoveChild .emmylua/YogaLayout.d.lua:52 #1',
    { kind: 'nil' },
  )
}
export function YGNodeRemoveAllChildren(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeRemoveAllChildren(node.native),
    'YGNodeRemoveAllChildren .emmylua/YogaLayout.d.lua:57 #1',
    { kind: 'nil' },
  )
}
export function YGNodeGetChild(node: YGNodeRef, index: number): YGNodeRef {
  return YGNodeRefInstance.wrap(
    checkSdkReturn(
      Raw.YGNodeGetChild(node.native, index),
      'YGNodeGetChild .emmylua/YogaLayout.d.lua:63 #1',
      { kind: 'YGNodeRef', classes: ['YGNodeRef'] },
    ),
  )
}
export function YGNodeGetChildCount(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeGetChildCount(node.native),
    'YGNodeGetChildCount .emmylua/YogaLayout.d.lua:68 #1',
    { kind: 'integer' },
  )
}
export function YGNodeGetParent(node: YGNodeRef): YGNodeRef {
  return YGNodeRefInstance.wrap(
    checkSdkReturn(
      Raw.YGNodeGetParent(node.native),
      'YGNodeGetParent .emmylua/YogaLayout.d.lua:73 #1',
      { kind: 'YGNodeRef', classes: ['YGNodeRef'] },
    ),
  )
}
export function YGNodeCalculateLayout(
  node: YGNodeRef,
  availableWidth: number,
  availableHeight: number,
  ...options: [direction?: number]
): void {
  checkSdkReturn(
    Raw.YGNodeCalculateLayout(node.native, availableWidth, availableHeight, ...options),
    'YGNodeCalculateLayout .emmylua/YogaLayout.d.lua:81 #1',
    { kind: 'nil' },
  )
}
export function YGNodeMarkDirty(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeMarkDirty(node.native),
    'YGNodeMarkDirty .emmylua/YogaLayout.d.lua:86 #1',
    { kind: 'nil' },
  )
}
export function YGNodeIsDirty(node: YGNodeRef): boolean {
  return checkSdkReturn(
    Raw.YGNodeIsDirty(node.native),
    'YGNodeIsDirty .emmylua/YogaLayout.d.lua:91 #1',
    { kind: 'boolean' },
  )
}
export function YGNodeLayoutGetLeft(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetLeft(node.native),
    'YGNodeLayoutGetLeft .emmylua/YogaLayout.d.lua:96 #1',
    { kind: 'number' },
  )
}
export function YGNodeLayoutGetTop(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetTop(node.native),
    'YGNodeLayoutGetTop .emmylua/YogaLayout.d.lua:101 #1',
    { kind: 'number' },
  )
}
export function YGNodeLayoutGetRight(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetRight(node.native),
    'YGNodeLayoutGetRight .emmylua/YogaLayout.d.lua:106 #1',
    { kind: 'number' },
  )
}
export function YGNodeLayoutGetBottom(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetBottom(node.native),
    'YGNodeLayoutGetBottom .emmylua/YogaLayout.d.lua:111 #1',
    { kind: 'number' },
  )
}
export function YGNodeLayoutGetWidth(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetWidth(node.native),
    'YGNodeLayoutGetWidth .emmylua/YogaLayout.d.lua:116 #1',
    { kind: 'number' },
  )
}
export function YGNodeLayoutGetHeight(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetHeight(node.native),
    'YGNodeLayoutGetHeight .emmylua/YogaLayout.d.lua:121 #1',
    { kind: 'number' },
  )
}
export function YGNodeLayoutGetMargin(node: YGNodeRef, edge: number): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetMargin(node.native, edge),
    'YGNodeLayoutGetMargin .emmylua/YogaLayout.d.lua:127 #1',
    { kind: 'number' },
  )
}
export function YGNodeLayoutGetPadding(node: YGNodeRef, edge: number): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetPadding(node.native, edge),
    'YGNodeLayoutGetPadding .emmylua/YogaLayout.d.lua:133 #1',
    { kind: 'number' },
  )
}
export function YGNodeLayoutGetBorder(node: YGNodeRef, edge: number): number {
  return checkSdkReturn(
    Raw.YGNodeLayoutGetBorder(node.native, edge),
    'YGNodeLayoutGetBorder .emmylua/YogaLayout.d.lua:139 #1',
    { kind: 'number' },
  )
}
export function YGNodeStyleSetDirection(node: YGNodeRef, direction: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetDirection(node.native, direction),
    'YGNodeStyleSetDirection .emmylua/YogaLayout.d.lua:145 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetFlexDirection(node: YGNodeRef, flexDirection: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetFlexDirection(node.native, flexDirection),
    'YGNodeStyleSetFlexDirection .emmylua/YogaLayout.d.lua:151 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetJustifyContent(node: YGNodeRef, justifyContent: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetJustifyContent(node.native, justifyContent),
    'YGNodeStyleSetJustifyContent .emmylua/YogaLayout.d.lua:157 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetAlignContent(node: YGNodeRef, alignContent: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetAlignContent(node.native, alignContent),
    'YGNodeStyleSetAlignContent .emmylua/YogaLayout.d.lua:163 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetAlignItems(node: YGNodeRef, alignItems: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetAlignItems(node.native, alignItems),
    'YGNodeStyleSetAlignItems .emmylua/YogaLayout.d.lua:169 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetAlignSelf(node: YGNodeRef, alignSelf: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetAlignSelf(node.native, alignSelf),
    'YGNodeStyleSetAlignSelf .emmylua/YogaLayout.d.lua:175 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetPositionType(node: YGNodeRef, positionType: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetPositionType(node.native, positionType),
    'YGNodeStyleSetPositionType .emmylua/YogaLayout.d.lua:181 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetFlexWrap(node: YGNodeRef, flexWrap: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetFlexWrap(node.native, flexWrap),
    'YGNodeStyleSetFlexWrap .emmylua/YogaLayout.d.lua:187 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetOverflow(node: YGNodeRef, overflow: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetOverflow(node.native, overflow),
    'YGNodeStyleSetOverflow .emmylua/YogaLayout.d.lua:193 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetDisplay(node: YGNodeRef, display: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetDisplay(node.native, display),
    'YGNodeStyleSetDisplay .emmylua/YogaLayout.d.lua:199 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetFlex(node: YGNodeRef, flex: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetFlex(node.native, flex),
    'YGNodeStyleSetFlex .emmylua/YogaLayout.d.lua:205 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetFlexGrow(node: YGNodeRef, flexGrow: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetFlexGrow(node.native, flexGrow),
    'YGNodeStyleSetFlexGrow .emmylua/YogaLayout.d.lua:211 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetFlexShrink(node: YGNodeRef, flexShrink: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetFlexShrink(node.native, flexShrink),
    'YGNodeStyleSetFlexShrink .emmylua/YogaLayout.d.lua:217 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetFlexBasis(node: YGNodeRef, flexBasis: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetFlexBasis(node.native, flexBasis),
    'YGNodeStyleSetFlexBasis .emmylua/YogaLayout.d.lua:223 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetFlexBasisPercent(node: YGNodeRef, flexBasis: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetFlexBasisPercent(node.native, flexBasis),
    'YGNodeStyleSetFlexBasisPercent .emmylua/YogaLayout.d.lua:229 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetFlexBasisAuto(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetFlexBasisAuto(node.native),
    'YGNodeStyleSetFlexBasisAuto .emmylua/YogaLayout.d.lua:234 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetFlexBasisMaxContent(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetFlexBasisMaxContent(node.native),
    'YGNodeStyleSetFlexBasisMaxContent .emmylua/YogaLayout.d.lua:239 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetFlexBasisFitContent(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetFlexBasisFitContent(node.native),
    'YGNodeStyleSetFlexBasisFitContent .emmylua/YogaLayout.d.lua:244 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetFlexBasisStretch(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetFlexBasisStretch(node.native),
    'YGNodeStyleSetFlexBasisStretch .emmylua/YogaLayout.d.lua:249 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetPosition(node: YGNodeRef, edge: number, position: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetPosition(node.native, edge, position),
    'YGNodeStyleSetPosition .emmylua/YogaLayout.d.lua:256 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetPositionPercent(
  node: YGNodeRef,
  edge: number,
  position: number,
): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetPositionPercent(node.native, edge, position),
    'YGNodeStyleSetPositionPercent .emmylua/YogaLayout.d.lua:263 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMargin(node: YGNodeRef, edge: number, margin: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMargin(node.native, edge, margin),
    'YGNodeStyleSetMargin .emmylua/YogaLayout.d.lua:270 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMarginPercent(node: YGNodeRef, edge: number, margin: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMarginPercent(node.native, edge, margin),
    'YGNodeStyleSetMarginPercent .emmylua/YogaLayout.d.lua:277 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMarginAuto(node: YGNodeRef, edge: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMarginAuto(node.native, edge),
    'YGNodeStyleSetMarginAuto .emmylua/YogaLayout.d.lua:283 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetPadding(node: YGNodeRef, edge: number, padding: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetPadding(node.native, edge, padding),
    'YGNodeStyleSetPadding .emmylua/YogaLayout.d.lua:290 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetPaddingPercent(node: YGNodeRef, edge: number, padding: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetPaddingPercent(node.native, edge, padding),
    'YGNodeStyleSetPaddingPercent .emmylua/YogaLayout.d.lua:297 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetBorder(node: YGNodeRef, edge: number, border: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetBorder(node.native, edge, border),
    'YGNodeStyleSetBorder .emmylua/YogaLayout.d.lua:304 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetWidth(node: YGNodeRef, width: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetWidth(node.native, width),
    'YGNodeStyleSetWidth .emmylua/YogaLayout.d.lua:310 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetWidthPercent(node: YGNodeRef, width: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetWidthPercent(node.native, width),
    'YGNodeStyleSetWidthPercent .emmylua/YogaLayout.d.lua:316 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetWidthAuto(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetWidthAuto(node.native),
    'YGNodeStyleSetWidthAuto .emmylua/YogaLayout.d.lua:321 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetHeight(node: YGNodeRef, height: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetHeight(node.native, height),
    'YGNodeStyleSetHeight .emmylua/YogaLayout.d.lua:327 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetHeightPercent(node: YGNodeRef, height: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetHeightPercent(node.native, height),
    'YGNodeStyleSetHeightPercent .emmylua/YogaLayout.d.lua:333 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetHeightAuto(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetHeightAuto(node.native),
    'YGNodeStyleSetHeightAuto .emmylua/YogaLayout.d.lua:338 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMinWidth(node: YGNodeRef, minWidth: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMinWidth(node.native, minWidth),
    'YGNodeStyleSetMinWidth .emmylua/YogaLayout.d.lua:344 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMinWidthPercent(node: YGNodeRef, minWidth: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMinWidthPercent(node.native, minWidth),
    'YGNodeStyleSetMinWidthPercent .emmylua/YogaLayout.d.lua:350 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMinWidthMaxContent(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMinWidthMaxContent(node.native),
    'YGNodeStyleSetMinWidthMaxContent .emmylua/YogaLayout.d.lua:355 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMinWidthFitContent(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMinWidthFitContent(node.native),
    'YGNodeStyleSetMinWidthFitContent .emmylua/YogaLayout.d.lua:360 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMinWidthStretch(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMinWidthStretch(node.native),
    'YGNodeStyleSetMinWidthStretch .emmylua/YogaLayout.d.lua:365 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMinHeight(node: YGNodeRef, minHeight: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMinHeight(node.native, minHeight),
    'YGNodeStyleSetMinHeight .emmylua/YogaLayout.d.lua:371 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMinHeightPercent(node: YGNodeRef, minHeight: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMinHeightPercent(node.native, minHeight),
    'YGNodeStyleSetMinHeightPercent .emmylua/YogaLayout.d.lua:377 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMinHeightMaxContent(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMinHeightMaxContent(node.native),
    'YGNodeStyleSetMinHeightMaxContent .emmylua/YogaLayout.d.lua:382 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMinHeightFitContent(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMinHeightFitContent(node.native),
    'YGNodeStyleSetMinHeightFitContent .emmylua/YogaLayout.d.lua:387 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMinHeightStretch(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMinHeightStretch(node.native),
    'YGNodeStyleSetMinHeightStretch .emmylua/YogaLayout.d.lua:392 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMaxWidth(node: YGNodeRef, maxWidth: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMaxWidth(node.native, maxWidth),
    'YGNodeStyleSetMaxWidth .emmylua/YogaLayout.d.lua:398 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMaxWidthPercent(node: YGNodeRef, maxWidth: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMaxWidthPercent(node.native, maxWidth),
    'YGNodeStyleSetMaxWidthPercent .emmylua/YogaLayout.d.lua:404 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMaxWidthMaxContent(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMaxWidthMaxContent(node.native),
    'YGNodeStyleSetMaxWidthMaxContent .emmylua/YogaLayout.d.lua:409 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMaxWidthFitContent(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMaxWidthFitContent(node.native),
    'YGNodeStyleSetMaxWidthFitContent .emmylua/YogaLayout.d.lua:414 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMaxWidthStretch(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMaxWidthStretch(node.native),
    'YGNodeStyleSetMaxWidthStretch .emmylua/YogaLayout.d.lua:419 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMaxHeight(node: YGNodeRef, maxHeight: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMaxHeight(node.native, maxHeight),
    'YGNodeStyleSetMaxHeight .emmylua/YogaLayout.d.lua:425 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMaxHeightPercent(node: YGNodeRef, maxHeight: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMaxHeightPercent(node.native, maxHeight),
    'YGNodeStyleSetMaxHeightPercent .emmylua/YogaLayout.d.lua:431 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMaxHeightMaxContent(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMaxHeightMaxContent(node.native),
    'YGNodeStyleSetMaxHeightMaxContent .emmylua/YogaLayout.d.lua:436 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMaxHeightFitContent(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMaxHeightFitContent(node.native),
    'YGNodeStyleSetMaxHeightFitContent .emmylua/YogaLayout.d.lua:441 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetMaxHeightStretch(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetMaxHeightStretch(node.native),
    'YGNodeStyleSetMaxHeightStretch .emmylua/YogaLayout.d.lua:446 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetAspectRatio(node: YGNodeRef, aspectRatio: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetAspectRatio(node.native, aspectRatio),
    'YGNodeStyleSetAspectRatio .emmylua/YogaLayout.d.lua:452 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetGap(node: YGNodeRef, gutter: number, gapLength: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetGap(node.native, gutter, gapLength),
    'YGNodeStyleSetGap .emmylua/YogaLayout.d.lua:459 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleSetGapPercent(node: YGNodeRef, gutter: number, gapLength: number): void {
  checkSdkReturn(
    Raw.YGNodeStyleSetGapPercent(node.native, gutter, gapLength),
    'YGNodeStyleSetGapPercent .emmylua/YogaLayout.d.lua:466 #1',
    { kind: 'nil' },
  )
}
export function YGNodeStyleGetFlexDirection(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetFlexDirection(node.native),
    'YGNodeStyleGetFlexDirection .emmylua/YogaLayout.d.lua:471 #1',
    { kind: 'integer' },
  )
}
export function YGNodeStyleGetJustifyContent(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetJustifyContent(node.native),
    'YGNodeStyleGetJustifyContent .emmylua/YogaLayout.d.lua:476 #1',
    { kind: 'integer' },
  )
}
export function YGNodeStyleGetAlignItems(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetAlignItems(node.native),
    'YGNodeStyleGetAlignItems .emmylua/YogaLayout.d.lua:481 #1',
    { kind: 'integer' },
  )
}
export function YGNodeStyleGetAlignSelf(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetAlignSelf(node.native),
    'YGNodeStyleGetAlignSelf .emmylua/YogaLayout.d.lua:486 #1',
    { kind: 'integer' },
  )
}
export function YGNodeStyleGetPositionType(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetPositionType(node.native),
    'YGNodeStyleGetPositionType .emmylua/YogaLayout.d.lua:491 #1',
    { kind: 'integer' },
  )
}
export function YGNodeStyleGetFlexWrap(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetFlexWrap(node.native),
    'YGNodeStyleGetFlexWrap .emmylua/YogaLayout.d.lua:496 #1',
    { kind: 'integer' },
  )
}
export function YGNodeStyleGetFlexGrow(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetFlexGrow(node.native),
    'YGNodeStyleGetFlexGrow .emmylua/YogaLayout.d.lua:501 #1',
    { kind: 'number' },
  )
}
export function YGNodeStyleGetFlexShrink(node: YGNodeRef): number {
  return checkSdkReturn(
    Raw.YGNodeStyleGetFlexShrink(node.native),
    'YGNodeStyleGetFlexShrink .emmylua/YogaLayout.d.lua:506 #1',
    { kind: 'number' },
  )
}
export function YGNodeStyleGetFlexBasis(node: YGNodeRef): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetFlexBasis(node.native),
    'YGNodeStyleGetFlexBasis .emmylua/YogaLayout.d.lua:511 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
export function YGNodeStyleGetWidth(node: YGNodeRef): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetWidth(node.native),
    'YGNodeStyleGetWidth .emmylua/YogaLayout.d.lua:516 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
export function YGNodeStyleGetHeight(node: YGNodeRef): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetHeight(node.native),
    'YGNodeStyleGetHeight .emmylua/YogaLayout.d.lua:521 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
export function YGNodeStyleGetMinWidth(node: YGNodeRef): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetMinWidth(node.native),
    'YGNodeStyleGetMinWidth .emmylua/YogaLayout.d.lua:526 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
export function YGNodeStyleGetMinHeight(node: YGNodeRef): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetMinHeight(node.native),
    'YGNodeStyleGetMinHeight .emmylua/YogaLayout.d.lua:531 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
export function YGNodeStyleGetMaxWidth(node: YGNodeRef): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetMaxWidth(node.native),
    'YGNodeStyleGetMaxWidth .emmylua/YogaLayout.d.lua:536 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
export function YGNodeStyleGetMaxHeight(node: YGNodeRef): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetMaxHeight(node.native),
    'YGNodeStyleGetMaxHeight .emmylua/YogaLayout.d.lua:541 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
export function YGNodeStyleGetPosition(node: YGNodeRef, edge: number): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetPosition(node.native, edge),
    'YGNodeStyleGetPosition .emmylua/YogaLayout.d.lua:547 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
export function YGNodeStyleGetMargin(node: YGNodeRef, edge: number): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetMargin(node.native, edge),
    'YGNodeStyleGetMargin .emmylua/YogaLayout.d.lua:553 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
export function YGNodeStyleGetPadding(node: YGNodeRef, edge: number): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetPadding(node.native, edge),
    'YGNodeStyleGetPadding .emmylua/YogaLayout.d.lua:559 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
export function YGNodeStyleGetGap(node: YGNodeRef, gutter: number): YogaValue {
  return checkSdkReturn(
    Raw.YGNodeStyleGetGap(node.native, gutter),
    'YGNodeStyleGetGap .emmylua/YogaLayout.d.lua:565 #1',
    { kind: 'table', fields: { value: { kind: 'number' }, unit: { kind: 'integer' } } },
  )
}
export function YGNodeSetBaselineValue(node: YGNodeRef, baseline: number): void {
  checkSdkReturn(
    Raw.YGNodeSetBaselineValue(node.native, baseline),
    'YGNodeSetBaselineValue .emmylua/YogaLayout.d.lua:581 #1',
    { kind: 'nil' },
  )
}
export function YGNodeClearBaselineValue(node: YGNodeRef): void {
  checkSdkReturn(
    Raw.YGNodeClearBaselineValue(node.native),
    'YGNodeClearBaselineValue .emmylua/YogaLayout.d.lua:586 #1',
    { kind: 'nil' },
  )
}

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
export function nvgSvgRender(ctx: NVGContextWrapper, svg: SvgInstance): boolean {
  return checkSdkReturn(
    Raw.nvgSvgRender(ctx.native, svg.native),
    'nvgSvgRender .emmylua/Svg.d.lua:542 #1',
    { kind: 'boolean' },
  )
}

export function nvgSpineCreate(ctx: NVGContextWrapperInstance): ApiRendering.SpineInstanceInstance {
  return ApiRendering.SpineInstanceInstance.wrap(
    checkSdkReturn(Raw.nvgSpineCreate(ctx.native), 'nvgSpineCreate .emmylua/Spine.d.lua:341 #1', {
      kind: 'SpineInstance',
      classes: ['SpineInstance'],
    }),
  )
}

export function nvgSpineRender(
  ctx: NVGContextWrapperInstance,
  instance: ApiRendering.SpineInstanceInstance,
): void {
  checkSdkReturn(
    Raw.nvgSpineRender(ctx.native, instance.native),
    'nvgSpineRender .emmylua/Spine.d.lua:348 #1',
    { kind: 'nil' },
  )
}

export function nvgGetRenderStats(ctx: NVGContextWrapperInstance): number {
  return checkSdkReturn(
    Raw.nvgGetRenderStats(ctx.native),
    'nvgGetRenderStats .emmylua/Spine.d.lua:353 #1',
    { kind: 'integer' },
  )
}

/**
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
