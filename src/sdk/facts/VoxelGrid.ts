import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from VoxelPhysics/VoxelGrid
// ---@class VoxelGrid
// ---@field dimensions IntVector3
// ---@field solidCount integer
// ---@param x integer
// ---@param y integer
// ---@param z integer
// ---@return boolean
// ---@param x integer
// ---@param y integer
// ---@param z integer
// ---@param solid boolean
// ---@return nil
// ---@param x integer
// ---@param y integer
// ---@param z integer
// ---@return number
// ---@param x integer
// ---@param y integer
// ---@param z integer
// ---@param material number -- unsigned char
// ---@return nil
// ---@param x0 integer
// ---@param y0 integer
// ---@param z0 integer
// ---@param x1 integer
// ---@param y1 integer
// ---@param z1 integer
// ---@param material number -- unsigned char
// ---@return nil
// ---@param x0 integer
// ---@param y0 integer
// ---@param z0 integer
// ---@param x1 integer
// ---@param y1 integer
// ---@param z1 integer
// ---@param solid boolean
// ---@return nil
// ---@return nil
// ---@param x integer
// ---@param y integer
// ---@param z integer
// ---@param face integer
// ---@return boolean
// ---@return IntVector3
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/VoxelGrid.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'VoxelGrid',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelGrid',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelGrid.d.lua',
      line: 6,
      kind: 'field',
      owner: 'VoxelGrid',
      name: 'dimensions',
      documentation: '',
      invocation: 'instance',
      declaration: 'dimensions IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelGrid.d.lua',
      line: 7,
      kind: 'field',
      owner: 'VoxelGrid',
      name: 'solidCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'solidCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelGrid.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'VoxelGrid',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelGrid = {}',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelGrid.d.lua',
      line: 14,
      kind: 'function',
      owner: 'VoxelGrid',
      name: 'IsSolid',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelGrid:IsSolid(x, y, z) end',
      annotations: ['@param x integer', '@param y integer', '@param z integer', '@return boolean'],
    },
    {
      source: '.emmylua/VoxelGrid.d.lua',
      line: 21,
      kind: 'function',
      owner: 'VoxelGrid',
      name: 'SetSolid',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelGrid:SetSolid(x, y, z, solid) end',
      annotations: [
        '@param x integer',
        '@param y integer',
        '@param z integer',
        '@param solid boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelGrid.d.lua',
      line: 27,
      kind: 'function',
      owner: 'VoxelGrid',
      name: 'GetVoxelMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelGrid:GetVoxelMaterial(x, y, z) end',
      annotations: ['@param x integer', '@param y integer', '@param z integer', '@return number'],
    },
    {
      source: '.emmylua/VoxelGrid.d.lua',
      line: 34,
      kind: 'function',
      owner: 'VoxelGrid',
      name: 'SetVoxelMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelGrid:SetVoxelMaterial(x, y, z, material) end',
      annotations: [
        '@param x integer',
        '@param y integer',
        '@param z integer',
        '@param material number -- unsigned char',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelGrid.d.lua',
      line: 44,
      kind: 'function',
      owner: 'VoxelGrid',
      name: 'PaintBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelGrid:PaintBox(x0, y0, z0, x1, y1, z1, material) end',
      annotations: [
        '@param x0 integer',
        '@param y0 integer',
        '@param z0 integer',
        '@param x1 integer',
        '@param y1 integer',
        '@param z1 integer',
        '@param material number -- unsigned char',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelGrid.d.lua',
      line: 54,
      kind: 'function',
      owner: 'VoxelGrid',
      name: 'FillBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelGrid:FillBox(x0, y0, z0, x1, y1, z1, solid) end',
      annotations: [
        '@param x0 integer',
        '@param y0 integer',
        '@param z0 integer',
        '@param x1 integer',
        '@param y1 integer',
        '@param z1 integer',
        '@param solid boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelGrid.d.lua',
      line: 57,
      kind: 'function',
      owner: 'VoxelGrid',
      name: 'Clear',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelGrid:Clear() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelGrid.d.lua',
      line: 64,
      kind: 'function',
      owner: 'VoxelGrid',
      name: 'IsFaceExposed',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelGrid:IsFaceExposed(x, y, z, face) end',
      annotations: [
        '@param x integer',
        '@param y integer',
        '@param z integer',
        '@param face integer',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/VoxelGrid.d.lua',
      line: 67,
      kind: 'function',
      owner: 'VoxelGrid',
      name: 'GetDimensions',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelGrid:GetDimensions() end',
      annotations: ['@return IntVector3'],
    },
    {
      source: '.emmylua/VoxelGrid.d.lua',
      line: 70,
      kind: 'function',
      owner: 'VoxelGrid',
      name: 'GetSolidCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelGrid:GetSolidCount() end',
      annotations: ['@return integer'],
    },
  ]
}
