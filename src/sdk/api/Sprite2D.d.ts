/** @noSelf */
declare module 'maker/internal' {
  interface Sprite2D extends Omit<
    Resource,
    | 'texture'
    | 'rectangle'
    | 'hotSpot'
    | 'offset'
    | 'textureEdgeOffset'
    | 'spriteSheet'
    | 'SetTexture'
    | 'SetRectangle'
    | 'SetHotSpot'
    | 'SetOffset'
    | 'SetTextureEdgeOffset'
    | 'SetSpriteSheet'
    | 'GetTexture'
    | 'GetRectangle'
    | 'GetHotSpot'
    | 'GetOffset'
    | 'GetTextureEdgeOffset'
    | 'GetSpriteSheet'
  > {
    texture: Texture2D
    rectangle: IntRect
    hotSpot: Vector2
    offset: IntVector2
    textureEdgeOffset: number
    spriteSheet: SpriteSheet2D
    SetTexture(texture: Texture2D): LuaMultiReturn<[undefined]>
    SetRectangle(rectangle: IntRect): LuaMultiReturn<[undefined]>
    SetHotSpot(hotSpot: Vector2): LuaMultiReturn<[undefined]>
    SetOffset(offset: IntVector2): LuaMultiReturn<[undefined]>
    SetTextureEdgeOffset(offset: number): LuaMultiReturn<[undefined]>
    SetSpriteSheet(spriteSheet: SpriteSheet2D): LuaMultiReturn<[undefined]>
    GetTexture(): Texture2D
    GetRectangle(): IntRect
    GetHotSpot(): Vector2
    GetOffset(): IntVector2
    GetTextureEdgeOffset(): number
    GetSpriteSheet(): SpriteSheet2D
  }
  const Sprite2D: {}
}
