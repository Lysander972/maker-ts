/** @noSelf */
declare module 'maker/internal' {
  interface TextureCube extends Omit<
    Texture,
    'SetSize' | 'SetData' | 'GetImage' | 'GetRenderSurface'
  > {
    SetSize(size: number, format: number, usage?: TextureUsage, multiSample?: number): boolean
    SetData(face: CubeMapFace, image: Image, useAlpha?: boolean): boolean
    GetImage(face: CubeMapFace): Image
    GetRenderSurface(face: CubeMapFace): RenderSurface
  }
  const TextureCube: {
    (): TextureCube
    /** @noSelf */
    'new'(): TextureCube
  }
}
