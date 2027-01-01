// Components/SkillTree.lua
/** SkillTree 控件支持的事件回调。 */
interface MakerSkillTreeEvents extends MakerWidgetEvents {
  // ---@field onNodeClick? fun(node: table) Callback when node is clicked
  /** Callback when node is clicked */
  readonly onNodeClick: (this: void, node: MakerUiTable) => void
  // ---@field onNodeUnlock? fun(node: table) Callback when trying to unlock a node
  /** Callback when trying to unlock a node */
  readonly onNodeUnlock: (this: void, node: MakerUiTable) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** SkillTree 控件可绑定的事件及回调类型。 */
  readonly SkillTree: MakerSkillTreeEvents
}
/** SkillTree 控件可配置的布局、样式和行为属性。 */
interface MakerSkillTreeProps extends MakerWidgetProps, MakerEventFields<MakerSkillTreeEvents> {
  // ---@field nodes? table[] Skill node data array (default: empty)
  /** Skill node data array (default: empty) */
  readonly nodes?: ReadonlyArray<MakerUiTable>
  // ---@field nodeSize? number Node size in pixels (default: 64)
  /** Node size in pixels (default: 64) */
  readonly nodeSize?: number
  // ---@field nodeShape? string Node shape: "circle", "rounded", "square" (default: "circle")
  /** Node shape: "circle", "rounded", "square" (default: "circle") */
  readonly nodeShape?: string
  // ---@field lineWidth? number Connection line width (default: 3)
  /** Connection line width (default: 3) */
  readonly lineWidth?: number
  // ---@field colors? table Color scheme { unlocked, locked, unlockable, line_unlocked, line_locked }
  /** Color scheme { unlocked, locked, unlockable, line_unlocked, line_locked } */
  readonly colors?: MakerUiTable
  // ---@field minZoom? number Minimum zoom level (default: 0.5)
  /** Minimum zoom level (default: 0.5) */
  readonly minZoom?: number
  // ---@field maxZoom? number Maximum zoom level (default: 2.0)
  /** Maximum zoom level (default: 2.0) */
  readonly maxZoom?: number
}
/** 在 TSX 布局中声明 SkillTree 控件。 */
declare class SkillTree extends MakerWidgetComponent<MakerSkillTreeProps> {}
