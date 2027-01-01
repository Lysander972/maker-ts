/** @noSelf */
declare module 'maker/internal' {
  function YGConfigGetDefault(): YGConfigRef
  function YGConfigSetPointScaleFactor(
    config: YGConfigRef,
    pixelsInPoint: number,
  ): LuaMultiReturn<[undefined]>
  function YGConfigGetPointScaleFactor(config: YGConfigRef): number
  function YGNodeNew(): YGNodeRef
  function YGNodeFreeRecursive(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeFree(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeReset(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeInsertChild(
    node: YGNodeRef,
    child: YGNodeRef,
    index: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeRemoveChild(node: YGNodeRef, child: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeRemoveAllChildren(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeGetChild(node: YGNodeRef, index: number): YGNodeRef
  function YGNodeGetChildCount(node: YGNodeRef): number
  function YGNodeGetParent(node: YGNodeRef): YGNodeRef
  function YGNodeCalculateLayout(
    node: YGNodeRef,
    availableWidth: number,
    availableHeight: number,
    direction?: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeMarkDirty(node: YGNodeRef): LuaMultiReturn<[undefined]>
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
  function YGNodeStyleSetDirection(node: YGNodeRef, direction: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetFlexDirection(
    node: YGNodeRef,
    flexDirection: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetJustifyContent(
    node: YGNodeRef,
    justifyContent: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetAlignContent(
    node: YGNodeRef,
    alignContent: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetAlignItems(
    node: YGNodeRef,
    alignItems: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetAlignSelf(node: YGNodeRef, alignSelf: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetPositionType(
    node: YGNodeRef,
    positionType: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetFlexWrap(node: YGNodeRef, flexWrap: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetOverflow(node: YGNodeRef, overflow: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetDisplay(node: YGNodeRef, display: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetFlex(node: YGNodeRef, flex: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetFlexGrow(node: YGNodeRef, flexGrow: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetFlexShrink(
    node: YGNodeRef,
    flexShrink: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetFlexBasis(node: YGNodeRef, flexBasis: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetFlexBasisPercent(
    node: YGNodeRef,
    flexBasis: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetFlexBasisAuto(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetFlexBasisMaxContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetFlexBasisFitContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetFlexBasisStretch(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetPosition(
    node: YGNodeRef,
    edge: number,
    position: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetPositionPercent(
    node: YGNodeRef,
    edge: number,
    position: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMargin(
    node: YGNodeRef,
    edge: number,
    margin: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMarginPercent(
    node: YGNodeRef,
    edge: number,
    margin: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMarginAuto(node: YGNodeRef, edge: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetPadding(
    node: YGNodeRef,
    edge: number,
    padding: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetPaddingPercent(
    node: YGNodeRef,
    edge: number,
    padding: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetBorder(
    node: YGNodeRef,
    edge: number,
    border: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetWidth(node: YGNodeRef, width: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetWidthPercent(node: YGNodeRef, width: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetWidthAuto(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetHeight(node: YGNodeRef, height: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetHeightPercent(node: YGNodeRef, height: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetHeightAuto(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMinWidth(node: YGNodeRef, minWidth: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMinWidthPercent(
    node: YGNodeRef,
    minWidth: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMinWidthMaxContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMinWidthFitContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMinWidthStretch(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMinHeight(node: YGNodeRef, minHeight: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMinHeightPercent(
    node: YGNodeRef,
    minHeight: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMinHeightMaxContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMinHeightFitContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMinHeightStretch(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMaxWidth(node: YGNodeRef, maxWidth: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMaxWidthPercent(
    node: YGNodeRef,
    maxWidth: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMaxWidthMaxContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMaxWidthFitContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMaxWidthStretch(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMaxHeight(node: YGNodeRef, maxHeight: number): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMaxHeightPercent(
    node: YGNodeRef,
    maxHeight: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMaxHeightMaxContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMaxHeightFitContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetMaxHeightStretch(node: YGNodeRef): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetAspectRatio(
    node: YGNodeRef,
    aspectRatio: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetGap(
    node: YGNodeRef,
    gutter: number,
    gapLength: number,
  ): LuaMultiReturn<[undefined]>
  function YGNodeStyleSetGapPercent(
    node: YGNodeRef,
    gutter: number,
    gapLength: number,
  ): LuaMultiReturn<[undefined]>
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
  function YGNodeSetBaselineValue(node: YGNodeRef, baseline: number): LuaMultiReturn<[undefined]>
  function YGNodeClearBaselineValue(node: YGNodeRef): LuaMultiReturn<[undefined]>
}
