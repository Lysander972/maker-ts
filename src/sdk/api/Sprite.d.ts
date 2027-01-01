/** @noSelf */
declare module 'maker/internal' {
  interface Sprite extends Omit<
    UIElement,
    | 'position'
    | 'hotSpot'
    | 'scale'
    | 'rotation'
    | 'texture'
    | 'imageRect'
    | 'blendMode'
    | 'transform'
    | 'SetPosition'
    | 'SetPosition'
    | 'SetHotSpot'
    | 'SetHotSpot'
    | 'SetScale'
    | 'SetScale'
    | 'SetScale'
    | 'SetRotation'
    | 'SetTexture'
    | 'SetImageRect'
    | 'SetFullImageRect'
    | 'SetBlendMode'
    | 'GetPosition'
    | 'GetHotSpot'
    | 'GetScale'
    | 'GetRotation'
    | 'GetTexture'
    | 'GetImageRect'
    | 'GetBlendMode'
    | 'GetTransform'
  > {
    position: Vector2
    hotSpot: IntVector2
    scale: Vector2
    rotation: number
    texture: Texture
    imageRect: IntRect
    blendMode: BlendMode
    transform: Matrix3x4
    SetPosition(position: Vector2): LuaMultiReturn<[undefined]>
    SetPosition(x: number, y: number): LuaMultiReturn<[undefined]>
    SetHotSpot(hotSpot: IntVector2): LuaMultiReturn<[undefined]>
    SetHotSpot(x: number, y: number): LuaMultiReturn<[undefined]>
    SetScale(scale: Vector2): LuaMultiReturn<[undefined]>
    SetScale(x: number, y: number): LuaMultiReturn<[undefined]>
    SetScale(scale: number): LuaMultiReturn<[undefined]>
    SetRotation(angle: number): LuaMultiReturn<[undefined]>
    SetTexture(texture: Texture): LuaMultiReturn<[undefined]>
    SetImageRect(rect: IntRect): LuaMultiReturn<[undefined]>
    SetFullImageRect(): LuaMultiReturn<[undefined]>
    SetBlendMode(mode: BlendMode): LuaMultiReturn<[undefined]>
    GetPosition(): Vector2
    GetHotSpot(): IntVector2
    GetScale(): Vector2
    GetRotation(): number
    GetTexture(): Texture
    GetImageRect(): IntRect
    GetBlendMode(): BlendMode
    GetTransform(): Matrix3x4
  }
  const Sprite: {
    (): Sprite
    /** @noSelf */
    'new'(): Sprite
  }
}
