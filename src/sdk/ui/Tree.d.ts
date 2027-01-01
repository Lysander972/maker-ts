// Widgets/Tree.lua
/** Tree 控件支持的事件回调。 */
interface MakerTreeEvents extends MakerWidgetEvents {
  // ---@field onSelect? fun(tree: Tree, selectedKeys: any[], node: TreeNode) Selection callback
  /** Selection callback */
  readonly onSelect: (
    this: void,
    tree: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTreeProps
    },
    selectedKeys: readonly MakerUiData[],
    node: MakerTreeNode,
  ) => void
  // ---@field onCheck? fun(tree: Tree, checkedKeys: any[]) Check callback
  /** Check callback */
  readonly onCheck: (
    this: void,
    tree: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTreeProps
    },
    checkedKeys: readonly MakerUiData[],
  ) => void
  // ---@field onExpand? fun(tree: Tree, key: any, node: TreeNode) Expand callback
  /** Expand callback */
  readonly onExpand: (
    this: void,
    tree: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTreeProps
    },
    key: MakerUiData,
    node: MakerTreeNode,
  ) => void
  // ---@field onCollapse? fun(tree: Tree, key: any, node: TreeNode) Collapse callback
  /** Collapse callback */
  readonly onCollapse: (
    this: void,
    tree: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTreeProps
    },
    key: MakerUiData,
    node: MakerTreeNode,
  ) => void
  // ---@field onNodeClick? fun(tree: Tree, node: TreeNode, key: any) Node click callback
  /** Node click callback */
  readonly onNodeClick: (
    this: void,
    tree: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTreeProps
    },
    node: MakerTreeNode,
    key: MakerUiData,
  ) => void
  // ---@field onNodeDoubleClick? fun(tree: Tree, node: TreeNode, key: any) Node double-click callback
  /** Node double-click callback */
  readonly onNodeDoubleClick: (
    this: void,
    tree: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTreeProps
    },
    node: MakerTreeNode,
    key: MakerUiData,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Tree 控件可绑定的事件及回调类型。 */
  readonly Tree: MakerTreeEvents
}
/** Tree 控件可配置的布局、样式和行为属性。 */
interface MakerTreeProps extends MakerWidgetProps, MakerEventFields<MakerTreeEvents> {
  // ---@field branchTextColor? RGBAColor|string Unselected branch text; falls back to textColor.
  /** Unselected branch text; falls back to textColor. */
  readonly branchTextColor?: readonly [number, number, number, number?] | string
  // ---@field branchFontWeight? string Branch font weight; falls back to fontWeight.
  /** Branch font weight; falls back to fontWeight. */
  readonly branchFontWeight?: string
  // ---@field selectedFontWeight? string Selected node font weight; falls back to the branch/default weight.
  /** Selected node font weight; falls back to the branch/default weight. */
  readonly selectedFontWeight?: string
  // ---@field nodes? TreeNode[] Tree nodes array
  /** Tree nodes array */
  readonly nodes?: ReadonlyArray<MakerTreeNode>
  // ---@field data? TreeNode[] Alias for nodes
  /** Alias for nodes */
  readonly data?: ReadonlyArray<MakerTreeNode>
  // ---@field size? string "sm" | "md" | "lg" (default: "md")
  /** "sm" | "md" | "lg" (default: "md") */
  readonly size?: 'sm' | 'md' | 'lg'
  // ---@field selectable? boolean Enable node selection (default: true)
  /** Enable node selection (default: true) */
  readonly selectable?: boolean
  // ---@field multiSelect? boolean Allow multiple selection (default: false)
  /** Allow multiple selection (default: false) */
  readonly multiSelect?: boolean
  // ---@field checkable? boolean Show checkboxes (default: false)
  /** Show checkboxes (default: false) */
  readonly checkable?: boolean
  // ---@field showLines? boolean Show tree connection lines (default: false)
  /** Show tree connection lines (default: false) */
  readonly showLines?: boolean
  // ---@field showIcons? boolean Show node icons (default: true)
  /** Show node icons (default: true) */
  readonly showIcons?: boolean
  // ---@field expandOnClick? boolean Expand/collapse on click (default: true)
  /** Expand/collapse on click (default: true) */
  readonly expandOnClick?: boolean
  // ---@field defaultExpandAll? boolean Expand all nodes initially (default: false)
  /** Expand all nodes initially (default: false) */
  readonly defaultExpandAll?: boolean
  // ---@field defaultExpandedKeys? any[] Initially expanded node keys
  /** Initially expanded node keys */
  readonly defaultExpandedKeys?: ReadonlyArray<MakerUiData>
  // ---@field expandIcon? string Collapsed indicator glyph; nil keeps the built-in triangle
  /** Collapsed indicator glyph; nil keeps the built-in triangle */
  readonly expandIcon?: string
  // ---@field collapseIcon? string Expanded indicator glyph; nil keeps the built-in triangle
  /** Expanded indicator glyph; nil keeps the built-in triangle */
  readonly collapseIcon?: string
  // ---@field leafIcon? string Leaf node icon
  /** Leaf node icon */
  readonly leafIcon?: string
  // ---@field folderIcon? string Folder icon (collapsed)
  /** Folder icon (collapsed) */
  readonly folderIcon?: string
  // ---@field folderOpenIcon? string Folder icon (expanded)
  /** Folder icon (expanded) */
  readonly folderOpenIcon?: string
  // ---@field nodePaddingY? number Internal top/bottom padding per node row (default 0; row height = max(icon,text) + nodePaddingY*2)
  /** Internal top/bottom padding per node row (default 0; row height = max(icon,text) + nodePaddingY*2) */
  readonly nodePaddingY?: number
  // ---@field edgePaddingY? number Top/bottom margin between the node list and the outer frame edges
  /** Top/bottom margin between the node list and the outer frame edges */
  readonly edgePaddingY?: number
  // ---@field fontSize? number Custom font size
  /** Custom font size */
  readonly fontSize?: number
  // ---@field iconSize? number Custom icon size
  /** Custom icon size */
  readonly iconSize?: number
  // ---@field iconFontSize? number Icon glyph font size; defaults to iconSize * 0.8
  /** Icon glyph font size; defaults to iconSize * 0.8 */
  readonly iconFontSize?: number
  // ---@field indent? number Indentation per level
  /** Indentation per level */
  readonly indent?: number
  // ---@field hoverBgColor? RGBAColor|string Node hover background color
  /** Node hover background color */
  readonly hoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field hoverRadius? number Node hover/selected highlight border radius
  /** Node hover/selected highlight border radius */
  readonly hoverRadius?: number
  // ---@field selectedBgColor? RGBAColor|string Node selected background color
  /** Node selected background color */
  readonly selectedBgColor?: readonly [number, number, number, number?] | string
  // ---@field iconColor? RGBAColor|string Node icon color for folder/leaf icons (default: textSecondary)
  /** Node icon color for folder/leaf icons (default: textSecondary) */
  readonly iconColor?: readonly [number, number, number, number?] | string
  // ---@field selectedTextColor? RGBAColor|string Selected node text color (default: primary)
  /** Selected node text color (default: primary) */
  readonly selectedTextColor?: readonly [number, number, number, number?] | string
  // ---@field hoverInset? number Horizontal inset for hover/selected highlight (default: 0)
  /** Horizontal inset for hover/selected highlight (default: 0) */
  readonly hoverInset?: number
  // ---@field nodeGap? number Vertical gap between nodes (default: 0)
  /** Vertical gap between nodes (default: 0) */
  readonly nodeGap?: number
}
/** 在 TSX 布局中声明 Tree 控件。 */
declare class Tree extends MakerWidgetComponent<MakerTreeProps> {}
