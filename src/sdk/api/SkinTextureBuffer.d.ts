/** @noSelf */
declare module 'maker' {
  interface SkinTextureBuffer extends Omit<Component, 'skinTexture' | 'GetSkinTexture'> {
    skinTexture: Texture2D
    GetSkinTexture(): Texture2D
  }
  const SkinTextureBuffer: {}
}
