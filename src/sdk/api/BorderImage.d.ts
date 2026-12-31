/** @noSelf */
declare module 'maker/internal' {
  interface BorderImage extends Omit<
    UIElement,
    | 'texture'
    | 'imageRect'
    | 'border'
    | 'imageBorder'
    | 'hoverOffset'
    | 'blendMode'
    | 'tiled'
    | 'SetTexture'
    | 'SetImageRect'
    | 'SetFullImageRect'
    | 'SetBorder'
    | 'SetImageBorder'
    | 'SetHoverOffset'
    | 'SetHoverOffset'
    | 'SetBlendMode'
    | 'SetTiled'
    | 'GetTexture'
    | 'GetImageRect'
    | 'GetBorder'
    | 'GetImageBorder'
    | 'GetHoverOffset'
    | 'GetBlendMode'
    | 'IsTiled'
  > {
    texture: Texture
    imageRect: IntRect
    border: IntRect
    imageBorder: IntRect
    hoverOffset: IntVector2
    blendMode: BlendMode
    tiled: boolean
    SetTexture(texture: Texture): undefined
    SetImageRect(rect: IntRect): undefined
    SetFullImageRect(): undefined
    SetBorder(rect: IntRect): undefined
    SetImageBorder(rect: IntRect): undefined
    SetHoverOffset(offset: IntVector2): undefined
    SetHoverOffset(x: number, y: number): undefined
    SetBlendMode(mode: BlendMode): undefined
    SetTiled(enable: boolean): undefined
    GetTexture(): Texture
    GetImageRect(): IntRect
    GetBorder(): IntRect
    GetImageBorder(): IntRect
    GetHoverOffset(): IntVector2
    GetBlendMode(): BlendMode
    IsTiled(): boolean
  }
  const BorderImage: {
    (): BorderImage
    /** @noSelf */
    'new'(): BorderImage
  }
}
