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
    SetTitle(text: string): undefined
    SetMessage(text: string): undefined
    GetTitle(): string
    GetMessage(): string
    GetWindow(): UIElement
  }
  const MessageBox: {
    (
      messageString?: string,
      titleString?: string,
      layoutFile?: XMLFile,
      styleFile?: XMLFile,
    ): MessageBox
    (): MessageBox
    /** @noSelf */
    'new'(
      messageString?: string,
      titleString?: string,
      layoutFile?: XMLFile,
      styleFile?: XMLFile,
    ): MessageBox
    /** @noSelf */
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
