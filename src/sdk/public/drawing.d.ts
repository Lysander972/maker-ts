import * as ApiRendering from './rendering.js';
import { Option } from 'static-oop-for-aot';
import { type Texture2D, type SvgInstance } from './resources.js';
/**
 * NanoVG context wrapper (manages BGFX integration)
 * Inherits from Object so it can be used with SubscribeToEvent
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NVGContextWrapperInstance {
    private constructor();
}
/**
 * NanoVG context wrapper (manages BGFX integration)
 * Inherits from Object so it can be used with SubscribeToEvent
 */
export type NVGContextWrapper = NVGContextWrapperInstance;
/**
 * NanoVG 使用的红、绿、蓝和透明度颜色分量。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NVGcolorInstance {
    private constructor();
    /** Red component (0.0-1.0) */
    get r(): number;
    /** Green component (0.0-1.0) */
    get g(): number;
    /** Blue component (0.0-1.0) */
    get b(): number;
    /** Alpha component (0.0-1.0) */
    get a(): number;
}
/** NanoVG 使用的红、绿、蓝和透明度颜色分量。 */
export type NVGcolor = NVGcolorInstance;
/**
 * NanoVG 图案或渐变的变换、范围与内外颜色。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NVGpaintInstance {
    private constructor();
    /** Transform matrix (6 floats) */
    get xform(): ReadonlyArray<number>;
    /** Extent (2 floats: width, height) */
    get extent(): ReadonlyArray<number>;
    /** Radius */
    get radius(): number;
    /** Feather */
    get feather(): number;
    /** Inner color (for image pattern: tints the image via multiply in shader) */
    get innerColor(): NVGcolor;
    /** Outer color */
    get outerColor(): NVGcolor;
    /** Image handle */
    get image(): number;
}
/** NanoVG 图案或渐变的变换、范围与内外颜色。 */
export type NVGpaint = NVGpaintInstance;
/**
 * Yoga layout node reference
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class YGNodeRefInstance {
    private constructor();
}
/** Yoga layout node reference */
export type YGNodeRef = YGNodeRefInstance;
/**
 * Yoga configuration reference
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class YGConfigRefInstance {
    private constructor();
}
/** Yoga configuration reference */
export type YGConfigRef = YGConfigRefInstance;
/**
 * 布局尺寸及其对应的 Yoga 单位。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export interface YogaValue {
    /** 当前值。 */
    readonly value: number;
    /** The YogaValue unit. */
    readonly unit: number;
}
/**
 * Create NanoVG context (automatically manages BGFX ViewId).
 * @param edgeAntiAlias - Enable edge anti-aliasing (0=off, 1=on)
 * @returns NanoVG context
 */
export declare function nvgCreate(edgeAntiAlias: number): NVGContextWrapper;
/**
 * 释放 NanoVG 上下文。释放后的句柄失效，重复释放只会记录警告。
 * @param ctx - NanoVG context
 */
export declare function nvgDelete(ctx: NVGContextWrapper): void;
/**
 * Set NanoVG bloom enable.
 * @param wrapper - Wrapped context
 * @param enable - Whether bloom is enabled
 */
export declare function nvgSetBloomEnabled(wrapper: NVGContextWrapper, enable: boolean): void;
/**
 * Set NanoVG color space.
 * @param wrapper - Wrapped context
 * @param colorSpace - Color space to use
 */
export declare function nvgSetColorSpace(wrapper: NVGContextWrapper, colorSpace: number): void;
/**
 * Set NanoVG context render to texture.
 * @param ctx - Wrapped context
 * @param renderTarget - Render texture; pass None explicitly to clear it
 */
export declare function nvgSetRenderTarget(ctx: NVGContextWrapper, renderTarget: Texture2D): void;
/**
 * Set NanoVG render order (priority).
 * Lower values render first (at bottom), higher values render last (on top).
 * @param ctx - Wrapped context
 * @param renderOrder - Render priority value
 */
export declare function nvgSetRenderOrder(ctx: NVGContextWrapper, renderOrder: number): void;
/**
 * Begin drawing a new frame (automatically sets ViewId from Graphics subsystem).
 * @param ctx - NanoVG context
 * @param windowWidth - Window width in pixels
 * @param windowHeight - Window height in pixels
 * @param options - devicePixelRatio — Device pixel ratio; defaults to 1
 */
export declare function nvgBeginFrame(ctx: NVGContextWrapper, windowWidth: number, windowHeight: number, ...options: [devicePixelRatio?: number]): void;
/**
 * Cancel drawing the current frame.
 * @param ctx - NanoVG context
 */
