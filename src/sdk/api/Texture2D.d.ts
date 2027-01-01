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
    /**
     * Read mip zero synchronously.
     * Renderers without synchronous texture readback (such as WebGPU) log an Error and return nil immediately without blocking.
     * On those renderers, use GetImageAsync(callback) and process the image in the callback.
     * @returns Image owned by the caller; nil on readback failure.
     */
    GetImage(): Image | undefined
    /**
     * Asynchronous counterpart of GetImage(): the callback receives the Image GetImage() would return.
     * Works on every renderer, including WebGPU where GetImage() is unavailable.
     * The image arrives from a later frame; a request the renderer rejects outright calls back with nil before returning.
     * @param callback - Image owned by the caller like GetImage(); may be kept or disposed. nil on readback failure.
     */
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
