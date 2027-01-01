/** @noSelf */
declare module 'maker/internal' {
  interface Texture2DArray extends Omit<
    Texture,
    | 'layers'
    | 'renderSurface'
    | 'SetLayers'
    | 'SetSize'
    | 'SetData'
    | 'GetLayers'
    | 'GetRenderSurface'
  > {
    layers: number
    renderSurface: RenderSurface
    SetLayers(layers: number): LuaMultiReturn<[undefined]>
    SetSize(
      layers: number,
      width: number,
      height: number,
      format: number,
      usage?: TextureUsage,
    ): boolean
    SetData(layer: number, image: Image, useAlpha?: boolean): boolean
    GetLayers(): number
    GetRenderSurface(layer?: number): RenderSurface
  }
  const Texture2DArray: {
    (): Texture2DArray
    /** @noSelf */
    'new'(): Texture2DArray
  }
}
