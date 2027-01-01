/** @noSelf */
declare module 'maker/internal' {
  interface Camera extends Omit<
    Component,
    | 'farClip'
    | 'nearClip'
    | 'fov'
    | 'orthoSize'
    | 'aspectRatio'
    | 'zoom'
    | 'lodBias'
    | 'viewMask'
    | 'viewOverrideFlags'
    | 'fillMode'
    | 'orthographic'
    | 'autoAspectRatio'
    | 'frustum'
    | 'projection'
    | 'gpuProjection'
    | 'view'
    | 'halfViewSize'
    | 'viewSpaceFrustum'
    | 'projectionOffset'
    | 'useReflection'
    | 'reflectionPlane'
    | 'useClipping'
    | 'clipPlane'
    | 'reverseZ'
    | 'projectionValid'
    | 'effectiveWorldTransform'
    | 'SetNearClip'
    | 'SetFarClip'
    | 'SetFov'
    | 'SetOrthoSize'
    | 'SetOrthoSize'
    | 'SetAspectRatio'
    | 'SetFillMode'
    | 'SetZoom'
    | 'SetLodBias'
    | 'SetViewMask'
    | 'SetViewOverrideFlags'
    | 'SetOrthographic'
    | 'SetAutoAspectRatio'
    | 'SetProjectionOffset'
    | 'SetUseReflection'
    | 'SetReflectionPlane'
    | 'SetUseClipping'
    | 'SetClipPlane'
    | 'SetProjection'
    | 'SetReverseZ'
    | 'GetFarClip'
    | 'GetNearClip'
    | 'GetFov'
    | 'GetOrthoSize'
    | 'GetAspectRatio'
    | 'GetZoom'
    | 'GetLodBias'
    | 'GetViewMask'
    | 'GetViewOverrideFlags'
    | 'GetFillMode'
    | 'IsOrthographic'
    | 'GetAutoAspectRatio'
    | 'GetFrustum'
    | 'GetProjection'
    | 'GetGPUProjection'
    | 'GetView'
    | 'GetFrustumSize'
    | 'GetHalfViewSize'
    | 'GetSplitFrustum'
    | 'GetViewSpaceFrustum'
    | 'GetViewSpaceSplitFrustum'
    | 'GetScreenRay'
    | 'WorldToScreenPoint'
    | 'ScreenToWorldPoint'
    | 'GetProjectionOffset'
    | 'GetUseReflection'
    | 'GetReflectionPlane'
    | 'GetUseClipping'
    | 'GetClipPlane'
    | 'GetReverseZ'
    | 'UseReverseZ'
    | 'GetFarthestDepthValue'
    | 'GetDistance'
    | 'GetDistanceSquared'
    | 'GetLodDistance'
    | 'IsProjectionValid'
    | 'GetEffectiveWorldTransform'
  > {
    farClip: number
    nearClip: number
    fov: number
    orthoSize: number
    aspectRatio: number
    zoom: number
    lodBias: number
    viewMask: number
    viewOverrideFlags: ViewOverride
    fillMode: FillMode
    orthographic: boolean
    autoAspectRatio: boolean
    frustum: Frustum
    projection: Matrix4
    gpuProjection: Matrix4
    view: Matrix3x4
    halfViewSize: number
    viewSpaceFrustum: Frustum
    projectionOffset: Vector2
    useReflection: boolean
    reflectionPlane: Plane
    useClipping: boolean
    clipPlane: Plane
    reverseZ: boolean
    projectionValid: boolean
    effectiveWorldTransform: Matrix3x4
    SetNearClip(nearClip: number): LuaMultiReturn<[undefined]>
    SetFarClip(farClip: number): LuaMultiReturn<[undefined]>
    SetFov(fov: number): LuaMultiReturn<[undefined]>
    SetOrthoSize(orthoSize: number): LuaMultiReturn<[undefined]>
    SetOrthoSize(orthoSize: Vector2): LuaMultiReturn<[undefined]>
    SetAspectRatio(aspectRatio: number): LuaMultiReturn<[undefined]>
    SetFillMode(mode: FillMode): LuaMultiReturn<[undefined]>
    SetZoom(zoom: number): LuaMultiReturn<[undefined]>
    SetLodBias(bias: number): LuaMultiReturn<[undefined]>
    SetViewMask(mask: number): LuaMultiReturn<[undefined]>
    SetViewOverrideFlags(flags: ViewOverride): LuaMultiReturn<[undefined]>
    SetOrthographic(enable: boolean): LuaMultiReturn<[undefined]>
    SetAutoAspectRatio(enable: boolean): LuaMultiReturn<[undefined]>
    SetProjectionOffset(offset: Vector2): LuaMultiReturn<[undefined]>
    SetUseReflection(enable: boolean): LuaMultiReturn<[undefined]>
    SetReflectionPlane(reflectionPlane: Plane): LuaMultiReturn<[undefined]>
    SetUseClipping(enable: boolean): LuaMultiReturn<[undefined]>
    SetClipPlane(clipPlane: Plane): LuaMultiReturn<[undefined]>
    SetProjection(projection: Matrix4): LuaMultiReturn<[undefined]>
    SetReverseZ(enable: boolean): LuaMultiReturn<[undefined]>
    GetFarClip(): number
    GetNearClip(): number
    GetFov(): number
    GetOrthoSize(): number
    GetAspectRatio(): number
    GetZoom(): number
    GetLodBias(): number
    GetViewMask(): number
    GetViewOverrideFlags(): ViewOverride
    GetFillMode(): FillMode
    IsOrthographic(): boolean
    GetAutoAspectRatio(): boolean
    GetFrustum(): Frustum
    GetProjection(): Matrix4
    GetGPUProjection(): Matrix4
    GetView(): Matrix3x4
    GetFrustumSize(near: Vector3, far: Vector3): LuaMultiReturn<[undefined]>
    GetHalfViewSize(): number
    GetSplitFrustum(nearClip: number, farClip: number): Frustum
    GetViewSpaceFrustum(): Frustum
    GetViewSpaceSplitFrustum(nearClip: number, farClip: number): Frustum
    GetScreenRay(x: number, y: number): Ray
    WorldToScreenPoint(worldPos: Vector3): Vector2
    ScreenToWorldPoint(screenPos: Vector3): Vector3
    GetProjectionOffset(): Vector2
    GetUseReflection(): boolean
    GetReflectionPlane(): Plane
    GetUseClipping(): boolean
    GetClipPlane(): Plane
    GetReverseZ(): boolean
    UseReverseZ(): boolean
    GetFarthestDepthValue(): number
    GetDistance(worldPos: Vector3): number
    GetDistanceSquared(worldPos: Vector3): number
    GetLodDistance(distance: number, scale: number, bias: number): number
    IsProjectionValid(): boolean
    GetEffectiveWorldTransform(): Matrix3x4
  }
  const Camera: {}
  const VO_NONE: number
  const VO_MATERIAL_QUALITY: number
  const VO_DISABLE_SHADOWS: number
  const VO_DISABLE_OCCLUSION: number
}
