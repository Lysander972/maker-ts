import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/VertexBuffer
// ---@class VertexBuffer : Object
// ---@overload fun(): VertexBuffer
// ---@field shadowed boolean
// ---@field dynamic boolean
// ---@field vertexCount integer
// ---@field vertexSize integer
// ---@field elementMask integer
// ---@return VertexBuffer
// ---@param enable boolean
// ---@return nil
// ---@param vertexCount integer
// ---@param elements VertexElement[]
// ---@param dynamic? boolean
// ---@return boolean
// ---@param vertexCount integer
// ---@param elementMask integer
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
// ---@return VertexElement[]
// ---@param semantic VertexElementSemantic
// ---@param index? number -- unsigned char
// ---@return boolean
// ---@param type VertexElementType
// ---@param semantic VertexElementSemantic
// ---@param index? number -- unsigned char
// ---@return boolean
// ---@param semantic VertexElementSemantic
// ---@param index? number -- unsigned char
// ---@return integer
// ---@param type VertexElementType
// ---@param semantic VertexElementSemantic
// ---@param index? number -- unsigned char
// ---@return integer
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'VertexBuffer',
      documentation: '',
      invocation: 'global',
      declaration: 'VertexBuffer : Object',
      annotations: [],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 7,
      kind: 'field',
      owner: 'VertexBuffer',
      name: 'shadowed',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowed boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 8,
      kind: 'field',
      owner: 'VertexBuffer',
      name: 'dynamic',
      documentation: '',
      invocation: 'instance',
      declaration: 'dynamic boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 9,
      kind: 'field',
      owner: 'VertexBuffer',
      name: 'vertexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'vertexCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 10,
      kind: 'field',
      owner: 'VertexBuffer',
      name: 'vertexSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'vertexSize integer',
      annotations: [],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 11,
      kind: 'field',
      owner: 'VertexBuffer',
      name: 'elementMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'elementMask integer',
      annotations: [],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 12,
      kind: 'value',
      owner: '',
      name: 'VertexBuffer',
      documentation: '',
      invocation: 'global',
      declaration: 'VertexBuffer = {}',
      annotations: ['@overload fun(): VertexBuffer'],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 15,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'VertexBuffer.new() end',
      annotations: ['@return VertexBuffer'],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 19,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'SetShadowed',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:SetShadowed(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 25,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'SetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:SetSize(vertexCount, elements, dynamic) end',
      annotations: [
        '@param vertexCount integer',
        '@param elements VertexElement[]',
        '@param dynamic? boolean',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 31,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'SetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:SetSize(vertexCount, elementMask, dynamic) end',
      annotations: [
        '@param vertexCount integer',
        '@param elementMask integer',
        '@param dynamic? boolean',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 35,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'SetData',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:SetData(data) end',
      annotations: ['@param data VectorBuffer', '@return boolean'],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 42,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'SetDataRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:SetDataRange(data, start, count, discard) end',
      annotations: [
        '@param data VectorBuffer',
        '@param start integer',
        '@param count integer',
        '@param discard? boolean',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 45,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'GetData',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:GetData() end',
      annotations: ['@return VectorBuffer'],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 48,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'IsShadowed',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:IsShadowed() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 51,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'IsDynamic',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:IsDynamic() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 54,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'GetVertexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:GetVertexCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 57,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'GetVertexSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:GetVertexSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 60,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'GetElements',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:GetElements() end',
      annotations: ['@return VertexElement[]'],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 65,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'HasElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:HasElement(semantic, index) end',
      annotations: [
        '@param semantic VertexElementSemantic',
        '@param index? number -- unsigned char',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 71,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'HasElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:HasElement(type, semantic, index) end',
      annotations: [
        '@param type VertexElementType',
        '@param semantic VertexElementSemantic',
        '@param index? number -- unsigned char',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 76,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'GetElementOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:GetElementOffset(semantic, index) end',
      annotations: [
        '@param semantic VertexElementSemantic',
        '@param index? number -- unsigned char',
        '@return integer',
      ],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 82,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'GetElementOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:GetElementOffset(type, semantic, index) end',
      annotations: [
        '@param type VertexElementType',
        '@param semantic VertexElementSemantic',
        '@param index? number -- unsigned char',
        '@return integer',
      ],
    },
    {
      source: '.emmylua/VertexBuffer.d.lua',
      line: 85,
      kind: 'function',
      owner: 'VertexBuffer',
      name: 'GetElementMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'VertexBuffer:GetElementMask() end',
      annotations: ['@return integer'],
    },
  ]
}
