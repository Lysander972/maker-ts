import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/TerrainPatch
// ---@class TerrainPatch : Drawable
// ---@field geometry Geometry
// ---@field maxLodGeometry Geometry
// ---@field occlusionGeometry Geometry
// ---@field vertexBuffer VertexBuffer
// ---@field owner Terrain
// ---@field northPatch TerrainPatch
// ---@field southPatch TerrainPatch
// ---@field westPatch TerrainPatch
// ---@field eastPatch TerrainPatch
// ---@field boundingBox BoundingBox
// ---@field coordinates IntVector2
// ---@field lodLevel integer
// ---@param terrain Terrain
// ---@return nil
// ---@param north TerrainPatch
// ---@param south TerrainPatch
// ---@param west TerrainPatch
// ---@param east TerrainPatch
// ---@return nil
// ---@param material Material
// ---@return nil
// ---@param box BoundingBox
// ---@return nil
// ---@param coordinates IntVector2
// ---@return nil
// ---@return nil
// ---@return Geometry
// ---@return Geometry
// ---@return Geometry
// ---@return VertexBuffer
// ---@return Terrain
// ---@return TerrainPatch
// ---@return TerrainPatch
// ---@return TerrainPatch
// ---@return TerrainPatch
// ---@return IntVector2
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'TerrainPatch',
      documentation: '',
      invocation: 'global',
      declaration: 'TerrainPatch : Drawable',
      annotations: [],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 6,
      kind: 'field',
      owner: 'TerrainPatch',
      name: 'geometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'geometry Geometry',
      annotations: [],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 7,
      kind: 'field',
      owner: 'TerrainPatch',
      name: 'maxLodGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxLodGeometry Geometry',
      annotations: [],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 8,
      kind: 'field',
      owner: 'TerrainPatch',
      name: 'occlusionGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'occlusionGeometry Geometry',
      annotations: [],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 9,
      kind: 'field',
      owner: 'TerrainPatch',
      name: 'vertexBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'vertexBuffer VertexBuffer',
      annotations: [],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 10,
      kind: 'field',
      owner: 'TerrainPatch',
      name: 'owner',
      documentation: '',
      invocation: 'instance',
      declaration: 'owner Terrain',
      annotations: [],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 11,
      kind: 'field',
      owner: 'TerrainPatch',
      name: 'northPatch',
      documentation: '',
      invocation: 'instance',
      declaration: 'northPatch TerrainPatch',
      annotations: [],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 12,
      kind: 'field',
      owner: 'TerrainPatch',
      name: 'southPatch',
      documentation: '',
      invocation: 'instance',
      declaration: 'southPatch TerrainPatch',
      annotations: [],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 13,
      kind: 'field',
      owner: 'TerrainPatch',
      name: 'westPatch',
      documentation: '',
      invocation: 'instance',
      declaration: 'westPatch TerrainPatch',
      annotations: [],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 14,
      kind: 'field',
      owner: 'TerrainPatch',
      name: 'eastPatch',
      documentation: '',
      invocation: 'instance',
      declaration: 'eastPatch TerrainPatch',
      annotations: [],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 15,
      kind: 'field',
      owner: 'TerrainPatch',
      name: 'boundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'boundingBox BoundingBox',
      annotations: [],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 16,
      kind: 'field',
      owner: 'TerrainPatch',
      name: 'coordinates',
      documentation: '',
      invocation: 'instance',
      declaration: 'coordinates IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 17,
      kind: 'field',
      owner: 'TerrainPatch',
      name: 'lodLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'lodLevel integer',
      annotations: [],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 18,
      kind: 'value',
      owner: '',
      name: 'TerrainPatch',
      documentation: '',
      invocation: 'global',
      declaration: 'TerrainPatch = {}',
      annotations: [],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 22,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'SetOwner',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:SetOwner(terrain) end',
      annotations: ['@param terrain Terrain', '@return nil'],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 29,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'SetNeighbors',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:SetNeighbors(north, south, west, east) end',
      annotations: [
        '@param north TerrainPatch',
        '@param south TerrainPatch',
        '@param west TerrainPatch',
        '@param east TerrainPatch',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 33,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'SetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:SetMaterial(material) end',
      annotations: ['@param material Material', '@return nil'],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 37,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'SetBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:SetBoundingBox(box) end',
      annotations: ['@param box BoundingBox', '@return nil'],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 41,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'SetCoordinates',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:SetCoordinates(coordinates) end',
      annotations: ['@param coordinates IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 44,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'ResetLod',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:ResetLod() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 47,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'GetGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:GetGeometry() end',
      annotations: ['@return Geometry'],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 50,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'GetMaxLodGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:GetMaxLodGeometry() end',
      annotations: ['@return Geometry'],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 53,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'GetOcclusionGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:GetOcclusionGeometry() end',
      annotations: ['@return Geometry'],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 56,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'GetVertexBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:GetVertexBuffer() end',
      annotations: ['@return VertexBuffer'],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 59,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'GetOwner',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:GetOwner() end',
      annotations: ['@return Terrain'],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 62,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'GetNorthPatch',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:GetNorthPatch() end',
      annotations: ['@return TerrainPatch'],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 65,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'GetSouthPatch',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:GetSouthPatch() end',
      annotations: ['@return TerrainPatch'],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 68,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'GetWestPatch',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:GetWestPatch() end',
      annotations: ['@return TerrainPatch'],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 71,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'GetEastPatch',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:GetEastPatch() end',
      annotations: ['@return TerrainPatch'],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 74,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'GetCoordinates',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:GetCoordinates() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/TerrainPatch.d.lua',
      line: 77,
      kind: 'function',
      owner: 'TerrainPatch',
      name: 'GetLodLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'TerrainPatch:GetLodLevel() end',
      annotations: ['@return integer'],
    },
  ]
}
