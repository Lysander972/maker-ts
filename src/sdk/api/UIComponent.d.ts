/** @noSelf */
declare module 'maker/internal' {
  interface UIComponent extends Omit<
    Component,
    'root' | 'material' | 'texture' | 'GetRoot' | 'GetMaterial' | 'GetTexture'
  > {
    root: UIElement
    material: Material
    texture: Texture2D
    GetRoot(): UIElement
    GetMaterial(): Material
    GetTexture(): Texture2D
  }
  const UIComponent: {
    (): UIComponent
    /** @noSelf */
    'new'(): UIComponent
  }
}
