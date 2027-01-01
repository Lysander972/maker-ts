/** UI 属性表可保存的标量、数组或嵌套记录。 */
type MakerUiData = string | number | boolean | null | MakerUiTable
/** 按索引排列或按字段名组织的 UI 数据。 */
type MakerUiTable =
  | readonly MakerUiData[]
  | {
      /** 按字段名读取嵌套的 UI 属性值。 */
      readonly [key: string]: MakerUiData
    }
/** Accordion item data used by the UI. */
interface MakerAccordionItem {
  // ---@field id string|number Unique item identifier
  /** Unique item identifier */
  readonly id: string | number
  // ---@field title string Header title
  /** Header title */
  readonly title: string
  // ---@field subtitle? string Optional subtitle
  /** Optional subtitle */
  readonly subtitle?: string
  // ---@field icon? string Leading icon
  /** Leading icon */
  readonly icon?: string
  // ---@field content? Widget|string Content widget or text (can be assigned later with SetItemContent)
  /** Content widget or text (can be assigned later with SetItemContent) */
  readonly content?: string
  // ---@field disabled? boolean Is item disabled
  /** Is item disabled */
  readonly disabled?: boolean
  // ---@field defaultExpanded? boolean Start expanded
  /** Start expanded */
  readonly defaultExpanded?: boolean
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** 'Alert.action' 控件可绑定的事件及回调类型。 */
  readonly 'Alert.action': {
    /** 点击控件时触发，回调接收控件实例和可选指针事件。 */
    readonly onClick: (
      this: void,
      alert: MakerRuntimeWidget & {
        /** 当前控件实例的属性集合。 */
        readonly props: MakerAlertProps
      },
    ) => void
  }
  /** 'Timeline.items' 控件可绑定的事件及回调类型。 */
  readonly 'Timeline.items': {
    /** 点击控件时触发，回调接收控件实例和可选指针事件。 */
    readonly onClick: (this: void, item: MakerTimelineItem, index: number) => void
  }
}
/** Alert action data used by the UI. */
interface MakerAlertAction extends MakerEventFields<MakerEventSchema['Alert.action']> {
  // ---@field onClick? fun(alert: Alert) Action click callback
  // ---@field text string Action button text
  /** Action click callback */
  readonly text: string
}
/** Dropdown option data used by the UI. */
interface MakerDropdownOption {
  // ---@field value any Option value
  /** Option value */
  readonly value: MakerUiData
  // ---@field label string Display text
  /** Display text */
  readonly label: string
  // ---@field disabled? boolean Is option disabled
  /** Is option disabled */
  readonly disabled?: boolean
}
/** List item data data used by the UI. */
interface MakerListItemData {
  // ---@field id string|number Unique item identifier (required for expansion and item operations)
  /** Unique item identifier (required for expansion and item operations) */
  readonly id: string | number
  // ---@field text? string Primary text
  /** Primary text */
  readonly text?: string
  // ---@field primary? string Alias for text
  /** Alias for text */
  readonly primary?: string
  // ---@field label? string Alias for text
  /** Alias for text */
  readonly label?: string
  // ---@field secondaryText? string Secondary text line
  /** Secondary text line */
  readonly secondaryText?: string
  // ---@field secondary? string Alias for secondaryText
  /** Alias for secondaryText */
  readonly secondary?: string
  // ---@field icon? string Icon name or path
  /** Icon name or path */
  readonly icon?: string
  // ---@field avatar? table Avatar props { name, src, initials }
  /** Avatar props { name, src, initials } */
  readonly avatar?: MakerUiTable
  // ---@field trailing? Widget|string Trailing content (widget or text)
  /** Trailing content (widget or text) */
  readonly trailing?: string
  // ---@field disabled? boolean Is item disabled
  /** Is item disabled */
  readonly disabled?: boolean
  // ---@field divider? boolean Show divider after this item
  /** Show divider after this item */
  readonly divider?: boolean
  // ---@field items? UI.ListItemData[] Nested items (for expandable lists)
  /** Nested items (for expandable lists) */
  readonly items?: ReadonlyArray<MakerListItemData>
  // ---@field expanded? boolean Is nested list expanded
  /** Is nested list expanded */
  readonly expanded?: boolean
}
/** Menu item data used by the UI. */
interface MakerMenuItem {
  // ---@field id? string|number Item identifier
  /** Item identifier */
  readonly id?: string | number
  // ---@field label? string Item label
  /** Item label */
  readonly label?: string
  // ---@field text? string Alias for label
  /** Alias for label */
  readonly text?: string
  // ---@field icon? string Icon name
  /** Icon name */
  readonly icon?: string
  // ---@field shortcut? string Keyboard shortcut text
  /** Keyboard shortcut text */
  readonly shortcut?: string
  // ---@field disabled? boolean Is item disabled
  /** Is item disabled */
  readonly disabled?: boolean
  // ---@field checked? boolean Show checkmark
  /** Show checkmark */
  readonly checked?: boolean
  // ---@field type? string "item" | "divider" | "header" | "submenu"
  /** "item" | "divider" | "header" | "submenu" */
  readonly type?: string
  // ---@field items? MenuItem[] Submenu items
  /** Submenu items */
  readonly items?: ReadonlyArray<MakerMenuItem>
}
/** Step item data used by the UI. */
interface MakerStepItem {
  // ---@field id? string|number Optional step identifier
  /** Optional step identifier */
  readonly id?: string | number
  // ---@field label string Step label
  /** Step label */
  readonly label: string
  // ---@field description? string Optional description
  /** Optional description */
  readonly description?: string
  // ---@field icon? string Custom icon (instead of number)
  /** Custom icon (instead of number) */
  readonly icon?: string
  // ---@field optional? boolean Is step optional
  /** Is step optional */
  readonly optional?: boolean
  // ---@field error? boolean Is step in error state
  /** Is step in error state */
  readonly error?: boolean
  // ---@field disabled? boolean Is step disabled
  /** Is step disabled */
  readonly disabled?: boolean
}
/** Table column data used by the UI. */
interface MakerTableColumn {
  // ---@field key string Column data key
  /** Column data key */
  readonly key: string
  // ---@field label? string Column header label
  /** Column header label */
  readonly label?: string
  // ---@field width? number|string Column width (number or "XX%")
  /** Column width (number or "XX%") */
  readonly width?: number | string
  // ---@field align? string "left" | "center" | "right"
  /** "left" | "center" | "right" */
  readonly align?: string
  // ---@field sortable? boolean Allow sorting this column
  /** Allow sorting this column */
  readonly sortable?: boolean
  // ---@field textColor? RGBAColor|string|fun(value: any, row: table, index: number): RGBAColor|string|nil Cell color override; nil falls back to the column theme/default.
  /** Cell color override; nil falls back to the column theme/default. */
  readonly textColor?: readonly [number, number, number, number?] | string
}
/** Tab item data used by the UI. */
interface MakerTabItem {
  // ---@field id string|number Tab identifier
  /** Tab identifier */
  readonly id: string | number
  // ---@field label? string Tab label (optional for icon-only tabs)
  /** Tab label (optional for icon-only tabs) */
  readonly label?: string
  // ---@field icon? string Icon name
  /** Icon name */
  readonly icon?: string
  // ---@field disabled? boolean Is tab disabled
  /** Is tab disabled */
  readonly disabled?: boolean
}
/** Timeline item data used by the UI. */
interface MakerTimelineItem extends MakerEventFields<MakerEventSchema['Timeline.items']> {
  // ---@field onClick? fun(item: TimelineItem, index: number) Item click callback
  // ---@field title? string Item title
  /** Item click callback */
  readonly title?: string
  // ---@field description? string Item description
  /** Item description */
  readonly description?: string
  // ---@field time? string Time/date label
  /** Time/date label */
  readonly time?: string
  // ---@field label? string Alternative to time
  /** Alternative to time */
  readonly label?: string
  // ---@field icon? string Item icon
  /** Item icon */
  readonly icon?: string
  // ---@field color? string|RGBAColor Item color (theme name or RGBA table)
  /** Item color (theme name or RGBA table) */
  readonly color?: string | readonly [number, number, number, number?]
  // ---@field titleColor? string|RGBAColor Item title color
  /** Item title color */
  readonly titleColor?: string | readonly [number, number, number, number?]
  // ---@field descriptionColor? string|RGBAColor Item description color
  /** Item description color */
  readonly descriptionColor?: string | readonly [number, number, number, number?]
  // ---@field timeColor? string|RGBAColor Item time/label color
  /** Item time/label color */
  readonly timeColor?: string | readonly [number, number, number, number?]
  // ---@field dotBorderColor? string|RGBAColor|false Item dot border color
  /** Item dot border color */
  readonly dotBorderColor?: string | readonly [number, number, number, number?] | false
  // ---@field dotBorderWidth? number Item dot border width
  /** Item dot border width */
  readonly dotBorderWidth?: number
  // ---@field dotBoxShadow? table|false Item dot shadow
  /** Item dot shadow */
  readonly dotBoxShadow?: MakerUiTable | false
}
/** Tree node data used by the UI. */
interface MakerTreeNode {
  // ---@field key? any Unique node key (defaults to id or label)
  /** Unique node key (defaults to id or label) */
  readonly key?: MakerUiData
  // ---@field id? any Node ID
  /** Node ID */
  readonly id?: MakerUiData
  // ---@field label? string Node display label
  /** Node display label */
  readonly label?: string
  // ---@field title? string Alternative to label
  /** Alternative to label */
  readonly title?: string
  // ---@field icon? string Node icon
  /** Node icon */
  readonly icon?: string
  // ---@field secondary? string Secondary text
  /** Secondary text */
  readonly secondary?: string
  // ---@field expanded? boolean Initial expanded state
  /** Initial expanded state */
  readonly expanded?: boolean
  // ---@field disabled? boolean Disabled state
  /** Disabled state */
  readonly disabled?: boolean
  // ---@field data? any Custom user data
  /** Custom user data */
  readonly data?: MakerUiData
}
