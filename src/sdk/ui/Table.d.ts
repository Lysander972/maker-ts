// Widgets/Table.lua
/** Table 控件支持的事件回调。 */
interface MakerTableEvents extends MakerWidgetEvents {
  // ---@field onRowClick? fun(table: Table, row: table, index: number) Row click callback
  /** Row click callback */
  readonly onRowClick: (
    this: void,
    table: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTableProps
    },
    row: MakerUiTable,
    index: number,
  ) => void
  // ---@field onRowSelect? fun(table: Table, selectedIndices: number[]) Row selection callback
  /** Row selection callback */
  readonly onRowSelect: (
    this: void,
    table: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTableProps
    },
    selectedIndices: number[],
  ) => void
  // ---@field onSort? fun(table: Table, column: string, direction: string) Sort callback
  /** Sort callback */
  readonly onSort: (
    this: void,
    table: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTableProps
    },
    column: string,
    direction: string,
  ) => void
  // ---@field onPageChange? fun(table: Table, page: number) Page change callback
  /** Page change callback */
  readonly onPageChange: (
    this: void,
    table: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTableProps
    },
    page: number,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Table 控件可绑定的事件及回调类型。 */
  readonly Table: MakerTableEvents
}
/** Table 控件可配置的布局、样式和行为属性。 */
interface MakerTableProps extends MakerWidgetProps, MakerEventFields<MakerTableEvents> {
  // ---@field columnTextColor? table Per-column default cell colors keyed by column key; values accept RGBA arrays or color strings.
  /** Per-column default cell colors keyed by column key; values accept RGBA arrays or color strings. */
  readonly columnTextColor?: MakerUiTable
  // ---@field columns? TableColumn[] Column definitions
  /** Column definitions */
  readonly columns?: ReadonlyArray<MakerTableColumn>
  // ---@field data? table[] Row data array
  /** Row data array */
  readonly data?: ReadonlyArray<MakerUiTable>
  // ---@field size? string "sm" | "md" | "lg" (default: "md")
  /** "sm" | "md" | "lg" (default: "md") */
  readonly size?: 'sm' | 'md' | 'lg'
  // ---@field variant? string "default" | "striped" | "bordered" (default: "default")
  /** "default" | "striped" | "bordered" (default: "default") */
  readonly variant?: 'default' | 'striped' | 'bordered'
  // ---@field sortable? boolean Enable column sorting (default: false)
  /** Enable column sorting (default: false) */
  readonly sortable?: boolean
  // ---@field selectable? boolean Enable row selection (default: false)
  /** Enable row selection (default: false) */
  readonly selectable?: boolean
  // ---@field multiSelect? boolean Allow multiple row selection (default: false)
  /** Allow multiple row selection (default: false) */
  readonly multiSelect?: boolean
  // ---@field headerFontWeight? string Font weight for header text (default: fontWeight)
  /** Font weight for header text (default: fontWeight) */
  readonly headerFontWeight?: string
  // ---@field showHeader? boolean Show table header (default: true)
  /** Show table header (default: true) */
  readonly showHeader?: boolean
  // ---@field stickyHeader? boolean Sticky header on scroll (default: false)
  /** Sticky header on scroll (default: false) */
  readonly stickyHeader?: boolean
  // ---@field hoverable? boolean Highlight rows on hover (default: true)
  /** Highlight rows on hover (default: true) */
  readonly hoverable?: boolean
  // ---@field sortColumn? string Initial sort column key
  /** Initial sort column key */
  readonly sortColumn?: string
  // ---@field sortDirection? string "asc" | "desc" (default: "asc")
  /** "asc" | "desc" (default: "asc") */
  readonly sortDirection?: 'asc' | 'desc'
  // ---@field pagination? boolean Enable pagination (default: false)
  /** Enable pagination (default: false) */
  readonly pagination?: boolean
  // ---@field pageSize? number Rows per page (default: 10)
  /** Rows per page (default: 10) */
  readonly pageSize?: number
  // ---@field currentPage? number Current page number (default: 1)
  /** Current page number (default: 1) */
  readonly currentPage?: number
  // ---@field rowHeight? number Custom row height
  /** Custom row height */
  readonly rowHeight?: number
  // ---@field fontSize? number Custom font size
  /** Custom font size */
  readonly fontSize?: number
  // ---@field headerSize? number Custom header font size
  /** Custom header font size */
  readonly headerSize?: number
  // ---@field cellPadding? number Custom cell padding
  /** Custom cell padding */
  readonly cellPadding?: number
  // ---@field headerBorderRadius? number|table Header row radius
  /** Header row radius */
  readonly headerBorderRadius?: number | MakerUiTable
  // ---@field lastRowBorderRadius? number|table Last row radius
  /** Last row radius */
  readonly lastRowBorderRadius?: number | MakerUiTable
  // ---@field headerTextColor? RGBAColor|string Header row text color (default: Theme.Color("text"))
  /** Header row text color (default: Theme.Color("text")) */
  readonly headerTextColor?: readonly [number, number, number, number?] | string
  // ---@field cellTextColor? RGBAColor|string Body cell text color (default: Theme.Color("textSecondary"))
  /** Body cell text color (default: Theme.Color("textSecondary")) */
  readonly cellTextColor?: readonly [number, number, number, number?] | string
  // ---@field headerBorderColor? RGBAColor|string Header bottom border color
  /** Header bottom border color */
  readonly headerBorderColor?: readonly [number, number, number, number?] | string
  // ---@field rowBorderColor? RGBAColor|string Body row separator color
  /** Body row separator color */
  readonly rowBorderColor?: readonly [number, number, number, number?] | string
  // ---@field columnBorderColor? RGBAColor|string Bordered variant column separator color
  /** Bordered variant column separator color */
  readonly columnBorderColor?: readonly [number, number, number, number?] | string
}
/** 在 TSX 布局中声明 Table 控件。 */
declare class Table extends MakerWidgetComponent<MakerTableProps> {}
