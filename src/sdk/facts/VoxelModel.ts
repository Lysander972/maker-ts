import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from VoxelPhysics/VoxelModel
// ---@class VoxelModel : Resource
// ---@field dimensions IntVector3
// ---@field voxelCount integer
// ---@return IntVector3
// ---@param x integer
// ---@param y integer
// ---@param z integer
// ---@return number
// ---@param index integer
// ---@return Color
// ---@param index integer
// ---@return boolean
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/VoxelModel.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'VoxelModel',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelModel : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelModel.d.lua',
      line: 6,
      kind: 'field',
      owner: 'VoxelModel',
      name: 'dimensions',
      documentation: '',
      invocation: 'instance',
      declaration: 'dimensions IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelModel.d.lua',
      line: 7,
      kind: 'field',
      owner: 'VoxelModel',
      name: 'voxelCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'voxelCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelModel.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'VoxelModel',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelModel = {}',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelModel.d.lua',
      line: 11,
      kind: 'function',
      owner: 'VoxelModel',
      name: 'GetDimensions',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelModel:GetDimensions() end',
      annotations: ['@return IntVector3'],
    },
    {
      source: '.emmylua/VoxelModel.d.lua',
      line: 17,
      kind: 'function',
      owner: 'VoxelModel',
      name: 'GetIndexAt',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelModel:GetIndexAt(x, y, z) end',
      annotations: ['@param x integer', '@param y integer', '@param z integer', '@return number'],
    },
    {
      source: '.emmylua/VoxelModel.d.lua',
      line: 21,
      kind: 'function',
      owner: 'VoxelModel',
      name: 'GetPaletteColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelModel:GetPaletteColor(index) end',
      annotations: ['@param index integer', '@return Color'],
    },
    {
      source: '.emmylua/VoxelModel.d.lua',
      line: 25,
      kind: 'function',
      owner: 'VoxelModel',
      name: 'IsPaletteIndexUsed',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelModel:IsPaletteIndexUsed(index) end',
      annotations: ['@param index integer', '@return boolean'],
    },
    {
      source: '.emmylua/VoxelModel.d.lua',
      line: 28,
      kind: 'function',
      owner: 'VoxelModel',
      name: 'GetVoxelCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'VoxelModel:GetVoxelCount() end',
      annotations: ['@return integer'],
    },
  ]
}
