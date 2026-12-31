type MakerUiData = string | number | boolean | null | MakerUiTable
type MakerUiTable = readonly MakerUiData[] | { readonly [key: string]: MakerUiData }
interface MakerAccordionItem {
  // ---@field id string|number Unique item identifier
  readonly id: string | number
  // ---@field title string Header title
  readonly title: string
  // ---@field subtitle? string Optional subtitle
  readonly subtitle?: string
  // ---@field icon? string Leading icon
  readonly icon?: string
  // ---@field content? Widget|string Content widget or text (can be assigned later with SetItemContent)
  readonly content?: string
  // ---@field disabled? boolean Is item disabled
  readonly disabled?: boolean
  // ---@field defaultExpanded? boolean Start expanded
  readonly defaultExpanded?: boolean
}
interface MakerEventSchema {
  readonly 'Alert.action': {
    readonly onClick: (
      this: void,
      alert: MakerRuntimeWidget & { readonly props: MakerAlertProps },
    ) => void
  }
  readonly 'Timeline.items': {
    readonly onClick: (this: void, item: MakerTimelineItem, index: number) => void
  }
}
interface MakerAlertAction extends MakerEventFields<MakerEventSchema['Alert.action']> {
  // ---@field onClick? fun(alert: Alert) Action click callback
  // ---@field text string Action button text
  readonly text: string
}
interface MakerDropdownOption {
  // ---@field value any Option value
  readonly value: MakerUiData
  // ---@field label string Display text
  readonly label: string
  // ---@field disabled? boolean Is option disabled
  readonly disabled?: boolean
}
interface MakerListItemData {
  // ---@field id string|number Unique item identifier (required for expansion and item operations)
  readonly id: string | number
  // ---@field text? string Primary text
  readonly text?: string
  // ---@field primary? string Alias for text
  readonly primary?: string
  // ---@field label? string Alias for text
  readonly label?: string
  // ---@field secondaryText? string Secondary text line
  readonly secondaryText?: string
  // ---@field secondary? string Alias for secondaryText
  readonly secondary?: string
  // ---@field icon? string Icon name or path
  readonly icon?: string
  // ---@field avatar? table Avatar props { name, src, initials }
  readonly avatar?: MakerUiTable
  // ---@field trailing? Widget|string Trailing content (widget or text)
  readonly trailing?: string
  // ---@field disabled? boolean Is item disabled
  readonly disabled?: boolean
  // ---@field divider? boolean Show divider after this item
  readonly divider?: boolean
  // ---@field items? UI.ListItemData[] Nested items (for expandable lists)
  readonly items?: ReadonlyArray<MakerListItemData>
  // ---@field expanded? boolean Is nested list expanded
  readonly expanded?: boolean
}
interface MakerMenuItem {
  // ---@field id? string|number Item identifier
  readonly id?: string | number
  // ---@field label? string Item label
  readonly label?: string
  // ---@field text? string Alias for label
  readonly text?: string
  // ---@field icon? string Icon name
  readonly icon?: string
  // ---@field shortcut? string Keyboard shortcut text
  readonly shortcut?: string
  // ---@field disabled? boolean Is item disabled
  readonly disabled?: boolean
  // ---@field checked? boolean Show checkmark
  readonly checked?: boolean
  // ---@field type? string "item" | "divider" | "header" | "submenu"
  readonly type?: string
  // ---@field items? MenuItem[] Submenu items
  readonly items?: ReadonlyArray<MakerMenuItem>
}
interface MakerStepItem {
  // ---@field id? string|number Optional step identifier
  readonly id?: string | number
  // ---@field label string Step label
  readonly label: string
  // ---@field description? string Optional description
  readonly description?: string
  // ---@field icon? string Custom icon (instead of number)
  readonly icon?: string
  // ---@field optional? boolean Is step optional
  readonly optional?: boolean
  // ---@field error? boolean Is step in error state
  readonly error?: boolean
  // ---@field disabled? boolean Is step disabled
  readonly disabled?: boolean
}
interface MakerTableColumn {
  // ---@field key string Column data key
  readonly key: string
  // ---@field label? string Column header label
  readonly label?: string
  // ---@field width? number|string Column width (number or "XX%")
  readonly width?: number | string
  // ---@field align? string "left" | "center" | "right"
  readonly align?: string
  // ---@field sortable? boolean Allow sorting this column
  readonly sortable?: boolean
  // ---@field textColor? RGBAColor|string|fun(value: any, row: table, index: number): RGBAColor|string|nil Cell color override; nil falls back to the column theme/default.
  readonly textColor?: readonly [number, number, number, number?] | string
}
interface MakerTabItem {
  // ---@field id string|number Tab identifier
  readonly id: string | number
  // ---@field label? string Tab label (optional for icon-only tabs)
  readonly label?: string
  // ---@field icon? string Icon name
  readonly icon?: string
  // ---@field disabled? boolean Is tab disabled
  readonly disabled?: boolean
}
interface MakerTimelineItem extends MakerEventFields<MakerEventSchema['Timeline.items']> {
  // ---@field onClick? fun(item: TimelineItem, index: number) Item click callback
  // ---@field title? string Item title
  readonly title?: string
  // ---@field description? string Item description
  readonly description?: string
  // ---@field time? string Time/date label
  readonly time?: string
  // ---@field label? string Alternative to time
  readonly label?: string
  // ---@field icon? string Item icon
  readonly icon?: string
  // ---@field color? string|RGBAColor Item color (theme name or RGBA table)
  readonly color?: string | readonly [number, number, number, number?]
  // ---@field titleColor? string|RGBAColor Item title color
  readonly titleColor?: string | readonly [number, number, number, number?]
  // ---@field descriptionColor? string|RGBAColor Item description color
  readonly descriptionColor?: string | readonly [number, number, number, number?]
  // ---@field timeColor? string|RGBAColor Item time/label color
  readonly timeColor?: string | readonly [number, number, number, number?]
  // ---@field dotBorderColor? string|RGBAColor|false Item dot border color
  readonly dotBorderColor?: string | readonly [number, number, number, number?] | false
  // ---@field dotBorderWidth? number Item dot border width
  readonly dotBorderWidth?: number
  // ---@field dotBoxShadow? table|false Item dot shadow
  readonly dotBoxShadow?: MakerUiTable | false
}
interface MakerTreeNode {
  // ---@field key? any Unique node key (defaults to id or label)
  readonly key?: MakerUiData
  // ---@field id? any Node ID
  readonly id?: MakerUiData
  // ---@field label? string Node display label
  readonly label?: string
  // ---@field title? string Alternative to label
  readonly title?: string
  // ---@field icon? string Node icon
  readonly icon?: string
  // ---@field secondary? string Secondary text
  readonly secondary?: string
  // ---@field expanded? boolean Initial expanded state
  readonly expanded?: boolean
  // ---@field disabled? boolean Disabled state
  readonly disabled?: boolean
  // ---@field data? any Custom user data
  readonly data?: MakerUiData
}
