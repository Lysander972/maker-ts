import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/TileMap2D
// ---@class TileMap2D : Component
// ---@field tmxFile TmxFile2D
// ---@field info TileMapInfo2D
// ---@field numLayers integer
// ---@param tmxFile TmxFile2D
// ---@return nil
// ---@return TmxFile2D
// ---@return TileMapInfo2D
// ---@return integer
// ---@param index integer
// ---@return TileMapLayer2D
// ---@param x integer
// ---@param y integer
// ---@return Vector2
// ---@param position Vector2
// ---@param x? integer
// ---@param y? integer
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/TileMap2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'TileMap2D',
      documentation: '',
      invocation: 'global',
      declaration: 'TileMap2D : Component',
      annotations: [],
    },
    {
      source: '.emmylua/TileMap2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'TileMap2D',
      name: 'tmxFile',
      documentation: '',
      invocation: 'instance',
      declaration: 'tmxFile TmxFile2D',
      annotations: [],
    },
    {
      source: '.emmylua/TileMap2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'TileMap2D',
      name: 'info',
      documentation: '',
      invocation: 'instance',
      declaration: 'info TileMapInfo2D',
      annotations: [],
    },
    {
      source: '.emmylua/TileMap2D.d.lua',
      line: 8,
      kind: 'field',
      owner: 'TileMap2D',
      name: 'numLayers',
      documentation: '',
      invocation: 'instance',
      declaration: 'numLayers integer',
      annotations: [],
    },
    {
      source: '.emmylua/TileMap2D.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'TileMap2D',
      documentation: '',
      invocation: 'global',
      declaration: 'TileMap2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/TileMap2D.d.lua',
      line: 13,
      kind: 'function',
      owner: 'TileMap2D',
      name: 'SetTmxFile',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMap2D:SetTmxFile(tmxFile) end',
      annotations: ['@param tmxFile TmxFile2D', '@return nil'],
    },
    {
      source: '.emmylua/TileMap2D.d.lua',
      line: 16,
      kind: 'function',
      owner: 'TileMap2D',
      name: 'GetTmxFile',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMap2D:GetTmxFile() end',
      annotations: ['@return TmxFile2D'],
    },
    {
      source: '.emmylua/TileMap2D.d.lua',
      line: 19,
      kind: 'function',
      owner: 'TileMap2D',
      name: 'GetInfo',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMap2D:GetInfo() end',
      annotations: ['@return TileMapInfo2D'],
    },
    {
      source: '.emmylua/TileMap2D.d.lua',
      line: 22,
      kind: 'function',
      owner: 'TileMap2D',
      name: 'GetNumLayers',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMap2D:GetNumLayers() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/TileMap2D.d.lua',
      line: 26,
      kind: 'function',
      owner: 'TileMap2D',
      name: 'GetLayer',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMap2D:GetLayer(index) end',
      annotations: ['@param index integer', '@return TileMapLayer2D'],
    },
    {
      source: '.emmylua/TileMap2D.d.lua',
      line: 31,
      kind: 'function',
      owner: 'TileMap2D',
      name: 'TileIndexToPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMap2D:TileIndexToPosition(x, y) end',
      annotations: ['@param x integer', '@param y integer', '@return Vector2'],
    },
    {
      source: '.emmylua/TileMap2D.d.lua',
      line: 37,
      kind: 'function',
      owner: 'TileMap2D',
      name: 'PositionToTileIndex',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMap2D:PositionToTileIndex(position, x, y) end',
      annotations: [
        '@param position Vector2',
        '@param x? integer',
        '@param y? integer',
        '@return boolean',
      ],
    },
  ]
}
