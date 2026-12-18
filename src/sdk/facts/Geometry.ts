import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Geometry
// ---@class Geometry : Object
// ---@overload fun(): Geometry
// ---@field numVertexBuffers integer
// ---@field indexBuffer IndexBuffer
// ---@field primitiveType PrimitiveType
// ---@field indexStart integer
// ---@field indexCount integer
// ---@field vertexStart integer
// ---@field vertexCount integer
// ---@field lodDistance number
// ---@field empty boolean
// ---@return Geometry
// ---@param num integer
// ---@return boolean
// ---@param index integer
// ---@param buffer VertexBuffer
// ---@return boolean
// ---@param buffer IndexBuffer
// ---@return nil
// ---@param type PrimitiveType
// ---@param indexStart integer
// ---@param indexCount integer
// ---@param getUsedVertexRange? boolean
// ---@return boolean
// ---@param type PrimitiveType
// ---@param indexStart integer
// ---@param indexCount integer
// ---@param vertexStart integer
// ---@param vertexCount integer
// ---@param checkIllegal? boolean
// ---@return boolean
// ---@param distance number
// ---@return nil
// ---@return integer
// ---@param index integer
// ---@return VertexBuffer
// ---@return IndexBuffer
// ---@return PrimitiveType
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return number
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Geometry.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Geometry',
      documentation: '',
      invocation: 'global',
      declaration: 'Geometry : Object',
      annotations: [],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Geometry',
      name: 'numVertexBuffers',
      documentation: '',
      invocation: 'instance',
      declaration: 'numVertexBuffers integer',
      annotations: [],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Geometry',
      name: 'indexBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'indexBuffer IndexBuffer',
      annotations: [],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Geometry',
      name: 'primitiveType',
      documentation: '',
      invocation: 'instance',
      declaration: 'primitiveType PrimitiveType',
      annotations: [],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Geometry',
      name: 'indexStart',
      documentation: '',
      invocation: 'instance',
      declaration: 'indexStart integer',
      annotations: [],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Geometry',
      name: 'indexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'indexCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Geometry',
      name: 'vertexStart',
      documentation: '',
      invocation: 'instance',
      declaration: 'vertexStart integer',
      annotations: [],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Geometry',
      name: 'vertexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'vertexCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Geometry',
      name: 'lodDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'lodDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Geometry',
      name: 'empty',
      documentation: '',
      invocation: 'instance',
      declaration: 'empty boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'Geometry',
      documentation: '',
      invocation: 'global',
      declaration: 'Geometry = {}',
      annotations: ['@overload fun(): Geometry'],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 19,
      kind: 'function',
      owner: 'Geometry',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Geometry.new() end',
      annotations: ['@return Geometry'],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 23,
      kind: 'function',
      owner: 'Geometry',
      name: 'SetNumVertexBuffers',
      documentation: '',
      invocation: 'instance',
      declaration: 'Geometry:SetNumVertexBuffers(num) end',
      annotations: ['@param num integer', '@return boolean'],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Geometry',
      name: 'SetVertexBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'Geometry:SetVertexBuffer(index, buffer) end',
      annotations: ['@param index integer', '@param buffer VertexBuffer', '@return boolean'],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 32,
      kind: 'function',
      owner: 'Geometry',
      name: 'SetIndexBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'Geometry:SetIndexBuffer(buffer) end',
      annotations: ['@param buffer IndexBuffer', '@return nil'],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 39,
      kind: 'function',
      owner: 'Geometry',
      name: 'SetDrawRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'Geometry:SetDrawRange(type, indexStart, indexCount, getUsedVertexRange) end',
      annotations: [
        '@param type PrimitiveType',
        '@param indexStart integer',
        '@param indexCount integer',
        '@param getUsedVertexRange? boolean',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 48,
      kind: 'function',
      owner: 'Geometry',
      name: 'SetDrawRange',
      documentation: '',
      invocation: 'instance',
      declaration:
        'Geometry:SetDrawRange(type, indexStart, indexCount, vertexStart, vertexCount, checkIllegal) end',
      annotations: [
        '@param type PrimitiveType',
        '@param indexStart integer',
        '@param indexCount integer',
        '@param vertexStart integer',
        '@param vertexCount integer',
        '@param checkIllegal? boolean',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 52,
      kind: 'function',
      owner: 'Geometry',
      name: 'SetLodDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Geometry:SetLodDistance(distance) end',
      annotations: ['@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 55,
      kind: 'function',
      owner: 'Geometry',
      name: 'GetNumVertexBuffers',
      documentation: '',
      invocation: 'instance',
      declaration: 'Geometry:GetNumVertexBuffers() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 59,
      kind: 'function',
      owner: 'Geometry',
      name: 'GetVertexBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'Geometry:GetVertexBuffer(index) end',
      annotations: ['@param index integer', '@return VertexBuffer'],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 62,
      kind: 'function',
      owner: 'Geometry',
      name: 'GetIndexBuffer',
      documentation: '',
      invocation: 'instance',
      declaration: 'Geometry:GetIndexBuffer() end',
      annotations: ['@return IndexBuffer'],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 65,
      kind: 'function',
      owner: 'Geometry',
      name: 'GetPrimitiveType',
      documentation: '',
      invocation: 'instance',
      declaration: 'Geometry:GetPrimitiveType() end',
      annotations: ['@return PrimitiveType'],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 68,
      kind: 'function',
      owner: 'Geometry',
      name: 'GetIndexStart',
      documentation: '',
      invocation: 'instance',
      declaration: 'Geometry:GetIndexStart() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 71,
      kind: 'function',
      owner: 'Geometry',
      name: 'GetIndexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'Geometry:GetIndexCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 74,
      kind: 'function',
      owner: 'Geometry',
      name: 'GetVertexStart',
      documentation: '',
      invocation: 'instance',
      declaration: 'Geometry:GetVertexStart() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 77,
      kind: 'function',
      owner: 'Geometry',
      name: 'GetVertexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'Geometry:GetVertexCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 80,
      kind: 'function',
      owner: 'Geometry',
      name: 'GetLodDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Geometry:GetLodDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Geometry.d.lua',
      line: 83,
      kind: 'function',
      owner: 'Geometry',
      name: 'IsEmpty',
      documentation: '',
      invocation: 'instance',
      declaration: 'Geometry:IsEmpty() end',
      annotations: ['@return boolean'],
    },
  ]
}
