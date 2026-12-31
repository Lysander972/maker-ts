/** @noSelf */
declare module 'maker/internal' {
  interface Console extends Omit<
    Object,
    | 'defaultStyle'
    | 'background'
    | 'lineEdit'
    | 'closeButton'
    | 'visible'
    | 'autoVisibleOnError'
    | 'commandInterpreter'
    | 'numBufferedRows'
    | 'numRows'
    | 'numHistoryRows'
    | 'historyPosition'
    | 'focusOnShow'
    | 'SetDefaultStyle'
    | 'SetVisible'
    | 'Toggle'
    | 'SetAutoVisibleOnError'
    | 'SetCommandInterpreter'
    | 'SetNumBufferedRows'
    | 'SetNumRows'
    | 'SetNumHistoryRows'
    | 'SetFocusOnShow'
    | 'AddAutoComplete'
    | 'RemoveAutoComplete'
    | 'UpdateElements'
    | 'GetDefaultStyle'
    | 'GetBackground'
    | 'GetLineEdit'
    | 'GetCloseButton'
    | 'IsVisible'
    | 'IsAutoVisibleOnError'
    | 'GetCommandInterpreter'
    | 'GetNumBufferedRows'
    | 'GetNumRows'
    | 'CopySelectedRows'
    | 'GetNumHistoryRows'
    | 'GetHistoryPosition'
    | 'GetHistoryRow'
    | 'GetFocusOnShow'
  > {
    defaultStyle: XMLFile
    background: BorderImage
    lineEdit: LineEdit
    closeButton: Button
    visible: boolean
    autoVisibleOnError: boolean
    commandInterpreter: string
    numBufferedRows: number
    numRows: number
    numHistoryRows: number
    historyPosition: number
    focusOnShow: boolean
    SetDefaultStyle(style: XMLFile): undefined
    SetVisible(enable: boolean): undefined
    Toggle(): undefined
    SetAutoVisibleOnError(enable: boolean): undefined
    SetCommandInterpreter(interpreter: string): undefined
    SetNumBufferedRows(rows: number): undefined
    SetNumRows(rows: number): undefined
    SetNumHistoryRows(rows: number): undefined
    SetFocusOnShow(enable: boolean): undefined
    AddAutoComplete(option: string): undefined
    RemoveAutoComplete(option: string): undefined
    UpdateElements(): undefined
    GetDefaultStyle(): XMLFile
    GetBackground(): BorderImage
    GetLineEdit(): LineEdit
    GetCloseButton(): Button
    IsVisible(): boolean
    IsAutoVisibleOnError(): boolean
    GetCommandInterpreter(): string
    GetNumBufferedRows(): number
    GetNumRows(): number
    CopySelectedRows(): undefined
    GetNumHistoryRows(): number
    GetHistoryPosition(): number
    GetHistoryRow(index: number): string
    GetFocusOnShow(): boolean
  }
  const Console: {}
  function GetConsole(): Console
  const console: Console
}
