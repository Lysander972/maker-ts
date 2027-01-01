/** @noSelf */
declare module 'maker/internal' {
  interface Renderer2D extends Omit<Drawable, 'AddDrawable' | 'RemoveDrawable' | 'GetMaterial'> {
    AddDrawable(drawable: Drawable2D): LuaMultiReturn<[undefined]>
    RemoveDrawable(drawable: Drawable2D): LuaMultiReturn<[undefined]>
    GetMaterial(texture: Texture2D, blendMode: BlendMode): Material
  }
  const Renderer2D: {}
}
