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
    AddItem(item: UIElement): undefined
    InsertItem(index: number, item: UIElement): undefined
    RemoveItem(item: UIElement): undefined
    RemoveItem(index: number): undefined
    RemoveAllItems(): undefined
    SetSelection(index: number): undefined
    SetPlaceholderText(text: string): undefined
    SetResizePopup(enable: boolean): undefined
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
