import { EngineObject, type Texture2D, SvgInstance } from './resources.js';
import * as ApiRendering from './rendering.js';
import { Option } from 'static-oop-for-aot';
/**
 * NanoVG context wrapper (manages BGFX integration)
 * Inherits from Object so it can be used with SubscribeToEvent
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NVGContextWrapper {
    private readonly __NVGContextWrapper;
    /** 通过父类读取同一引擎对象的继承成员。 */
    get base(): EngineObject;
    private constructor();
}
/**
 * NanoVG 使用的红、绿、蓝和透明度颜色分量。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NVGcolor {
    private readonly __NVGcolor;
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
/**
 * NanoVG 图案或渐变的变换、范围与内外颜色。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NVGpaint {
    private readonly __NVGpaint;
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
/**
 * Yoga layout node reference
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class YGNodeRef {
    private readonly __YGNodeRef;
    private constructor();
}
/**
 * Yoga configuration reference
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class YGConfigRef {
    private readonly __YGConfigRef;
    private constructor();
}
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
 * 创建和使用 NanoVG 绘图上下文，绘制路径、图像和文本。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class NanoVG {
    private constructor();
    /**
     * Create NanoVG context (automatically manages BGFX ViewId).
     * @param edgeAntiAlias - Enable edge anti-aliasing (0=off, 1=on)
     * @returns NanoVG context
     */
    static Create(edgeAntiAlias: number): NVGContextWrapper;
    /**
     * 释放 NanoVG 上下文。释放后的句柄失效，重复释放只会记录警告。
     * @param ctx - NanoVG context
     */
    static Delete(ctx: NVGContextWrapper): void;
    /**
     * Set NanoVG bloom enable.
     * @param wrapper - Wrapped context
     * @param enable - Whether bloom is enabled
     */
    static SetBloomEnabled(wrapper: NVGContextWrapper, enable: boolean): void;
    /**
     * Set NanoVG color space.
     * @param wrapper - Wrapped context
     * @param colorSpace - Color space to use
     */
    static SetColorSpace(wrapper: NVGContextWrapper, colorSpace: number): void;
    /**
     * Set NanoVG context render to texture.
     * @param ctx - Wrapped context
     * @param renderTarget - Render texture; pass None explicitly to clear it
     */
    static SetRenderTarget(ctx: NVGContextWrapper, renderTarget: Texture2D): void;
    /**
     * Set NanoVG render order (priority).
     * Lower values render first (at bottom), higher values render last (on top).
     * @param ctx - Wrapped context
     * @param renderOrder - Render priority value
     */
    static SetRenderOrder(ctx: NVGContextWrapper, renderOrder: number): void;
    /**
     * Begin drawing a new frame (automatically sets ViewId from Graphics subsystem).
     * @param ctx - NanoVG context
     * @param windowWidth - Window width in pixels
     * @param windowHeight - Window height in pixels
     * @param options - devicePixelRatio — Device pixel ratio; defaults to 1
     */
    static BeginFrame(ctx: NVGContextWrapper, windowWidth: number, windowHeight: number, ...options: [devicePixelRatio?: number]): void;
    /**
     * Cancel drawing the current frame.
     * @param ctx - NanoVG context
     */
    static CancelFrame(ctx: NVGContextWrapper): void;
    /**
     * End drawing flushing remaining render state.
     * @param ctx - NanoVG context
     */
    static EndFrame(ctx: NVGContextWrapper): void;
    /** Set the composite operation. */
    static GlobalCompositeOperation(ctx: NVGContextWrapper, op: number): void;
    /** Set the composite operation with custom pixel arithmetic. */
    static GlobalCompositeBlendFunc(ctx: NVGContextWrapper, sfactor: number, dfactor: number): void;
    /** Set the composite operation with custom pixel arithmetic for RGB and alpha separately. */
    static GlobalCompositeBlendFuncSeparate(ctx: NVGContextWrapper, srcRGB: number, dstRGB: number, srcAlpha: number, dstAlpha: number): void;
    /** Push and save the current render state into a state stack. */
    static Save(ctx: NVGContextWrapper): void;
    /** Pop and restore current render state. */
    static Restore(ctx: NVGContextWrapper): void;
    /** Reset current render state to default values. */
    static Reset(ctx: NVGContextWrapper): void;
    /** Set whether to draw antialias for stroke and fill. */
    static ShapeAntiAlias(ctx: NVGContextWrapper, enabled: number): void;
    /** Nvg fill thin dedup using ctx, enabled. */
    static FillThinDedup(ctx: NVGContextWrapper, enabled: number): void;
    /** Set current stroke style to a solid color. */
    static StrokeColor(ctx: NVGContextWrapper, color: NVGcolor): void;
    /** Set current stroke style to a paint. */
    static StrokePaint(ctx: NVGContextWrapper, paint: NVGpaint): void;
    /** Set current fill style to a solid color. */
    static FillColor(ctx: NVGContextWrapper, color: NVGcolor): void;
    /** Set current fill style to a paint. */
    static FillPaint(ctx: NVGContextWrapper, paint: NVGpaint): void;
    /** Set the miter limit of the stroke style. */
    static MiterLimit(ctx: NVGContextWrapper, limit: number): void;
    /** Set the stroke width of the stroke style. */
    static StrokeWidth(ctx: NVGContextWrapper, size: number): void;
    /** Set how the end of the line (cap) is drawn. */
    static LineCap(ctx: NVGContextWrapper, cap: number): void;
    /** Set how sharp path corners are drawn. */
    static LineJoin(ctx: NVGContextWrapper, join: number): void;
    /** Set the transparency applied to all rendered shapes. */
    static GlobalAlpha(ctx: NVGContextWrapper, alpha: number): void;
    /** Reset current transform to identity matrix. */
    static ResetTransform(ctx: NVGContextWrapper): void;
    /** Premultiply current coordinate system by specified matrix. */
    static Transform(ctx: NVGContextWrapper, a: number, b: number, c: number, d: number, e: number, f: number): void;
    /** Translate current coordinate system. */
    static Translate(ctx: NVGContextWrapper, x: number, y: number): void;
    /** Rotate current coordinate system (angle in radians). */
    static Rotate(ctx: NVGContextWrapper, angle: number): void;
    /** Skew the current coordinate system along X axis (angle in radians). */
    static SkewX(ctx: NVGContextWrapper, angle: number): void;
    /** Skew the current coordinate system along Y axis (angle in radians). */
    static SkewY(ctx: NVGContextWrapper, angle: number): void;
    /** Scale the current coordinate system. */
    static Scale(ctx: NVGContextWrapper, x: number, y: number): void;
    /** Store the top part (a-f) of the current transformation matrix. */
    static CurrentTransform(ctx: NVGContextWrapper, xform: Record<number, number>): void;
    /** Set the transform to identity matrix. */
    static TransformIdentity(dst: Record<number, number>): void;
    /** Set the transform to translation matrix. */
    static TransformTranslate(dst: Record<number, number>, tx: number, ty: number): void;
    /** Set the transform to scale matrix. */
    static TransformScale(dst: Record<number, number>, sx: number, sy: number): void;
    /** Set the transform to rotate matrix (angle in radians). */
    static TransformRotate(dst: Record<number, number>, a: number): void;
    /** Set the transform to skew-x matrix (angle in radians). */
    static TransformSkewX(dst: Record<number, number>, a: number): void;
    /** Set the transform to skew-y matrix (angle in radians). */
    static TransformSkewY(dst: Record<number, number>, a: number): void;
    /**
     * Creates image by loading it from disk.
     * Supports all formats including GPU compressed textures (DDS, KTX, PVR, ETC, ASTC).
     * @param ctx - NanoVG context
     * @param path - File path to the image
     * @param options - imageFlags — Defaults to 0 (no flags). Image flags (combination of NVGimageFlags: NVG_IMAGE_GENERATE_MIPMAPS, NVG_IMAGE_REPEATX, NVG_IMAGE_REPEATY, NVG_IMAGE_FLIPY, NVG_IMAGE_PREMULTIPLIED, NVG_IMAGE_NEAREST)
     * @returns Image handle, or -1 on failure
     */
    static CreateImage(ctx: NVGContextWrapper, path: string, ...options: [imageFlags?: number]): number;
    /**
     * Returns the dimensions of a created image.
     * @param ctx - NanoVG context
     * @param image - Image handle
     * @returns w、h
     */
    static ImageSize(ctx: NVGContextWrapper, image: number): [width: number, height: number];
    /**
     * Deletes created image.
     * @param image - Image handle to delete
     */
    static DeleteImage(ctx: NVGContextWrapper, image: number): void;
    /**
     * Creates image from a Texture2D for video playback or render-target sampling.
     * Render targets are normalized to NanoVG image orientation internally.
     * @param ctx - NanoVG context
     * @param texture - Texture2D pointer to wrap as a NanoVG image
     * @returns Image handle, or 0 on failure/unsupported platform
     */
    static CreateVideo(ctx: NVGContextWrapper, texture: Texture2D): number;
    /**
     * Delete a video image created by nvgCreateVideo.
     * @param ctx - NanoVG context
     * @param image - Image handle to delete
     */
    static DeleteVideo(ctx: NVGContextWrapper, image: number): void;
    /** Create and return a linear gradient. */
    static LinearGradient(ctx: NVGContextWrapper, sx: number, sy: number, ex: number, ey: number, icol: NVGcolor, ocol: NVGcolor): NVGpaint;
    /** Create and return a box gradient. */
    static BoxGradient(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number, r: number, f: number, icol: NVGcolor, ocol: NVGcolor): NVGpaint;
    /** Create and return a box gradient with Gaussian (erf) falloff, matching CSS box-shadow / outer glow. */
    static BoxGradientGaussian(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number, r: number, f: number, icol: NVGcolor, ocol: NVGcolor): NVGpaint;
    /** Create and return a radial gradient. */
    static RadialGradient(ctx: NVGContextWrapper, cx: number, cy: number, inr: number, outr: number, icol: NVGcolor, ocol: NVGcolor): NVGpaint;
    /** Create and return an image pattern. */
    static ImagePattern(ctx: NVGContextWrapper, ox: number, oy: number, ex: number, ey: number, angle: number, image: number, alpha: number): NVGpaint;
    /** Create and return a tinted image pattern. The color tints the image (multiplied in shader). */
    static ImagePatternTinted(ctx: NVGContextWrapper, ox: number, oy: number, ex: number, ey: number, angle: number, image: number, color: NVGcolor): NVGpaint;
    /** Set the current scissor rectangle. */
    static Scissor(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number): void;
    /** Intersect current scissor rectangle with the specified rectangle. */
    static IntersectScissor(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number): void;
    /** Reset and disable scissoring. */
    static ResetScissor(ctx: NVGContextWrapper): void;
    /** Clear the current path and sub-paths. */
    static BeginPath(ctx: NVGContextWrapper): void;
    /** Start new sub-path with specified point as first point. */
    static MoveTo(ctx: NVGContextWrapper, x: number, y: number): void;
    /** Add line segment from the last point in the path to the specified point. */
    static LineTo(ctx: NVGContextWrapper, x: number, y: number): void;
    /** Add cubic bezier segment from last point in the path. */
    static BezierTo(ctx: NVGContextWrapper, c1x: number, c1y: number, c2x: number, c2y: number, x: number, y: number): void;
    /** Add quadratic bezier segment from last point in the path. */
    static QuadTo(ctx: NVGContextWrapper, cx: number, cy: number, x: number, y: number): void;
    /** Add an arc segment at the corner defined by the last path point. */
    static ArcTo(ctx: NVGContextWrapper, x1: number, y1: number, x2: number, y2: number, radius: number): void;
    /** Close current sub-path with a line segment. */
    static ClosePath(ctx: NVGContextWrapper): void;
    /** Set the current sub-path winding. */
    static PathWinding(ctx: NVGContextWrapper, dir: number): void;
    /** Create new circle arc shaped sub-path. */
    static Arc(ctx: NVGContextWrapper, cx: number, cy: number, r: number, a0: number, a1: number, dir: number): void;
    /** Create new ellipse arc shaped sub-path. */
    static EllipseArc(ctx: NVGContextWrapper, cx: number, cy: number, rx: number, ry: number, rotation: number, a0: number, a1: number, dir: number): void;
    /** Create new rectangle shaped sub-path. */
    static Rect(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number): void;
    /** Create new rounded rectangle shaped sub-path. */
    static RoundedRect(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number, r: number): void;
    /** Create new rounded rectangle shaped sub-path with varying radii for each corner. */
    static RoundedRectVarying(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number, radTopLeft: number, radTopRight: number, radBottomRight: number, radBottomLeft: number): void;
    /** Create new ellipse shaped sub-path. */
    static Ellipse(ctx: NVGContextWrapper, cx: number, cy: number, rx: number, ry: number): void;
    /** Create new circle shaped sub-path. */
    static Circle(ctx: NVGContextWrapper, cx: number, cy: number, r: number): void;
    /** Fill the current path with current fill style. */
    static Fill(ctx: NVGContextWrapper): void;
    /** Stroke the current path with current stroke style. */
    static Stroke(ctx: NVGContextWrapper): void;
    /**
     * Create font by loading it from the disk. Returns handle to the font.
     * @param name - Name used to identify the font
     * @param filename - Resource path of the font file
     */
    static CreateFont(ctx: NVGContextWrapper, name: string, filename: string): number;
    /**
     * Delete a loaded font by handle. Returns 1 when deleted, or 0 for an invalid handle.
     * @param font - Font handle to delete
     */
    static DeleteFont(ctx: NVGContextWrapper, font: number): number;
    /** Find a loaded font of specified name. Returns handle to it, or -1 if not found. */
    static FindFont(ctx: NVGContextWrapper, name: string): number;
    /** Add a fallback font by handle. */
    static AddFallbackFontId(ctx: NVGContextWrapper, baseFont: number, fallbackFont: number): number;
    /** Add a fallback font by name. */
    static AddFallbackFont(ctx: NVGContextWrapper, baseFont: string, fallbackFont: string): number;
    /** Set the font size of current text style. */
    static FontSize(ctx: NVGContextWrapper, size: number): void;
    /** Get the font size of current text style. */
    static GetFontSize(ctx: NVGContextWrapper): number;
    /** Set the blur of current text style. */
    static FontBlur(ctx: NVGContextWrapper, blur: number): void;
    /** Set the letter spacing of current text style. */
    static TextLetterSpacing(ctx: NVGContextWrapper, spacing: number): void;
    /** Set the proportional line height of current text style. */
    static TextLineHeight(ctx: NVGContextWrapper, lineHeight: number): void;
    /** Set the text align of current text style. */
    static TextAlign(ctx: NVGContextWrapper, align: number): void;
    /** Set the font face based on specified id of current text style. */
    static FontFaceId(ctx: NVGContextWrapper, font: number): void;
    /** Set the font face based on specified name of current text style. */
    static FontFace(ctx: NVGContextWrapper, font: string): void;
    /**
     * Set whether to use FreeType's auto-hinter (FT_LOAD_FORCE_AUTOHINT).
     * Default is disabled (0), which uses the font's built-in hints.
     */
    static ForceAutoHint(ctx: NVGContextWrapper, enabled: number): void;
    /** Get whether FreeType's auto-hinter is enabled. */
    static GetForceAutoHint(ctx: NVGContextWrapper): number;
    /**
     * Set the font size method for FreeType.
     * NVG_SIZE_PIXEL (0): Use FT_Set_Pixel_Sizes (default).
     * NVG_SIZE_CHAR (1): Use FT_Set_Char_Size with 96 DPI.
     */
    static FontSizeMethod(ctx: NVGContextWrapper, method: number): void;
    /** Get the current font size method. */
    static GetFontSizeMethod(ctx: NVGContextWrapper): number;
    /**
     * Set the text scale mode. Controls how font size is computed when a widget has a transform.
     * NVG_TEXT_SCALE_FULL (0, default): fontSize includes xform scale - sharp but may jitter during animations.
     * NVG_TEXT_SCALE_DPR_ONLY (1): fontSize uses only DPR - smooth animations, slightly blurry when scaled.
     * This state is saved/restored with nvgSave/nvgRestore.
     */
    static TextScaleMode(ctx: NVGContextWrapper, mode: number): void;
    /** Draw text string at specified location. Returns horizontal advance. */
    static Text(ctx: NVGContextWrapper, x: number, y: number, stringValue: string, ...options: [end_?: string]): number;
    /** Draw multi-line text string at specified location wrapped at the specified width. */
    static TextBox(ctx: NVGContextWrapper, x: number, y: number, breakRowWidth: number, stringValue: string, ...options: [end_?: string]): void;
    /**
     * Returns the vertical metrics based on the current text style.
     * @returns ascender、descender、lineHeight
     */
    static TextMetrics(ctx: NVGContextWrapper): [ascender: number, descender: number, lineHeight: number];
    /** Get or create the global NanoVG context (lazy singleton, AI-friendly alias for nvgCreate). */
    static GetContext(): NVGContextWrapper;
    /**
     * Create color from RGB values (0-255). Alpha will be set to 255.
     * @param r - unsigned char
     * @param g - unsigned char
     * @param b - unsigned char
     */
    static RGB(r: number, g: number, b: number): NVGcolor;
    /** Create color from RGB float values (0.0-1.0). Alpha will be set to 1.0. */
    static RGBf(r: number, g: number, b: number): NVGcolor;
    /**
     * Create color from RGBA values (0-255).
     * @param r - unsigned char
     * @param g - unsigned char
     * @param b - unsigned char
     * @param a - unsigned char
     */
    static RGBA(r: number, g: number, b: number, a: number): NVGcolor;
    /** Create color from RGBA float values (0.0-1.0). */
    static RGBAf(r: number, g: number, b: number, a: number): NVGcolor;
    /** Linearly interpolate from color c0 to c1. */
    static LerpRGBA(c0: NVGcolor, c1: NVGcolor, u: number): NVGcolor;
    /**
     * Set transparency of a color (0-255).
     * @param a - unsigned char
     */
    static TransRGBA(c0: NVGcolor, a: number): NVGcolor;
    /** Set transparency of a color (0.0-1.0). */
    static TransRGBAf(c0: NVGcolor, a: number): NVGcolor;
    /** Create color from HSL (0.0-1.0). Alpha will be set to 255. */
    static HSL(h: number, s: number, l: number): NVGcolor;
    /**
     * Create color from HSLA. HSL in range [0.0-1.0], alpha in range [0-255].
     * @param a - unsigned char
     */
    static HSLA(h: number, s: number, l: number, a: number): NVGcolor;
    /**
     * Measure text string. If bounds table is passed, it is reused (no allocation).
     * @param options - bounds — Optional reusable bounds table
     * @returns advance、bounds {xmin, ymin, xmax, ymax}
     */
    static TextBounds(ctx: NVGContextWrapper, x: number, y: number, text: string, ...options: [bounds?: ReadonlyArray<number>]): [number, Option<ReadonlyArray<number>>];
    /**
     * Measure multi-line text string. If bounds table is passed, it is reused (no allocation).
     * @param options - bounds — Optional reusable bounds table
     * @returns bounds {xmin, ymin, xmax, ymax}
     */
    static TextBoxBounds(ctx: NVGContextWrapper, x: number, y: number, width: number, text: string, ...options: [bounds?: ReadonlyArray<number>]): ReadonlyArray<number>;
    /**
     * Create an independent SVG instance, registering its resource type in the canvas's context if needed.
     * @need implementation: impl-sdk-option-boundary
     * @need implementation: impl-sdk-return-contract
     */
    static SvgCreate(ctx: NVGContextWrapper): SvgInstance;
    /** Draw into an active NanoVG frame, preserving state but not an unfinished path. */
    static SvgRender(ctx: NVGContextWrapper, svg: SvgInstance): boolean;
    /**
     * Create a new SpineInstance.
     * @param ctx - NanoVG context (used only for context acquisition, not stored)
     * @returns SpineInstance object
     */
    static SpineCreate(ctx: NVGContextWrapper): ApiRendering.SpineInstance;
    /**
     * Render a SpineInstance into the NanoVG command queue.
     * Must be called between nvgBeginFrame/nvgEndFrame.
     * @param ctx - NanoVG context
     * @param instance - SpineInstance to render
     */
    static SpineRender(ctx: NVGContextWrapper, instance: ApiRendering.SpineInstance): void;
    /**
     * Get NanoVG render stats from last frame.
     * @returns drawCalls, vertexCount
     */
    static GetRenderStats(ctx: NVGContextWrapper): number;
    /**
     * Measure text into using ctx, x, y, text, bounds.
     * @need implementation: impl-sdk-option-boundary
     * @need implementation: impl-sdk-return-contract
     */
    static measureTextInto(ctx: NVGContextWrapper, x: number, y: number, text: string, bounds: number[]): [number, Option<ReadonlyArray<number>>];
    /** Measure text box into using ctx, x, y, width, text, bounds. */
    static measureTextBoxInto(ctx: NVGContextWrapper, x: number, y: number, width: number, text: string, bounds: number[]): ReadonlyArray<number>;
    /** Convert degrees to radians. */
    static DegToRad(deg: number): number;
    /** Convert radians to degrees. */
    static RadToDeg(rad: number): number;
}
/**
 * 创建布局节点、设置样式并计算 Yoga 布局。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class Yoga {
    private constructor();
    /** Get the default Yoga configuration. */
    static ConfigGetDefault(): YGConfigRef;
    /**
     * Set the point scale factor for layout rounding.
     * This controls the density of the grid used for layout rounding.
     * Set to scale factor (e.g. 2.0 for 2x displays) to ensure pixel-perfect alignment.
     */
    static ConfigSetPointScaleFactor(config: YGConfigRef, pixelsInPoint: number): void;
    /** Get the current point scale factor. */
    static ConfigGetPointScaleFactor(config: YGConfigRef): number;
    /** Create a new Yoga layout node. */
    static NodeNew(): YGNodeRef;
    /** Free a Yoga node and all its children recursively. */
    static NodeFreeRecursive(node: YGNodeRef): void;
    /** Free a single Yoga node (does not free children). */
    static NodeFree(node: YGNodeRef): void;
    /** Reset node to default state. */
    static NodeReset(node: YGNodeRef): void;
    /** Insert a child node at the given index. */
    static NodeInsertChild(node: YGNodeRef, child: YGNodeRef, index: number): void;
    /** Remove a child node. */
    static NodeRemoveChild(node: YGNodeRef, child: YGNodeRef): void;
    /** Remove all children from a node. */
    static NodeRemoveAllChildren(node: YGNodeRef): void;
    /** Get child node at index. */
    static NodeGetChild(node: YGNodeRef, index: number): YGNodeRef;
    /** Get the number of children. */
    static NodeGetChildCount(node: YGNodeRef): number;
    /** Get the parent of a node. */
    static NodeGetParent(node: YGNodeRef): YGNodeRef;
    /** Calculate layout for the tree rooted at node. */
    static NodeCalculateLayout(node: YGNodeRef, availableWidth: number, availableHeight: number, ...options: [direction?: number]): void;
    /** Mark the node as dirty (needs recalculation). */
    static NodeMarkDirty(node: YGNodeRef): void;
    /** Check if node is dirty. */
    static NodeIsDirty(node: YGNodeRef): boolean;
    /** Get computed left position. */
    static NodeLayoutGetLeft(node: YGNodeRef): number;
    /** Get computed top position. */
    static NodeLayoutGetTop(node: YGNodeRef): number;
    /** Get computed right position. */
    static NodeLayoutGetRight(node: YGNodeRef): number;
    /** Get computed bottom position. */
    static NodeLayoutGetBottom(node: YGNodeRef): number;
    /** Get computed width. */
    static NodeLayoutGetWidth(node: YGNodeRef): number;
    /** Get computed height. */
    static NodeLayoutGetHeight(node: YGNodeRef): number;
    /** Get computed margin for an edge. */
    static NodeLayoutGetMargin(node: YGNodeRef, edge: number): number;
    /** Get computed padding for an edge. */
    static NodeLayoutGetPadding(node: YGNodeRef, edge: number): number;
    /** Get computed border for an edge. */
    static NodeLayoutGetBorder(node: YGNodeRef, edge: number): number;
    /** Set the direction. */
    static NodeStyleSetDirection(node: YGNodeRef, direction: number): void;
    /** Set the flex direction. */
    static NodeStyleSetFlexDirection(node: YGNodeRef, flexDirection: number): void;
    /** Set justify content. */
    static NodeStyleSetJustifyContent(node: YGNodeRef, justifyContent: number): void;
    /** Set align content. */
    static NodeStyleSetAlignContent(node: YGNodeRef, alignContent: number): void;
    /** Set align items. */
    static NodeStyleSetAlignItems(node: YGNodeRef, alignItems: number): void;
    /** Set align self. */
    static NodeStyleSetAlignSelf(node: YGNodeRef, alignSelf: number): void;
    /** Set position type. */
    static NodeStyleSetPositionType(node: YGNodeRef, positionType: number): void;
    /** Set flex wrap. */
    static NodeStyleSetFlexWrap(node: YGNodeRef, flexWrap: number): void;
    /** Set overflow. */
    static NodeStyleSetOverflow(node: YGNodeRef, overflow: number): void;
    /** Set display. */
    static NodeStyleSetDisplay(node: YGNodeRef, display: number): void;
    /** Set flex value. */
    static NodeStyleSetFlex(node: YGNodeRef, flex: number): void;
    /** Set flex grow. */
    static NodeStyleSetFlexGrow(node: YGNodeRef, flexGrow: number): void;
    /** Set flex shrink. */
    static NodeStyleSetFlexShrink(node: YGNodeRef, flexShrink: number): void;
    /** Set flex basis (point value). */
    static NodeStyleSetFlexBasis(node: YGNodeRef, flexBasis: number): void;
    /** Set flex basis (percent value). */
    static NodeStyleSetFlexBasisPercent(node: YGNodeRef, flexBasis: number): void;
    /** Set flex basis to auto. */
    static NodeStyleSetFlexBasisAuto(node: YGNodeRef): void;
    /** Set flex basis to max-content. */
    static NodeStyleSetFlexBasisMaxContent(node: YGNodeRef): void;
    /** Set flex basis to fit-content. */
    static NodeStyleSetFlexBasisFitContent(node: YGNodeRef): void;
    /** Set flex basis to stretch. */
    static NodeStyleSetFlexBasisStretch(node: YGNodeRef): void;
    /** Set position (point value). */
    static NodeStyleSetPosition(node: YGNodeRef, edge: number, position: number): void;
    /** Set position (percent value). */
    static NodeStyleSetPositionPercent(node: YGNodeRef, edge: number, position: number): void;
    /** Set margin (point value). */
    static NodeStyleSetMargin(node: YGNodeRef, edge: number, margin: number): void;
    /** Set margin (percent value). */
    static NodeStyleSetMarginPercent(node: YGNodeRef, edge: number, margin: number): void;
    /** Set margin to auto. */
    static NodeStyleSetMarginAuto(node: YGNodeRef, edge: number): void;
    /** Set padding (point value). */
    static NodeStyleSetPadding(node: YGNodeRef, edge: number, padding: number): void;
    /** Set padding (percent value). */
    static NodeStyleSetPaddingPercent(node: YGNodeRef, edge: number, padding: number): void;
    /** Set border width. */
    static NodeStyleSetBorder(node: YGNodeRef, edge: number, border: number): void;
    /** Set width (point value). */
    static NodeStyleSetWidth(node: YGNodeRef, width: number): void;
    /** Set width (percent value). */
    static NodeStyleSetWidthPercent(node: YGNodeRef, width: number): void;
    /** Set width to auto. */
    static NodeStyleSetWidthAuto(node: YGNodeRef): void;
    /** Set height (point value). */
    static NodeStyleSetHeight(node: YGNodeRef, height: number): void;
    /** Set height (percent value). */
    static NodeStyleSetHeightPercent(node: YGNodeRef, height: number): void;
    /** Set height to auto. */
    static NodeStyleSetHeightAuto(node: YGNodeRef): void;
    /** Set min width. */
    static NodeStyleSetMinWidth(node: YGNodeRef, minWidth: number): void;
    /** Set min width (percent). */
    static NodeStyleSetMinWidthPercent(node: YGNodeRef, minWidth: number): void;
    /** Set min width to max-content. */
    static NodeStyleSetMinWidthMaxContent(node: YGNodeRef): void;
    /** Set min width to fit-content. */
    static NodeStyleSetMinWidthFitContent(node: YGNodeRef): void;
    /** Set min width to stretch. */
    static NodeStyleSetMinWidthStretch(node: YGNodeRef): void;
    /** Set min height. */
    static NodeStyleSetMinHeight(node: YGNodeRef, minHeight: number): void;
    /** Set min height (percent). */
    static NodeStyleSetMinHeightPercent(node: YGNodeRef, minHeight: number): void;
    /** Set min height to max-content. */
    static NodeStyleSetMinHeightMaxContent(node: YGNodeRef): void;
    /** Set min height to fit-content. */
    static NodeStyleSetMinHeightFitContent(node: YGNodeRef): void;
    /** Set min height to stretch. */
    static NodeStyleSetMinHeightStretch(node: YGNodeRef): void;
    /** Set max width. */
    static NodeStyleSetMaxWidth(node: YGNodeRef, maxWidth: number): void;
    /** Set max width (percent). */
    static NodeStyleSetMaxWidthPercent(node: YGNodeRef, maxWidth: number): void;
    /** Set max width to max-content. */
    static NodeStyleSetMaxWidthMaxContent(node: YGNodeRef): void;
    /** Set max width to fit-content. */
    static NodeStyleSetMaxWidthFitContent(node: YGNodeRef): void;
    /** Set max width to stretch. */
    static NodeStyleSetMaxWidthStretch(node: YGNodeRef): void;
    /** Set max height. */
    static NodeStyleSetMaxHeight(node: YGNodeRef, maxHeight: number): void;
    /** Set max height (percent). */
    static NodeStyleSetMaxHeightPercent(node: YGNodeRef, maxHeight: number): void;
    /** Set max height to max-content. */
    static NodeStyleSetMaxHeightMaxContent(node: YGNodeRef): void;
    /** Set max height to fit-content. */
    static NodeStyleSetMaxHeightFitContent(node: YGNodeRef): void;
    /** Set max height to stretch. */
    static NodeStyleSetMaxHeightStretch(node: YGNodeRef): void;
    /** Set aspect ratio. */
    static NodeStyleSetAspectRatio(node: YGNodeRef, aspectRatio: number): void;
    /** Set gap (point value). */
    static NodeStyleSetGap(node: YGNodeRef, gutter: number, gapLength: number): void;
    /** Set gap (percent value). */
    static NodeStyleSetGapPercent(node: YGNodeRef, gutter: number, gapLength: number): void;
    /** Get flex direction. */
    static NodeStyleGetFlexDirection(node: YGNodeRef): number;
    /** Get justify content. */
    static NodeStyleGetJustifyContent(node: YGNodeRef): number;
    /** Get align items. */
    static NodeStyleGetAlignItems(node: YGNodeRef): number;
    /** Get align self. */
    static NodeStyleGetAlignSelf(node: YGNodeRef): number;
    /** Get position type. */
    static NodeStyleGetPositionType(node: YGNodeRef): number;
    /** Get flex wrap. */
    static NodeStyleGetFlexWrap(node: YGNodeRef): number;
    /** Get flex grow. */
    static NodeStyleGetFlexGrow(node: YGNodeRef): number;
    /** Get flex shrink. */
    static NodeStyleGetFlexShrink(node: YGNodeRef): number;
    /** Get flex basis (returns table {value, unit}). */
    static NodeStyleGetFlexBasis(node: YGNodeRef): YogaValue;
    /** Get width (returns table {value, unit}). */
    static NodeStyleGetWidth(node: YGNodeRef): YogaValue;
    /** Get height (returns table {value, unit}). */
    static NodeStyleGetHeight(node: YGNodeRef): YogaValue;
    /** Get min width (returns table {value, unit}). */
    static NodeStyleGetMinWidth(node: YGNodeRef): YogaValue;
    /** Get min height (returns table {value, unit}). */
    static NodeStyleGetMinHeight(node: YGNodeRef): YogaValue;
    /** Get max width (returns table {value, unit}). */
    static NodeStyleGetMaxWidth(node: YGNodeRef): YogaValue;
    /** Get max height (returns table {value, unit}). */
    static NodeStyleGetMaxHeight(node: YGNodeRef): YogaValue;
    /** Get position (returns table {value, unit}). */
    static NodeStyleGetPosition(node: YGNodeRef, edge: number): YogaValue;
    /** Get margin (returns table {value, unit}). */
    static NodeStyleGetMargin(node: YGNodeRef, edge: number): YogaValue;
    /** Get padding (returns table {value, unit}). */
    static NodeStyleGetPadding(node: YGNodeRef, edge: number): YogaValue;
    /** Get gap (returns table {value, unit}). */
    static NodeStyleGetGap(node: YGNodeRef, gutter: number): YogaValue;
    /**
     * Set a fixed baseline value for a node.
     * Enables alignItems="baseline" alignment by telling Yoga the text baseline offset.
     * @param node - The Yoga node
     * @param baseline - The baseline offset from the top of the node (paddingTop + ascender)
     */
    static NodeSetBaselineValue(node: YGNodeRef, baseline: number): void;
    /**
     * Clear the baseline value for a node (disables baseline alignment).
     * @param node - The Yoga node
     */
    static NodeClearBaselineValue(node: YGNodeRef): void;
    /** Get the number of live YGNode instances (for debugging). */
    static NodeGetLiveCount(): number;
    /**
     * Get the YGUndefined value (NaN).
     * Used to specify unconstrained dimensions in YGNodeCalculateLayout.
     */
    static GetUndefined(): number;
}
