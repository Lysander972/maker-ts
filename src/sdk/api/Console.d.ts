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
    SetDefaultStyle(style: XMLFile): LuaMultiReturn<[undefined]>
    SetVisible(enable: boolean): LuaMultiReturn<[undefined]>
    Toggle(): LuaMultiReturn<[undefined]>
    SetAutoVisibleOnError(enable: boolean): LuaMultiReturn<[undefined]>
    SetCommandInterpreter(interpreter: string): LuaMultiReturn<[undefined]>
    SetNumBufferedRows(rows: number): LuaMultiReturn<[undefined]>
    SetNumRows(rows: number): LuaMultiReturn<[undefined]>
    SetNumHistoryRows(rows: number): LuaMultiReturn<[undefined]>
    SetFocusOnShow(enable: boolean): LuaMultiReturn<[undefined]>
    AddAutoComplete(option: string): LuaMultiReturn<[undefined]>
    RemoveAutoComplete(option: string): LuaMultiReturn<[undefined]>
    UpdateElements(): LuaMultiReturn<[undefined]>
    GetDefaultStyle(): XMLFile
    GetBackground(): BorderImage
    GetLineEdit(): LineEdit
    GetCloseButton(): Button
    IsVisible(): boolean
    IsAutoVisibleOnError(): boolean
    GetCommandInterpreter(): string
    GetNumBufferedRows(): number
    GetNumRows(): number
    CopySelectedRows(): LuaMultiReturn<[undefined]>
    GetNumHistoryRows(): number
    GetHistoryPosition(): number
    GetHistoryRow(index: number): string
    GetFocusOnShow(): boolean
  }
  const Console: {}
  function GetConsole(): Console
  const console: Console
}
