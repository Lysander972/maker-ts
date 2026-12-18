import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Scene/Serializable
// ---@class Serializable : Object
// ---@field temporary boolean
// ---@param enable boolean
// ---@return nil
// ---@return boolean
// ---@param attributeName string
// ---@param enable boolean
// ---@return nil
// ---@param attributeName string
// ---@return boolean
// ---@return nil
// ---@param index integer
// ---@return AttributeInfo
// ---@param index integer
// ---@param value VariantInput
// ---@return boolean
// ---@param name string
// ---@param value VariantInput
// ---@return boolean
// ---@param index integer
// ---@return Variant
// ---@param name string
// ---@return Variant
// ---@param index integer
// ---@return Variant
// ---@param name string
// ---@return Variant
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Serializable.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Serializable',
      documentation: '',
      invocation: 'global',
      declaration: 'Serializable : Object',
      annotations: [],
    },
    {
      source: '.emmylua/Serializable.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Serializable',
      name: 'temporary',
      documentation: '',
      invocation: 'instance',
      declaration: 'temporary boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Serializable.d.lua',
      line: 7,
      kind: 'value',
      owner: '',
      name: 'Serializable',
      documentation: '',
      invocation: 'global',
      declaration: 'Serializable = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Serializable.d.lua',
      line: 11,
      kind: 'function',
      owner: 'Serializable',
      name: 'SetTemporary',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializable:SetTemporary(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Serializable.d.lua',
      line: 14,
      kind: 'function',
      owner: 'Serializable',
      name: 'IsTemporary',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializable:IsTemporary() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Serializable.d.lua',
      line: 19,
      kind: 'function',
      owner: 'Serializable',
      name: 'SetInterceptNetworkUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializable:SetInterceptNetworkUpdate(attributeName, enable) end',
      annotations: ['@param attributeName string', '@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Serializable.d.lua',
      line: 23,
      kind: 'function',
      owner: 'Serializable',
      name: 'GetInterceptNetworkUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializable:GetInterceptNetworkUpdate(attributeName) end',
      annotations: ['@param attributeName string', '@return boolean'],
    },
    {
      source: '.emmylua/Serializable.d.lua',
      line: 26,
      kind: 'function',
      owner: 'Serializable',
      name: 'ApplyAttributes',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializable:ApplyAttributes() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Serializable.d.lua',
      line: 30,
      kind: 'function',
      owner: 'Serializable',
      name: 'GetAttributeInfo',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializable:GetAttributeInfo(index) end',
      annotations: ['@param index integer', '@return AttributeInfo'],
    },
    {
      source: '.emmylua/Serializable.d.lua',
      line: 35,
      kind: 'function',
      owner: 'Serializable',
      name: 'SetAttribute',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializable:SetAttribute(index, value) end',
      annotations: ['@param index integer', '@param value VariantInput', '@return boolean'],
    },
    {
      source: '.emmylua/Serializable.d.lua',
      line: 40,
      kind: 'function',
      owner: 'Serializable',
      name: 'SetAttribute',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializable:SetAttribute(name, value) end',
      annotations: ['@param name string', '@param value VariantInput', '@return boolean'],
    },
    {
      source: '.emmylua/Serializable.d.lua',
      line: 44,
      kind: 'function',
      owner: 'Serializable',
      name: 'GetAttribute',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializable:GetAttribute(index) end',
      annotations: ['@param index integer', '@return Variant'],
    },
    {
      source: '.emmylua/Serializable.d.lua',
      line: 48,
      kind: 'function',
      owner: 'Serializable',
      name: 'GetAttribute',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializable:GetAttribute(name) end',
      annotations: ['@param name string', '@return Variant'],
    },
    {
      source: '.emmylua/Serializable.d.lua',
      line: 52,
      kind: 'function',
      owner: 'Serializable',
      name: 'GetAttributeDefault',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializable:GetAttributeDefault(index) end',
      annotations: ['@param index integer', '@return Variant'],
    },
    {
      source: '.emmylua/Serializable.d.lua',
      line: 56,
      kind: 'function',
      owner: 'Serializable',
      name: 'GetAttributeDefault',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializable:GetAttributeDefault(name) end',
      annotations: ['@param name string', '@return Variant'],
    },
    {
      source: '.emmylua/Serializable.d.lua',
      line: 59,
      kind: 'function',
      owner: 'Serializable',
      name: 'GetNumAttributes',
      documentation: '',
      invocation: 'instance',
      declaration: 'Serializable:GetNumAttributes() end',
      annotations: ['@return integer'],
    },
  ]
}
