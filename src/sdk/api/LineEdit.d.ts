/** @noSelf */
declare module 'maker/internal' {
  interface LineEdit extends Omit<
    BorderImage,
    | 'text'
    | 'cursorPosition'
    | 'cursorBlinkRate'
    | 'maxLength'
    | 'echoCharacter'
    | 'cursorMovable'
    | 'textSelectable'
    | 'textCopyable'
    | 'textElement'
    | 'cursor'
    | 'SetText'
    | 'SetCursorPosition'
    | 'SetCursorBlinkRate'
    | 'SetMaxLength'
    | 'SetEchoCharacter'
    | 'SetCursorMovable'
    | 'SetTextSelectable'
    | 'SetTextCopyable'
    | 'GetText'
    | 'GetCursorPosition'
    | 'GetCursorBlinkRate'
    | 'GetMaxLength'
    | 'GetEchoCharacter'
    | 'IsCursorMovable'
    | 'IsTextSelectable'
    | 'IsTextCopyable'
    | 'GetTextElement'
    | 'GetCursor'
  > {
    text: string
    cursorPosition: number
    cursorBlinkRate: number
    maxLength: number
    echoCharacter: number
    cursorMovable: boolean
    textSelectable: boolean
    textCopyable: boolean
    textElement: Text
    cursor: BorderImage
    SetText(text: string): LuaMultiReturn<[undefined]>
    SetCursorPosition(position: number): LuaMultiReturn<[undefined]>
    SetCursorBlinkRate(rate: number): LuaMultiReturn<[undefined]>
    SetMaxLength(length: number): LuaMultiReturn<[undefined]>
    SetEchoCharacter(c: number): LuaMultiReturn<[undefined]>
    SetCursorMovable(enable: boolean): LuaMultiReturn<[undefined]>
    SetTextSelectable(enable: boolean): LuaMultiReturn<[undefined]>
    SetTextCopyable(enable: boolean): LuaMultiReturn<[undefined]>
    GetText(): string
    GetCursorPosition(): number
    GetCursorBlinkRate(): number
    GetMaxLength(): number
    GetEchoCharacter(): number
    IsCursorMovable(): boolean
    IsTextSelectable(): boolean
    IsTextCopyable(): boolean
    GetTextElement(): Text
    GetCursor(): BorderImage
  }
  const LineEdit: {
    (): LineEdit
    /** @noSelf */
    'new'(): LineEdit
  }
}
