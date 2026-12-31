/** @noSelf */
declare module 'maker/internal' {
  interface Texture3D extends Omit<Texture, 'SetSize' | 'SetData'> {
    SetSize(
      width: number,
      height: number,
      depth: number,
      format: number,
      usage?: TextureUsage,
    ): boolean
    SetData(image: Image, useAlpha?: boolean): boolean
  }
  const Texture3D: {
    (): Texture3D
    /** @noSelf */
    'new'(): Texture3D
  }
}