export declare function nvgCancelFrame(ctx: NVGContextWrapper): void;
/**
 * End drawing flushing remaining render state.
 * @param ctx - NanoVG context
 */
export declare function nvgEndFrame(ctx: NVGContextWrapper): void;
/** Set the composite operation. */
export declare function nvgGlobalCompositeOperation(ctx: NVGContextWrapper, op: number): void;
/** Set the composite operation with custom pixel arithmetic. */
export declare function nvgGlobalCompositeBlendFunc(ctx: NVGContextWrapper, sfactor: number, dfactor: number): void;
/** Set the composite operation with custom pixel arithmetic for RGB and alpha separately. */
export declare function nvgGlobalCompositeBlendFuncSeparate(ctx: NVGContextWrapper, srcRGB: number, dstRGB: number, srcAlpha: number, dstAlpha: number): void;
/** Push and save the current render state into a state stack. */
export declare function nvgSave(ctx: NVGContextWrapper): void;
/** Pop and restore current render state. */
export declare function nvgRestore(ctx: NVGContextWrapper): void;
/** Reset current render state to default values. */
export declare function nvgReset(ctx: NVGContextWrapper): void;
/** Set whether to draw antialias for stroke and fill. */
export declare function nvgShapeAntiAlias(ctx: NVGContextWrapper, enabled: number): void;
/** Nvg fill thin dedup using ctx, enabled. */
export declare function nvgFillThinDedup(ctx: NVGContextWrapper, enabled: number): void;
/** Set current stroke style to a solid color. */
export declare function nvgStrokeColor(ctx: NVGContextWrapper, color: NVGcolor): void;
/** Set current stroke style to a paint. */
export declare function nvgStrokePaint(ctx: NVGContextWrapper, paint: NVGpaint): void;
/** Set current fill style to a solid color. */
export declare function nvgFillColor(ctx: NVGContextWrapper, color: NVGcolor): void;
/** Set current fill style to a paint. */
export declare function nvgFillPaint(ctx: NVGContextWrapper, paint: NVGpaint): void;
/** Set the miter limit of the stroke style. */
export declare function nvgMiterLimit(ctx: NVGContextWrapper, limit: number): void;
/** Set the stroke width of the stroke style. */
export declare function nvgStrokeWidth(ctx: NVGContextWrapper, size: number): void;
/** Set how the end of the line (cap) is drawn. */
export declare function nvgLineCap(ctx: NVGContextWrapper, cap: number): void;
/** Set how sharp path corners are drawn. */
export declare function nvgLineJoin(ctx: NVGContextWrapper, join: number): void;
/** Set the transparency applied to all rendered shapes. */
export declare function nvgGlobalAlpha(ctx: NVGContextWrapper, alpha: number): void;
/** Reset current transform to identity matrix. */
export declare function nvgResetTransform(ctx: NVGContextWrapper): void;
/** Premultiply current coordinate system by specified matrix. */
export declare function nvgTransform(ctx: NVGContextWrapper, a: number, b: number, c: number, d: number, e: number, f: number): void;
/** Translate current coordinate system. */
export declare function nvgTranslate(ctx: NVGContextWrapper, x: number, y: number): void;
/** Rotate current coordinate system (angle in radians). */
export declare function nvgRotate(ctx: NVGContextWrapper, angle: number): void;
/** Skew the current coordinate system along X axis (angle in radians). */
export declare function nvgSkewX(ctx: NVGContextWrapper, angle: number): void;
/** Skew the current coordinate system along Y axis (angle in radians). */
export declare function nvgSkewY(ctx: NVGContextWrapper, angle: number): void;
/** Scale the current coordinate system. */
export declare function nvgScale(ctx: NVGContextWrapper, x: number, y: number): void;
/** Store the top part (a-f) of the current transformation matrix. */
export declare function nvgCurrentTransform(ctx: NVGContextWrapper, xform: Record<number, number>): void;
/** Set the transform to identity matrix. */
export declare function nvgTransformIdentity(dst: Record<number, number>): void;
/** Set the transform to translation matrix. */
export declare function nvgTransformTranslate(dst: Record<number, number>, tx: number, ty: number): void;
/** Set the transform to scale matrix. */
export declare function nvgTransformScale(dst: Record<number, number>, sx: number, sy: number): void;
/** Set the transform to rotate matrix (angle in radians). */
export declare function nvgTransformRotate(dst: Record<number, number>, a: number): void;
/** Set the transform to skew-x matrix (angle in radians). */
export declare function nvgTransformSkewX(dst: Record<number, number>, a: number): void;
/** Set the transform to skew-y matrix (angle in radians). */
export declare function nvgTransformSkewY(dst: Record<number, number>, a: number): void;
/**
 * Creates image by loading it from disk.
 * Supports all formats including GPU compressed textures (DDS, KTX, PVR, ETC, ASTC).
 * @param ctx - NanoVG context
 * @param path - File path to the image
 * @param options - imageFlags — Defaults to 0 (no flags). Image flags (combination of NVGimageFlags: NVG_IMAGE_GENERATE_MIPMAPS, NVG_IMAGE_REPEATX, NVG_IMAGE_REPEATY, NVG_IMAGE_FLIPY, NVG_IMAGE_PREMULTIPLIED, NVG_IMAGE_NEAREST)
 * @returns Image handle, or -1 on failure
 */
