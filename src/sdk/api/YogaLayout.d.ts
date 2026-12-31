/** @noSelf */
declare module 'maker/internal' {
  function YGConfigGetDefault(): YGConfigRef
  function YGConfigSetPointScaleFactor(config: YGConfigRef, pixelsInPoint: number): undefined
  function YGConfigGetPointScaleFactor(config: YGConfigRef): number
  function YGNodeNew(): YGNodeRef
  function YGNodeFreeRecursive(node: YGNodeRef): undefined
  function YGNodeFree(node: YGNodeRef): undefined
  function YGNodeReset(node: YGNodeRef): undefined
  function YGNodeInsertChild(node: YGNodeRef, child: YGNodeRef, index: number): undefined
  function YGNodeRemoveChild(node: YGNodeRef, child: YGNodeRef): undefined
  function YGNodeRemoveAllChildren(node: YGNodeRef): undefined
  function YGNodeGetChild(node: YGNodeRef, index: number): YGNodeRef
  function YGNodeGetChildCount(node: YGNodeRef): number
  function YGNodeGetParent(node: YGNodeRef): YGNodeRef
  function YGNodeCalculateLayout(
    node: YGNodeRef,
    availableWidth: number,
    availableHeight: number,
    direction?: number,
  ): undefined
  function YGNodeMarkDirty(node: YGNodeRef): undefined
  function YGNodeIsDirty(node: YGNodeRef): boolean
  function YGNodeLayoutGetLeft(node: YGNodeRef): number
  function YGNodeLayoutGetTop(node: YGNodeRef): number
  function YGNodeLayoutGetRight(node: YGNodeRef): number
  function YGNodeLayoutGetBottom(node: YGNodeRef): number
  function YGNodeLayoutGetWidth(node: YGNodeRef): number
  function YGNodeLayoutGetHeight(node: YGNodeRef): number
  function YGNodeLayoutGetMargin(node: YGNodeRef, edge: number): number
  function YGNodeLayoutGetPadding(node: YGNodeRef, edge: number): number
  function YGNodeLayoutGetBorder(node: YGNodeRef, edge: number): number
  function YGNodeStyleSetDirection(node: YGNodeRef, direction: number): undefined
  function YGNodeStyleSetFlexDirection(node: YGNodeRef, flexDirection: number): undefined
  function YGNodeStyleSetJustifyContent(node: YGNodeRef, justifyContent: number): undefined
  function YGNodeStyleSetAlignContent(node: YGNodeRef, alignContent: number): undefined
  function YGNodeStyleSetAlignItems(node: YGNodeRef, alignItems: number): undefined
  function YGNodeStyleSetAlignSelf(node: YGNodeRef, alignSelf: number): undefined
  function YGNodeStyleSetPositionType(node: YGNodeRef, positionType: number): undefined
  function YGNodeStyleSetFlexWrap(node: YGNodeRef, flexWrap: number): undefined
  function YGNodeStyleSetOverflow(node: YGNodeRef, overflow: number): undefined
  function YGNodeStyleSetDisplay(node: YGNodeRef, display: number): undefined
  function YGNodeStyleSetFlex(node: YGNodeRef, flex: number): undefined
  function YGNodeStyleSetFlexGrow(node: YGNodeRef, flexGrow: number): undefined
  function YGNodeStyleSetFlexShrink(node: YGNodeRef, flexShrink: number): undefined
  function YGNodeStyleSetFlexBasis(node: YGNodeRef, flexBasis: number): undefined
  function YGNodeStyleSetFlexBasisPercent(node: YGNodeRef, flexBasis: number): undefined
  function YGNodeStyleSetFlexBasisAuto(node: YGNodeRef): undefined
  function YGNodeStyleSetFlexBasisMaxContent(node: YGNodeRef): undefined
  function YGNodeStyleSetFlexBasisFitContent(node: YGNodeRef): undefined
  function YGNodeStyleSetFlexBasisStretch(node: YGNodeRef): undefined
  function YGNodeStyleSetPosition(node: YGNodeRef, edge: number, position: number): undefined
  function YGNodeStyleSetPositionPercent(node: YGNodeRef, edge: number, position: number): undefined
  function YGNodeStyleSetMargin(node: YGNodeRef, edge: number, margin: number): undefined
  function YGNodeStyleSetMarginPercent(node: YGNodeRef, edge: number, margin: number): undefined
  function YGNodeStyleSetMarginAuto(node: YGNodeRef, edge: number): undefined
  function YGNodeStyleSetPadding(node: YGNodeRef, edge: number, padding: number): undefined
  function YGNodeStyleSetPaddingPercent(node: YGNodeRef, edge: number, padding: number): undefined
  function YGNodeStyleSetBorder(node: YGNodeRef, edge: number, border: number): undefined
  function YGNodeStyleSetWidth(node: YGNodeRef, width: number): undefined
  function YGNodeStyleSetWidthPercent(node: YGNodeRef, width: number): undefined
  function YGNodeStyleSetWidthAuto(node: YGNodeRef): undefined
  function YGNodeStyleSetHeight(node: YGNodeRef, height: number): undefined
  function YGNodeStyleSetHeightPercent(node: YGNodeRef, height: number): undefined
  function YGNodeStyleSetHeightAuto(node: YGNodeRef): undefined
  function YGNodeStyleSetMinWidth(node: YGNodeRef, minWidth: number): undefined
  function YGNodeStyleSetMinWidthPercent(node: YGNodeRef, minWidth: number): undefined
  function YGNodeStyleSetMinWidthMaxContent(node: YGNodeRef): undefined
  function YGNodeStyleSetMinWidthFitContent(node: YGNodeRef): undefined
  function YGNodeStyleSetMinWidthStretch(node: YGNodeRef): undefined
  function YGNodeStyleSetMinHeight(node: YGNodeRef, minHeight: number): undefined
  function YGNodeStyleSetMinHeightPercent(node: YGNodeRef, minHeight: number): undefined
  function YGNodeStyleSetMinHeightMaxContent(node: YGNodeRef): undefined
  function YGNodeStyleSetMinHeightFitContent(node: YGNodeRef): undefined
  function YGNodeStyleSetMinHeightStretch(node: YGNodeRef): undefined
  function YGNodeStyleSetMaxWidth(node: YGNodeRef, maxWidth: number): undefined
  function YGNodeStyleSetMaxWidthPercent(node: YGNodeRef, maxWidth: number): undefined
  function YGNodeStyleSetMaxWidthMaxContent(node: YGNodeRef): undefined
  function YGNodeStyleSetMaxWidthFitContent(node: YGNodeRef): undefined
  function YGNodeStyleSetMaxWidthStretch(node: YGNodeRef): undefined
  function YGNodeStyleSetMaxHeight(node: YGNodeRef, maxHeight: number): undefined
  function YGNodeStyleSetMaxHeightPercent(node: YGNodeRef, maxHeight: number): undefined
  function YGNodeStyleSetMaxHeightMaxContent(node: YGNodeRef): undefined
  function YGNodeStyleSetMaxHeightFitContent(node: YGNodeRef): undefined
  function YGNodeStyleSetMaxHeightStretch(node: YGNodeRef): undefined
  function YGNodeStyleSetAspectRatio(node: YGNodeRef, aspectRatio: number): undefined
  function YGNodeStyleSetGap(node: YGNodeRef, gutter: number, gapLength: number): undefined
  function YGNodeStyleSetGapPercent(node: YGNodeRef, gutter: number, gapLength: number): undefined
  function YGNodeStyleGetFlexDirection(node: YGNodeRef): number
  function YGNodeStyleGetJustifyContent(node: YGNodeRef): number
  function YGNodeStyleGetAlignItems(node: YGNodeRef): number
  function YGNodeStyleGetAlignSelf(node: YGNodeRef): number
  function YGNodeStyleGetPositionType(node: YGNodeRef): number
  function YGNodeStyleGetFlexWrap(node: YGNodeRef): number
  function YGNodeStyleGetFlexGrow(node: YGNodeRef): number
  function YGNodeStyleGetFlexShrink(node: YGNodeRef): number
  function YGNodeStyleGetFlexBasis(node: YGNodeRef): { value: number; unit: number }
  function YGNodeStyleGetWidth(node: YGNodeRef): { value: number; unit: number }
  function YGNodeStyleGetHeight(node: YGNodeRef): { value: number; unit: number }
  function YGNodeStyleGetMinWidth(node: YGNodeRef): { value: number; unit: number }
  function YGNodeStyleGetMinHeight(node: YGNodeRef): { value: number; unit: number }
  function YGNodeStyleGetMaxWidth(node: YGNodeRef): { value: number; unit: number }
  function YGNodeStyleGetMaxHeight(node: YGNodeRef): { value: number; unit: number }
  function YGNodeStyleGetPosition(node: YGNodeRef, edge: number): { value: number; unit: number }
  function YGNodeStyleGetMargin(node: YGNodeRef, edge: number): { value: number; unit: number }
  function YGNodeStyleGetPadding(node: YGNodeRef, edge: number): { value: number; unit: number }
  function YGNodeStyleGetGap(node: YGNodeRef, gutter: number): { value: number; unit: number }
  function YGNodeGetLiveCount(): number
  function YGGetUndefined(): number
  function YGNodeSetBaselineValue(node: YGNodeRef, baseline: number): undefined
  function YGNodeClearBaselineValue(node: YGNodeRef): undefined
}
