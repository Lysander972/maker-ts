/** @noSelf */
declare module 'maker/internal' {
  interface ToolTip extends Omit<UIElement, 'delay' | 'SetDelay' | 'GetDelay'> {
    delay: number
    SetDelay(delay: number): undefined
    GetDelay(): number
  }
  const ToolTip: {
    (): ToolTip
    /** @noSelf */
    'new'(): ToolTip
  }
}
