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
    SetPressedOffset(offset: IntVector2): undefined
    SetPressedOffset(x: number, y: number): undefined
    SetDisabledOffset(offset: IntVector2): undefined
    SetDisabledOffset(x: number, y: number): undefined
    SetPressedChildOffset(offset: IntVector2): undefined
    SetPressedChildOffset(x: number, y: number): undefined
    SetRepeat(delay: number, rate: number): undefined
    SetRepeatDelay(delay: number): undefined
    SetRepeatRate(rate: number): undefined
    SetText(text: string): undefined
    GetText(): string
    GetTextElement(): Text
    SetShowText(enable: boolean): undefined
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
