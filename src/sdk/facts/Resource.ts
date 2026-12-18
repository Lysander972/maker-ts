import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Resource/Resource
// ---@class Resource : Object
// ---@field name string
// ---@field nameHash StringHash|string
// ---@field memoryUse integer
// ---@param source Deserializer
// ---@return boolean
// ---@param fileName string
// ---@return boolean
// ---@param dest Serializer
// ---@return boolean
// ---@param fileName string
// ---@return boolean
// ---@return string
// ---@return StringHash|string
// ---@return integer
// ---@class ResourceWithMetadata : Resource
// ---@param name string
// ---@param value VariantInput
// ---@return nil
// ---@param name string
// ---@return nil
// ---@return nil
// ---@param name string
// ---@return Variant
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Resource.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Resource',
      documentation: '',
      invocation: 'global',
      declaration: 'Resource : Object',
      annotations: [],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Resource',
      name: 'name',
      documentation: '',
      invocation: 'instance',
      declaration: 'name string',
      annotations: [],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Resource',
      name: 'nameHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'nameHash StringHash|string',
      annotations: [],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Resource',
      name: 'memoryUse',
      documentation: '',
      invocation: 'instance',
      declaration: 'memoryUse integer',
      annotations: [],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'Resource',
      documentation: '',
      invocation: 'global',
      declaration: 'Resource = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 13,
      kind: 'function',
      owner: 'Resource',
      name: 'Load',
      documentation: '',
      invocation: 'instance',
      declaration: 'Resource:Load(source) end',
      annotations: ['@param source Deserializer', '@return boolean'],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 17,
      kind: 'function',
      owner: 'Resource',
      name: 'Load',
      documentation: '',
      invocation: 'instance',
      declaration: 'Resource:Load(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 21,
      kind: 'function',
      owner: 'Resource',
      name: 'Save',
      documentation: '',
      invocation: 'instance',
      declaration: 'Resource:Save(dest) end',
      annotations: ['@param dest Serializer', '@return boolean'],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 25,
      kind: 'function',
      owner: 'Resource',
      name: 'Save',
      documentation: '',
      invocation: 'instance',
      declaration: 'Resource:Save(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Resource',
      name: 'GetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'Resource:GetName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 31,
      kind: 'function',
      owner: 'Resource',
      name: 'GetNameHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'Resource:GetNameHash() end',
      annotations: ['@return StringHash|string'],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 34,
      kind: 'function',
      owner: 'Resource',
      name: 'GetMemoryUse',
      documentation: '',
      invocation: 'instance',
      declaration: 'Resource:GetMemoryUse() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 37,
      kind: 'class',
      owner: '',
      name: 'ResourceWithMetadata',
      documentation: '',
      invocation: 'global',
      declaration: 'ResourceWithMetadata : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 38,
      kind: 'value',
      owner: '',
      name: 'ResourceWithMetadata',
      documentation: '',
      invocation: 'global',
      declaration: 'ResourceWithMetadata = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 43,
      kind: 'function',
      owner: 'ResourceWithMetadata',
      name: 'AddMetadata',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceWithMetadata:AddMetadata(name, value) end',
      annotations: ['@param name string', '@param value VariantInput', '@return nil'],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 47,
      kind: 'function',
      owner: 'ResourceWithMetadata',
      name: 'RemoveMetadata',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceWithMetadata:RemoveMetadata(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 50,
      kind: 'function',
      owner: 'ResourceWithMetadata',
      name: 'RemoveAllMetadata',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceWithMetadata:RemoveAllMetadata() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 54,
      kind: 'function',
      owner: 'ResourceWithMetadata',
      name: 'GetMetadata',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceWithMetadata:GetMetadata(name) end',
      annotations: ['@param name string', '@return Variant'],
    },
    {
      source: '.emmylua/Resource.d.lua',
      line: 57,
      kind: 'function',
      owner: 'ResourceWithMetadata',
      name: 'HasMetadata',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceWithMetadata:HasMetadata() end',
      annotations: ['@return boolean'],
    },
  ]
}
