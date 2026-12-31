/** @noSelf */
declare module 'maker/internal' {
  interface SpriteSheet2D extends Omit<
    Resource,
    'texture' | 'SetTexture' | 'GetTexture' | 'GetSprite' | 'DefineSprite'
  > {
    texture: Texture2D
    SetTexture(texture: Texture2D): undefined
    GetTexture(): Texture2D
    GetSprite(name: string): Sprite2D
    DefineSprite(name: string, rectangle: IntRect, hotSpot?: Vector2): undefined
  }
  const SpriteSheet2D: {}
}
