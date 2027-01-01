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
    ResetView(): LuaMultiReturn<[undefined]>
    GetScene(): Scene
    GetCamera(): Camera
    GetWaterState(): WaterViewState
    GetCullCamera(): Camera
    GetRect(): IntRect
    GetRenderPath(): RenderPath
    GetDrawDebug(): boolean
    GetScreenRay(x: number, y: number): Ray
    WorldToScreenPoint(worldPos: Vector3): IntVector2
    ScreenToWorldPoint(x: number, y: number, depth: number): Vector3
    CaptureRenderTarget(
      targetName: string,
      callback: (this: void, success: boolean, image: Image) => undefined,
    ): LuaMultiReturn<[undefined]>
    CaptureRenderTargetCPU(
      targetName: string,
      callback: (this: void, success: boolean, texture: CPUTexture) => undefined,
    ): LuaMultiReturn<[undefined]>
  }
  const Viewport: {
    (scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport
    (scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport
    (): Viewport
    /** @noSelf */
    'new'(scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport
    /** @noSelf */
    'new'(scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport
    /** @noSelf */
    'new'(): Viewport
  }
}