export declare function nvgCreateImage(ctx: NVGContextWrapper, path: string, ...options: [imageFlags?: number]): number;
/**
 * Returns the dimensions of a created image.
 * @param ctx - NanoVG context
 * @param image - Image handle
 * @returns w、h
 */
export declare function nvgImageSize(ctx: NVGContextWrapper, image: number): [width: number, height: number];
/**
 * Deletes created image.
 * @param image - Image handle to delete
 */
export declare function nvgDeleteImage(ctx: NVGContextWrapper, image: number): void;
/**
 * Creates image from a Texture2D for video playback or render-target sampling.
 * Render targets are normalized to NanoVG image orientation internally.
 * @param ctx - NanoVG context
 * @param texture - Texture2D pointer to wrap as a NanoVG image
 * @returns Image handle, or 0 on failure/unsupported platform
 */
export declare function nvgCreateVideo(ctx: NVGContextWrapper, texture: Texture2D): number;
/**
 * Delete a video image created by nvgCreateVideo.
 * @param ctx - NanoVG context
 * @param image - Image handle to delete
 */
export declare function nvgDeleteVideo(ctx: NVGContextWrapper, image: number): void;
/** Create and return a linear gradient. */
export declare function nvgLinearGradient(ctx: NVGContextWrapper, sx: number, sy: number, ex: number, ey: number, icol: NVGcolor, ocol: NVGcolor): NVGpaint;
/** Create and return a box gradient. */
export declare function nvgBoxGradient(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number, r: number, f: number, icol: NVGcolor, ocol: NVGcolor): NVGpaint;
/** Create and return a box gradient with Gaussian (erf) falloff, matching CSS box-shadow / outer glow. */
export declare function nvgBoxGradientGaussian(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number, r: number, f: number, icol: NVGcolor, ocol: NVGcolor): NVGpaint;
/** Create and return a radial gradient. */
export declare function nvgRadialGradient(ctx: NVGContextWrapper, cx: number, cy: number, inr: number, outr: number, icol: NVGcolor, ocol: NVGcolor): NVGpaint;
/** Create and return an image pattern. */
export declare function nvgImagePattern(ctx: NVGContextWrapper, ox: number, oy: number, ex: number, ey: number, angle: number, image: number, alpha: number): NVGpaint;
/** Create and return a tinted image pattern. The color tints the image (multiplied in shader). */
export declare function nvgImagePatternTinted(ctx: NVGContextWrapper, ox: number, oy: number, ex: number, ey: number, angle: number, image: number, color: NVGcolor): NVGpaint;
/** Set the current scissor rectangle. */
export declare function nvgScissor(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number): void;
/** Intersect current scissor rectangle with the specified rectangle. */
export declare function nvgIntersectScissor(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number): void;
/** Reset and disable scissoring. */
export declare function nvgResetScissor(ctx: NVGContextWrapper): void;
/** Clear the current path and sub-paths. */
export declare function nvgBeginPath(ctx: NVGContextWrapper): void;
/** Start new sub-path with specified point as first point. */
export declare function nvgMoveTo(ctx: NVGContextWrapper, x: number, y: number): void;
/** Add line segment from the last point in the path to the specified point. */
export declare function nvgLineTo(ctx: NVGContextWrapper, x: number, y: number): void;
/** Add cubic bezier segment from last point in the path. */
export declare function nvgBezierTo(ctx: NVGContextWrapper, c1x: number, c1y: number, c2x: number, c2y: number, x: number, y: number): void;
/** Add quadratic bezier segment from last point in the path. */
export declare function nvgQuadTo(ctx: NVGContextWrapper, cx: number, cy: number, x: number, y: number): void;
/** Add an arc segment at the corner defined by the last path point. */
export declare function nvgArcTo(ctx: NVGContextWrapper, x1: number, y1: number, x2: number, y2: number, radius: number): void;
/** Close current sub-path with a line segment. */
export declare function nvgClosePath(ctx: NVGContextWrapper): void;
/** Set the current sub-path winding. */
export declare function nvgPathWinding(ctx: NVGContextWrapper, dir: number): void;
/** Create new circle arc shaped sub-path. */
export declare function nvgArc(ctx: NVGContextWrapper, cx: number, cy: number, r: number, a0: number, a1: number, dir: number): void;
/** Create new ellipse arc shaped sub-path. */
export declare function nvgEllipseArc(ctx: NVGContextWrapper, cx: number, cy: number, rx: number, ry: number, rotation: number, a0: number, a1: number, dir: number): void;
/** Create new rectangle shaped sub-path. */
export declare function nvgRect(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number): void;
/** Create new rounded rectangle shaped sub-path. */
export declare function nvgRoundedRect(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number, r: number): void;
/** Create new rounded rectangle shaped sub-path with varying radii for each corner. */
export declare function nvgRoundedRectVarying(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number, radTopLeft: number, radTopRight: number, radBottomRight: number, radBottomLeft: number): void;
/** Create new ellipse shaped sub-path. */
export declare function nvgEllipse(ctx: NVGContextWrapper, cx: number, cy: number, rx: number, ry: number): void;
/** Create new circle shaped sub-path. */
export declare function nvgCircle(ctx: NVGContextWrapper, cx: number, cy: number, r: number): void;
/** Fill the current path with current fill style. */
export declare function nvgFill(ctx: NVGContextWrapper): void;
/** Stroke the current path with current stroke style. */
export declare function nvgStroke(ctx: NVGContextWrapper): void;
/**
 * Create font by loading it from the disk. Returns handle to the font.
 * @param name - Name used to identify the font
 * @param filename - Resource path of the font file
 */
