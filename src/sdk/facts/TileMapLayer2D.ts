import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/TileMapLayer2D
// ---@class TileMapLayer2D : Component
// ---@field drawOrder integer
// ---@field visible boolean
// ---@field layerType TileMapLayerType2D
// ---@field width integer
// ---@field height integer
// ---@field numObjects integer
// ---@field imageNode Node
// ---@param drawOrder integer
// ---@return nil
// ---@param visible boolean
// ---@return nil
// ---@return integer
// ---@return boolean
// ---@param name string
// ---@return boolean
// ---@param name string
// ---@return string
// ---@return TileMapLayerType2D
// ---@return integer
// ---@return integer
// ---@param x integer
// ---@param y integer
// ---@return Node
// ---@param x integer
// ---@param y integer
// ---@return Tile2D
// ---@return integer
// ---@param index integer
// ---@return TileMapObject2D
// ---@param index integer
// ---@return Node
// ---@return Node
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'TileMapLayer2D',
      documentation: '',
      invocation: 'global',
      declaration: 'TileMapLayer2D : Component',
      annotations: [],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'TileMapLayer2D',
      name: 'drawOrder',
      documentation: '',
      invocation: 'instance',
      declaration: 'drawOrder integer',
      annotations: [],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'TileMapLayer2D',
      name: 'visible',
      documentation: '',
      invocation: 'instance',
      declaration: 'visible boolean',
      annotations: [],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 8,
      kind: 'field',
      owner: 'TileMapLayer2D',
      name: 'layerType',
      documentation: '',
      invocation: 'instance',
      declaration: 'layerType TileMapLayerType2D',
      annotations: [],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 9,
      kind: 'field',
      owner: 'TileMapLayer2D',
      name: 'width',
      documentation: '',
      invocation: 'instance',
      declaration: 'width integer',
      annotations: [],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 10,
      kind: 'field',
      owner: 'TileMapLayer2D',
      name: 'height',
      documentation: '',
      invocation: 'instance',
      declaration: 'height integer',
      annotations: [],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 11,
      kind: 'field',
      owner: 'TileMapLayer2D',
      name: 'numObjects',
      documentation: '',
      invocation: 'instance',
      declaration: 'numObjects integer',
      annotations: [],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 12,
      kind: 'field',
      owner: 'TileMapLayer2D',
      name: 'imageNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'imageNode Node',
      annotations: [],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'TileMapLayer2D',
      documentation: '',
      invocation: 'global',
      declaration: 'TileMapLayer2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 17,
      kind: 'function',
      owner: 'TileMapLayer2D',
      name: 'SetDrawOrder',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMapLayer2D:SetDrawOrder(drawOrder) end',
      annotations: ['@param drawOrder integer', '@return nil'],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 21,
      kind: 'function',
      owner: 'TileMapLayer2D',
      name: 'SetVisible',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMapLayer2D:SetVisible(visible) end',
      annotations: ['@param visible boolean', '@return nil'],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 24,
      kind: 'function',
      owner: 'TileMapLayer2D',
      name: 'GetDrawOrder',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMapLayer2D:GetDrawOrder() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 27,
      kind: 'function',
      owner: 'TileMapLayer2D',
      name: 'IsVisible',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMapLayer2D:IsVisible() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 31,
      kind: 'function',
      owner: 'TileMapLayer2D',
      name: 'HasProperty',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMapLayer2D:HasProperty(name) end',
      annotations: ['@param name string', '@return boolean'],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 35,
      kind: 'function',
      owner: 'TileMapLayer2D',
      name: 'GetProperty',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMapLayer2D:GetProperty(name) end',
      annotations: ['@param name string', '@return string'],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 38,
      kind: 'function',
      owner: 'TileMapLayer2D',
      name: 'GetLayerType',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMapLayer2D:GetLayerType() end',
      annotations: ['@return TileMapLayerType2D'],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 41,
      kind: 'function',
      owner: 'TileMapLayer2D',
      name: 'GetWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMapLayer2D:GetWidth() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 44,
      kind: 'function',
      owner: 'TileMapLayer2D',
      name: 'GetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMapLayer2D:GetHeight() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 49,
      kind: 'function',
      owner: 'TileMapLayer2D',
      name: 'GetTileNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMapLayer2D:GetTileNode(x, y) end',
      annotations: ['@param x integer', '@param y integer', '@return Node'],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 54,
      kind: 'function',
      owner: 'TileMapLayer2D',
      name: 'GetTile',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMapLayer2D:GetTile(x, y) end',
      annotations: ['@param x integer', '@param y integer', '@return Tile2D'],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 57,
      kind: 'function',
      owner: 'TileMapLayer2D',
      name: 'GetNumObjects',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMapLayer2D:GetNumObjects() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 61,
      kind: 'function',
      owner: 'TileMapLayer2D',
      name: 'GetObject',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMapLayer2D:GetObject(index) end',
      annotations: ['@param index integer', '@return TileMapObject2D'],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 65,
      kind: 'function',
      owner: 'TileMapLayer2D',
      name: 'GetObjectNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMapLayer2D:GetObjectNode(index) end',
      annotations: ['@param index integer', '@return Node'],
    },
    {
      source: '.emmylua/TileMapLayer2D.d.lua',
      line: 68,
      kind: 'function',
      owner: 'TileMapLayer2D',
      name: 'GetImageNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'TileMapLayer2D:GetImageNode() end',
      annotations: ['@return Node'],
    },
  ]
}
