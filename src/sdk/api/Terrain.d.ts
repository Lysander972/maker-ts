/** @noSelf */
declare module 'maker/internal' {
  interface Terrain extends Omit<
    Component,
    | 'patchSize'
    | 'spacing'
    | 'numVertices'
    | 'numPatches'
    | 'maxLodLevels'
    | 'occlusionLodLevel'
    | 'smoothing'
    | 'heightMap'
    | 'material'
    | 'northNeighbor'
    | 'southNeighbor'
    | 'westNeighbor'
    | 'eastNeighbor'
    | 'drawDistance'
    | 'shadowDistance'
    | 'lodBias'
    | 'viewMask'
    | 'lightMask'
    | 'shadowMask'
    | 'zoneMask'
    | 'maxLights'
    | 'visible'
    | 'castShadows'
    | 'occluder'
    | 'occludee'
    | 'SetPatchSize'
    | 'SetSpacing'
    | 'SetMaxLodLevels'
    | 'SetOcclusionLodLevel'
    | 'SetSmoothing'
    | 'SetHeightMap'
    | 'SetMaterial'
    | 'SetNorthNeighbor'
    | 'SetSouthNeighbor'
    | 'SetWestNeighbor'
    | 'SetEastNeighbor'
    | 'SetNeighbors'
    | 'SetDrawDistance'
    | 'SetShadowDistance'
    | 'SetLodBias'
    | 'SetViewMask'
    | 'SetLightMask'
    | 'SetShadowMask'
    | 'SetZoneMask'
    | 'SetMaxLights'
    | 'SetCastShadows'
    | 'SetOccluder'
    | 'SetOccludee'
    | 'ApplyHeightMap'
    | 'GetPatchSize'
    | 'GetSpacing'
    | 'GetNumVertices'
    | 'GetNumPatches'
    | 'GetMaxLodLevels'
    | 'GetOcclusionLodLevel'
    | 'GetSmoothing'
    | 'GetHeightMap'
    | 'GetMaterial'
    | 'GetNorthNeighbor'
    | 'GetSouthNeighbor'
    | 'GetWestNeighbor'
    | 'GetEastNeighbor'
    | 'GetPatch'
    | 'GetPatch'
    | 'GetNeighborPatch'
    | 'GetHeight'
    | 'GetNormal'
    | 'WorldToHeightMap'
    | 'HeightMapToWorld'
    | 'GetHeightData'
    | 'GetDrawDistance'
    | 'GetShadowDistance'
    | 'GetLodBias'
    | 'GetViewMask'
    | 'GetLightMask'
    | 'GetShadowMask'
    | 'GetZoneMask'
    | 'GetMaxLights'
    | 'IsVisible'
    | 'GetCastShadows'
    | 'IsOccluder'
    | 'IsOccludee'
  > {
    patchSize: number
    spacing: Vector3
    numVertices: IntVector2
    numPatches: IntVector2
    maxLodLevels: number
    occlusionLodLevel: number
    smoothing: boolean
    heightMap: Image
    material: Material
    northNeighbor: Terrain
    southNeighbor: Terrain
    westNeighbor: Terrain
    eastNeighbor: Terrain
    drawDistance: number
    shadowDistance: number
    lodBias: number
    viewMask: number
    lightMask: number
    shadowMask: number
    zoneMask: number
    maxLights: number
    visible: boolean
    castShadows: boolean
    occluder: boolean
    occludee: boolean
    SetPatchSize(size: number): LuaMultiReturn<[undefined]>
    SetSpacing(spacing: Vector3): LuaMultiReturn<[undefined]>
    SetMaxLodLevels(levels: number): LuaMultiReturn<[undefined]>
    SetOcclusionLodLevel(level: number): LuaMultiReturn<[undefined]>
    SetSmoothing(enable: boolean): LuaMultiReturn<[undefined]>
    SetHeightMap(image: Image): boolean
    SetMaterial(material: Material): LuaMultiReturn<[undefined]>
    SetNorthNeighbor(north: Terrain): LuaMultiReturn<[undefined]>
    SetSouthNeighbor(south: Terrain): LuaMultiReturn<[undefined]>
    SetWestNeighbor(west: Terrain): LuaMultiReturn<[undefined]>
    SetEastNeighbor(east: Terrain): LuaMultiReturn<[undefined]>
    SetNeighbors(
      north: Terrain,
      south: Terrain,
      west: Terrain,
      east: Terrain,
    ): LuaMultiReturn<[undefined]>
    SetDrawDistance(distance: number): LuaMultiReturn<[undefined]>
    SetShadowDistance(distance: number): LuaMultiReturn<[undefined]>
    SetLodBias(bias: number): LuaMultiReturn<[undefined]>
    SetViewMask(mask: number): LuaMultiReturn<[undefined]>
    SetLightMask(mask: number): LuaMultiReturn<[undefined]>
    SetShadowMask(mask: number): LuaMultiReturn<[undefined]>
    SetZoneMask(mask: number): LuaMultiReturn<[undefined]>
    SetMaxLights(num: number): LuaMultiReturn<[undefined]>
    SetCastShadows(enable: boolean): LuaMultiReturn<[undefined]>
    SetOccluder(enable: boolean): LuaMultiReturn<[undefined]>
    SetOccludee(enable: boolean): LuaMultiReturn<[undefined]>
    ApplyHeightMap(): LuaMultiReturn<[undefined]>
    GetPatchSize(): number
    GetSpacing(): Vector3
    GetNumVertices(): IntVector2
    GetNumPatches(): IntVector2
    GetMaxLodLevels(): number
    GetOcclusionLodLevel(): number
    GetSmoothing(): boolean
    GetHeightMap(): Image
    GetMaterial(): Material
    GetNorthNeighbor(): Terrain
    GetSouthNeighbor(): Terrain
    GetWestNeighbor(): Terrain
    GetEastNeighbor(): Terrain
    GetPatch(index: number): TerrainPatch
    GetPatch(x: number, z: number): TerrainPatch
    GetNeighborPatch(x: number, z: number): TerrainPatch
    GetHeight(worldPosition: Vector3): number
    GetNormal(worldPosition: Vector3): Vector3
    WorldToHeightMap(worldPosition: Vector3): IntVector2
    HeightMapToWorld(pixelPosition: IntVector2): Vector3
    GetHeightData(): ReadonlyArray<number>
    GetDrawDistance(): number
    GetShadowDistance(): number
    GetLodBias(): number
    GetViewMask(): number
    GetLightMask(): number
    GetShadowMask(): number
    GetZoneMask(): number
    GetMaxLights(): number
    IsVisible(): boolean
    GetCastShadows(): boolean
    IsOccluder(): boolean
    IsOccludee(): boolean
  }
  const Terrain: {}
}
