/** @noSelf */
declare module 'maker/internal' {
  /** HighlightMode enum values */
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
    UpdateInternalLayout(): LuaMultiReturn<[undefined]>
    DisableInternalLayoutUpdate(): LuaMultiReturn<[undefined]>
    EnableInternalLayoutUpdate(): LuaMultiReturn<[undefined]>
    AddItem(item: UIElement): LuaMultiReturn<[undefined]>
    InsertItem(index: number, item: UIElement, parentItem?: UIElement): LuaMultiReturn<[undefined]>
    RemoveItem(item: UIElement, index?: number): LuaMultiReturn<[undefined]>
    RemoveItem(index: number): LuaMultiReturn<[undefined]>
    RemoveAllItems(): LuaMultiReturn<[undefined]>
    SetSelection(index: number): LuaMultiReturn<[undefined]>
    SetSelections(indices: ReadonlyArray<number>): LuaMultiReturn<[undefined]>
    AddSelection(index: number): LuaMultiReturn<[undefined]>
    RemoveSelection(index: number): LuaMultiReturn<[undefined]>
    ToggleSelection(index: number): LuaMultiReturn<[undefined]>
    ChangeSelection(delta: number, additive?: boolean): LuaMultiReturn<[undefined]>
    ClearSelection(): LuaMultiReturn<[undefined]>
    SetHighlightMode(mode: HighlightMode): LuaMultiReturn<[undefined]>
    SetMultiselect(enable: boolean): LuaMultiReturn<[undefined]>
    SetHierarchyMode(enable: boolean): LuaMultiReturn<[undefined]>
    SetBaseIndent(baseIndent: number): LuaMultiReturn<[undefined]>
    SetClearSelectionOnDefocus(enable: boolean): LuaMultiReturn<[undefined]>
    SetSelectOnClickEnd(enable: boolean): LuaMultiReturn<[undefined]>
    Expand(index: number, enable: boolean, recursive?: boolean): LuaMultiReturn<[undefined]>
    ToggleExpand(index: number, recursive?: boolean): LuaMultiReturn<[undefined]>
    GetNumItems(): number
    GetItem(index: number): UIElement
    GetItems(): ReadonlyArray<UIElement>
    FindItem(item: UIElement): number
    GetSelection(): number
    GetSelections(): ReadonlyArray<number>
    CopySelectedItemsToClipboard(): LuaMultiReturn<[undefined]>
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
