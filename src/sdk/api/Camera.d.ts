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
    SetNearClip(nearClip: number): undefined
    SetFarClip(farClip: number): undefined
    SetFov(fov: number): undefined
    SetOrthoSize(orthoSize: number): undefined
    SetOrthoSize(orthoSize: Vector2): undefined
    SetAspectRatio(aspectRatio: number): undefined
    SetFillMode(mode: FillMode): undefined
    SetZoom(zoom: number): undefined
    SetLodBias(bias: number): undefined
    SetViewMask(mask: number): undefined
    SetViewOverrideFlags(flags: ViewOverride): undefined
    SetOrthographic(enable: boolean): undefined
    SetAutoAspectRatio(enable: boolean): undefined
    SetProjectionOffset(offset: Vector2): undefined
    SetUseReflection(enable: boolean): undefined
    SetReflectionPlane(reflectionPlane: Plane): undefined
    SetUseClipping(enable: boolean): undefined
    SetClipPlane(clipPlane: Plane): undefined
    SetProjection(projection: Matrix4): undefined
    SetReverseZ(enable: boolean): undefined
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
    GetFrustumSize(near: Vector3, far: Vector3): undefined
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
