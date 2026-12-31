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
    SetTexture(texture: Texture2D): undefined
    SetRectangle(rectangle: IntRect): undefined
    SetHotSpot(hotSpot: Vector2): undefined
    SetOffset(offset: IntVector2): undefined
    SetTextureEdgeOffset(offset: number): undefined
    SetSpriteSheet(spriteSheet: SpriteSheet2D): undefined
    GetTexture(): Texture2D
    GetRectangle(): IntRect
    GetHotSpot(): Vector2
    GetOffset(): IntVector2
    GetTextureEdgeOffset(): number
    GetSpriteSheet(): SpriteSheet2D
  }
  const Sprite2D: {}
}
