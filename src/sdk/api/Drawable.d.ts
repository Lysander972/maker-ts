/** @noSelf */
declare module 'maker/internal' {
  interface Drawable extends Omit<
    Component,
    | 'worldBoundingBox'
    | 'drawableFlags'
    | 'drawDistance'
    | 'shadowDistance'
    | 'lodBias'
    | 'viewMask'
    | 'lightMask'
    | 'shadowMask'
    | 'zoneMask'
    | 'maxLights'
    | 'castShadows'
    | 'outlineEnabled'
    | 'outlineColor'
    | 'outlineThickness'
    | 'outlineZBias'
    | 'occluder'
    | 'occludee'
    | 'inView'
    | 'zone'
    | 'SetInstanceShaderParameter'
    | 'SetInstanceShaderParameters'
    | 'GetInstanceShaderParameter'
    | 'ClearInstanceShaderParameter'
    | 'ClearInstanceShaderParameters'
    | 'SetDrawDistance'
    | 'SetShadowDistance'
    | 'SetLodBias'
    | 'SetViewMask'
    | 'SetLightMask'
    | 'SetShadowMask'
    | 'SetZoneMask'
    | 'SetMaxLights'
    | 'SetCastShadows'
    | 'SetOutlineEnabled'
    | 'GetOutlineEnabled'
    | 'SetOutlineColor'
    | 'GetOutlineColor'
    | 'SetOutlineThickness'
    | 'GetOutlineThickness'
    | 'SetOutlineZBias'
    | 'GetOutlineZBias'
    | 'SetOccluder'
    | 'SetOccludee'
    | 'MarkForUpdate'
    | 'MarkShadowContentDirty'
    | 'GetBoundingBox'
    | 'GetWorldBoundingBox'
    | 'GetDrawableFlags'
    | 'GetDrawDistance'
    | 'GetShadowDistance'
    | 'GetLodBias'
    | 'GetViewMask'
    | 'GetLightMask'
    | 'GetShadowMask'
    | 'GetZoneMask'
    | 'GetMaxLights'
    | 'GetCastShadows'
    | 'IsOccluder'
    | 'IsOccludee'
    | 'IsInView'
    | 'IsInView'
    | 'GetZone'
  > {
    worldBoundingBox: BoundingBox
    drawableFlags: number
    drawDistance: number
    shadowDistance: number
    lodBias: number
    viewMask: number
    lightMask: number
    shadowMask: number
    zoneMask: number
    maxLights: number
    castShadows: boolean
    outlineEnabled: boolean
    outlineColor: Color
    outlineThickness: number
    outlineZBias: number
    occluder: boolean
    occludee: boolean
    inView: boolean
    zone: Zone
    SetInstanceShaderParameter(
      name: string,
      value: boolean | number | Vector2 | Vector3 | Vector4 | Color | IntVector2 | IntVector3,
    ): undefined
    SetInstanceShaderParameters(
      values: Record<
        string,
        boolean | number | Vector2 | Vector3 | Vector4 | Color | IntVector2 | IntVector3
      >,
    ): undefined
    GetInstanceShaderParameter(name: string): Variant
    ClearInstanceShaderParameter(name: string): undefined
    ClearInstanceShaderParameters(): undefined
    SetDrawDistance(distance: number): undefined
    SetShadowDistance(distance: number): undefined
    SetLodBias(bias: number): undefined
    SetViewMask(mask: number): undefined
    SetLightMask(mask: number): undefined
    SetShadowMask(mask: number): undefined
    SetZoneMask(mask: number): undefined
    SetMaxLights(num: number): undefined
    SetCastShadows(enable: boolean): undefined
    SetOutlineEnabled(enable: boolean): undefined
    GetOutlineEnabled(): boolean
    SetOutlineColor(color: Color): undefined
    GetOutlineColor(): Color
    SetOutlineThickness(thickness: number): undefined
    GetOutlineThickness(): number
    SetOutlineZBias(zBias: number): undefined
    GetOutlineZBias(): number
    SetOccluder(enable: boolean): undefined
    SetOccludee(enable: boolean): undefined
    MarkForUpdate(): undefined
    MarkShadowContentDirty(): undefined
    GetBoundingBox(): BoundingBox
    GetWorldBoundingBox(): BoundingBox
    GetDrawableFlags(): number
    GetDrawDistance(): number
    GetShadowDistance(): number
    GetLodBias(): number
    GetViewMask(): number
    GetLightMask(): number
    GetShadowMask(): number
    GetZoneMask(): number
    GetMaxLights(): number
    GetCastShadows(): boolean
    IsOccluder(): boolean
    IsOccludee(): boolean
    IsInView(): boolean
    IsInView(param0: Camera): boolean
    GetZone(): Zone
  }
  const Drawable: {}
  const DRAWABLE_GEOMETRY: number
  const DRAWABLE_STATICMESH: number
  const DRAWABLE_SKELETONMESH: number
  const DRAWABLE_TERRAIN: number
  const DRAWABLE_PARTICLE: number
  const DRAWABLE_LIGHT: number
  const DRAWABLE_ZONE: number
  const DRAWABLE_GEOMETRY2D: number
  const DRAWABLE_ANY: number
  const DEFAULT_VIEWMASK: number
  const DEFAULT_LIGHTMASK: number
  const DEFAULT_SHADOWMASK: number
  const DEFAULT_ZONEMASK: number
  const MAX_VERTEX_LIGHTS: number
  const ANIMATION_LOD_BASESCALE: number
}
