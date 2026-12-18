import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Core/Object
// ---@class Object : RefCounted
// ---@field type StringHash|string
// ---@field typeName string
// ---@field category string
// ---@return StringHash|string
// ---@return string
// ---@return string
// ---@param block boolean
// ---@return nil
// ---@return boolean
// ---@return nil
// ---@param eventName string
// ---@param eventData? VariantMap
// ---@return nil
// ---@param eventName string
// ---@return boolean
// ---@param sender Object
// ---@param eventName string
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Object.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Object',
      documentation: '',
      invocation: 'global',
      declaration: 'Object : RefCounted',
      annotations: [],
    },
    {
      source: '.emmylua/Object.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Object',
      name: 'type',
      documentation: '',
      invocation: 'instance',
      declaration: 'type StringHash|string',
      annotations: [],
    },
    {
      source: '.emmylua/Object.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Object',
      name: 'typeName',
      documentation: '',
      invocation: 'instance',
      declaration: 'typeName string',
      annotations: [],
    },
    {
      source: '.emmylua/Object.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Object',
      name: 'category',
      documentation: '',
      invocation: 'instance',
      declaration: 'category string',
      annotations: [],
    },
    {
      source: '.emmylua/Object.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'Object',
      documentation: '',
      invocation: 'global',
      declaration: 'Object = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Object.d.lua',
      line: 12,
      kind: 'function',
      owner: 'Object',
      name: 'GetType',
      documentation: '',
      invocation: 'instance',
      declaration: 'Object:GetType() end',
      annotations: ['@return StringHash|string'],
    },
    {
      source: '.emmylua/Object.d.lua',
      line: 15,
      kind: 'function',
      owner: 'Object',
      name: 'GetTypeName',
      documentation: '',
      invocation: 'instance',
      declaration: 'Object:GetTypeName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Object.d.lua',
      line: 18,
      kind: 'function',
      owner: 'Object',
      name: 'GetCategory',
      documentation: '',
      invocation: 'instance',
      declaration: 'Object:GetCategory() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Object.d.lua',
      line: 22,
      kind: 'function',
      owner: 'Object',
      name: 'SetBlockEvents',
      documentation: '',
      invocation: 'instance',
      declaration: 'Object:SetBlockEvents(block) end',
      annotations: ['@param block boolean', '@return nil'],
    },
    {
      source: '.emmylua/Object.d.lua',
      line: 25,
      kind: 'function',
      owner: 'Object',
      name: 'GetBlockEvents',
      documentation: '',
      invocation: 'instance',
      declaration: 'Object:GetBlockEvents() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Object.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Object',
      name: 'Dispose',
      documentation: '',
      invocation: 'instance',
      declaration: 'Object:Dispose() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Object.d.lua',
      line: 33,
      kind: 'function',
      owner: 'Object',
      name: 'SendEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Object:SendEvent(eventName, eventData) end',
      annotations: ['@param eventName string', '@param eventData? VariantMap', '@return nil'],
    },
    {
      source: '.emmylua/Object.d.lua',
      line: 37,
      kind: 'function',
      owner: 'Object',
      name: 'HasSubscribedToEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Object:HasSubscribedToEvent(eventName) end',
      annotations: ['@param eventName string', '@return boolean'],
    },
    {
      source: '.emmylua/Object.d.lua',
      line: 42,
      kind: 'function',
      owner: 'Object',
      name: 'HasSubscribedToEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Object:HasSubscribedToEvent(sender, eventName) end',
      annotations: ['@param sender Object', '@param eventName string', '@return boolean'],
    },
  ]
}
