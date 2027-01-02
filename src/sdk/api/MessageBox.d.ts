/** @noSelf */
declare module 'maker/internal' {
  interface MessageBox extends Omit<
    Object,
    | 'title'
    | 'message'
    | 'window'
    | 'SetTitle'
    | 'SetMessage'
    | 'GetTitle'
    | 'GetMessage'
    | 'GetWindow'
  > {
    title: string
    message: string
    window: UIElement
    SetTitle(text: string): LuaMultiReturn<[undefined]>
    SetMessage(text: string): LuaMultiReturn<[undefined]>
    GetTitle(): string
    GetMessage(): string
    GetWindow(): UIElement
  }
  const MessageBox: {
    /** @luaParameterTypes string,string,XMLFile,XMLFile */
    (
      messageString?: string,
      titleString?: string,
      layoutFile?: XMLFile,
      styleFile?: XMLFile,
    ): MessageBox
    (): MessageBox
    /**
     * @luaParameterTypes string,string,XMLFile,XMLFile
     * @noSelf
     */
    'new'(
      messageString?: string,
      titleString?: string,
      layoutFile?: XMLFile,
      styleFile?: XMLFile,
    ): MessageBox
    /** @noSelf */
    'new'(): MessageBox
  }
}
