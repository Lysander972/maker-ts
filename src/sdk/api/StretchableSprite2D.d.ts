/** @noSelf */
declare module 'maker/internal' {
  interface StretchableSprite2D extends Omit<StaticSprite2D, 'border' | 'SetBorder' | 'GetBorder'> {
    border: IntRect
    SetBorder(border: IntRect): LuaMultiReturn<[undefined]>
    GetBorder(): IntRect
  }
  const StretchableSprite2D: {}
}
