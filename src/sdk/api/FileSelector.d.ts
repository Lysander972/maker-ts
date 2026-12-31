/** @noSelf */
declare module 'maker/internal' {
  interface FileSelectorEntry {
    name: string
    directory: boolean
  }
  const FileSelectorEntry: {}
  interface FileSelector extends Omit<
    Object,
    | 'defaultStyle'
    | 'window'
    | 'titleText'
    | 'fileList'
    | 'pathEdit'
    | 'fileNameEdit'
    | 'filterList'
    | 'okButton'
    | 'cancelButton'
    | 'closeButton'
    | 'title'
    | 'path'
    | 'fileName'
    | 'filter'
    | 'filterIndex'
    | 'directoryMode'
    | 'SetDefaultStyle'
    | 'SetTitle'
    | 'SetButtonTexts'
    | 'SetPath'
    | 'SetFileName'
    | 'SetFilters'
    | 'SetDirectoryMode'
    | 'UpdateElements'
    | 'GetDefaultStyle'
    | 'GetWindow'
    | 'GetTitleText'
    | 'GetFileList'
    | 'GetPathEdit'
    | 'GetFileNameEdit'
    | 'GetFilterList'
    | 'GetOKButton'
    | 'GetCancelButton'
    | 'GetCloseButton'
    | 'GetTitle'
    | 'GetPath'
    | 'GetFileName'
    | 'GetFilter'
    | 'GetFilterIndex'
    | 'GetDirectoryMode'
  > {
    defaultStyle: XMLFile
    window: Window
    titleText: Text
    fileList: ListView
    pathEdit: LineEdit
    fileNameEdit: LineEdit
    filterList: DropDownList
    okButton: Button
    cancelButton: Button
    closeButton: Button
    title: string
    path: string
    fileName: string
    filter: string
    filterIndex: number
    directoryMode: boolean
    SetDefaultStyle(style: XMLFile): undefined
    SetTitle(text: string): undefined
    SetButtonTexts(okText: string, cancelText: string): undefined
    SetPath(path: string): undefined
    SetFileName(fileName: string): undefined
    SetFilters(filters: ReadonlyArray<string>, defaultIndex: number): undefined
    SetDirectoryMode(enable: boolean): undefined
    UpdateElements(): undefined
    GetDefaultStyle(): XMLFile
    GetWindow(): Window
    GetTitleText(): Text
    GetFileList(): ListView
    GetPathEdit(): LineEdit
    GetFileNameEdit(): LineEdit
    GetFilterList(): DropDownList
    GetOKButton(): Button
    GetCancelButton(): Button
    GetCloseButton(): Button
    GetTitle(): string
    GetPath(): string
    GetFileName(): string
    GetFilter(): string
    GetFilterIndex(): number
    GetDirectoryMode(): boolean
  }
  const FileSelector: {
    (): FileSelector
    /** @noSelf */
    'new'(): FileSelector
  }
}
