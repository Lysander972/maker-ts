/** @noSelf */
declare module 'maker/internal' {
  interface SkinTextureBuffer extends Omit<Component, 'skinTexture' | 'GetSkinTexture'> {
    skinTexture: Texture2D
    GetSkinTexture(): Texture2D
  }
  const SkinTextureBuffer: {}
}
