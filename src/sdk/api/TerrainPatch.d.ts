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
    SetOwner(terrain: Terrain): undefined
    SetNeighbors(
      north: TerrainPatch,
      south: TerrainPatch,
      west: TerrainPatch,
      east: TerrainPatch,
    ): undefined
    SetMaterial(material: Material): undefined
    SetBoundingBox(box: BoundingBox): undefined
    SetCoordinates(coordinates: IntVector2): undefined
    ResetLod(): undefined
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
