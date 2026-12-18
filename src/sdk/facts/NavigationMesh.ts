import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Navigation/NavigationMesh
// --- NavmeshPartitionType enum values
// ---@alias NavmeshPartitionType integer
// ---@type NavmeshPartitionType
// ---@type NavmeshPartitionType
// ---@class NavigationGeometryInfo
// ---@field component Component
// ---@field lodLevel integer
// ---@field transform Matrix3x4
// ---@field boundingBox BoundingBox
// ---@class NavigationMesh : Component
// ---@field tileSize integer
// ---@field cellSize number
// ---@field cellHeight number
// ---@field agentHeight number
// ---@field agentRadius number
// ---@field agentMaxClimb number
// ---@field agentMaxSlope number
// ---@field regionMinSize number
// ---@field regionMergeSize number
// ---@field edgeMaxLength number
// ---@field edgeMaxError number
// ---@field detailSampleDistance number
// ---@field detailSampleMaxError number
// ---@field padding Vector3
// ---@field partitionType NavmeshPartitionType
// ---@field drawOffMeshConnections boolean
// ---@field drawNavAreas boolean
// ---@field initialized boolean
// ---@field boundingBox BoundingBox
// ---@field worldBoundingBox BoundingBox
// ---@field numTiles IntVector2
// ---@param size integer
// ---@return nil
// ---@param size number
// ---@return nil
// ---@param height number
// ---@return nil
// ---@param height number
// ---@return nil
// ---@param radius number
// ---@return nil
// ---@param maxClimb number
// ---@return nil
// ---@param maxSlope number
// ---@return nil
// ---@param size number
// ---@return nil
// ---@param size number
// ---@return nil
// ---@param length number
// ---@return nil
// ---@param error number
// ---@return nil
// ---@param distance number
// ---@return nil
// ---@param error number
// ---@return nil
// ---@param padding Vector3
// ---@return nil
// ---@param areaID integer
// ---@param cost number
// ---@return nil
// ---@param boundingBox BoundingBox
// ---@param maxTiles integer
// ---@return boolean
// ---@return boolean
// ---@param boundingBox BoundingBox
// ---@return boolean
// ---@param from IntVector2
// ---@param to IntVector2
// ---@return boolean
// ---@param tile IntVector2
// ---@return VectorBuffer
// ---@param tileData VectorBuffer
// ---@return boolean
// ---@param tile IntVector2
// ---@return nil
// ---@return nil
// ---@param tile IntVector2
// ---@return boolean
// ---@param tile IntVector2
// ---@return BoundingBox
// ---@param position Vector3
// ---@return IntVector2
// ---@param aType NavmeshPartitionType
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param point Vector3
// ---@param extents? Vector3
// ---@return Vector3
// ---@param start Vector3
// ---@param end_ Vector3
// ---@param extents? Vector3
// ---@param maxVisited? integer
// ---@return Vector3
// ---@param start Vector3
// ---@param end_ Vector3
// ---@param extents? Vector3
// ---@return Vector3[]
// ---@return Vector3
// ---@param center Vector3
// ---@param radius number
// ---@param extents? Vector3
// ---@return Vector3
// ---@param point Vector3
// ---@param radius number
// ---@param extents? Vector3
// ---@return number
// ---@param start Vector3
// ---@param end_ Vector3
// ---@param extents? Vector3
// ---@return Vector3
// ---@param depthTest boolean
// ---@return nil
// ---@return integer
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return Vector3
// ---@param areaID integer
// ---@return number
// ---@return boolean
// ---@return BoundingBox
// ---@return BoundingBox
// ---@return IntVector2
// ---@return NavmeshPartitionType
// ---@return boolean
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'NavmeshPartitionType',
      documentation: 'NavmeshPartitionType enum values',
      invocation: 'global',
      declaration: 'NavmeshPartitionType integer',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'NAVMESH_PARTITION_WATERSHED',
      documentation: '',
      invocation: 'global',
      declaration: 'NAVMESH_PARTITION_WATERSHED = 0',
      annotations: ['@type NavmeshPartitionType'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'NAVMESH_PARTITION_MONOTONE',
      documentation: '',
      invocation: 'global',
      declaration: 'NAVMESH_PARTITION_MONOTONE = NAVMESH_PARTITION_MONOTONE',
      annotations: ['@type NavmeshPartitionType'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 13,
      kind: 'class',
      owner: '',
      name: 'NavigationGeometryInfo',
      documentation: '',
      invocation: 'global',
      declaration: 'NavigationGeometryInfo',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 14,
      kind: 'field',
      owner: 'NavigationGeometryInfo',
      name: 'component',
      documentation: '',
      invocation: 'instance',
      declaration: 'component Component',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 15,
      kind: 'field',
      owner: 'NavigationGeometryInfo',
      name: 'lodLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'lodLevel integer',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 16,
      kind: 'field',
      owner: 'NavigationGeometryInfo',
      name: 'transform',
      documentation: '',
      invocation: 'instance',
      declaration: 'transform Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 17,
      kind: 'field',
      owner: 'NavigationGeometryInfo',
      name: 'boundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'boundingBox BoundingBox',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 18,
      kind: 'value',
      owner: '',
      name: 'NavigationGeometryInfo',
      documentation: '',
      invocation: 'global',
      declaration: 'NavigationGeometryInfo = {}',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 21,
      kind: 'class',
      owner: '',
      name: 'NavigationMesh',
      documentation: '',
      invocation: 'global',
      declaration: 'NavigationMesh : Component',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 22,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'tileSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'tileSize integer',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 23,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'cellSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'cellSize number',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 24,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'cellHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'cellHeight number',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 25,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'agentHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'agentHeight number',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 26,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'agentRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'agentRadius number',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 27,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'agentMaxClimb',
      documentation: '',
      invocation: 'instance',
      declaration: 'agentMaxClimb number',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 28,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'agentMaxSlope',
      documentation: '',
      invocation: 'instance',
      declaration: 'agentMaxSlope number',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 29,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'regionMinSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'regionMinSize number',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 30,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'regionMergeSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'regionMergeSize number',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 31,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'edgeMaxLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'edgeMaxLength number',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 32,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'edgeMaxError',
      documentation: '',
      invocation: 'instance',
      declaration: 'edgeMaxError number',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 33,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'detailSampleDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'detailSampleDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 34,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'detailSampleMaxError',
      documentation: '',
      invocation: 'instance',
      declaration: 'detailSampleMaxError number',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 35,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'padding',
      documentation: '',
      invocation: 'instance',
      declaration: 'padding Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 36,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'partitionType',
      documentation: '',
      invocation: 'instance',
      declaration: 'partitionType NavmeshPartitionType',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 37,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'drawOffMeshConnections',
      documentation: '',
      invocation: 'instance',
      declaration: 'drawOffMeshConnections boolean',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 38,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'drawNavAreas',
      documentation: '',
      invocation: 'instance',
      declaration: 'drawNavAreas boolean',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 39,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'initialized',
      documentation: '',
      invocation: 'instance',
      declaration: 'initialized boolean',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 40,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'boundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'boundingBox BoundingBox',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 41,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'worldBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldBoundingBox BoundingBox',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 42,
      kind: 'field',
      owner: 'NavigationMesh',
      name: 'numTiles',
      documentation: '',
      invocation: 'instance',
      declaration: 'numTiles IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 43,
      kind: 'value',
      owner: '',
      name: 'NavigationMesh',
      documentation: '',
      invocation: 'global',
      declaration: 'NavigationMesh = {}',
      annotations: [],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 47,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetTileSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetTileSize(size) end',
      annotations: ['@param size integer', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 51,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetCellSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetCellSize(size) end',
      annotations: ['@param size number', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 55,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetCellHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetCellHeight(height) end',
      annotations: ['@param height number', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 59,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetAgentHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetAgentHeight(height) end',
      annotations: ['@param height number', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 63,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetAgentRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetAgentRadius(radius) end',
      annotations: ['@param radius number', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 67,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetAgentMaxClimb',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetAgentMaxClimb(maxClimb) end',
      annotations: ['@param maxClimb number', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 71,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetAgentMaxSlope',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetAgentMaxSlope(maxSlope) end',
      annotations: ['@param maxSlope number', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 75,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetRegionMinSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetRegionMinSize(size) end',
      annotations: ['@param size number', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 79,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetRegionMergeSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetRegionMergeSize(size) end',
      annotations: ['@param size number', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 83,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetEdgeMaxLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetEdgeMaxLength(length) end',
      annotations: ['@param length number', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 87,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetEdgeMaxError',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetEdgeMaxError(error) end',
      annotations: ['@param error number', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 91,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetDetailSampleDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetDetailSampleDistance(distance) end',
      annotations: ['@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 95,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetDetailSampleMaxError',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetDetailSampleMaxError(error) end',
      annotations: ['@param error number', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 99,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetPadding',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetPadding(padding) end',
      annotations: ['@param padding Vector3', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 104,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetAreaCost',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetAreaCost(areaID, cost) end',
      annotations: ['@param areaID integer', '@param cost number', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 109,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'Allocate',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:Allocate(boundingBox, maxTiles) end',
      annotations: ['@param boundingBox BoundingBox', '@param maxTiles integer', '@return boolean'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 112,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'Build',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:Build() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 116,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'Build',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:Build(boundingBox) end',
      annotations: ['@param boundingBox BoundingBox', '@return boolean'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 121,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'Build',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:Build(from, to) end',
      annotations: ['@param from IntVector2', '@param to IntVector2', '@return boolean'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 125,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetTileData',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetTileData(tile) end',
      annotations: ['@param tile IntVector2', '@return VectorBuffer'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 129,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'AddTile',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:AddTile(tileData) end',
      annotations: ['@param tileData VectorBuffer', '@return boolean'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 133,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'RemoveTile',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:RemoveTile(tile) end',
      annotations: ['@param tile IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 136,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'RemoveAllTiles',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:RemoveAllTiles() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 140,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'HasTile',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:HasTile(tile) end',
      annotations: ['@param tile IntVector2', '@return boolean'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 144,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetTileBoudningBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetTileBoudningBox(tile) end',
      annotations: ['@param tile IntVector2', '@return BoundingBox'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 148,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetTileIndex',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetTileIndex(position) end',
      annotations: ['@param position Vector3', '@return IntVector2'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 152,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetPartitionType',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetPartitionType(aType) end',
      annotations: ['@param aType NavmeshPartitionType', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 156,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetDrawOffMeshConnections',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetDrawOffMeshConnections(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 160,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'SetDrawNavAreas',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:SetDrawNavAreas(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 165,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'FindNearestPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:FindNearestPoint(point, extents) end',
      annotations: ['@param point Vector3', '@param extents? Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 172,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'MoveAlongSurface',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:MoveAlongSurface(start, end_, extents, maxVisited) end',
      annotations: [
        '@param start Vector3',
        '@param end_ Vector3',
        '@param extents? Vector3',
        '@param maxVisited? integer',
        '@return Vector3',
      ],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 178,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'FindPath',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:FindPath(start, end_, extents) end',
      annotations: [
        '@param start Vector3',
        '@param end_ Vector3',
        '@param extents? Vector3',
        '@return Vector3[]',
      ],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 181,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetRandomPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetRandomPoint() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 187,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetRandomPointInCircle',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetRandomPointInCircle(center, radius, extents) end',
      annotations: [
        '@param center Vector3',
        '@param radius number',
        '@param extents? Vector3',
        '@return Vector3',
      ],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 193,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetDistanceToWall',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetDistanceToWall(point, radius, extents) end',
      annotations: [
        '@param point Vector3',
        '@param radius number',
        '@param extents? Vector3',
        '@return number',
      ],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 199,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'Raycast',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:Raycast(start, end_, extents) end',
      annotations: [
        '@param start Vector3',
        '@param end_ Vector3',
        '@param extents? Vector3',
        '@return Vector3',
      ],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 203,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'DrawDebugGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:DrawDebugGeometry(depthTest) end',
      annotations: ['@param depthTest boolean', '@return nil'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 206,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetTileSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetTileSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 209,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetCellSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetCellSize() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 212,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetCellHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetCellHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 215,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetAgentHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetAgentHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 218,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetAgentRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetAgentRadius() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 221,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetAgentMaxClimb',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetAgentMaxClimb() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 224,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetAgentMaxSlope',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetAgentMaxSlope() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 227,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetRegionMinSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetRegionMinSize() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 230,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetRegionMergeSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetRegionMergeSize() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 233,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetEdgeMaxLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetEdgeMaxLength() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 236,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetEdgeMaxError',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetEdgeMaxError() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 239,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetDetailSampleDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetDetailSampleDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 242,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetDetailSampleMaxError',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetDetailSampleMaxError() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 245,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetPadding',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetPadding() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 249,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetAreaCost',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetAreaCost(areaID) end',
      annotations: ['@param areaID integer', '@return number'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 252,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'IsInitialized',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:IsInitialized() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 255,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetBoundingBox() end',
      annotations: ['@return BoundingBox'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 258,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetWorldBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetWorldBoundingBox() end',
      annotations: ['@return BoundingBox'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 261,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetNumTiles',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetNumTiles() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 264,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetPartitionType',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetPartitionType() end',
      annotations: ['@return NavmeshPartitionType'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 267,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetDrawOffMeshConnections',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetDrawOffMeshConnections() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/NavigationMesh.d.lua',
      line: 270,
      kind: 'function',
      owner: 'NavigationMesh',
      name: 'GetDrawNavAreas',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavigationMesh:GetDrawNavAreas() end',
      annotations: ['@return boolean'],
    },
  ]
}
