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
    /**
     * Set layers, size in pixels, format and usage. Zero layers preserves the existing count.
     * Replaces old resources and surfaces. Depth-stencil arrays have one mip and a surface per layer.
     * Return false for invalid dimensions or unsupported device configurations.
     */
    SetSize(
      layers: number,
      width: number,
      height: number,
      format: number,
      usage?: TextureUsage,
    ): boolean
    SetData(layer: number, image: Image, useAlpha?: boolean): boolean
    GetLayers(): number
    /** Return a layer render surface, or null for an invalid layer or non-renderable texture. Defaults to layer zero. */
    GetRenderSurface(layer?: number): RenderSurface
  }
  const Texture2DArray: {
    (): Texture2DArray
    /** @noSelf */
    'new'(): Texture2DArray
  }
}
