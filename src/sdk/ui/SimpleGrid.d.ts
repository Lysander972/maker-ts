// Widgets/SimpleGrid.lua
/** SimpleGrid 控件可配置的布局、样式和行为属性。 */
interface MakerSimpleGridProps extends MakerWidgetProps, MakerContainer {
  /** 相邻行与列之间的间距。 */
  readonly gap?: number
  // ---@field columns? number Number of columns (default: 4)
  /** Number of columns (default: 4) */
  readonly columns?: number
  // ---@field minColumnWidth? number Minimum column width for responsive columns (overrides columns)
  /** Minimum column width for responsive columns (overrides columns) */
  readonly minColumnWidth?: number
}
/** 在 TSX 布局中声明 SimpleGrid 控件。 */
declare class SimpleGrid extends MakerWidgetComponent<MakerSimpleGridProps> {}
