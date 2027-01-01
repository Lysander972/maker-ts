/** @noSelf */
declare module 'maker/internal' {
  /** Get the default Yoga configuration. */
  function YGConfigGetDefault(): YGConfigRef
  /**
   * Set the point scale factor for layout rounding.
   * This controls the density of the grid used for layout rounding.
   * Set to scale factor (e.g. 2.0 for 2x displays) to ensure pixel-perfect alignment.
   */
  function YGConfigSetPointScaleFactor(
    config: YGConfigRef,
    pixelsInPoint: number,
  ): LuaMultiReturn<[undefined]>
  /** Get the current point scale factor. */
  function YGConfigGetPointScaleFactor(config: YGConfigRef): number
  /** Create a new Yoga layout node. */
  function YGNodeNew(): YGNodeRef
  /** Free a Yoga node and all its children recursively. */
  function YGNodeFreeRecursive(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Free a single Yoga node (does not free children). */
  function YGNodeFree(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Reset node to default state. */
  function YGNodeReset(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Insert a child node at the given index. */
  function YGNodeInsertChild(
    node: YGNodeRef,
    child: YGNodeRef,
    index: number,
  ): LuaMultiReturn<[undefined]>
  /** Remove a child node. */
  function YGNodeRemoveChild(node: YGNodeRef, child: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Remove all children from a node. */
  function YGNodeRemoveAllChildren(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Get child node at index. */
  function YGNodeGetChild(node: YGNodeRef, index: number): YGNodeRef
  /** Get the number of children. */
  function YGNodeGetChildCount(node: YGNodeRef): number
  /** Get the parent of a node. */
  function YGNodeGetParent(node: YGNodeRef): YGNodeRef
  /** Calculate layout for the tree rooted at node. */
  function YGNodeCalculateLayout(
    node: YGNodeRef,
    availableWidth: number,
    availableHeight: number,
    direction?: number,
  ): LuaMultiReturn<[undefined]>
  /** Mark the node as dirty (needs recalculation). */
  function YGNodeMarkDirty(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Check if node is dirty. */
  function YGNodeIsDirty(node: YGNodeRef): boolean
  /** Get computed left position. */
  function YGNodeLayoutGetLeft(node: YGNodeRef): number
  /** Get computed top position. */
  function YGNodeLayoutGetTop(node: YGNodeRef): number
  /** Get computed right position. */
  function YGNodeLayoutGetRight(node: YGNodeRef): number
  /** Get computed bottom position. */
  function YGNodeLayoutGetBottom(node: YGNodeRef): number
  /** Get computed width. */
  function YGNodeLayoutGetWidth(node: YGNodeRef): number
  /** Get computed height. */
  function YGNodeLayoutGetHeight(node: YGNodeRef): number
  /** Get computed margin for an edge. */
  function YGNodeLayoutGetMargin(node: YGNodeRef, edge: number): number
  /** Get computed padding for an edge. */
  function YGNodeLayoutGetPadding(node: YGNodeRef, edge: number): number
  /** Get computed border for an edge. */
  function YGNodeLayoutGetBorder(node: YGNodeRef, edge: number): number
  /** Set the direction. */
  function YGNodeStyleSetDirection(node: YGNodeRef, direction: number): LuaMultiReturn<[undefined]>
  /** Set the flex direction. */
  function YGNodeStyleSetFlexDirection(
    node: YGNodeRef,
    flexDirection: number,
  ): LuaMultiReturn<[undefined]>
  /** Set justify content. */
  function YGNodeStyleSetJustifyContent(
    node: YGNodeRef,
    justifyContent: number,
  ): LuaMultiReturn<[undefined]>
  /** Set align content. */
  function YGNodeStyleSetAlignContent(
    node: YGNodeRef,
    alignContent: number,
  ): LuaMultiReturn<[undefined]>
  /** Set align items. */
  function YGNodeStyleSetAlignItems(
    node: YGNodeRef,
    alignItems: number,
  ): LuaMultiReturn<[undefined]>
  /** Set align self. */
  function YGNodeStyleSetAlignSelf(node: YGNodeRef, alignSelf: number): LuaMultiReturn<[undefined]>
  /** Set position type. */
  function YGNodeStyleSetPositionType(
    node: YGNodeRef,
    positionType: number,
  ): LuaMultiReturn<[undefined]>
  /** Set flex wrap. */
  function YGNodeStyleSetFlexWrap(node: YGNodeRef, flexWrap: number): LuaMultiReturn<[undefined]>
  /** Set overflow. */
  function YGNodeStyleSetOverflow(node: YGNodeRef, overflow: number): LuaMultiReturn<[undefined]>
  /** Set display. */
  function YGNodeStyleSetDisplay(node: YGNodeRef, display: number): LuaMultiReturn<[undefined]>
  /** Set flex value. */
  function YGNodeStyleSetFlex(node: YGNodeRef, flex: number): LuaMultiReturn<[undefined]>
  /** Set flex grow. */
  function YGNodeStyleSetFlexGrow(node: YGNodeRef, flexGrow: number): LuaMultiReturn<[undefined]>
  /** Set flex shrink. */
  function YGNodeStyleSetFlexShrink(
    node: YGNodeRef,
    flexShrink: number,
  ): LuaMultiReturn<[undefined]>
  /** Set flex basis (point value). */
  function YGNodeStyleSetFlexBasis(node: YGNodeRef, flexBasis: number): LuaMultiReturn<[undefined]>
  /** Set flex basis (percent value). */
  function YGNodeStyleSetFlexBasisPercent(
    node: YGNodeRef,
    flexBasis: number,
  ): LuaMultiReturn<[undefined]>
  /** Set flex basis to auto. */
  function YGNodeStyleSetFlexBasisAuto(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set flex basis to max-content. */
  function YGNodeStyleSetFlexBasisMaxContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set flex basis to fit-content. */
  function YGNodeStyleSetFlexBasisFitContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set flex basis to stretch. */
  function YGNodeStyleSetFlexBasisStretch(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set position (point value). */
  function YGNodeStyleSetPosition(
    node: YGNodeRef,
    edge: number,
    position: number,
  ): LuaMultiReturn<[undefined]>
  /** Set position (percent value). */
  function YGNodeStyleSetPositionPercent(
    node: YGNodeRef,
    edge: number,
    position: number,
  ): LuaMultiReturn<[undefined]>
  /** Set margin (point value). */
  function YGNodeStyleSetMargin(
    node: YGNodeRef,
    edge: number,
    margin: number,
  ): LuaMultiReturn<[undefined]>
  /** Set margin (percent value). */
  function YGNodeStyleSetMarginPercent(
    node: YGNodeRef,
    edge: number,
    margin: number,
  ): LuaMultiReturn<[undefined]>
  /** Set margin to auto. */
  function YGNodeStyleSetMarginAuto(node: YGNodeRef, edge: number): LuaMultiReturn<[undefined]>
  /** Set padding (point value). */
  function YGNodeStyleSetPadding(
    node: YGNodeRef,
    edge: number,
    padding: number,
  ): LuaMultiReturn<[undefined]>
  /** Set padding (percent value). */
  function YGNodeStyleSetPaddingPercent(
    node: YGNodeRef,
    edge: number,
    padding: number,
  ): LuaMultiReturn<[undefined]>
  /** Set border width. */
  function YGNodeStyleSetBorder(
    node: YGNodeRef,
    edge: number,
    border: number,
  ): LuaMultiReturn<[undefined]>
  /** Set width (point value). */
  function YGNodeStyleSetWidth(node: YGNodeRef, width: number): LuaMultiReturn<[undefined]>
  /** Set width (percent value). */
  function YGNodeStyleSetWidthPercent(node: YGNodeRef, width: number): LuaMultiReturn<[undefined]>
  /** Set width to auto. */
  function YGNodeStyleSetWidthAuto(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set height (point value). */
  function YGNodeStyleSetHeight(node: YGNodeRef, height: number): LuaMultiReturn<[undefined]>
  /** Set height (percent value). */
  function YGNodeStyleSetHeightPercent(node: YGNodeRef, height: number): LuaMultiReturn<[undefined]>
  /** Set height to auto. */
  function YGNodeStyleSetHeightAuto(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set min width. */
  function YGNodeStyleSetMinWidth(node: YGNodeRef, minWidth: number): LuaMultiReturn<[undefined]>
  /** Set min width (percent). */
  function YGNodeStyleSetMinWidthPercent(
    node: YGNodeRef,
    minWidth: number,
  ): LuaMultiReturn<[undefined]>
  /** Set min width to max-content. */
  function YGNodeStyleSetMinWidthMaxContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set min width to fit-content. */
  function YGNodeStyleSetMinWidthFitContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set min width to stretch. */
  function YGNodeStyleSetMinWidthStretch(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set min height. */
  function YGNodeStyleSetMinHeight(node: YGNodeRef, minHeight: number): LuaMultiReturn<[undefined]>
  /** Set min height (percent). */
  function YGNodeStyleSetMinHeightPercent(
    node: YGNodeRef,
    minHeight: number,
  ): LuaMultiReturn<[undefined]>
  /** Set min height to max-content. */
  function YGNodeStyleSetMinHeightMaxContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set min height to fit-content. */
  function YGNodeStyleSetMinHeightFitContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set min height to stretch. */
  function YGNodeStyleSetMinHeightStretch(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set max width. */
  function YGNodeStyleSetMaxWidth(node: YGNodeRef, maxWidth: number): LuaMultiReturn<[undefined]>
  /** Set max width (percent). */
  function YGNodeStyleSetMaxWidthPercent(
    node: YGNodeRef,
    maxWidth: number,
  ): LuaMultiReturn<[undefined]>
  /** Set max width to max-content. */
  function YGNodeStyleSetMaxWidthMaxContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set max width to fit-content. */
  function YGNodeStyleSetMaxWidthFitContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set max width to stretch. */
  function YGNodeStyleSetMaxWidthStretch(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set max height. */
  function YGNodeStyleSetMaxHeight(node: YGNodeRef, maxHeight: number): LuaMultiReturn<[undefined]>
  /** Set max height (percent). */
  function YGNodeStyleSetMaxHeightPercent(
    node: YGNodeRef,
    maxHeight: number,
  ): LuaMultiReturn<[undefined]>
  /** Set max height to max-content. */
  function YGNodeStyleSetMaxHeightMaxContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set max height to fit-content. */
  function YGNodeStyleSetMaxHeightFitContent(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set max height to stretch. */
  function YGNodeStyleSetMaxHeightStretch(node: YGNodeRef): LuaMultiReturn<[undefined]>
  /** Set aspect ratio. */
  function YGNodeStyleSetAspectRatio(
    node: YGNodeRef,
    aspectRatio: number,
  ): LuaMultiReturn<[undefined]>
  /** Set gap (point value). */
  function YGNodeStyleSetGap(
    node: YGNodeRef,
    gutter: number,
    gapLength: number,
  ): LuaMultiReturn<[undefined]>
  /** Set gap (percent value). */
  function YGNodeStyleSetGapPercent(
    node: YGNodeRef,
    gutter: number,
    gapLength: number,
  ): LuaMultiReturn<[undefined]>
  /** Get flex direction. */
  function YGNodeStyleGetFlexDirection(node: YGNodeRef): number
  /** Get justify content. */
  function YGNodeStyleGetJustifyContent(node: YGNodeRef): number
  /** Get align items. */
  function YGNodeStyleGetAlignItems(node: YGNodeRef): number
  /** Get align self. */
  function YGNodeStyleGetAlignSelf(node: YGNodeRef): number
  /** Get position type. */
  function YGNodeStyleGetPositionType(node: YGNodeRef): number
  /** Get flex wrap. */
  function YGNodeStyleGetFlexWrap(node: YGNodeRef): number
  /** Get flex grow. */
  function YGNodeStyleGetFlexGrow(node: YGNodeRef): number
  /** Get flex shrink. */
  function YGNodeStyleGetFlexShrink(node: YGNodeRef): number
  /** Get flex basis (returns table {value, unit}). */
  function YGNodeStyleGetFlexBasis(node: YGNodeRef): { value: number; unit: number }
  /** Get width (returns table {value, unit}). */
  function YGNodeStyleGetWidth(node: YGNodeRef): { value: number; unit: number }
  /** Get height (returns table {value, unit}). */
  function YGNodeStyleGetHeight(node: YGNodeRef): { value: number; unit: number }
  /** Get min width (returns table {value, unit}). */
  function YGNodeStyleGetMinWidth(node: YGNodeRef): { value: number; unit: number }
  /** Get min height (returns table {value, unit}). */
  function YGNodeStyleGetMinHeight(node: YGNodeRef): { value: number; unit: number }
  /** Get max width (returns table {value, unit}). */
  function YGNodeStyleGetMaxWidth(node: YGNodeRef): { value: number; unit: number }
  /** Get max height (returns table {value, unit}). */
  function YGNodeStyleGetMaxHeight(node: YGNodeRef): { value: number; unit: number }
  /** Get position (returns table {value, unit}). */
  function YGNodeStyleGetPosition(node: YGNodeRef, edge: number): { value: number; unit: number }
  /** Get margin (returns table {value, unit}). */
  function YGNodeStyleGetMargin(node: YGNodeRef, edge: number): { value: number; unit: number }
  /** Get padding (returns table {value, unit}). */
  function YGNodeStyleGetPadding(node: YGNodeRef, edge: number): { value: number; unit: number }
  /** Get gap (returns table {value, unit}). */
  function YGNodeStyleGetGap(node: YGNodeRef, gutter: number): { value: number; unit: number }
  /** Get the number of live YGNode instances (for debugging). */
  function YGNodeGetLiveCount(): number
  /**
   * Get the YGUndefined value (NaN).
   * Used to specify unconstrained dimensions in YGNodeCalculateLayout.
   */
  function YGGetUndefined(): number
  /**
   * Set a fixed baseline value for a node.
   * Enables alignItems="baseline" alignment by telling Yoga the text baseline offset.
   * @param node - The Yoga node
   * @param baseline - The baseline offset from the top of the node (paddingTop + ascender)
   */
  function YGNodeSetBaselineValue(node: YGNodeRef, baseline: number): LuaMultiReturn<[undefined]>
  /**
   * Clear the baseline value for a node (disables baseline alignment).
   * @param node - The Yoga node
   */
  function YGNodeClearBaselineValue(node: YGNodeRef): LuaMultiReturn<[undefined]>
}
