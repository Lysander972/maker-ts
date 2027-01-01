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
    SetTexture(texture: Texture): LuaMultiReturn<[undefined]>
    SetImageRect(rect: IntRect): LuaMultiReturn<[undefined]>
    SetFullImageRect(): LuaMultiReturn<[undefined]>
    SetBorder(rect: IntRect): LuaMultiReturn<[undefined]>
    SetImageBorder(rect: IntRect): LuaMultiReturn<[undefined]>
    SetHoverOffset(offset: IntVector2): LuaMultiReturn<[undefined]>
    SetHoverOffset(x: number, y: number): LuaMultiReturn<[undefined]>
    SetBlendMode(mode: BlendMode): LuaMultiReturn<[undefined]>
    SetTiled(enable: boolean): LuaMultiReturn<[undefined]>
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
