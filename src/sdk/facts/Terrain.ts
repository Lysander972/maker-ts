import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Terrain
// ---@class Terrain : Component
// ---@field patchSize integer
// ---@field spacing Vector3
// ---@field numVertices IntVector2
// ---@field numPatches IntVector2
// ---@field maxLodLevels integer
// ---@field occlusionLodLevel integer
// ---@field smoothing boolean
// ---@field heightMap Image
// ---@field material Material
// ---@field northNeighbor Terrain
// ---@field southNeighbor Terrain
// ---@field westNeighbor Terrain
// ---@field eastNeighbor Terrain
// ---@field drawDistance number
// ---@field shadowDistance number
// ---@field lodBias number
// ---@field viewMask integer
// ---@field lightMask integer
// ---@field shadowMask integer
// ---@field zoneMask integer
// ---@field maxLights integer
// ---@field visible boolean
// ---@field castShadows boolean
// ---@field occluder boolean
// ---@field occludee boolean
// ---@param size integer
// ---@return nil
// ---@param spacing Vector3
// ---@return nil
// ---@param levels integer
// ---@return nil
// ---@param level integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param image Image
// ---@return boolean
// ---@param material Material
// ---@return nil
// ---@param north Terrain
// ---@return nil
// ---@param south Terrain
// ---@return nil
// ---@param west Terrain
// ---@return nil
// ---@param east Terrain
// ---@return nil
// ---@param north Terrain
// ---@param south Terrain
// ---@param west Terrain
// ---@param east Terrain
// ---@return nil
// ---@param distance number
// ---@return nil
// ---@param distance number
// ---@return nil
// ---@param bias number
// ---@return nil
// ---@param mask integer
// ---@return nil
// ---@param mask integer
// ---@return nil
// ---@param mask integer
// ---@return nil
// ---@param mask integer
// ---@return nil
// ---@param num integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@return nil
// ---@return integer
// ---@return Vector3
// ---@return IntVector2
// ---@return IntVector2
// ---@return integer
// ---@return integer
// ---@return boolean
// ---@return Image
// ---@return Material
// ---@return Terrain
// ---@return Terrain
// ---@return Terrain
// ---@return Terrain
// ---@param index integer
// ---@return TerrainPatch
// ---@param x integer
// ---@param z integer
// ---@return TerrainPatch
// ---@param x integer
// ---@param z integer
// ---@return TerrainPatch
// ---@param worldPosition Vector3
// ---@return number
// ---@param worldPosition Vector3
// ---@return Vector3
// ---@param worldPosition Vector3
// ---@return IntVector2
// ---@param pixelPosition IntVector2
// ---@return Vector3
// ---@return number[]
// ---@return number
// ---@return number
// ---@return number
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Terrain.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Terrain',
      documentation: '',
      invocation: 'global',
      declaration: 'Terrain : Component',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Terrain',
      name: 'patchSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'patchSize integer',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Terrain',
      name: 'spacing',
      documentation: '',
      invocation: 'instance',
      declaration: 'spacing Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Terrain',
      name: 'numVertices',
      documentation: '',
      invocation: 'instance',
      declaration: 'numVertices IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Terrain',
      name: 'numPatches',
      documentation: '',
      invocation: 'instance',
      declaration: 'numPatches IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Terrain',
      name: 'maxLodLevels',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxLodLevels integer',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Terrain',
      name: 'occlusionLodLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'occlusionLodLevel integer',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Terrain',
      name: 'smoothing',
      documentation: '',
      invocation: 'instance',
      declaration: 'smoothing boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Terrain',
      name: 'heightMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'heightMap Image',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Terrain',
      name: 'material',
      documentation: '',
      invocation: 'instance',
      declaration: 'material Material',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Terrain',
      name: 'northNeighbor',
      documentation: '',
      invocation: 'instance',
      declaration: 'northNeighbor Terrain',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Terrain',
      name: 'southNeighbor',
      documentation: '',
      invocation: 'instance',
      declaration: 'southNeighbor Terrain',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Terrain',
      name: 'westNeighbor',
      documentation: '',
      invocation: 'instance',
      declaration: 'westNeighbor Terrain',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Terrain',
      name: 'eastNeighbor',
      documentation: '',
      invocation: 'instance',
      declaration: 'eastNeighbor Terrain',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Terrain',
      name: 'drawDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'drawDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Terrain',
      name: 'shadowDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 21,
      kind: 'field',
      owner: 'Terrain',
      name: 'lodBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'lodBias number',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 22,
      kind: 'field',
      owner: 'Terrain',
      name: 'viewMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'viewMask integer',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 23,
      kind: 'field',
      owner: 'Terrain',
      name: 'lightMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'lightMask integer',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 24,
      kind: 'field',
      owner: 'Terrain',
      name: 'shadowMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowMask integer',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 25,
      kind: 'field',
      owner: 'Terrain',
      name: 'zoneMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'zoneMask integer',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 26,
      kind: 'field',
      owner: 'Terrain',
      name: 'maxLights',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxLights integer',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 27,
      kind: 'field',
      owner: 'Terrain',
      name: 'visible',
      documentation: '',
      invocation: 'instance',
      declaration: 'visible boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 28,
      kind: 'field',
      owner: 'Terrain',
      name: 'castShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'castShadows boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 29,
      kind: 'field',
      owner: 'Terrain',
      name: 'occluder',
      documentation: '',
      invocation: 'instance',
      declaration: 'occluder boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 30,
      kind: 'field',
      owner: 'Terrain',
      name: 'occludee',
      documentation: '',
      invocation: 'instance',
      declaration: 'occludee boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 31,
      kind: 'value',
      owner: '',
      name: 'Terrain',
      documentation: '',
      invocation: 'global',
      declaration: 'Terrain = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 35,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetPatchSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetPatchSize(size) end',
      annotations: ['@param size integer', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 39,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetSpacing',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetSpacing(spacing) end',
      annotations: ['@param spacing Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 43,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetMaxLodLevels',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetMaxLodLevels(levels) end',
      annotations: ['@param levels integer', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 47,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetOcclusionLodLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetOcclusionLodLevel(level) end',
      annotations: ['@param level integer', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 51,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetSmoothing',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetSmoothing(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 55,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetHeightMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetHeightMap(image) end',
      annotations: ['@param image Image', '@return boolean'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 59,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetMaterial(material) end',
      annotations: ['@param material Material', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 63,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetNorthNeighbor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetNorthNeighbor(north) end',
      annotations: ['@param north Terrain', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 67,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetSouthNeighbor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetSouthNeighbor(south) end',
      annotations: ['@param south Terrain', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 71,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetWestNeighbor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetWestNeighbor(west) end',
      annotations: ['@param west Terrain', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 75,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetEastNeighbor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetEastNeighbor(east) end',
      annotations: ['@param east Terrain', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 82,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetNeighbors',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetNeighbors(north, south, west, east) end',
      annotations: [
        '@param north Terrain',
        '@param south Terrain',
        '@param west Terrain',
        '@param east Terrain',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 86,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetDrawDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetDrawDistance(distance) end',
      annotations: ['@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 90,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetShadowDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetShadowDistance(distance) end',
      annotations: ['@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 94,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetLodBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetLodBias(bias) end',
      annotations: ['@param bias number', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 98,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetViewMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetViewMask(mask) end',
      annotations: ['@param mask integer', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 102,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetLightMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetLightMask(mask) end',
      annotations: ['@param mask integer', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 106,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetShadowMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetShadowMask(mask) end',
      annotations: ['@param mask integer', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 110,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetZoneMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetZoneMask(mask) end',
      annotations: ['@param mask integer', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 114,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetMaxLights',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetMaxLights(num) end',
      annotations: ['@param num integer', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 118,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetCastShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetCastShadows(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 122,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetOccluder',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetOccluder(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 126,
      kind: 'function',
      owner: 'Terrain',
      name: 'SetOccludee',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:SetOccludee(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 129,
      kind: 'function',
      owner: 'Terrain',
      name: 'ApplyHeightMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:ApplyHeightMap() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 132,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetPatchSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetPatchSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 135,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetSpacing',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetSpacing() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 138,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetNumVertices',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetNumVertices() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 141,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetNumPatches',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetNumPatches() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 144,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetMaxLodLevels',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetMaxLodLevels() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 147,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetOcclusionLodLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetOcclusionLodLevel() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 150,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetSmoothing',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetSmoothing() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 153,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetHeightMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetHeightMap() end',
      annotations: ['@return Image'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 156,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetMaterial() end',
      annotations: ['@return Material'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 159,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetNorthNeighbor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetNorthNeighbor() end',
      annotations: ['@return Terrain'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 162,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetSouthNeighbor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetSouthNeighbor() end',
      annotations: ['@return Terrain'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 165,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetWestNeighbor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetWestNeighbor() end',
      annotations: ['@return Terrain'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 168,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetEastNeighbor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetEastNeighbor() end',
      annotations: ['@return Terrain'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 172,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetPatch',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetPatch(index) end',
      annotations: ['@param index integer', '@return TerrainPatch'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 177,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetPatch',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetPatch(x, z) end',
      annotations: ['@param x integer', '@param z integer', '@return TerrainPatch'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 182,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetNeighborPatch',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetNeighborPatch(x, z) end',
      annotations: ['@param x integer', '@param z integer', '@return TerrainPatch'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 186,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetHeight(worldPosition) end',
      annotations: ['@param worldPosition Vector3', '@return number'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 190,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetNormal',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetNormal(worldPosition) end',
      annotations: ['@param worldPosition Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 194,
      kind: 'function',
      owner: 'Terrain',
      name: 'WorldToHeightMap',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:WorldToHeightMap(worldPosition) end',
      annotations: ['@param worldPosition Vector3', '@return IntVector2'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 198,
      kind: 'function',
      owner: 'Terrain',
      name: 'HeightMapToWorld',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:HeightMapToWorld(pixelPosition) end',
      annotations: ['@param pixelPosition IntVector2', '@return Vector3'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 201,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetHeightData',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetHeightData() end',
      annotations: ['@return number[]'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 204,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetDrawDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetDrawDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 207,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetShadowDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetShadowDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 210,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetLodBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetLodBias() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 213,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetViewMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetViewMask() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 216,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetLightMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetLightMask() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 219,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetShadowMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetShadowMask() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 222,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetZoneMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetZoneMask() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 225,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetMaxLights',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetMaxLights() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 228,
      kind: 'function',
      owner: 'Terrain',
      name: 'IsVisible',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:IsVisible() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 231,
      kind: 'function',
      owner: 'Terrain',
      name: 'GetCastShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:GetCastShadows() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 234,
      kind: 'function',
      owner: 'Terrain',
      name: 'IsOccluder',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:IsOccluder() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Terrain.d.lua',
      line: 237,
      kind: 'function',
      owner: 'Terrain',
      name: 'IsOccludee',
      documentation: '',
      invocation: 'instance',
      declaration: 'Terrain:IsOccludee() end',
      annotations: ['@return boolean'],
    },
  ]
}
