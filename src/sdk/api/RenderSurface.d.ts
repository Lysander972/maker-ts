/** @noSelf */
declare module 'maker/internal' {
  interface RenderSurface {
    parentTexture: Texture
    width: number
    height: number
    usage: TextureUsage
    numViewports: number
    updateMode: RenderSurfaceUpdateMode
    linkedRenderTarget: RenderSurface
    linkedDepthStencil: RenderSurface
    resolveDirty: boolean
    SetNumViewports(num: number): undefined
    SetViewport(index: number, viewport: Viewport): undefined
    SetUpdateMode(mode: RenderSurfaceUpdateMode): undefined
    SetLinkedRenderTarget(renderTarget: RenderSurface): undefined
    SetLinkedDepthStencil(depthStencil: RenderSurface): undefined
    QueueUpdate(): undefined
    Release(): undefined
    GetParentTexture(): Texture
    GetWidth(): number
    GetHeight(): number
    GetUsage(): TextureUsage
    GetNumViewports(): number
    GetViewport(index: number): Viewport
    GetUpdateMode(): RenderSurfaceUpdateMode
    GetLinkedRenderTarget(): RenderSurface
    GetLinkedDepthStencil(): RenderSurface
    IsResolveDirty(): boolean
  }
  const RenderSurface: {
    (parentTexture: Texture): RenderSurface
    (): RenderSurface
    /** @noSelf */
    'new'(parentTexture: Texture): RenderSurface
    /** @noSelf */
    'new'(parentTexture: Texture): RenderSurface
    /** @noSelf */
    'new'(): RenderSurface
  }
}
