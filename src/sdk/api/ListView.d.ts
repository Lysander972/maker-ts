/** @noSelf */
declare module 'maker/internal' {
  type HighlightMode = number
  const HM_NEVER: HighlightMode
  const HM_FOCUS: HighlightMode
  const HM_ALWAYS: HighlightMode
  interface HierarchyContainer extends Omit<UIElement, never> {}
  const HierarchyContainer: {}
  interface ListView extends Omit<
    ScrollView,
    | 'numItems'
    | 'selection'
    | 'selectedItem'
    | 'highlightMode'
    | 'multiselect'
    | 'clearSelectionOnDefocus'
    | 'selectOnClickEnd'
    | 'hierarchyMode'
    | 'baseIndent'
    | 'UpdateInternalLayout'
    | 'DisableInternalLayoutUpdate'
    | 'EnableInternalLayoutUpdate'
    | 'AddItem'
    | 'InsertItem'
    | 'RemoveItem'
    | 'RemoveItem'
    | 'RemoveAllItems'
    | 'SetSelection'
    | 'SetSelections'
    | 'AddSelection'
    | 'RemoveSelection'
    | 'ToggleSelection'
    | 'ChangeSelection'
    | 'ClearSelection'
    | 'SetHighlightMode'
    | 'SetMultiselect'
    | 'SetHierarchyMode'
    | 'SetBaseIndent'
    | 'SetClearSelectionOnDefocus'
    | 'SetSelectOnClickEnd'
    | 'Expand'
    | 'ToggleExpand'
    | 'GetNumItems'
    | 'GetItem'
    | 'GetItems'
    | 'FindItem'
    | 'GetSelection'
    | 'GetSelections'
    | 'CopySelectedItemsToClipboard'
    | 'GetSelectedItem'
    | 'GetSelectedItems'
    | 'IsSelected'
    | 'IsExpanded'
    | 'GetHighlightMode'
    | 'GetMultiselect'
    | 'GetClearSelectionOnDefocus'
    | 'GetSelectOnClickEnd'
    | 'GetHierarchyMode'
    | 'GetBaseIndent'
  > {
    numItems: number
    selection: number
    selectedItem: UIElement
    highlightMode: HighlightMode
    multiselect: boolean
    clearSelectionOnDefocus: boolean
    selectOnClickEnd: boolean
    hierarchyMode: boolean
    baseIndent: number
    UpdateInternalLayout(): undefined
    DisableInternalLayoutUpdate(): undefined
    EnableInternalLayoutUpdate(): undefined
    AddItem(item: UIElement): undefined
    InsertItem(index: number, item: UIElement, parentItem?: UIElement): undefined
    RemoveItem(item: UIElement, index?: number): undefined
    RemoveItem(index: number): undefined
    RemoveAllItems(): undefined
    SetSelection(index: number): undefined
    SetSelections(indices: ReadonlyArray<number>): undefined
    AddSelection(index: number): undefined
    RemoveSelection(index: number): undefined
    ToggleSelection(index: number): undefined
    ChangeSelection(delta: number, additive?: boolean): undefined
    ClearSelection(): undefined
    SetHighlightMode(mode: HighlightMode): undefined
    SetMultiselect(enable: boolean): undefined
    SetHierarchyMode(enable: boolean): undefined
    SetBaseIndent(baseIndent: number): undefined
    SetClearSelectionOnDefocus(enable: boolean): undefined
    SetSelectOnClickEnd(enable: boolean): undefined
    Expand(index: number, enable: boolean, recursive?: boolean): undefined
    ToggleExpand(index: number, recursive?: boolean): undefined
    GetNumItems(): number
    GetItem(index: number): UIElement
    GetItems(): ReadonlyArray<UIElement>
    FindItem(item: UIElement): number
    GetSelection(): number
    GetSelections(): ReadonlyArray<number>
    CopySelectedItemsToClipboard(): undefined
    GetSelectedItem(): UIElement
    GetSelectedItems(): ReadonlyArray<UIElement>
    IsSelected(index: number): boolean
    IsExpanded(index: number): boolean
    GetHighlightMode(): HighlightMode
    GetMultiselect(): boolean
    GetClearSelectionOnDefocus(): boolean
    GetSelectOnClickEnd(): boolean
    GetHierarchyMode(): boolean
    GetBaseIndent(): number
  }
  const ListView: {
    (): ListView
    /** @noSelf */
    'new'(): ListView
  }
}