export declare function nvgCreateFont(ctx: NVGContextWrapper, name: string, filename: string): number;
/**
 * Delete a loaded font by handle. Returns 1 when deleted, or 0 for an invalid handle.
 * @param font - Font handle to delete
 */
export declare function nvgDeleteFont(ctx: NVGContextWrapper, font: number): number;
/** Find a loaded font of specified name. Returns handle to it, or -1 if not found. */
export declare function nvgFindFont(ctx: NVGContextWrapper, name: string): number;
/** Add a fallback font by handle. */
export declare function nvgAddFallbackFontId(ctx: NVGContextWrapper, baseFont: number, fallbackFont: number): number;
/** Add a fallback font by name. */
export declare function nvgAddFallbackFont(ctx: NVGContextWrapper, baseFont: string, fallbackFont: string): number;
/** Set the font size of current text style. */
export declare function nvgFontSize(ctx: NVGContextWrapper, size: number): void;
/** Get the font size of current text style. */
export declare function nvgGetFontSize(ctx: NVGContextWrapper): number;
/** Set the blur of current text style. */
export declare function nvgFontBlur(ctx: NVGContextWrapper, blur: number): void;
/** Set the letter spacing of current text style. */
export declare function nvgTextLetterSpacing(ctx: NVGContextWrapper, spacing: number): void;
/** Set the proportional line height of current text style. */
export declare function nvgTextLineHeight(ctx: NVGContextWrapper, lineHeight: number): void;
/** Set the text align of current text style. */
export declare function nvgTextAlign(ctx: NVGContextWrapper, align: number): void;
/** Set the font face based on specified id of current text style. */
export declare function nvgFontFaceId(ctx: NVGContextWrapper, font: number): void;
/** Set the font face based on specified name of current text style. */
export declare function nvgFontFace(ctx: NVGContextWrapper, font: string): void;
/**
 * Set whether to use FreeType's auto-hinter (FT_LOAD_FORCE_AUTOHINT).
 * Default is disabled (0), which uses the font's built-in hints.
 */
export declare function nvgForceAutoHint(ctx: NVGContextWrapper, enabled: number): void;
/** Get whether FreeType's auto-hinter is enabled. */
export declare function nvgGetForceAutoHint(ctx: NVGContextWrapper): number;
/**
 * Set the font size method for FreeType.
 * NVG_SIZE_PIXEL (0): Use FT_Set_Pixel_Sizes (default).
 * NVG_SIZE_CHAR (1): Use FT_Set_Char_Size with 96 DPI.
 */
export declare function nvgFontSizeMethod(ctx: NVGContextWrapper, method: number): void;
/** Get the current font size method. */
export declare function nvgGetFontSizeMethod(ctx: NVGContextWrapper): number;
/**
 * Set the text scale mode. Controls how font size is computed when a widget has a transform.
 * NVG_TEXT_SCALE_FULL (0, default): fontSize includes xform scale - sharp but may jitter during animations.
 * NVG_TEXT_SCALE_DPR_ONLY (1): fontSize uses only DPR - smooth animations, slightly blurry when scaled.
 * This state is saved/restored with nvgSave/nvgRestore.
 */
