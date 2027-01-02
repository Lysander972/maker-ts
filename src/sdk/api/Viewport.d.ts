/** @noSelf */
declare module 'maker/internal' {
  interface Viewport {
    scene: Scene
    camera: Camera
    cullCamera: Camera
    rect: IntRect
    renderPath: RenderPath
    drawDebug: boolean
    SetScene(scene: Scene): LuaMultiReturn<[undefined]>
    SetCamera(camera: Camera): LuaMultiReturn<[undefined]>
    SetCullCamera(camera: Camera): LuaMultiReturn<[undefined]>
    SetRect(rect: IntRect): LuaMultiReturn<[undefined]>
    SetRenderPath(path: RenderPath): LuaMultiReturn<[undefined]>
    SetRenderPath(file: XMLFile): LuaMultiReturn<[undefined]>
    SetDrawDebug(enable: boolean): LuaMultiReturn<[undefined]>
    SetViewClusterEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    IsViewClusterEnabled(): boolean
    /** Discard the view and all temporal histories after an explicit camera cut. */
    ResetView(): LuaMultiReturn<[undefined]>
    GetScene(): Scene
    GetCamera(): Camera
    /** Return frozen per-view water state, or nil before a registered domain is encountered. */
    GetWaterState(): WaterViewState
    GetCullCamera(): Camera
    GetRect(): IntRect
    GetRenderPath(): RenderPath
    GetDrawDebug(): boolean
    GetScreenRay(x: number, y: number): Ray
    WorldToScreenPoint(worldPos: Vector3): IntVector2
    ScreenToWorldPoint(x: number, y: number, depth: number): Vector3
    /** @param callback - Data-ready callback; image is valid only during callback and raises an error if used afterwards, nil on failure */
    CaptureRenderTarget(
      targetName: string,
      callback: (this: void, success: boolean, image: Image) => undefined,
    ): LuaMultiReturn<[undefined]>
    /**
     * @param targetName - Named render target, captured after this view renders
     * @param callback - Original-format pixels, valid only during callback and raises an error if used afterwards; nil on failure or format fallback
     */
    CaptureRenderTargetCPU(
      targetName: string,
      callback: (this: void, success: boolean, texture: CPUTexture) => undefined,
    ): LuaMultiReturn<[undefined]>
  }
  const Viewport: {
    /** @luaParameterTypes Scene,Camera,RenderPath */
    (scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport
    /** @luaParameterTypes Scene,Camera,IntRect,RenderPath */
    (scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport
    (): Viewport
    /**
     * @luaParameterTypes Scene,Camera,RenderPath
     * @noSelf
     */
    'new'(scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport
    /**
     * @luaParameterTypes Scene,Camera,IntRect,RenderPath
     * @noSelf
     */
    'new'(scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport
    /** @noSelf */
    'new'(): Viewport
  }
}
