/** @noSelf */
declare module 'maker' {
  interface StretchableSprite2D extends Omit<StaticSprite2D, 'border' | 'SetBorder' | 'GetBorder'> {
    border: IntRect
    SetBorder(border: IntRect): undefined
    GetBorder(): IntRect
  }
  const StretchableSprite2D: {}
}
