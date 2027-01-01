/** @noSelf */
declare module 'maker/internal' {
  interface TerrainPatch extends Omit<
    Drawable,
    | 'geometry'
    | 'maxLodGeometry'
    | 'occlusionGeometry'
    | 'vertexBuffer'
    | 'owner'
    | 'northPatch'
    | 'southPatch'
    | 'westPatch'
    | 'eastPatch'
    | 'boundingBox'
    | 'coordinates'
    | 'lodLevel'
    | 'SetOwner'
    | 'SetNeighbors'
    | 'SetMaterial'
    | 'SetBoundingBox'
    | 'SetCoordinates'
    | 'ResetLod'
    | 'GetGeometry'
    | 'GetMaxLodGeometry'
    | 'GetOcclusionGeometry'
    | 'GetVertexBuffer'
    | 'GetOwner'
    | 'GetNorthPatch'
    | 'GetSouthPatch'
    | 'GetWestPatch'
    | 'GetEastPatch'
    | 'GetCoordinates'
    | 'GetLodLevel'
  > {
    geometry: Geometry
    maxLodGeometry: Geometry
    occlusionGeometry: Geometry
    vertexBuffer: VertexBuffer
    owner: Terrain
    northPatch: TerrainPatch
    southPatch: TerrainPatch
    westPatch: TerrainPatch
    eastPatch: TerrainPatch
    boundingBox: BoundingBox
    coordinates: IntVector2
    lodLevel: number
    SetOwner(terrain: Terrain): LuaMultiReturn<[undefined]>
    SetNeighbors(
      north: TerrainPatch,
      south: TerrainPatch,
      west: TerrainPatch,
      east: TerrainPatch,
    ): LuaMultiReturn<[undefined]>
    SetMaterial(material: Material): LuaMultiReturn<[undefined]>
    SetBoundingBox(box: BoundingBox): LuaMultiReturn<[undefined]>
    SetCoordinates(coordinates: IntVector2): LuaMultiReturn<[undefined]>
    ResetLod(): LuaMultiReturn<[undefined]>
    GetGeometry(): Geometry
    GetMaxLodGeometry(): Geometry
    GetOcclusionGeometry(): Geometry
    GetVertexBuffer(): VertexBuffer
    GetOwner(): Terrain
    GetNorthPatch(): TerrainPatch
    GetSouthPatch(): TerrainPatch
    GetWestPatch(): TerrainPatch
    GetEastPatch(): TerrainPatch
    GetCoordinates(): IntVector2
    GetLodLevel(): number
  }
  const TerrainPatch: {}
}
