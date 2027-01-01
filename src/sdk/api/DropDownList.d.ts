/** @noSelf */
declare module 'maker/internal' {
  interface DropDownList extends Omit<
    Menu,
    | 'numItems'
    | 'selection'
    | 'selectedItem'
    | 'listView'
    | 'placeholder'
    | 'placeholderText'
    | 'resizePopup'
    | 'AddItem'
    | 'InsertItem'
    | 'RemoveItem'
    | 'RemoveItem'
    | 'RemoveAllItems'
    | 'SetSelection'
    | 'SetPlaceholderText'
    | 'SetResizePopup'
    | 'GetNumItems'
    | 'GetItem'
    | 'GetItems'
    | 'GetSelection'
    | 'GetSelectedItem'
    | 'GetListView'
    | 'GetPlaceholder'
    | 'GetPlaceholderText'
    | 'GetResizePopup'
  > {
    numItems: number
    selection: number
    selectedItem: UIElement
    listView: ListView
    placeholder: UIElement
    placeholderText: string
    resizePopup: boolean
    AddItem(item: UIElement): LuaMultiReturn<[undefined]>
    InsertItem(index: number, item: UIElement): LuaMultiReturn<[undefined]>
    RemoveItem(item: UIElement): LuaMultiReturn<[undefined]>
    RemoveItem(index: number): LuaMultiReturn<[undefined]>
    RemoveAllItems(): LuaMultiReturn<[undefined]>
    SetSelection(index: number): LuaMultiReturn<[undefined]>
    SetPlaceholderText(text: string): LuaMultiReturn<[undefined]>
    SetResizePopup(enable: boolean): LuaMultiReturn<[undefined]>
    GetNumItems(): number
    GetItem(index: number): UIElement
    GetItems(): ReadonlyArray<UIElement>
    GetSelection(): number
    GetSelectedItem(): UIElement
    GetListView(): ListView
    GetPlaceholder(): UIElement
    GetPlaceholderText(): string
    GetResizePopup(): boolean
  }
  const DropDownList: {
    (): DropDownList
    /** @noSelf */
    'new'(): DropDownList
  }
}