export declare function nvgTextScaleMode(ctx: NVGContextWrapper, mode: number): void;
/** Draw text string at specified location. Returns horizontal advance. */
export declare function nvgText(ctx: NVGContextWrapper, x: number, y: number, stringValue: string, ...options: [end_?: string]): number;
/** Draw multi-line text string at specified location wrapped at the specified width. */
export declare function nvgTextBox(ctx: NVGContextWrapper, x: number, y: number, breakRowWidth: number, stringValue: string, ...options: [end_?: string]): void;
/**
 * Returns the vertical metrics based on the current text style.
 * @returns ascender、descender、lineHeight
 */
export declare function nvgTextMetrics(ctx: NVGContextWrapper): [ascender: number, descender: number, lineHeight: number];
/** Get or create the global NanoVG context (lazy singleton, AI-friendly alias for nvgCreate). */
export declare function GetNanoVGContext(): NVGContextWrapper;
/**
 * Create color from RGB values (0-255). Alpha will be set to 255.
 * @param r - unsigned char
 * @param g - unsigned char
 * @param b - unsigned char
 */
export declare function nvgRGB(r: number, g: number, b: number): NVGcolor;
/** Create color from RGB float values (0.0-1.0). Alpha will be set to 1.0. */
export declare function nvgRGBf(r: number, g: number, b: number): NVGcolor;
/**
 * Create color from RGBA values (0-255).
 * @param r - unsigned char
 * @param g - unsigned char
 * @param b - unsigned char
 * @param a - unsigned char
 */
export declare function nvgRGBA(r: number, g: number, b: number, a: number): NVGcolor;
/** Create color from RGBA float values (0.0-1.0). */
export declare function nvgRGBAf(r: number, g: number, b: number, a: number): NVGcolor;
/** Linearly interpolate from color c0 to c1. */
export declare function nvgLerpRGBA(c0: NVGcolor, c1: NVGcolor, u: number): NVGcolor;
/**
 * Set transparency of a color (0-255).
 * @param a - unsigned char
 */
export declare function nvgTransRGBA(c0: NVGcolor, a: number): NVGcolor;
/** Set transparency of a color (0.0-1.0). */
export declare function nvgTransRGBAf(c0: NVGcolor, a: number): NVGcolor;
/** Create color from HSL (0.0-1.0). Alpha will be set to 255. */
export declare function nvgHSL(h: number, s: number, l: number): NVGcolor;
/**
 * Create color from HSLA. HSL in range [0.0-1.0], alpha in range [0-255].
 * @param a - unsigned char
 */
export declare function nvgHSLA(h: number, s: number, l: number, a: number): NVGcolor;
/** Get the default Yoga configuration. */
export declare function YGConfigGetDefault(): YGConfigRef;
/**
 * Set the point scale factor for layout rounding.
 * This controls the density of the grid used for layout rounding.
 * Set to scale factor (e.g. 2.0 for 2x displays) to ensure pixel-perfect alignment.
 */
