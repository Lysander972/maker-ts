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
    /** unsigned char */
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
    /**
     * Set a shader parameter for this Drawable only.
     * The name is case-sensitive and must match an instance uniform declared in the shader.
     */
    SetInstanceShaderParameter(
      name: string,
      value: boolean | number | Vector2 | Vector3 | Vector4 | Color | IntVector2 | IntVector3,
    ): LuaMultiReturn<[undefined]>
    /** Set multiple instance shader parameters; omitted parameters keep their values and invalid entries are skipped. */
    SetInstanceShaderParameters(
      values: Record<
        string,
        boolean | number | Vector2 | Vector3 | Vector4 | Color | IntVector2 | IntVector3
      >,
    ): LuaMultiReturn<[undefined]>
    /** Return the explicitly set value, or an empty Variant if unset. */
    GetInstanceShaderParameter(name: string): Variant
    /** Remove one override, restoring the shader default. */
    ClearInstanceShaderParameter(name: string): LuaMultiReturn<[undefined]>
    /** Remove all overrides, restoring shader defaults. */
    ClearInstanceShaderParameters(): LuaMultiReturn<[undefined]>
    SetDrawDistance(distance: number): LuaMultiReturn<[undefined]>
    SetShadowDistance(distance: number): LuaMultiReturn<[undefined]>
    SetLodBias(bias: number): LuaMultiReturn<[undefined]>
    SetViewMask(mask: number): LuaMultiReturn<[undefined]>
    SetLightMask(mask: number): LuaMultiReturn<[undefined]>
    SetShadowMask(mask: number): LuaMultiReturn<[undefined]>
    SetZoneMask(mask: number): LuaMultiReturn<[undefined]>
    SetMaxLights(num: number): LuaMultiReturn<[undefined]>
    SetCastShadows(enable: boolean): LuaMultiReturn<[undefined]>
    SetOutlineEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    GetOutlineEnabled(): boolean
    SetOutlineColor(color: Color): LuaMultiReturn<[undefined]>
    GetOutlineColor(): Color
    SetOutlineThickness(thickness: number): LuaMultiReturn<[undefined]>
    GetOutlineThickness(): number
    /** Push the outline depth zBias metres away from the camera; overlaps closer than that hide their outline. */
    SetOutlineZBias(zBias: number): LuaMultiReturn<[undefined]>
    /** Return the outline depth push in metres. */
    GetOutlineZBias(): number
    SetOccluder(enable: boolean): LuaMultiReturn<[undefined]>
    SetOccludee(enable: boolean): LuaMultiReturn<[undefined]>
    MarkForUpdate(): LuaMultiReturn<[undefined]>
    /** Notify optional temporal shadows of procedural depth changes without forcing a redraw or scene query. */
    MarkShadowContentDirty(): LuaMultiReturn<[undefined]>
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
