import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/YogaLayout
// -- Global functions
// --- Get the default Yoga configuration.
// ---@return YGConfigRef
// --- Set the point scale factor for layout rounding.
// --- This controls the density of the grid used for layout rounding.
// --- Set to scale factor (e.g. 2.0 for 2x displays) to ensure pixel-perfect alignment.
// ---@param config YGConfigRef
// ---@param pixelsInPoint number
// ---@return nil
// --- Get the current point scale factor.
// ---@param config YGConfigRef
// ---@return number
// --- Create a new Yoga layout node.
// ---@return YGNodeRef
// --- Free a Yoga node and all its children recursively.
// ---@param node YGNodeRef
// ---@return nil
// --- Free a single Yoga node (does not free children).
// ---@param node YGNodeRef
// ---@return nil
// --- Reset node to default state.
// ---@param node YGNodeRef
// ---@return nil
// --- Insert a child node at the given index.
// ---@param node YGNodeRef
// ---@param child YGNodeRef
// ---@param index integer
// ---@return nil
// --- Remove a child node.
// ---@param node YGNodeRef
// ---@param child YGNodeRef
// ---@return nil
// --- Remove all children from a node.
// ---@param node YGNodeRef
// ---@return nil
// --- Get child node at index.
// ---@param node YGNodeRef
// ---@param index integer
// ---@return YGNodeRef
// --- Get the number of children.
// ---@param node YGNodeRef
// ---@return integer
// --- Get the parent of a node.
// ---@param node YGNodeRef
// ---@return YGNodeRef
// --- Calculate layout for the tree rooted at node.
// ---@param node YGNodeRef
// ---@param availableWidth number
// ---@param availableHeight number
// ---@param direction? integer
// ---@return nil
// --- Mark the node as dirty (needs recalculation).
// ---@param node YGNodeRef
// ---@return nil
// --- Check if node is dirty.
// ---@param node YGNodeRef
// ---@return boolean
// --- Get computed left position.
// ---@param node YGNodeRef
// ---@return number
// --- Get computed top position.
// ---@param node YGNodeRef
// ---@return number
// --- Get computed right position.
// ---@param node YGNodeRef
// ---@return number
// --- Get computed bottom position.
// ---@param node YGNodeRef
// ---@return number
// --- Get computed width.
// ---@param node YGNodeRef
// ---@return number
// --- Get computed height.
// ---@param node YGNodeRef
// ---@return number
// --- Get computed margin for an edge.
// ---@param node YGNodeRef
// ---@param edge integer
// ---@return number
// --- Get computed padding for an edge.
// ---@param node YGNodeRef
// ---@param edge integer
// ---@return number
// --- Get computed border for an edge.
// ---@param node YGNodeRef
// ---@param edge integer
// ---@return number
// --- Set the direction.
// ---@param node YGNodeRef
// ---@param direction integer
// ---@return nil
// --- Set the flex direction.
// ---@param node YGNodeRef
// ---@param flexDirection integer
// ---@return nil
// --- Set justify content.
// ---@param node YGNodeRef
// ---@param justifyContent integer
// ---@return nil
// --- Set align content.
// ---@param node YGNodeRef
// ---@param alignContent integer
// ---@return nil
// --- Set align items.
// ---@param node YGNodeRef
// ---@param alignItems integer
// ---@return nil
// --- Set align self.
// ---@param node YGNodeRef
// ---@param alignSelf integer
// ---@return nil
// --- Set position type.
// ---@param node YGNodeRef
// ---@param positionType integer
// ---@return nil
// --- Set flex wrap.
// ---@param node YGNodeRef
// ---@param flexWrap integer
// ---@return nil
// --- Set overflow.
// ---@param node YGNodeRef
// ---@param overflow integer
// ---@return nil
// --- Set display.
// ---@param node YGNodeRef
// ---@param display integer
// ---@return nil
// --- Set flex value.
// ---@param node YGNodeRef
// ---@param flex number
// ---@return nil
// --- Set flex grow.
// ---@param node YGNodeRef
// ---@param flexGrow number
// ---@return nil
// --- Set flex shrink.
// ---@param node YGNodeRef
// ---@param flexShrink number
// ---@return nil
// --- Set flex basis (point value).
// ---@param node YGNodeRef
// ---@param flexBasis number
// ---@return nil
// --- Set flex basis (percent value).
// ---@param node YGNodeRef
// ---@param flexBasis number
// ---@return nil
// --- Set flex basis to auto.
// ---@param node YGNodeRef
// ---@return nil
// --- Set flex basis to max-content.
// ---@param node YGNodeRef
// ---@return nil
// --- Set flex basis to fit-content.
// ---@param node YGNodeRef
// ---@return nil
// --- Set flex basis to stretch.
// ---@param node YGNodeRef
// ---@return nil
// --- Set position (point value).
// ---@param node YGNodeRef
// ---@param edge integer
// ---@param position number
// ---@return nil
// --- Set position (percent value).
// ---@param node YGNodeRef
// ---@param edge integer
// ---@param position number
// ---@return nil
// --- Set margin (point value).
// ---@param node YGNodeRef
// ---@param edge integer
// ---@param margin number
// ---@return nil
// --- Set margin (percent value).
// ---@param node YGNodeRef
// ---@param edge integer
// ---@param margin number
// ---@return nil
// --- Set margin to auto.
// ---@param node YGNodeRef
// ---@param edge integer
// ---@return nil
// --- Set padding (point value).
// ---@param node YGNodeRef
// ---@param edge integer
// ---@param padding number
// ---@return nil
// --- Set padding (percent value).
// ---@param node YGNodeRef
// ---@param edge integer
// ---@param padding number
// ---@return nil
// --- Set border width.
// ---@param node YGNodeRef
// ---@param edge integer
// ---@param border number
// ---@return nil
// --- Set width (point value).
// ---@param node YGNodeRef
// ---@param width number
// ---@return nil
// --- Set width (percent value).
// ---@param node YGNodeRef
// ---@param width number
// ---@return nil
// --- Set width to auto.
// ---@param node YGNodeRef
// ---@return nil
// --- Set height (point value).
// ---@param node YGNodeRef
// ---@param height number
// ---@return nil
// --- Set height (percent value).
// ---@param node YGNodeRef
// ---@param height number
// ---@return nil
// --- Set height to auto.
// ---@param node YGNodeRef
// ---@return nil
// --- Set min width.
// ---@param node YGNodeRef
// ---@param minWidth number
// ---@return nil
// --- Set min width (percent).
// ---@param node YGNodeRef
// ---@param minWidth number
// ---@return nil
// --- Set min width to max-content.
// ---@param node YGNodeRef
// ---@return nil
// --- Set min width to fit-content.
// ---@param node YGNodeRef
// ---@return nil
// --- Set min width to stretch.
// ---@param node YGNodeRef
// ---@return nil
// --- Set min height.
// ---@param node YGNodeRef
// ---@param minHeight number
// ---@return nil
// --- Set min height (percent).
// ---@param node YGNodeRef
// ---@param minHeight number
// ---@return nil
// --- Set min height to max-content.
// ---@param node YGNodeRef
// ---@return nil
// --- Set min height to fit-content.
// ---@param node YGNodeRef
// ---@return nil
// --- Set min height to stretch.
// ---@param node YGNodeRef
// ---@return nil
// --- Set max width.
// ---@param node YGNodeRef
// ---@param maxWidth number
// ---@return nil
// --- Set max width (percent).
// ---@param node YGNodeRef
// ---@param maxWidth number
// ---@return nil
// --- Set max width to max-content.
// ---@param node YGNodeRef
// ---@return nil
// --- Set max width to fit-content.
// ---@param node YGNodeRef
// ---@return nil
// --- Set max width to stretch.
// ---@param node YGNodeRef
// ---@return nil
// --- Set max height.
// ---@param node YGNodeRef
// ---@param maxHeight number
// ---@return nil
// --- Set max height (percent).
// ---@param node YGNodeRef
// ---@param maxHeight number
// ---@return nil
// --- Set max height to max-content.
// ---@param node YGNodeRef
// ---@return nil
// --- Set max height to fit-content.
// ---@param node YGNodeRef
// ---@return nil
// --- Set max height to stretch.
// ---@param node YGNodeRef
// ---@return nil
// --- Set aspect ratio.
// ---@param node YGNodeRef
// ---@param aspectRatio number
// ---@return nil
// --- Set gap (point value).
// ---@param node YGNodeRef
// ---@param gutter integer
// ---@param gapLength number
// ---@return nil
// --- Set gap (percent value).
// ---@param node YGNodeRef
// ---@param gutter integer
// ---@param gapLength number
// ---@return nil
// --- Get flex direction.
// ---@param node YGNodeRef
// ---@return integer
// --- Get justify content.
// ---@param node YGNodeRef
// ---@return integer
// --- Get align items.
// ---@param node YGNodeRef
// ---@return integer
// --- Get align self.
// ---@param node YGNodeRef
// ---@return integer
// --- Get position type.
// ---@param node YGNodeRef
// ---@return integer
// --- Get flex wrap.
// ---@param node YGNodeRef
// ---@return integer
// --- Get flex grow.
// ---@param node YGNodeRef
// ---@return number
// --- Get flex shrink.
// ---@param node YGNodeRef
// ---@return number
// --- Get flex basis (returns table {value, unit}).
// ---@param node YGNodeRef
// ---@return {value: number, unit: integer}
// --- Get width (returns table {value, unit}).
// ---@param node YGNodeRef
// ---@return {value: number, unit: integer}
// --- Get height (returns table {value, unit}).
// ---@param node YGNodeRef
// ---@return {value: number, unit: integer}
// --- Get min width (returns table {value, unit}).
// ---@param node YGNodeRef
// ---@return {value: number, unit: integer}
// --- Get min height (returns table {value, unit}).
// ---@param node YGNodeRef
// ---@return {value: number, unit: integer}
// --- Get max width (returns table {value, unit}).
// ---@param node YGNodeRef
// ---@return {value: number, unit: integer}
// --- Get max height (returns table {value, unit}).
// ---@param node YGNodeRef
// ---@return {value: number, unit: integer}
// --- Get position (returns table {value, unit}).
// ---@param node YGNodeRef
// ---@param edge integer
// ---@return {value: number, unit: integer}
// --- Get margin (returns table {value, unit}).
// ---@param node YGNodeRef
// ---@param edge integer
// ---@return {value: number, unit: integer}
// --- Get padding (returns table {value, unit}).
// ---@param node YGNodeRef
// ---@param edge integer
// ---@return {value: number, unit: integer}
// --- Get gap (returns table {value, unit}).
// ---@param node YGNodeRef
// ---@param gutter integer
// ---@return {value: number, unit: integer}
// --- Get the number of live YGNode instances (for debugging).
// ---@return integer
// --- Get the YGUndefined value (NaN).
// --- Used to specify unconstrained dimensions in YGNodeCalculateLayout.
// ---@return number
// --- Set a fixed baseline value for a node.
// --- Enables alignItems="baseline" alignment by telling Yoga the text baseline offset.
// ---@param node YGNodeRef The Yoga node
// ---@param baseline number The baseline offset from the top of the node (paddingTop + ascender)
// ---@return nil
// --- Clear the baseline value for a node (disables baseline alignment).
// ---@param node YGNodeRef The Yoga node
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 8,
      kind: 'function',
      owner: '',
      name: 'YGConfigGetDefault',
      documentation: 'Get the default Yoga configuration.',
      invocation: 'global',
      declaration: 'YGConfigGetDefault() end',
      annotations: ['@return YGConfigRef'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 16,
      kind: 'function',
      owner: '',
      name: 'YGConfigSetPointScaleFactor',
      documentation:
        'Set the point scale factor for layout rounding.\nThis controls the density of the grid used for layout rounding.\nSet to scale factor (e.g. 2.0 for 2x displays) to ensure pixel-perfect alignment.',
      invocation: 'global',
      declaration: 'YGConfigSetPointScaleFactor(config, pixelsInPoint) end',
      annotations: ['@param config YGConfigRef', '@param pixelsInPoint number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 21,
      kind: 'function',
      owner: '',
      name: 'YGConfigGetPointScaleFactor',
      documentation: 'Get the current point scale factor.',
      invocation: 'global',
      declaration: 'YGConfigGetPointScaleFactor(config) end',
      annotations: ['@param config YGConfigRef', '@return number'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 25,
      kind: 'function',
      owner: '',
      name: 'YGNodeNew',
      documentation: 'Create a new Yoga layout node.',
      invocation: 'global',
      declaration: 'YGNodeNew() end',
      annotations: ['@return YGNodeRef'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 30,
      kind: 'function',
      owner: '',
      name: 'YGNodeFreeRecursive',
      documentation: 'Free a Yoga node and all its children recursively.',
      invocation: 'global',
      declaration: 'YGNodeFreeRecursive(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 35,
      kind: 'function',
      owner: '',
      name: 'YGNodeFree',
      documentation: 'Free a single Yoga node (does not free children).',
      invocation: 'global',
      declaration: 'YGNodeFree(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 40,
      kind: 'function',
      owner: '',
      name: 'YGNodeReset',
      documentation: 'Reset node to default state.',
      invocation: 'global',
      declaration: 'YGNodeReset(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 47,
      kind: 'function',
      owner: '',
      name: 'YGNodeInsertChild',
      documentation: 'Insert a child node at the given index.',
      invocation: 'global',
      declaration: 'YGNodeInsertChild(node, child, index) end',
      annotations: [
        '@param node YGNodeRef',
        '@param child YGNodeRef',
        '@param index integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 53,
      kind: 'function',
      owner: '',
      name: 'YGNodeRemoveChild',
      documentation: 'Remove a child node.',
      invocation: 'global',
      declaration: 'YGNodeRemoveChild(node, child) end',
      annotations: ['@param node YGNodeRef', '@param child YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 58,
      kind: 'function',
      owner: '',
      name: 'YGNodeRemoveAllChildren',
      documentation: 'Remove all children from a node.',
      invocation: 'global',
      declaration: 'YGNodeRemoveAllChildren(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 64,
      kind: 'function',
      owner: '',
      name: 'YGNodeGetChild',
      documentation: 'Get child node at index.',
      invocation: 'global',
      declaration: 'YGNodeGetChild(node, index) end',
      annotations: ['@param node YGNodeRef', '@param index integer', '@return YGNodeRef'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 69,
      kind: 'function',
      owner: '',
      name: 'YGNodeGetChildCount',
      documentation: 'Get the number of children.',
      invocation: 'global',
      declaration: 'YGNodeGetChildCount(node) end',
      annotations: ['@param node YGNodeRef', '@return integer'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 74,
      kind: 'function',
      owner: '',
      name: 'YGNodeGetParent',
      documentation: 'Get the parent of a node.',
      invocation: 'global',
      declaration: 'YGNodeGetParent(node) end',
      annotations: ['@param node YGNodeRef', '@return YGNodeRef'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 82,
      kind: 'function',
      owner: '',
      name: 'YGNodeCalculateLayout',
      documentation: 'Calculate layout for the tree rooted at node.',
      invocation: 'global',
      declaration: 'YGNodeCalculateLayout(node, availableWidth, availableHeight, direction) end',
      annotations: [
        '@param node YGNodeRef',
        '@param availableWidth number',
        '@param availableHeight number',
        '@param direction? integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 87,
      kind: 'function',
      owner: '',
      name: 'YGNodeMarkDirty',
      documentation: 'Mark the node as dirty (needs recalculation).',
      invocation: 'global',
      declaration: 'YGNodeMarkDirty(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 92,
      kind: 'function',
      owner: '',
      name: 'YGNodeIsDirty',
      documentation: 'Check if node is dirty.',
      invocation: 'global',
      declaration: 'YGNodeIsDirty(node) end',
      annotations: ['@param node YGNodeRef', '@return boolean'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 97,
      kind: 'function',
      owner: '',
      name: 'YGNodeLayoutGetLeft',
      documentation: 'Get computed left position.',
      invocation: 'global',
      declaration: 'YGNodeLayoutGetLeft(node) end',
      annotations: ['@param node YGNodeRef', '@return number'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 102,
      kind: 'function',
      owner: '',
      name: 'YGNodeLayoutGetTop',
      documentation: 'Get computed top position.',
      invocation: 'global',
      declaration: 'YGNodeLayoutGetTop(node) end',
      annotations: ['@param node YGNodeRef', '@return number'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 107,
      kind: 'function',
      owner: '',
      name: 'YGNodeLayoutGetRight',
      documentation: 'Get computed right position.',
      invocation: 'global',
      declaration: 'YGNodeLayoutGetRight(node) end',
      annotations: ['@param node YGNodeRef', '@return number'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 112,
      kind: 'function',
      owner: '',
      name: 'YGNodeLayoutGetBottom',
      documentation: 'Get computed bottom position.',
      invocation: 'global',
      declaration: 'YGNodeLayoutGetBottom(node) end',
      annotations: ['@param node YGNodeRef', '@return number'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 117,
      kind: 'function',
      owner: '',
      name: 'YGNodeLayoutGetWidth',
      documentation: 'Get computed width.',
      invocation: 'global',
      declaration: 'YGNodeLayoutGetWidth(node) end',
      annotations: ['@param node YGNodeRef', '@return number'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 122,
      kind: 'function',
      owner: '',
      name: 'YGNodeLayoutGetHeight',
      documentation: 'Get computed height.',
      invocation: 'global',
      declaration: 'YGNodeLayoutGetHeight(node) end',
      annotations: ['@param node YGNodeRef', '@return number'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 128,
      kind: 'function',
      owner: '',
      name: 'YGNodeLayoutGetMargin',
      documentation: 'Get computed margin for an edge.',
      invocation: 'global',
      declaration: 'YGNodeLayoutGetMargin(node, edge) end',
      annotations: ['@param node YGNodeRef', '@param edge integer', '@return number'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 134,
      kind: 'function',
      owner: '',
      name: 'YGNodeLayoutGetPadding',
      documentation: 'Get computed padding for an edge.',
      invocation: 'global',
      declaration: 'YGNodeLayoutGetPadding(node, edge) end',
      annotations: ['@param node YGNodeRef', '@param edge integer', '@return number'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 140,
      kind: 'function',
      owner: '',
      name: 'YGNodeLayoutGetBorder',
      documentation: 'Get computed border for an edge.',
      invocation: 'global',
      declaration: 'YGNodeLayoutGetBorder(node, edge) end',
      annotations: ['@param node YGNodeRef', '@param edge integer', '@return number'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 146,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetDirection',
      documentation: 'Set the direction.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetDirection(node, direction) end',
      annotations: ['@param node YGNodeRef', '@param direction integer', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 152,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetFlexDirection',
      documentation: 'Set the flex direction.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetFlexDirection(node, flexDirection) end',
      annotations: ['@param node YGNodeRef', '@param flexDirection integer', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 158,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetJustifyContent',
      documentation: 'Set justify content.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetJustifyContent(node, justifyContent) end',
      annotations: ['@param node YGNodeRef', '@param justifyContent integer', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 164,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetAlignContent',
      documentation: 'Set align content.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetAlignContent(node, alignContent) end',
      annotations: ['@param node YGNodeRef', '@param alignContent integer', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 170,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetAlignItems',
      documentation: 'Set align items.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetAlignItems(node, alignItems) end',
      annotations: ['@param node YGNodeRef', '@param alignItems integer', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 176,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetAlignSelf',
      documentation: 'Set align self.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetAlignSelf(node, alignSelf) end',
      annotations: ['@param node YGNodeRef', '@param alignSelf integer', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 182,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetPositionType',
      documentation: 'Set position type.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetPositionType(node, positionType) end',
      annotations: ['@param node YGNodeRef', '@param positionType integer', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 188,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetFlexWrap',
      documentation: 'Set flex wrap.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetFlexWrap(node, flexWrap) end',
      annotations: ['@param node YGNodeRef', '@param flexWrap integer', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 194,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetOverflow',
      documentation: 'Set overflow.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetOverflow(node, overflow) end',
      annotations: ['@param node YGNodeRef', '@param overflow integer', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 200,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetDisplay',
      documentation: 'Set display.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetDisplay(node, display) end',
      annotations: ['@param node YGNodeRef', '@param display integer', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 206,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetFlex',
      documentation: 'Set flex value.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetFlex(node, flex) end',
      annotations: ['@param node YGNodeRef', '@param flex number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 212,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetFlexGrow',
      documentation: 'Set flex grow.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetFlexGrow(node, flexGrow) end',
      annotations: ['@param node YGNodeRef', '@param flexGrow number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 218,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetFlexShrink',
      documentation: 'Set flex shrink.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetFlexShrink(node, flexShrink) end',
      annotations: ['@param node YGNodeRef', '@param flexShrink number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 224,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetFlexBasis',
      documentation: 'Set flex basis (point value).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetFlexBasis(node, flexBasis) end',
      annotations: ['@param node YGNodeRef', '@param flexBasis number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 230,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetFlexBasisPercent',
      documentation: 'Set flex basis (percent value).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetFlexBasisPercent(node, flexBasis) end',
      annotations: ['@param node YGNodeRef', '@param flexBasis number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 235,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetFlexBasisAuto',
      documentation: 'Set flex basis to auto.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetFlexBasisAuto(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 240,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetFlexBasisMaxContent',
      documentation: 'Set flex basis to max-content.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetFlexBasisMaxContent(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 245,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetFlexBasisFitContent',
      documentation: 'Set flex basis to fit-content.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetFlexBasisFitContent(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 250,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetFlexBasisStretch',
      documentation: 'Set flex basis to stretch.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetFlexBasisStretch(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 257,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetPosition',
      documentation: 'Set position (point value).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetPosition(node, edge, position) end',
      annotations: [
        '@param node YGNodeRef',
        '@param edge integer',
        '@param position number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 264,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetPositionPercent',
      documentation: 'Set position (percent value).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetPositionPercent(node, edge, position) end',
      annotations: [
        '@param node YGNodeRef',
        '@param edge integer',
        '@param position number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 271,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMargin',
      documentation: 'Set margin (point value).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMargin(node, edge, margin) end',
      annotations: [
        '@param node YGNodeRef',
        '@param edge integer',
        '@param margin number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 278,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMarginPercent',
      documentation: 'Set margin (percent value).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMarginPercent(node, edge, margin) end',
      annotations: [
        '@param node YGNodeRef',
        '@param edge integer',
        '@param margin number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 284,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMarginAuto',
      documentation: 'Set margin to auto.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMarginAuto(node, edge) end',
      annotations: ['@param node YGNodeRef', '@param edge integer', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 291,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetPadding',
      documentation: 'Set padding (point value).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetPadding(node, edge, padding) end',
      annotations: [
        '@param node YGNodeRef',
        '@param edge integer',
        '@param padding number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 298,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetPaddingPercent',
      documentation: 'Set padding (percent value).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetPaddingPercent(node, edge, padding) end',
      annotations: [
        '@param node YGNodeRef',
        '@param edge integer',
        '@param padding number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 305,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetBorder',
      documentation: 'Set border width.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetBorder(node, edge, border) end',
      annotations: [
        '@param node YGNodeRef',
        '@param edge integer',
        '@param border number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 311,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetWidth',
      documentation: 'Set width (point value).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetWidth(node, width) end',
      annotations: ['@param node YGNodeRef', '@param width number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 317,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetWidthPercent',
      documentation: 'Set width (percent value).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetWidthPercent(node, width) end',
      annotations: ['@param node YGNodeRef', '@param width number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 322,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetWidthAuto',
      documentation: 'Set width to auto.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetWidthAuto(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 328,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetHeight',
      documentation: 'Set height (point value).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetHeight(node, height) end',
      annotations: ['@param node YGNodeRef', '@param height number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 334,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetHeightPercent',
      documentation: 'Set height (percent value).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetHeightPercent(node, height) end',
      annotations: ['@param node YGNodeRef', '@param height number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 339,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetHeightAuto',
      documentation: 'Set height to auto.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetHeightAuto(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 345,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMinWidth',
      documentation: 'Set min width.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMinWidth(node, minWidth) end',
      annotations: ['@param node YGNodeRef', '@param minWidth number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 351,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMinWidthPercent',
      documentation: 'Set min width (percent).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMinWidthPercent(node, minWidth) end',
      annotations: ['@param node YGNodeRef', '@param minWidth number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 356,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMinWidthMaxContent',
      documentation: 'Set min width to max-content.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMinWidthMaxContent(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 361,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMinWidthFitContent',
      documentation: 'Set min width to fit-content.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMinWidthFitContent(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 366,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMinWidthStretch',
      documentation: 'Set min width to stretch.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMinWidthStretch(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 372,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMinHeight',
      documentation: 'Set min height.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMinHeight(node, minHeight) end',
      annotations: ['@param node YGNodeRef', '@param minHeight number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 378,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMinHeightPercent',
      documentation: 'Set min height (percent).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMinHeightPercent(node, minHeight) end',
      annotations: ['@param node YGNodeRef', '@param minHeight number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 383,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMinHeightMaxContent',
      documentation: 'Set min height to max-content.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMinHeightMaxContent(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 388,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMinHeightFitContent',
      documentation: 'Set min height to fit-content.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMinHeightFitContent(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 393,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMinHeightStretch',
      documentation: 'Set min height to stretch.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMinHeightStretch(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 399,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMaxWidth',
      documentation: 'Set max width.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMaxWidth(node, maxWidth) end',
      annotations: ['@param node YGNodeRef', '@param maxWidth number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 405,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMaxWidthPercent',
      documentation: 'Set max width (percent).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMaxWidthPercent(node, maxWidth) end',
      annotations: ['@param node YGNodeRef', '@param maxWidth number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 410,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMaxWidthMaxContent',
      documentation: 'Set max width to max-content.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMaxWidthMaxContent(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 415,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMaxWidthFitContent',
      documentation: 'Set max width to fit-content.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMaxWidthFitContent(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 420,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMaxWidthStretch',
      documentation: 'Set max width to stretch.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMaxWidthStretch(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 426,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMaxHeight',
      documentation: 'Set max height.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMaxHeight(node, maxHeight) end',
      annotations: ['@param node YGNodeRef', '@param maxHeight number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 432,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMaxHeightPercent',
      documentation: 'Set max height (percent).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMaxHeightPercent(node, maxHeight) end',
      annotations: ['@param node YGNodeRef', '@param maxHeight number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 437,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMaxHeightMaxContent',
      documentation: 'Set max height to max-content.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMaxHeightMaxContent(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 442,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMaxHeightFitContent',
      documentation: 'Set max height to fit-content.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMaxHeightFitContent(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 447,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetMaxHeightStretch',
      documentation: 'Set max height to stretch.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetMaxHeightStretch(node) end',
      annotations: ['@param node YGNodeRef', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 453,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetAspectRatio',
      documentation: 'Set aspect ratio.',
      invocation: 'global',
      declaration: 'YGNodeStyleSetAspectRatio(node, aspectRatio) end',
      annotations: ['@param node YGNodeRef', '@param aspectRatio number', '@return nil'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 460,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetGap',
      documentation: 'Set gap (point value).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetGap(node, gutter, gapLength) end',
      annotations: [
        '@param node YGNodeRef',
        '@param gutter integer',
        '@param gapLength number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 467,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleSetGapPercent',
      documentation: 'Set gap (percent value).',
      invocation: 'global',
      declaration: 'YGNodeStyleSetGapPercent(node, gutter, gapLength) end',
      annotations: [
        '@param node YGNodeRef',
        '@param gutter integer',
        '@param gapLength number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 472,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetFlexDirection',
      documentation: 'Get flex direction.',
      invocation: 'global',
      declaration: 'YGNodeStyleGetFlexDirection(node) end',
      annotations: ['@param node YGNodeRef', '@return integer'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 477,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetJustifyContent',
      documentation: 'Get justify content.',
      invocation: 'global',
      declaration: 'YGNodeStyleGetJustifyContent(node) end',
      annotations: ['@param node YGNodeRef', '@return integer'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 482,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetAlignItems',
      documentation: 'Get align items.',
      invocation: 'global',
      declaration: 'YGNodeStyleGetAlignItems(node) end',
      annotations: ['@param node YGNodeRef', '@return integer'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 487,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetAlignSelf',
      documentation: 'Get align self.',
      invocation: 'global',
      declaration: 'YGNodeStyleGetAlignSelf(node) end',
      annotations: ['@param node YGNodeRef', '@return integer'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 492,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetPositionType',
      documentation: 'Get position type.',
      invocation: 'global',
      declaration: 'YGNodeStyleGetPositionType(node) end',
      annotations: ['@param node YGNodeRef', '@return integer'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 497,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetFlexWrap',
      documentation: 'Get flex wrap.',
      invocation: 'global',
      declaration: 'YGNodeStyleGetFlexWrap(node) end',
      annotations: ['@param node YGNodeRef', '@return integer'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 502,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetFlexGrow',
      documentation: 'Get flex grow.',
      invocation: 'global',
      declaration: 'YGNodeStyleGetFlexGrow(node) end',
      annotations: ['@param node YGNodeRef', '@return number'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 507,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetFlexShrink',
      documentation: 'Get flex shrink.',
      invocation: 'global',
      declaration: 'YGNodeStyleGetFlexShrink(node) end',
      annotations: ['@param node YGNodeRef', '@return number'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 512,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetFlexBasis',
      documentation: 'Get flex basis (returns table {value, unit}).',
      invocation: 'global',
      declaration: 'YGNodeStyleGetFlexBasis(node) end',
      annotations: ['@param node YGNodeRef', '@return {value: number, unit: integer}'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 517,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetWidth',
      documentation: 'Get width (returns table {value, unit}).',
      invocation: 'global',
      declaration: 'YGNodeStyleGetWidth(node) end',
      annotations: ['@param node YGNodeRef', '@return {value: number, unit: integer}'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 522,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetHeight',
      documentation: 'Get height (returns table {value, unit}).',
      invocation: 'global',
      declaration: 'YGNodeStyleGetHeight(node) end',
      annotations: ['@param node YGNodeRef', '@return {value: number, unit: integer}'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 527,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetMinWidth',
      documentation: 'Get min width (returns table {value, unit}).',
      invocation: 'global',
      declaration: 'YGNodeStyleGetMinWidth(node) end',
      annotations: ['@param node YGNodeRef', '@return {value: number, unit: integer}'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 532,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetMinHeight',
      documentation: 'Get min height (returns table {value, unit}).',
      invocation: 'global',
      declaration: 'YGNodeStyleGetMinHeight(node) end',
      annotations: ['@param node YGNodeRef', '@return {value: number, unit: integer}'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 537,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetMaxWidth',
      documentation: 'Get max width (returns table {value, unit}).',
      invocation: 'global',
      declaration: 'YGNodeStyleGetMaxWidth(node) end',
      annotations: ['@param node YGNodeRef', '@return {value: number, unit: integer}'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 542,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetMaxHeight',
      documentation: 'Get max height (returns table {value, unit}).',
      invocation: 'global',
      declaration: 'YGNodeStyleGetMaxHeight(node) end',
      annotations: ['@param node YGNodeRef', '@return {value: number, unit: integer}'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 548,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetPosition',
      documentation: 'Get position (returns table {value, unit}).',
      invocation: 'global',
      declaration: 'YGNodeStyleGetPosition(node, edge) end',
      annotations: [
        '@param node YGNodeRef',
        '@param edge integer',
        '@return {value: number, unit: integer}',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 554,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetMargin',
      documentation: 'Get margin (returns table {value, unit}).',
      invocation: 'global',
      declaration: 'YGNodeStyleGetMargin(node, edge) end',
      annotations: [
        '@param node YGNodeRef',
        '@param edge integer',
        '@return {value: number, unit: integer}',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 560,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetPadding',
      documentation: 'Get padding (returns table {value, unit}).',
      invocation: 'global',
      declaration: 'YGNodeStyleGetPadding(node, edge) end',
      annotations: [
        '@param node YGNodeRef',
        '@param edge integer',
        '@return {value: number, unit: integer}',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 566,
      kind: 'function',
      owner: '',
      name: 'YGNodeStyleGetGap',
      documentation: 'Get gap (returns table {value, unit}).',
      invocation: 'global',
      declaration: 'YGNodeStyleGetGap(node, gutter) end',
      annotations: [
        '@param node YGNodeRef',
        '@param gutter integer',
        '@return {value: number, unit: integer}',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 570,
      kind: 'function',
      owner: '',
      name: 'YGNodeGetLiveCount',
      documentation: 'Get the number of live YGNode instances (for debugging).',
      invocation: 'global',
      declaration: 'YGNodeGetLiveCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 575,
      kind: 'function',
      owner: '',
      name: 'YGGetUndefined',
      documentation:
        'Get the YGUndefined value (NaN).\nUsed to specify unconstrained dimensions in YGNodeCalculateLayout.',
      invocation: 'global',
      declaration: 'YGGetUndefined() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 582,
      kind: 'function',
      owner: '',
      name: 'YGNodeSetBaselineValue',
      documentation:
        'Set a fixed baseline value for a node.\nEnables alignItems="baseline" alignment by telling Yoga the text baseline offset.',
      invocation: 'global',
      declaration: 'YGNodeSetBaselineValue(node, baseline) end',
      annotations: [
        '@param node YGNodeRef The Yoga node',
        '@param baseline number The baseline offset from the top of the node (paddingTop + ascender)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/YogaLayout.d.lua',
      line: 587,
      kind: 'function',
      owner: '',
      name: 'YGNodeClearBaselineValue',
      documentation: 'Clear the baseline value for a node (disables baseline alignment).',
      invocation: 'global',
      declaration: 'YGNodeClearBaselineValue(node) end',
      annotations: ['@param node YGNodeRef The Yoga node', '@return nil'],
    },
  ]
}