export declare function YGConfigSetPointScaleFactor(config: YGConfigRef, pixelsInPoint: number): void;
/** Get the current point scale factor. */
export declare function YGConfigGetPointScaleFactor(config: YGConfigRef): number;
/** Create a new Yoga layout node. */
export declare function YGNodeNew(): YGNodeRef;
/** Free a Yoga node and all its children recursively. */
export declare function YGNodeFreeRecursive(node: YGNodeRef): void;
/** Free a single Yoga node (does not free children). */
export declare function YGNodeFree(node: YGNodeRef): void;
/** Reset node to default state. */
export declare function YGNodeReset(node: YGNodeRef): void;
/** Insert a child node at the given index. */
export declare function YGNodeInsertChild(node: YGNodeRef, child: YGNodeRef, index: number): void;
/** Remove a child node. */
export declare function YGNodeRemoveChild(node: YGNodeRef, child: YGNodeRef): void;
/** Remove all children from a node. */
export declare function YGNodeRemoveAllChildren(node: YGNodeRef): void;
/** Get child node at index. */
export declare function YGNodeGetChild(node: YGNodeRef, index: number): YGNodeRef;
/** Get the number of children. */
export declare function YGNodeGetChildCount(node: YGNodeRef): number;
/** Get the parent of a node. */
export declare function YGNodeGetParent(node: YGNodeRef): YGNodeRef;
/** Calculate layout for the tree rooted at node. */
export declare function YGNodeCalculateLayout(node: YGNodeRef, availableWidth: number, availableHeight: number, ...options: [direction?: number]): void;
/** Mark the node as dirty (needs recalculation). */
export declare function YGNodeMarkDirty(node: YGNodeRef): void;
/** Check if node is dirty. */
export declare function YGNodeIsDirty(node: YGNodeRef): boolean;
/** Get computed left position. */
export declare function YGNodeLayoutGetLeft(node: YGNodeRef): number;
/** Get computed top position. */
export declare function YGNodeLayoutGetTop(node: YGNodeRef): number;
/** Get computed right position. */
export declare function YGNodeLayoutGetRight(node: YGNodeRef): number;
/** Get computed bottom position. */
export declare function YGNodeLayoutGetBottom(node: YGNodeRef): number;
/** Get computed width. */
export declare function YGNodeLayoutGetWidth(node: YGNodeRef): number;
/** Get computed height. */
export declare function YGNodeLayoutGetHeight(node: YGNodeRef): number;
/** Get computed margin for an edge. */
export declare function YGNodeLayoutGetMargin(node: YGNodeRef, edge: number): number;
/** Get computed padding for an edge. */
export declare function YGNodeLayoutGetPadding(node: YGNodeRef, edge: number): number;
/** Get computed border for an edge. */
export declare function YGNodeLayoutGetBorder(node: YGNodeRef, edge: number): number;
/** Set the direction. */
export declare function YGNodeStyleSetDirection(node: YGNodeRef, direction: number): void;
/** Set the flex direction. */
export declare function YGNodeStyleSetFlexDirection(node: YGNodeRef, flexDirection: number): void;
/** Set justify content. */
export declare function YGNodeStyleSetJustifyContent(node: YGNodeRef, justifyContent: number): void;
/** Set align content. */
export declare function YGNodeStyleSetAlignContent(node: YGNodeRef, alignContent: number): void;
/** Set align items. */
export declare function YGNodeStyleSetAlignItems(node: YGNodeRef, alignItems: number): void;
/** Set align self. */
export declare function YGNodeStyleSetAlignSelf(node: YGNodeRef, alignSelf: number): void;
/** Set position type. */
export declare function YGNodeStyleSetPositionType(node: YGNodeRef, positionType: number): void;
/** Set flex wrap. */
export declare function YGNodeStyleSetFlexWrap(node: YGNodeRef, flexWrap: number): void;
/** Set overflow. */
export declare function YGNodeStyleSetOverflow(node: YGNodeRef, overflow: number): void;
/** Set display. */
export declare function YGNodeStyleSetDisplay(node: YGNodeRef, display: number): void;
/** Set flex value. */
export declare function YGNodeStyleSetFlex(node: YGNodeRef, flex: number): void;
/** Set flex grow. */
export declare function YGNodeStyleSetFlexGrow(node: YGNodeRef, flexGrow: number): void;
/** Set flex shrink. */
export declare function YGNodeStyleSetFlexShrink(node: YGNodeRef, flexShrink: number): void;
/** Set flex basis (point value). */
export declare function YGNodeStyleSetFlexBasis(node: YGNodeRef, flexBasis: number): void;
/** Set flex basis (percent value). */
export declare function YGNodeStyleSetFlexBasisPercent(node: YGNodeRef, flexBasis: number): void;
/** Set flex basis to auto. */
export declare function YGNodeStyleSetFlexBasisAuto(node: YGNodeRef): void;
/** Set flex basis to max-content. */
export declare function YGNodeStyleSetFlexBasisMaxContent(node: YGNodeRef): void;
/** Set flex basis to fit-content. */
export declare function YGNodeStyleSetFlexBasisFitContent(node: YGNodeRef): void;
/** Set flex basis to stretch. */
export declare function YGNodeStyleSetFlexBasisStretch(node: YGNodeRef): void;
/** Set position (point value). */
export declare function YGNodeStyleSetPosition(node: YGNodeRef, edge: number, position: number): void;
/** Set position (percent value). */
export declare function YGNodeStyleSetPositionPercent(node: YGNodeRef, edge: number, position: number): void;
/** Set margin (point value). */
export declare function YGNodeStyleSetMargin(node: YGNodeRef, edge: number, margin: number): void;
/** Set margin (percent value). */
export declare function YGNodeStyleSetMarginPercent(node: YGNodeRef, edge: number, margin: number): void;
/** Set margin to auto. */
export declare function YGNodeStyleSetMarginAuto(node: YGNodeRef, edge: number): void;
/** Set padding (point value). */
export declare function YGNodeStyleSetPadding(node: YGNodeRef, edge: number, padding: number): void;
/** Set padding (percent value). */
export declare function YGNodeStyleSetPaddingPercent(node: YGNodeRef, edge: number, padding: number): void;
/** Set border width. */
export declare function YGNodeStyleSetBorder(node: YGNodeRef, edge: number, border: number): void;
/** Set width (point value). */
export declare function YGNodeStyleSetWidth(node: YGNodeRef, width: number): void;
/** Set width (percent value). */
export declare function YGNodeStyleSetWidthPercent(node: YGNodeRef, width: number): void;
/** Set width to auto. */
export declare function YGNodeStyleSetWidthAuto(node: YGNodeRef): void;
/** Set height (point value). */
export declare function YGNodeStyleSetHeight(node: YGNodeRef, height: number): void;
/** Set height (percent value). */
export declare function YGNodeStyleSetHeightPercent(node: YGNodeRef, height: number): void;
/** Set height to auto. */
export declare function YGNodeStyleSetHeightAuto(node: YGNodeRef): void;
/** Set min width. */
export declare function YGNodeStyleSetMinWidth(node: YGNodeRef, minWidth: number): void;
/** Set min width (percent). */
export declare function YGNodeStyleSetMinWidthPercent(node: YGNodeRef, minWidth: number): void;
/** Set min width to max-content. */
export declare function YGNodeStyleSetMinWidthMaxContent(node: YGNodeRef): void;
/** Set min width to fit-content. */
export declare function YGNodeStyleSetMinWidthFitContent(node: YGNodeRef): void;
/** Set min width to stretch. */
export declare function YGNodeStyleSetMinWidthStretch(node: YGNodeRef): void;
/** Set min height. */
export declare function YGNodeStyleSetMinHeight(node: YGNodeRef, minHeight: number): void;
/** Set min height (percent). */
export declare function YGNodeStyleSetMinHeightPercent(node: YGNodeRef, minHeight: number): void;
/** Set min height to max-content. */
export declare function YGNodeStyleSetMinHeightMaxContent(node: YGNodeRef): void;
/** Set min height to fit-content. */
export declare function YGNodeStyleSetMinHeightFitContent(node: YGNodeRef): void;
/** Set min height to stretch. */
export declare function YGNodeStyleSetMinHeightStretch(node: YGNodeRef): void;
/** Set max width. */
export declare function YGNodeStyleSetMaxWidth(node: YGNodeRef, maxWidth: number): void;
/** Set max width (percent). */
export declare function YGNodeStyleSetMaxWidthPercent(node: YGNodeRef, maxWidth: number): void;
/** Set max width to max-content. */
export declare function YGNodeStyleSetMaxWidthMaxContent(node: YGNodeRef): void;
/** Set max width to fit-content. */
export declare function YGNodeStyleSetMaxWidthFitContent(node: YGNodeRef): void;
/** Set max width to stretch. */
export declare function YGNodeStyleSetMaxWidthStretch(node: YGNodeRef): void;
/** Set max height. */
export declare function YGNodeStyleSetMaxHeight(node: YGNodeRef, maxHeight: number): void;
/** Set max height (percent). */
export declare function YGNodeStyleSetMaxHeightPercent(node: YGNodeRef, maxHeight: number): void;
/** Set max height to max-content. */
export declare function YGNodeStyleSetMaxHeightMaxContent(node: YGNodeRef): void;
/** Set max height to fit-content. */
export declare function YGNodeStyleSetMaxHeightFitContent(node: YGNodeRef): void;
/** Set max height to stretch. */
export declare function YGNodeStyleSetMaxHeightStretch(node: YGNodeRef): void;
/** Set aspect ratio. */
export declare function YGNodeStyleSetAspectRatio(node: YGNodeRef, aspectRatio: number): void;
/** Set gap (point value). */
export declare function YGNodeStyleSetGap(node: YGNodeRef, gutter: number, gapLength: number): void;
/** Set gap (percent value). */
export declare function YGNodeStyleSetGapPercent(node: YGNodeRef, gutter: number, gapLength: number): void;
/** Get flex direction. */
export declare function YGNodeStyleGetFlexDirection(node: YGNodeRef): number;
/** Get justify content. */
export declare function YGNodeStyleGetJustifyContent(node: YGNodeRef): number;
/** Get align items. */
export declare function YGNodeStyleGetAlignItems(node: YGNodeRef): number;
/** Get align self. */
export declare function YGNodeStyleGetAlignSelf(node: YGNodeRef): number;
/** Get position type. */
export declare function YGNodeStyleGetPositionType(node: YGNodeRef): number;
/** Get flex wrap. */
export declare function YGNodeStyleGetFlexWrap(node: YGNodeRef): number;
/** Get flex grow. */
export declare function YGNodeStyleGetFlexGrow(node: YGNodeRef): number;
/** Get flex shrink. */
export declare function YGNodeStyleGetFlexShrink(node: YGNodeRef): number;
/** Get flex basis (returns table {value, unit}). */
export declare function YGNodeStyleGetFlexBasis(node: YGNodeRef): YogaValue;
/** Get width (returns table {value, unit}). */
export declare function YGNodeStyleGetWidth(node: YGNodeRef): YogaValue;
/** Get height (returns table {value, unit}). */
export declare function YGNodeStyleGetHeight(node: YGNodeRef): YogaValue;
/** Get min width (returns table {value, unit}). */
export declare function YGNodeStyleGetMinWidth(node: YGNodeRef): YogaValue;
/** Get min height (returns table {value, unit}). */
export declare function YGNodeStyleGetMinHeight(node: YGNodeRef): YogaValue;
/** Get max width (returns table {value, unit}). */
export declare function YGNodeStyleGetMaxWidth(node: YGNodeRef): YogaValue;
/** Get max height (returns table {value, unit}). */
export declare function YGNodeStyleGetMaxHeight(node: YGNodeRef): YogaValue;
/** Get position (returns table {value, unit}). */
export declare function YGNodeStyleGetPosition(node: YGNodeRef, edge: number): YogaValue;
/** Get margin (returns table {value, unit}). */
export declare function YGNodeStyleGetMargin(node: YGNodeRef, edge: number): YogaValue;
/** Get padding (returns table {value, unit}). */
export declare function YGNodeStyleGetPadding(node: YGNodeRef, edge: number): YogaValue;
/** Get gap (returns table {value, unit}). */
export declare function YGNodeStyleGetGap(node: YGNodeRef, gutter: number): YogaValue;
/**
 * Set a fixed baseline value for a node.
 * Enables alignItems="baseline" alignment by telling Yoga the text baseline offset.
 * @param node - The Yoga node
 * @param baseline - The baseline offset from the top of the node (paddingTop + ascender)
 */
