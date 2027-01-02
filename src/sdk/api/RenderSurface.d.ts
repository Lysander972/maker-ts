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
    SetNumViewports(num: number): LuaMultiReturn<[undefined]>
    SetViewport(index: number, viewport: Viewport): LuaMultiReturn<[undefined]>
    SetUpdateMode(mode: RenderSurfaceUpdateMode): LuaMultiReturn<[undefined]>
    SetLinkedRenderTarget(renderTarget: RenderSurface): LuaMultiReturn<[undefined]>
    SetLinkedDepthStencil(depthStencil: RenderSurface): LuaMultiReturn<[undefined]>
    QueueUpdate(): LuaMultiReturn<[undefined]>
    Release(): LuaMultiReturn<[undefined]>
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
    /** @luaParameterTypes Texture */
    (parentTexture: Texture): RenderSurface
    (): RenderSurface
    /**
     * @luaParameterTypes Texture
     * @noSelf
     */
    'new'(parentTexture: Texture): RenderSurface
    /** @noSelf */
    'new'(): RenderSurface
  }
}
