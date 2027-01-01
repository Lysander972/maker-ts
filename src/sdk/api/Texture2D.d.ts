/** @noSelf */
declare module 'maker/internal' {
  interface Texture2D extends Omit<
    Texture,
    'renderSurface' | 'SetSize' | 'SetData' | 'GetImage' | 'GetImageAsync' | 'GetRenderSurface'
  > {
    renderSurface: RenderSurface
    SetSize(
      width: number,
      height: number,
      format: number,
      usage?: TextureUsage,
      multiSample?: number,
      autoResolve?: boolean,
    ): boolean
    SetData(image: Image, useAlpha?: boolean): boolean
    GetImage(): Image | undefined
    GetImageAsync(
      callback: (this: void, image: Image | undefined) => undefined,
    ): LuaMultiReturn<[undefined]>
    GetRenderSurface(): RenderSurface
  }
  const Texture2D: {
    (): Texture2D
    /** @noSelf */
    'new'(): Texture2D
  }
}
