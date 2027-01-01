/** @noSelf */
declare module 'maker/internal' {
  interface View3D extends Omit<
    Window,
    | 'format'
    | 'autoUpdate'
    | 'SetView'
    | 'SetFormat'
    | 'SetAutoUpdate'
    | 'QueueUpdate'
    | 'GetFormat'
    | 'GetAutoUpdate'
    | 'GetScene'
    | 'GetCameraNode'
    | 'GetRenderTexture'
    | 'GetDepthTexture'
    | 'GetViewport'
  > {
    format: number
    autoUpdate: boolean
    SetView(scene: Scene, camera: Camera, ownScene?: boolean): LuaMultiReturn<[undefined]>
    SetFormat(format: number): LuaMultiReturn<[undefined]>
    SetAutoUpdate(enable: boolean): LuaMultiReturn<[undefined]>
    QueueUpdate(): LuaMultiReturn<[undefined]>
    GetFormat(): number
    GetAutoUpdate(): boolean
    GetScene(): Scene
    GetCameraNode(): Node
    GetRenderTexture(): Texture2D
    GetDepthTexture(): Texture2D
    GetViewport(): Viewport
  }
  const View3D: {
    (): View3D
    /** @noSelf */
    'new'(): View3D
  }
}
