/** @noSelf */
declare module 'maker/internal' {
  interface Drawable2D extends Omit<
    Drawable,
    'layer' | 'orderInLayer' | 'SetLayer' | 'SetOrderInLayer' | 'GetLayer' | 'GetOrderInLayer'
  > {
    layer: number
    orderInLayer: number
    SetLayer(layer: number): LuaMultiReturn<[undefined]>
    SetOrderInLayer(orderInLayer: number): LuaMultiReturn<[undefined]>
    GetLayer(): number
    GetOrderInLayer(): number
  }
  const Drawable2D: {}
  const PIXEL_SIZE: number
}
