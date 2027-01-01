/** @noSelf */
declare module 'maker/internal' {
  interface Button extends Omit<
    BorderImage,
    | 'pressedOffset'
    | 'disabledOffset'
    | 'pressedChildOffset'
    | 'repeatDelay'
    | 'repeatRate'
    | 'pressed'
    | 'text'
    | 'showText'
    | 'textElement'
    | 'SetPressedOffset'
    | 'SetPressedOffset'
    | 'SetDisabledOffset'
    | 'SetDisabledOffset'
    | 'SetPressedChildOffset'
    | 'SetPressedChildOffset'
    | 'SetRepeat'
    | 'SetRepeatDelay'
    | 'SetRepeatRate'
    | 'SetText'
    | 'GetText'
    | 'GetTextElement'
    | 'SetShowText'
    | 'GetShowText'
    | 'GetPressedOffset'
    | 'GetDisabledOffset'
    | 'GetPressedChildOffset'
    | 'GetRepeatDelay'
    | 'GetRepeatRate'
    | 'IsPressed'
  > {
    pressedOffset: IntVector2
    disabledOffset: IntVector2
    pressedChildOffset: IntVector2
    repeatDelay: number
    repeatRate: number
    pressed: boolean
    text: string
    showText: boolean
    textElement: Text
    SetPressedOffset(offset: IntVector2): LuaMultiReturn<[undefined]>
    SetPressedOffset(x: number, y: number): LuaMultiReturn<[undefined]>
    SetDisabledOffset(offset: IntVector2): LuaMultiReturn<[undefined]>
    SetDisabledOffset(x: number, y: number): LuaMultiReturn<[undefined]>
    SetPressedChildOffset(offset: IntVector2): LuaMultiReturn<[undefined]>
    SetPressedChildOffset(x: number, y: number): LuaMultiReturn<[undefined]>
    SetRepeat(delay: number, rate: number): LuaMultiReturn<[undefined]>
    SetRepeatDelay(delay: number): LuaMultiReturn<[undefined]>
    SetRepeatRate(rate: number): LuaMultiReturn<[undefined]>
    SetText(text: string): LuaMultiReturn<[undefined]>
    GetText(): string
    GetTextElement(): Text
    SetShowText(enable: boolean): LuaMultiReturn<[undefined]>
    GetShowText(): boolean
    GetPressedOffset(): IntVector2
    GetDisabledOffset(): IntVector2
    GetPressedChildOffset(): IntVector2
    GetRepeatDelay(): number
    GetRepeatRate(): number
    IsPressed(): boolean
  }
  const Button: {
    (): Button
    /** @noSelf */
    'new'(): Button
  }
}
