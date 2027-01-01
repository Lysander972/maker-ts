import * as ApiRendering from './rendering.js';
import { Option } from 'static-oop-for-aot';
import { type Texture2D, type SvgInstance } from './resources.js';
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NVGContextWrapperInstance {
    private constructor();
}
export type NVGContextWrapper = NVGContextWrapperInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NVGcolorInstance {
    private constructor();
    get r(): number;
    get g(): number;
    get b(): number;
    get a(): number;
}
export type NVGcolor = NVGcolorInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NVGpaintInstance {
    private constructor();
    get xform(): ReadonlyArray<number>;
    get extent(): ReadonlyArray<number>;
    get radius(): number;
    get feather(): number;
    get innerColor(): NVGcolor;
    get outerColor(): NVGcolor;
    get image(): number;
}
export type NVGpaint = NVGpaintInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class YGNodeRefInstance {
    private constructor();
}
export type YGNodeRef = YGNodeRefInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class YGConfigRefInstance {
    private constructor();
}
export type YGConfigRef = YGConfigRefInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export interface YogaValue {
    readonly value: number;
    readonly unit: number;
}
export declare function nvgCreate(edgeAntiAlias: number): NVGContextWrapper;
export declare function nvgDelete(ctx: NVGContextWrapper): void;
export declare function nvgSetBloomEnabled(wrapper: NVGContextWrapper, enable: boolean): void;
export declare function nvgSetColorSpace(wrapper: NVGContextWrapper, colorSpace: number): void;
export declare function nvgSetRenderTarget(ctx: NVGContextWrapper, renderTarget: Texture2D): void;
export declare function nvgSetRenderOrder(ctx: NVGContextWrapper, renderOrder: number): void;
export declare function nvgBeginFrame(ctx: NVGContextWrapper, windowWidth: number, windowHeight: number, ...options: [devicePixelRatio?: number]): void;
export declare function nvgCancelFrame(ctx: NVGContextWrapper): void;
export declare function nvgEndFrame(ctx: NVGContextWrapper): void;
export declare function nvgGlobalCompositeOperation(ctx: NVGContextWrapper, op: number): void;
export declare function nvgGlobalCompositeBlendFunc(ctx: NVGContextWrapper, sfactor: number, dfactor: number): void;
export declare function nvgGlobalCompositeBlendFuncSeparate(ctx: NVGContextWrapper, srcRGB: number, dstRGB: number, srcAlpha: number, dstAlpha: number): void;
export declare function nvgSave(ctx: NVGContextWrapper): void;
export declare function nvgRestore(ctx: NVGContextWrapper): void;
export declare function nvgReset(ctx: NVGContextWrapper): void;
export declare function nvgShapeAntiAlias(ctx: NVGContextWrapper, enabled: number): void;
export declare function nvgFillThinDedup(ctx: NVGContextWrapper, enabled: number): void;
export declare function nvgStrokeColor(ctx: NVGContextWrapper, color: NVGcolor): void;
export declare function nvgStrokePaint(ctx: NVGContextWrapper, paint: NVGpaint): void;
export declare function nvgFillColor(ctx: NVGContextWrapper, color: NVGcolor): void;
export declare function nvgFillPaint(ctx: NVGContextWrapper, paint: NVGpaint): void;
export declare function nvgMiterLimit(ctx: NVGContextWrapper, limit: number): void;
export declare function nvgStrokeWidth(ctx: NVGContextWrapper, size: number): void;
export declare function nvgLineCap(ctx: NVGContextWrapper, cap: number): void;
export declare function nvgLineJoin(ctx: NVGContextWrapper, join: number): void;
export declare function nvgGlobalAlpha(ctx: NVGContextWrapper, alpha: number): void;
export declare function nvgResetTransform(ctx: NVGContextWrapper): void;
export declare function nvgTransform(ctx: NVGContextWrapper, a: number, b: number, c: number, d: number, e: number, f: number): void;
export declare function nvgTranslate(ctx: NVGContextWrapper, x: number, y: number): void;
export declare function nvgRotate(ctx: NVGContextWrapper, angle: number): void;
export declare function nvgSkewX(ctx: NVGContextWrapper, angle: number): void;
export declare function nvgSkewY(ctx: NVGContextWrapper, angle: number): void;
export declare function nvgScale(ctx: NVGContextWrapper, x: number, y: number): void;
export declare function nvgCurrentTransform(ctx: NVGContextWrapper, xform: Record<number, number>): void;
export declare function nvgTransformIdentity(dst: Record<number, number>): void;
export declare function nvgTransformTranslate(dst: Record<number, number>, tx: number, ty: number): void;
export declare function nvgTransformScale(dst: Record<number, number>, sx: number, sy: number): void;
export declare function nvgTransformRotate(dst: Record<number, number>, a: number): void;
export declare function nvgTransformSkewX(dst: Record<number, number>, a: number): void;
export declare function nvgTransformSkewY(dst: Record<number, number>, a: number): void;
export declare function nvgCreateImage(ctx: NVGContextWrapper, path: string, ...options: [imageFlags?: number]): number;
export declare function nvgImageSize(ctx: NVGContextWrapper, image: number): [width: number, height: number];
export declare function nvgDeleteImage(ctx: NVGContextWrapper, image: number): void;
export declare function nvgCreateVideo(ctx: NVGContextWrapper, texture: Texture2D): number;
export declare function nvgDeleteVideo(ctx: NVGContextWrapper, image: number): void;
export declare function nvgLinearGradient(ctx: NVGContextWrapper, sx: number, sy: number, ex: number, ey: number, icol: NVGcolor, ocol: NVGcolor): NVGpaint;
export declare function nvgBoxGradient(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number, r: number, f: number, icol: NVGcolor, ocol: NVGcolor): NVGpaint;
export declare function nvgBoxGradientGaussian(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number, r: number, f: number, icol: NVGcolor, ocol: NVGcolor): NVGpaint;
export declare function nvgRadialGradient(ctx: NVGContextWrapper, cx: number, cy: number, inr: number, outr: number, icol: NVGcolor, ocol: NVGcolor): NVGpaint;
export declare function nvgImagePattern(ctx: NVGContextWrapper, ox: number, oy: number, ex: number, ey: number, angle: number, image: number, alpha: number): NVGpaint;
export declare function nvgImagePatternTinted(ctx: NVGContextWrapper, ox: number, oy: number, ex: number, ey: number, angle: number, image: number, color: NVGcolor): NVGpaint;
export declare function nvgScissor(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number): void;
export declare function nvgIntersectScissor(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number): void;
export declare function nvgResetScissor(ctx: NVGContextWrapper): void;
export declare function nvgBeginPath(ctx: NVGContextWrapper): void;
export declare function nvgMoveTo(ctx: NVGContextWrapper, x: number, y: number): void;
export declare function nvgLineTo(ctx: NVGContextWrapper, x: number, y: number): void;
export declare function nvgBezierTo(ctx: NVGContextWrapper, c1x: number, c1y: number, c2x: number, c2y: number, x: number, y: number): void;
export declare function nvgQuadTo(ctx: NVGContextWrapper, cx: number, cy: number, x: number, y: number): void;
export declare function nvgArcTo(ctx: NVGContextWrapper, x1: number, y1: number, x2: number, y2: number, radius: number): void;
export declare function nvgClosePath(ctx: NVGContextWrapper): void;
export declare function nvgPathWinding(ctx: NVGContextWrapper, dir: number): void;
export declare function nvgArc(ctx: NVGContextWrapper, cx: number, cy: number, r: number, a0: number, a1: number, dir: number): void;
export declare function nvgEllipseArc(ctx: NVGContextWrapper, cx: number, cy: number, rx: number, ry: number, rotation: number, a0: number, a1: number, dir: number): void;
export declare function nvgRect(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number): void;
export declare function nvgRoundedRect(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number, r: number): void;
export declare function nvgRoundedRectVarying(ctx: NVGContextWrapper, x: number, y: number, w: number, h: number, radTopLeft: number, radTopRight: number, radBottomRight: number, radBottomLeft: number): void;
export declare function nvgEllipse(ctx: NVGContextWrapper, cx: number, cy: number, rx: number, ry: number): void;
export declare function nvgCircle(ctx: NVGContextWrapper, cx: number, cy: number, r: number): void;
export declare function nvgFill(ctx: NVGContextWrapper): void;
export declare function nvgStroke(ctx: NVGContextWrapper): void;
export declare function nvgCreateFont(ctx: NVGContextWrapper, name: string, filename: string): number;
export declare function nvgDeleteFont(ctx: NVGContextWrapper, font: number): number;
export declare function nvgFindFont(ctx: NVGContextWrapper, name: string): number;
export declare function nvgAddFallbackFontId(ctx: NVGContextWrapper, baseFont: number, fallbackFont: number): number;
export declare function nvgAddFallbackFont(ctx: NVGContextWrapper, baseFont: string, fallbackFont: string): number;
export declare function nvgFontSize(ctx: NVGContextWrapper, size: number): void;
export declare function nvgGetFontSize(ctx: NVGContextWrapper): number;
export declare function nvgFontBlur(ctx: NVGContextWrapper, blur: number): void;
export declare function nvgTextLetterSpacing(ctx: NVGContextWrapper, spacing: number): void;
export declare function nvgTextLineHeight(ctx: NVGContextWrapper, lineHeight: number): void;
export declare function nvgTextAlign(ctx: NVGContextWrapper, align: number): void;
export declare function nvgFontFaceId(ctx: NVGContextWrapper, font: number): void;
export declare function nvgFontFace(ctx: NVGContextWrapper, font: string): void;
export declare function nvgForceAutoHint(ctx: NVGContextWrapper, enabled: number): void;
export declare function nvgGetForceAutoHint(ctx: NVGContextWrapper): number;
export declare function nvgFontSizeMethod(ctx: NVGContextWrapper, method: number): void;
export declare function nvgGetFontSizeMethod(ctx: NVGContextWrapper): number;
export declare function nvgTextScaleMode(ctx: NVGContextWrapper, mode: number): void;
export declare function nvgText(ctx: NVGContextWrapper, x: number, y: number, stringValue: string, ...options: [end_?: string]): number;
export declare function nvgTextBox(ctx: NVGContextWrapper, x: number, y: number, breakRowWidth: number, stringValue: string, ...options: [end_?: string]): void;
export declare function nvgTextMetrics(ctx: NVGContextWrapper): [ascender: number, descender: number, lineHeight: number];
export declare function GetNanoVGContext(): NVGContextWrapper;
export declare function nvgRGB(r: number, g: number, b: number): NVGcolor;
export declare function nvgRGBf(r: number, g: number, b: number): NVGcolor;
export declare function nvgRGBA(r: number, g: number, b: number, a: number): NVGcolor;
export declare function nvgRGBAf(r: number, g: number, b: number, a: number): NVGcolor;
export declare function nvgLerpRGBA(c0: NVGcolor, c1: NVGcolor, u: number): NVGcolor;
export declare function nvgTransRGBA(c0: NVGcolor, a: number): NVGcolor;
export declare function nvgTransRGBAf(c0: NVGcolor, a: number): NVGcolor;
export declare function nvgHSL(h: number, s: number, l: number): NVGcolor;
export declare function nvgHSLA(h: number, s: number, l: number, a: number): NVGcolor;
export declare function YGConfigGetDefault(): YGConfigRef;
export declare function YGConfigSetPointScaleFactor(config: YGConfigRef, pixelsInPoint: number): void;
export declare function YGConfigGetPointScaleFactor(config: YGConfigRef): number;
export declare function YGNodeNew(): YGNodeRef;
export declare function YGNodeFreeRecursive(node: YGNodeRef): void;
export declare function YGNodeFree(node: YGNodeRef): void;
export declare function YGNodeReset(node: YGNodeRef): void;
export declare function YGNodeInsertChild(node: YGNodeRef, child: YGNodeRef, index: number): void;
export declare function YGNodeRemoveChild(node: YGNodeRef, child: YGNodeRef): void;
export declare function YGNodeRemoveAllChildren(node: YGNodeRef): void;
export declare function YGNodeGetChild(node: YGNodeRef, index: number): YGNodeRef;
export declare function YGNodeGetChildCount(node: YGNodeRef): number;
export declare function YGNodeGetParent(node: YGNodeRef): YGNodeRef;
export declare function YGNodeCalculateLayout(node: YGNodeRef, availableWidth: number, availableHeight: number, ...options: [direction?: number]): void;
export declare function YGNodeMarkDirty(node: YGNodeRef): void;
export declare function YGNodeIsDirty(node: YGNodeRef): boolean;
export declare function YGNodeLayoutGetLeft(node: YGNodeRef): number;
export declare function YGNodeLayoutGetTop(node: YGNodeRef): number;
export declare function YGNodeLayoutGetRight(node: YGNodeRef): number;
export declare function YGNodeLayoutGetBottom(node: YGNodeRef): number;
export declare function YGNodeLayoutGetWidth(node: YGNodeRef): number;
export declare function YGNodeLayoutGetHeight(node: YGNodeRef): number;
export declare function YGNodeLayoutGetMargin(node: YGNodeRef, edge: number): number;
export declare function YGNodeLayoutGetPadding(node: YGNodeRef, edge: number): number;
export declare function YGNodeLayoutGetBorder(node: YGNodeRef, edge: number): number;
export declare function YGNodeStyleSetDirection(node: YGNodeRef, direction: number): void;
export declare function YGNodeStyleSetFlexDirection(node: YGNodeRef, flexDirection: number): void;
export declare function YGNodeStyleSetJustifyContent(node: YGNodeRef, justifyContent: number): void;
export declare function YGNodeStyleSetAlignContent(node: YGNodeRef, alignContent: number): void;
export declare function YGNodeStyleSetAlignItems(node: YGNodeRef, alignItems: number): void;
export declare function YGNodeStyleSetAlignSelf(node: YGNodeRef, alignSelf: number): void;
export declare function YGNodeStyleSetPositionType(node: YGNodeRef, positionType: number): void;
export declare function YGNodeStyleSetFlexWrap(node: YGNodeRef, flexWrap: number): void;
export declare function YGNodeStyleSetOverflow(node: YGNodeRef, overflow: number): void;
export declare function YGNodeStyleSetDisplay(node: YGNodeRef, display: number): void;
export declare function YGNodeStyleSetFlex(node: YGNodeRef, flex: number): void;
export declare function YGNodeStyleSetFlexGrow(node: YGNodeRef, flexGrow: number): void;
export declare function YGNodeStyleSetFlexShrink(node: YGNodeRef, flexShrink: number): void;
export declare function YGNodeStyleSetFlexBasis(node: YGNodeRef, flexBasis: number): void;
export declare function YGNodeStyleSetFlexBasisPercent(node: YGNodeRef, flexBasis: number): void;
export declare function YGNodeStyleSetFlexBasisAuto(node: YGNodeRef): void;
export declare function YGNodeStyleSetFlexBasisMaxContent(node: YGNodeRef): void;
export declare function YGNodeStyleSetFlexBasisFitContent(node: YGNodeRef): void;
export declare function YGNodeStyleSetFlexBasisStretch(node: YGNodeRef): void;
export declare function YGNodeStyleSetPosition(node: YGNodeRef, edge: number, position: number): void;
export declare function YGNodeStyleSetPositionPercent(node: YGNodeRef, edge: number, position: number): void;
export declare function YGNodeStyleSetMargin(node: YGNodeRef, edge: number, margin: number): void;
export declare function YGNodeStyleSetMarginPercent(node: YGNodeRef, edge: number, margin: number): void;
export declare function YGNodeStyleSetMarginAuto(node: YGNodeRef, edge: number): void;
export declare function YGNodeStyleSetPadding(node: YGNodeRef, edge: number, padding: number): void;
export declare function YGNodeStyleSetPaddingPercent(node: YGNodeRef, edge: number, padding: number): void;
export declare function YGNodeStyleSetBorder(node: YGNodeRef, edge: number, border: number): void;
export declare function YGNodeStyleSetWidth(node: YGNodeRef, width: number): void;
export declare function YGNodeStyleSetWidthPercent(node: YGNodeRef, width: number): void;
export declare function YGNodeStyleSetWidthAuto(node: YGNodeRef): void;
export declare function YGNodeStyleSetHeight(node: YGNodeRef, height: number): void;
export declare function YGNodeStyleSetHeightPercent(node: YGNodeRef, height: number): void;
export declare function YGNodeStyleSetHeightAuto(node: YGNodeRef): void;
export declare function YGNodeStyleSetMinWidth(node: YGNodeRef, minWidth: number): void;
export declare function YGNodeStyleSetMinWidthPercent(node: YGNodeRef, minWidth: number): void;
export declare function YGNodeStyleSetMinWidthMaxContent(node: YGNodeRef): void;
export declare function YGNodeStyleSetMinWidthFitContent(node: YGNodeRef): void;
export declare function YGNodeStyleSetMinWidthStretch(node: YGNodeRef): void;
export declare function YGNodeStyleSetMinHeight(node: YGNodeRef, minHeight: number): void;
export declare function YGNodeStyleSetMinHeightPercent(node: YGNodeRef, minHeight: number): void;
export declare function YGNodeStyleSetMinHeightMaxContent(node: YGNodeRef): void;
export declare function YGNodeStyleSetMinHeightFitContent(node: YGNodeRef): void;
export declare function YGNodeStyleSetMinHeightStretch(node: YGNodeRef): void;
export declare function YGNodeStyleSetMaxWidth(node: YGNodeRef, maxWidth: number): void;
export declare function YGNodeStyleSetMaxWidthPercent(node: YGNodeRef, maxWidth: number): void;
export declare function YGNodeStyleSetMaxWidthMaxContent(node: YGNodeRef): void;
export declare function YGNodeStyleSetMaxWidthFitContent(node: YGNodeRef): void;
export declare function YGNodeStyleSetMaxWidthStretch(node: YGNodeRef): void;
export declare function YGNodeStyleSetMaxHeight(node: YGNodeRef, maxHeight: number): void;
export declare function YGNodeStyleSetMaxHeightPercent(node: YGNodeRef, maxHeight: number): void;
export declare function YGNodeStyleSetMaxHeightMaxContent(node: YGNodeRef): void;
export declare function YGNodeStyleSetMaxHeightFitContent(node: YGNodeRef): void;
export declare function YGNodeStyleSetMaxHeightStretch(node: YGNodeRef): void;
export declare function YGNodeStyleSetAspectRatio(node: YGNodeRef, aspectRatio: number): void;
export declare function YGNodeStyleSetGap(node: YGNodeRef, gutter: number, gapLength: number): void;
export declare function YGNodeStyleSetGapPercent(node: YGNodeRef, gutter: number, gapLength: number): void;
export declare function YGNodeStyleGetFlexDirection(node: YGNodeRef): number;
export declare function YGNodeStyleGetJustifyContent(node: YGNodeRef): number;
export declare function YGNodeStyleGetAlignItems(node: YGNodeRef): number;
export declare function YGNodeStyleGetAlignSelf(node: YGNodeRef): number;
export declare function YGNodeStyleGetPositionType(node: YGNodeRef): number;
export declare function YGNodeStyleGetFlexWrap(node: YGNodeRef): number;
export declare function YGNodeStyleGetFlexGrow(node: YGNodeRef): number;
export declare function YGNodeStyleGetFlexShrink(node: YGNodeRef): number;
export declare function YGNodeStyleGetFlexBasis(node: YGNodeRef): YogaValue;
export declare function YGNodeStyleGetWidth(node: YGNodeRef): YogaValue;
export declare function YGNodeStyleGetHeight(node: YGNodeRef): YogaValue;
export declare function YGNodeStyleGetMinWidth(node: YGNodeRef): YogaValue;
export declare function YGNodeStyleGetMinHeight(node: YGNodeRef): YogaValue;
export declare function YGNodeStyleGetMaxWidth(node: YGNodeRef): YogaValue;
export declare function YGNodeStyleGetMaxHeight(node: YGNodeRef): YogaValue;
export declare function YGNodeStyleGetPosition(node: YGNodeRef, edge: number): YogaValue;
export declare function YGNodeStyleGetMargin(node: YGNodeRef, edge: number): YogaValue;
export declare function YGNodeStyleGetPadding(node: YGNodeRef, edge: number): YogaValue;
export declare function YGNodeStyleGetGap(node: YGNodeRef, gutter: number): YogaValue;
export declare function YGNodeSetBaselineValue(node: YGNodeRef, baseline: number): void;
export declare function YGNodeClearBaselineValue(node: YGNodeRef): void;
export declare function nvgTextBounds(ctx: NVGContextWrapper, x: number, y: number, text: string, ...options: [bounds?: ReadonlyArray<number>]): [number, Option<ReadonlyArray<number>>];
export declare function nvgTextBoxBounds(ctx: NVGContextWrapper, x: number, y: number, width: number, text: string, ...options: [bounds?: ReadonlyArray<number>]): ReadonlyArray<number>;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function nvgSvgCreate(ctx: NVGContextWrapper): SvgInstance;
export declare function nvgSvgRender(ctx: NVGContextWrapper, svg: SvgInstance): boolean;
export declare function nvgSpineCreate(ctx: NVGContextWrapperInstance): ApiRendering.SpineInstanceInstance;
export declare function nvgSpineRender(ctx: NVGContextWrapperInstance, instance: ApiRendering.SpineInstanceInstance): void;
export declare function nvgGetRenderStats(ctx: NVGContextWrapperInstance): number;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function measureTextInto(ctx: NVGContextWrapper, x: number, y: number, text: string, bounds: number[]): [number, Option<ReadonlyArray<number>>];
export declare function measureTextBoxInto(ctx: NVGContextWrapper, x: number, y: number, width: number, text: string, bounds: number[]): ReadonlyArray<number>;
