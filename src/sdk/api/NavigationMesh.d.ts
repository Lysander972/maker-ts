/** @noSelf */
declare module 'maker/internal' {
  /** NavmeshPartitionType enum values */
  type NavmeshPartitionType = number
  const NAVMESH_PARTITION_WATERSHED: NavmeshPartitionType
  const NAVMESH_PARTITION_MONOTONE: NavmeshPartitionType
  interface NavigationGeometryInfo {
    component: Component
    lodLevel: number
    transform: Matrix3x4
    boundingBox: BoundingBox
  }
  const NavigationGeometryInfo: {}
  interface NavigationMesh extends Omit<
    Component,
    | 'tileSize'
    | 'cellSize'
    | 'cellHeight'
    | 'agentHeight'
    | 'agentRadius'
    | 'agentMaxClimb'
    | 'agentMaxSlope'
    | 'regionMinSize'
    | 'regionMergeSize'
    | 'edgeMaxLength'
    | 'edgeMaxError'
    | 'detailSampleDistance'
    | 'detailSampleMaxError'
    | 'padding'
    | 'partitionType'
    | 'drawOffMeshConnections'
    | 'drawNavAreas'
    | 'initialized'
    | 'boundingBox'
    | 'worldBoundingBox'
    | 'numTiles'
    | 'SetTileSize'
    | 'SetCellSize'
    | 'SetCellHeight'
    | 'SetAgentHeight'
    | 'SetAgentRadius'
    | 'SetAgentMaxClimb'
    | 'SetAgentMaxSlope'
    | 'SetRegionMinSize'
    | 'SetRegionMergeSize'
    | 'SetEdgeMaxLength'
    | 'SetEdgeMaxError'
    | 'SetDetailSampleDistance'
    | 'SetDetailSampleMaxError'
    | 'SetPadding'
    | 'SetAreaCost'
    | 'Allocate'
    | 'Build'
    | 'Build'
    | 'Build'
    | 'GetTileData'
    | 'AddTile'
    | 'RemoveTile'
    | 'RemoveAllTiles'
    | 'HasTile'
    | 'GetTileBoudningBox'
    | 'GetTileIndex'
    | 'SetPartitionType'
    | 'SetDrawOffMeshConnections'
    | 'SetDrawNavAreas'
    | 'FindNearestPoint'
    | 'MoveAlongSurface'
    | 'FindPath'
    | 'GetRandomPoint'
    | 'GetRandomPointInCircle'
    | 'GetDistanceToWall'
    | 'Raycast'
    | 'DrawDebugGeometry'
    | 'GetTileSize'
    | 'GetCellSize'
    | 'GetCellHeight'
    | 'GetAgentHeight'
    | 'GetAgentRadius'
    | 'GetAgentMaxClimb'
    | 'GetAgentMaxSlope'
    | 'GetRegionMinSize'
    | 'GetRegionMergeSize'
    | 'GetEdgeMaxLength'
    | 'GetEdgeMaxError'
    | 'GetDetailSampleDistance'
    | 'GetDetailSampleMaxError'
    | 'GetPadding'
    | 'GetAreaCost'
    | 'IsInitialized'
    | 'GetBoundingBox'
    | 'GetWorldBoundingBox'
    | 'GetNumTiles'
    | 'GetPartitionType'
    | 'GetDrawOffMeshConnections'
    | 'GetDrawNavAreas'
  > {
    tileSize: number
    cellSize: number
    cellHeight: number
    agentHeight: number
    agentRadius: number
    agentMaxClimb: number
    agentMaxSlope: number
    regionMinSize: number
    regionMergeSize: number
    edgeMaxLength: number
    edgeMaxError: number
    detailSampleDistance: number
    detailSampleMaxError: number
    padding: Vector3
    partitionType: NavmeshPartitionType
    drawOffMeshConnections: boolean
    drawNavAreas: boolean
    initialized: boolean
    boundingBox: BoundingBox
    worldBoundingBox: BoundingBox
    numTiles: IntVector2
    SetTileSize(size: number): LuaMultiReturn<[undefined]>
    SetCellSize(size: number): LuaMultiReturn<[undefined]>
    SetCellHeight(height: number): LuaMultiReturn<[undefined]>
    SetAgentHeight(height: number): LuaMultiReturn<[undefined]>
    SetAgentRadius(radius: number): LuaMultiReturn<[undefined]>
    SetAgentMaxClimb(maxClimb: number): LuaMultiReturn<[undefined]>
    SetAgentMaxSlope(maxSlope: number): LuaMultiReturn<[undefined]>
    SetRegionMinSize(size: number): LuaMultiReturn<[undefined]>
    SetRegionMergeSize(size: number): LuaMultiReturn<[undefined]>
    SetEdgeMaxLength(length: number): LuaMultiReturn<[undefined]>
    SetEdgeMaxError(error: number): LuaMultiReturn<[undefined]>
    SetDetailSampleDistance(distance: number): LuaMultiReturn<[undefined]>
    SetDetailSampleMaxError(error: number): LuaMultiReturn<[undefined]>
    SetPadding(padding: Vector3): LuaMultiReturn<[undefined]>
    SetAreaCost(areaID: number, cost: number): LuaMultiReturn<[undefined]>
    Allocate(boundingBox: BoundingBox, maxTiles: number): boolean
    Build(): boolean
    Build(boundingBox: BoundingBox): boolean
    Build(from: IntVector2, to: IntVector2): boolean
    GetTileData(tile: IntVector2): VectorBuffer
    AddTile(tileData: VectorBuffer): boolean
    RemoveTile(tile: IntVector2): LuaMultiReturn<[undefined]>
    RemoveAllTiles(): LuaMultiReturn<[undefined]>
    HasTile(tile: IntVector2): boolean
    GetTileBoudningBox(tile: IntVector2): BoundingBox
    GetTileIndex(position: Vector3): IntVector2
    SetPartitionType(aType: NavmeshPartitionType): LuaMultiReturn<[undefined]>
    SetDrawOffMeshConnections(enable: boolean): LuaMultiReturn<[undefined]>
    SetDrawNavAreas(enable: boolean): LuaMultiReturn<[undefined]>
    FindNearestPoint(point: Vector3, extents?: Vector3): Vector3
    MoveAlongSurface(start: Vector3, end_: Vector3, extents?: Vector3, maxVisited?: number): Vector3
    FindPath(start: Vector3, end_: Vector3, extents?: Vector3): ReadonlyArray<Vector3>
    GetRandomPoint(): Vector3
    GetRandomPointInCircle(center: Vector3, radius: number, extents?: Vector3): Vector3
    GetDistanceToWall(point: Vector3, radius: number, extents?: Vector3): number
    Raycast(start: Vector3, end_: Vector3, extents?: Vector3): Vector3
    DrawDebugGeometry(depthTest: boolean): LuaMultiReturn<[undefined]>
    GetTileSize(): number
    GetCellSize(): number
    GetCellHeight(): number
    GetAgentHeight(): number
    GetAgentRadius(): number
    GetAgentMaxClimb(): number
    GetAgentMaxSlope(): number
    GetRegionMinSize(): number
    GetRegionMergeSize(): number
    GetEdgeMaxLength(): number
    GetEdgeMaxError(): number
    GetDetailSampleDistance(): number
    GetDetailSampleMaxError(): number
    GetPadding(): Vector3
    GetAreaCost(areaID: number): number
    IsInitialized(): boolean
    GetBoundingBox(): BoundingBox
    GetWorldBoundingBox(): BoundingBox
    GetNumTiles(): IntVector2
    GetPartitionType(): NavmeshPartitionType
    GetDrawOffMeshConnections(): boolean
    GetDrawNavAreas(): boolean
  }
  const NavigationMesh: {}
}
