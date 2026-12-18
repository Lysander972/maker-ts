import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/IndexBuffer
// ---@class IndexBuffer : Object
// ---@overload fun(): IndexBuffer
// ---@field shadowed boolean
// ---@field dynamic boolean
// ---@field indexCount integer
// ---@field indexSize integer
// ---@return IndexBuffer
// ---@param enable boolean
// ---@return nil
// ---@param indexCount integer
// ---@param largeIndices boolean
// ---@param dynamic? boolean
// ---@return boolean
// ---@param data VectorBuffer
// ---@return boolean
// ---@param data VectorBuffer
// ---@param start integer
// ---@param count integer
// ---@param discard? boolean
// ---@return boolean
// ---@return VectorBuffer
// ---@return boolean
// ---@return boolean
// ---@return integer
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'IndexBuffer',
      documentation: '',
      invocation: 'global',
      declaration: 'IndexBuffer : Object',
      annotations: [],
    },
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 7,
      kind: 'field',
      owner: 'IndexBuffer',
      name: 'shadowed',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowed boolean',
      annotations: [],
    },
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 8,
      kind: 'field',
      owner: 'IndexBuffer',
      name: 'dynamic',
      documentation: '',
      invocation: 'instance',
      declaration: 'dynamic boolean',
      annotations: [],
    },
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 9,
      kind: 'field',
      owner: 'IndexBuffer',
      name: 'indexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'indexCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 10,
      kind: 'field',
      owner: 'IndexBuffer',
      name: 'indexSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'indexSize integer',
      annotations: [],
    },
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'IndexBuffer',
      documentation: '',
      invocation: 'global',
      declaration: 'IndexBuffer = {}',
      annotations: ['@overload fun(): IndexBuffer'],
    },
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 14,
      kind: 'function',
      owner: 'IndexBuffer',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'IndexBuffer.new() end',
      annotations: ['@return IndexBuffer'],
    },
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 18,
      kind: 'function',
      owner: 'IndexBuffer',
      name: 'SetShadowed',
      documentation: '',
      invocation: 'instance',
      declaration: 'IndexBuffer:SetShadowed(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 24,
      kind: 'function',
      owner: 'IndexBuffer',
      name: 'SetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'IndexBuffer:SetSize(indexCount, largeIndices, dynamic) end',
      annotations: [
        '@param indexCount integer',
        '@param largeIndices boolean',
        '@param dynamic? boolean',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 28,
      kind: 'function',
      owner: 'IndexBuffer',
      name: 'SetData',
      documentation: '',
      invocation: 'instance',
      declaration: 'IndexBuffer:SetData(data) end',
      annotations: ['@param data VectorBuffer', '@return boolean'],
    },
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 35,
      kind: 'function',
      owner: 'IndexBuffer',
      name: 'SetDataRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'IndexBuffer:SetDataRange(data, start, count, discard) end',
      annotations: [
        '@param data VectorBuffer',
        '@param start integer',
        '@param count integer',
        '@param discard? boolean',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 38,
      kind: 'function',
      owner: 'IndexBuffer',
      name: 'GetData',
      documentation: '',
      invocation: 'instance',
      declaration: 'IndexBuffer:GetData() end',
      annotations: ['@return VectorBuffer'],
    },
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 41,
      kind: 'function',
      owner: 'IndexBuffer',
      name: 'IsShadowed',
      documentation: '',
      invocation: 'instance',
      declaration: 'IndexBuffer:IsShadowed() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 44,
      kind: 'function',
      owner: 'IndexBuffer',
      name: 'IsDynamic',
      documentation: '',
      invocation: 'instance',
      declaration: 'IndexBuffer:IsDynamic() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 47,
      kind: 'function',
      owner: 'IndexBuffer',
      name: 'GetIndexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'IndexBuffer:GetIndexCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/IndexBuffer.d.lua',
      line: 50,
      kind: 'function',
      owner: 'IndexBuffer',
      name: 'GetIndexSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'IndexBuffer:GetIndexSize() end',
      annotations: ['@return integer'],
    },
  ]
}
