// Components/SkillTree.lua
interface MakerSkillTreeProps extends MakerWidgetProps {
  // ---@field nodes? table[] Skill node data array (default: empty)
  readonly nodes?: ReadonlyArray<MakerUiTable>
  // ---@field nodeSize? number Node size in pixels (default: 64)
  readonly nodeSize?: number
  // ---@field nodeShape? string Node shape: "circle", "rounded", "square" (default: "circle")
  readonly nodeShape?: string
  // ---@field lineWidth? number Connection line width (default: 3)
  readonly lineWidth?: number
  // ---@field colors? table Color scheme { unlocked, locked, unlockable, line_unlocked, line_locked }
  readonly colors?: MakerUiTable
  // ---@field minZoom? number Minimum zoom level (default: 0.5)
  readonly minZoom?: number
  // ---@field maxZoom? number Maximum zoom level (default: 2.0)
  readonly maxZoom?: number
}
declare function SkillTree(props: MakerSkillTreeProps): MakerUiPage
