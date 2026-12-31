/** @noSelf */
declare module 'maker/internal' {
  interface Viewport {
    scene: Scene
    camera: Camera
    cullCamera: Camera
    rect: IntRect
    renderPath: RenderPath
    drawDebug: boolean
    SetScene(scene: Scene): undefined
    SetCamera(camera: Camera): undefined
    SetCullCamera(camera: Camera): undefined
    SetRect(rect: IntRect): undefined
    SetRenderPath(path: RenderPath): undefined
    SetRenderPath(file: XMLFile): undefined
    SetDrawDebug(enable: boolean): undefined
    SetViewClusterEnabled(enable: boolean): undefined
    IsViewClusterEnabled(): boolean
    ResetView(): undefined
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
    ): undefined
    CaptureRenderTargetCPU(
      targetName: string,
      callback: (this: void, success: boolean, texture: CPUTexture) => undefined,
    ): undefined
  }
  const Viewport: {
    (scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport
    (scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport
    (): Viewport
    /** @noSelf */
    'new'(scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport
    /** @noSelf */
    'new'(scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport
    /** @noSelf */
    'new'(scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport
    /** @noSelf */
    'new'(scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport
    /** @noSelf */
    'new'(): Viewport
  }
}