export declare function YGNodeSetBaselineValue(node: YGNodeRef, baseline: number): void;
/**
 * Clear the baseline value for a node (disables baseline alignment).
 * @param node - The Yoga node
 */
export declare function YGNodeClearBaselineValue(node: YGNodeRef): void;
/**
 * Measure text string. If bounds table is passed, it is reused (no allocation).
 * @param options - bounds — Optional reusable bounds table
 * @returns advance、bounds {xmin, ymin, xmax, ymax}
 */
export declare function nvgTextBounds(ctx: NVGContextWrapper, x: number, y: number, text: string, ...options: [bounds?: ReadonlyArray<number>]): [number, Option<ReadonlyArray<number>>];
/**
 * Measure multi-line text string. If bounds table is passed, it is reused (no allocation).
 * @param options - bounds — Optional reusable bounds table
 * @returns bounds {xmin, ymin, xmax, ymax}
 */
export declare function nvgTextBoxBounds(ctx: NVGContextWrapper, x: number, y: number, width: number, text: string, ...options: [bounds?: ReadonlyArray<number>]): ReadonlyArray<number>;
/**
 * Create an independent SVG instance, registering its resource type in the canvas's context if needed.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function nvgSvgCreate(ctx: NVGContextWrapper): SvgInstance;
/** Draw into an active NanoVG frame, preserving state but not an unfinished path. */
export declare function nvgSvgRender(ctx: NVGContextWrapper, svg: SvgInstance): boolean;
/**
 * Create a new SpineInstance.
 * @param ctx - NanoVG context (used only for context acquisition, not stored)
 * @returns SpineInstance object
 */
export declare function nvgSpineCreate(ctx: NVGContextWrapperInstance): ApiRendering.SpineInstanceInstance;
/**
 * Render a SpineInstance into the NanoVG command queue.
 * Must be called between nvgBeginFrame/nvgEndFrame.
 * @param ctx - NanoVG context
 * @param instance - SpineInstance to render
 */
export declare function nvgSpineRender(ctx: NVGContextWrapperInstance, instance: ApiRendering.SpineInstanceInstance): void;
/**
 * Get NanoVG render stats from last frame.
 * @returns drawCalls, vertexCount
 */
export declare function nvgGetRenderStats(ctx: NVGContextWrapperInstance): number;
/**
 * Measure text into using ctx, x, y, text, bounds.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function measureTextInto(ctx: NVGContextWrapper, x: number, y: number, text: string, bounds: number[]): [number, Option<ReadonlyArray<number>>];
/** Measure text box into using ctx, x, y, width, text, bounds. */
export declare function measureTextBoxInto(ctx: NVGContextWrapper, x: number, y: number, width: number, text: string, bounds: number[]): ReadonlyArray<number>;
