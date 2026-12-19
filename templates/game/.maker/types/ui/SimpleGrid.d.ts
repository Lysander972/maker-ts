// Widgets/SimpleGrid.lua
interface MakerSimpleGridProps extends MakerWidgetProps, MakerContainer {
  readonly gap?: number
  // ---@field columns? number Number of columns (default: 4)
  readonly columns?: number
  // ---@field minColumnWidth? number Minimum column width for responsive columns (overrides columns)
  readonly minColumnWidth?: number
}
declare function SimpleGrid(props: MakerSimpleGridProps): MakerUiPage
