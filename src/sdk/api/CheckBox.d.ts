/** @noSelf */
declare module 'maker/internal' {
  interface CheckBox extends Omit<
    BorderImage,
    | 'checked'
    | 'checkedOffset'
    | 'SetChecked'
    | 'SetCheckedOffset'
    | 'SetCheckedOffset'
    | 'IsChecked'
    | 'GetCheckedOffset'
  > {
    checked: boolean
    checkedOffset: IntVector2
    SetChecked(enable: boolean): LuaMultiReturn<[undefined]>
    SetCheckedOffset(rect: IntVector2): LuaMultiReturn<[undefined]>
    SetCheckedOffset(x: number, y: number): LuaMultiReturn<[undefined]>
    IsChecked(): boolean
    GetCheckedOffset(): IntVector2
  }
  const CheckBox: {
    (): CheckBox
    /** @noSelf */
    'new'(): CheckBox
  }
}
