import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Model
// ---@class ModelMorph
// ---@field name string Morph channel name. Instance weights are controlled through AnimatedModel.
// ---@field nameHash StringHash|string Hash of the morph channel name.
// ---@class Model : ResourceWithMetadata
// ---@overload fun(): Model
// ---@field boundingBox BoundingBox
// ---@field skeleton Skeleton
// ---@field numGeometries integer
// ---@field numMorphs integer
// ---@return Model
// ---@param cloneName? string
// ---@return Model
// ---@param box BoundingBox
// ---@return nil
// ---@param buffers VertexBuffer[]
// ---@param morphRangeStarts integer[]
// ---@param morphRangeCounts integer[]
// ---@return boolean
// ---@param buffers IndexBuffer[]
// ---@return boolean
// ---@param num integer
// ---@return nil
// ---@param index integer
// ---@param num integer
// ---@return boolean
// ---@param index integer
// ---@param lodLevel integer
// ---@param geometry Geometry
// ---@return boolean
// ---@param index integer
// ---@param center Vector3
// ---@return boolean
// ---@return BoundingBox
// ---@return Skeleton
// ---@return integer
// ---@param index integer
// ---@return integer
// ---@param index integer
// ---@param lodLevel integer
// ---@return Geometry
// ---@param index integer
// ---@return Vector3
// ---@return integer
// --- Return model-owned morph metadata by name, or nil if not found.
// ---@param name string
// ---@return ModelMorph
// --- Return model-owned morph metadata by name hash, or nil if not found.
// ---@param nameHash StringHash|string
// ---@return ModelMorph
// --- Return model-owned morph metadata by zero-based index, or nil if out of range.
// ---@param index integer
// ---@return ModelMorph
// ---@param bufferIndex integer
// ---@return integer
// ---@param bufferIndex integer
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Model.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'ModelMorph',
      documentation: '',
      invocation: 'global',
      declaration: 'ModelMorph',
      annotations: [],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 6,
      kind: 'field',
      owner: 'ModelMorph',
      name: 'name',
      documentation: '',
      invocation: 'instance',
      declaration:
        'name string Morph channel name. Instance weights are controlled through AnimatedModel.',
      annotations: [],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 7,
      kind: 'field',
      owner: 'ModelMorph',
      name: 'nameHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'nameHash StringHash|string Hash of the morph channel name.',
      annotations: [],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'ModelMorph',
      documentation: '',
      invocation: 'global',
      declaration: 'ModelMorph = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 11,
      kind: 'class',
      owner: '',
      name: 'Model',
      documentation: '',
      invocation: 'global',
      declaration: 'Model : ResourceWithMetadata',
      annotations: [],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Model',
      name: 'boundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'boundingBox BoundingBox',
      annotations: [],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Model',
      name: 'skeleton',
      documentation: '',
      invocation: 'instance',
      declaration: 'skeleton Skeleton',
      annotations: [],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Model',
      name: 'numGeometries',
      documentation: '',
      invocation: 'instance',
      declaration: 'numGeometries integer',
      annotations: [],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Model',
      name: 'numMorphs',
      documentation: '',
      invocation: 'instance',
      declaration: 'numMorphs integer',
      annotations: [],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'Model',
      documentation: '',
      invocation: 'global',
      declaration: 'Model = {}',
      annotations: ['@overload fun(): Model'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 20,
      kind: 'function',
      owner: 'Model',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Model.new() end',
      annotations: ['@return Model'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 24,
      kind: 'function',
      owner: 'Model',
      name: 'Clone',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:Clone(cloneName) end',
      annotations: ['@param cloneName? string', '@return Model'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Model',
      name: 'SetBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:SetBoundingBox(box) end',
      annotations: ['@param box BoundingBox', '@return nil'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 34,
      kind: 'function',
      owner: 'Model',
      name: 'SetVertexBuffers',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:SetVertexBuffers(buffers, morphRangeStarts, morphRangeCounts) end',
      annotations: [
        '@param buffers VertexBuffer[]',
        '@param morphRangeStarts integer[]',
        '@param morphRangeCounts integer[]',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 38,
      kind: 'function',
      owner: 'Model',
      name: 'SetIndexBuffers',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:SetIndexBuffers(buffers) end',
      annotations: ['@param buffers IndexBuffer[]', '@return boolean'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 42,
      kind: 'function',
      owner: 'Model',
      name: 'SetNumGeometries',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:SetNumGeometries(num) end',
      annotations: ['@param num integer', '@return nil'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 47,
      kind: 'function',
      owner: 'Model',
      name: 'SetNumGeometryLodLevels',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:SetNumGeometryLodLevels(index, num) end',
      annotations: ['@param index integer', '@param num integer', '@return boolean'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 53,
      kind: 'function',
      owner: 'Model',
      name: 'SetGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:SetGeometry(index, lodLevel, geometry) end',
      annotations: [
        '@param index integer',
        '@param lodLevel integer',
        '@param geometry Geometry',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 58,
      kind: 'function',
      owner: 'Model',
      name: 'SetGeometryCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:SetGeometryCenter(index, center) end',
      annotations: ['@param index integer', '@param center Vector3', '@return boolean'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 61,
      kind: 'function',
      owner: 'Model',
      name: 'GetBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:GetBoundingBox() end',
      annotations: ['@return BoundingBox'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 64,
      kind: 'function',
      owner: 'Model',
      name: 'GetSkeleton',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:GetSkeleton() end',
      annotations: ['@return Skeleton'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 67,
      kind: 'function',
      owner: 'Model',
      name: 'GetNumGeometries',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:GetNumGeometries() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 71,
      kind: 'function',
      owner: 'Model',
      name: 'GetNumGeometryLodLevels',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:GetNumGeometryLodLevels(index) end',
      annotations: ['@param index integer', '@return integer'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 76,
      kind: 'function',
      owner: 'Model',
      name: 'GetGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:GetGeometry(index, lodLevel) end',
      annotations: ['@param index integer', '@param lodLevel integer', '@return Geometry'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 80,
      kind: 'function',
      owner: 'Model',
      name: 'GetGeometryCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:GetGeometryCenter(index) end',
      annotations: ['@param index integer', '@return Vector3'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 83,
      kind: 'function',
      owner: 'Model',
      name: 'GetNumMorphs',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:GetNumMorphs() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 88,
      kind: 'function',
      owner: 'Model',
      name: 'GetMorph',
      documentation: 'Return model-owned morph metadata by name, or nil if not found.',
      invocation: 'instance',
      declaration: 'Model:GetMorph(name) end',
      annotations: ['@param name string', '@return ModelMorph'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 93,
      kind: 'function',
      owner: 'Model',
      name: 'GetMorph',
      documentation: 'Return model-owned morph metadata by name hash, or nil if not found.',
      invocation: 'instance',
      declaration: 'Model:GetMorph(nameHash) end',
      annotations: ['@param nameHash StringHash|string', '@return ModelMorph'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 98,
      kind: 'function',
      owner: 'Model',
      name: 'GetMorph',
      documentation:
        'Return model-owned morph metadata by zero-based index, or nil if out of range.',
      invocation: 'instance',
      declaration: 'Model:GetMorph(index) end',
      annotations: ['@param index integer', '@return ModelMorph'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 102,
      kind: 'function',
      owner: 'Model',
      name: 'GetMorphRangeStart',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:GetMorphRangeStart(bufferIndex) end',
      annotations: ['@param bufferIndex integer', '@return integer'],
    },
    {
      source: '.emmylua/Model.d.lua',
      line: 106,
      kind: 'function',
      owner: 'Model',
      name: 'GetMorphRangeCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'Model:GetMorphRangeCount(bufferIndex) end',
      annotations: ['@param bufferIndex integer', '@return integer'],
    },
  ]
}
