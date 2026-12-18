import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from LuaScript/LuaScriptInstance
// ---@class LuaScriptInstance : Component
// ---@field scriptFile LuaFile
// ---@field scriptObjectType string
// ---@param scriptObjectType string
// ---@return boolean
// ---@param scriptFile LuaFile
// ---@param scriptObjectType string
// ---@return boolean
// ---@param scriptFile LuaFile
// ---@return nil
// ---@param scriptObjectType string
// ---@return nil
// -- Method SubscribeToEvent is not supported (uses void* pointer)
// -- Method SubscribeToEvent is not supported (uses void* pointer)
// ---@param eventName string
// ---@return nil
// ---@param sender Object
// ---@param eventName string
// ---@return nil
// ---@param sender Object
// ---@return nil
// ---@return nil
// ---@param exceptionNames string[]
// ---@return nil
// ---@param eventName string
// ---@return boolean
// ---@param sender Object
// ---@param eventName string
// ---@return boolean
// ---@return LuaFile
// ---@return string
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'LuaScriptInstance',
      documentation: '',
      invocation: 'global',
      declaration: 'LuaScriptInstance : Component',
      annotations: [],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 6,
      kind: 'field',
      owner: 'LuaScriptInstance',
      name: 'scriptFile',
      documentation: '',
      invocation: 'instance',
      declaration: 'scriptFile LuaFile',
      annotations: [],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 7,
      kind: 'field',
      owner: 'LuaScriptInstance',
      name: 'scriptObjectType',
      documentation: '',
      invocation: 'instance',
      declaration: 'scriptObjectType string',
      annotations: [],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'LuaScriptInstance',
      documentation: '',
      invocation: 'global',
      declaration: 'LuaScriptInstance = {}',
      annotations: [],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 12,
      kind: 'function',
      owner: 'LuaScriptInstance',
      name: 'CreateObject',
      documentation: '',
      invocation: 'instance',
      declaration: 'LuaScriptInstance:CreateObject(scriptObjectType) end',
      annotations: ['@param scriptObjectType string', '@return boolean'],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 17,
      kind: 'function',
      owner: 'LuaScriptInstance',
      name: 'CreateObject',
      documentation: '',
      invocation: 'instance',
      declaration: 'LuaScriptInstance:CreateObject(scriptFile, scriptObjectType) end',
      annotations: [
        '@param scriptFile LuaFile',
        '@param scriptObjectType string',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 21,
      kind: 'function',
      owner: 'LuaScriptInstance',
      name: 'SetScriptFile',
      documentation: '',
      invocation: 'instance',
      declaration: 'LuaScriptInstance:SetScriptFile(scriptFile) end',
      annotations: ['@param scriptFile LuaFile', '@return nil'],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 25,
      kind: 'function',
      owner: 'LuaScriptInstance',
      name: 'SetScriptObjectType',
      documentation: '',
      invocation: 'instance',
      declaration: 'LuaScriptInstance:SetScriptObjectType(scriptObjectType) end',
      annotations: ['@param scriptObjectType string', '@return nil'],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 33,
      kind: 'function',
      owner: 'LuaScriptInstance',
      name: 'UnsubscribeFromEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'LuaScriptInstance:UnsubscribeFromEvent(eventName) end',
      annotations: ['@param eventName string', '@return nil'],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 38,
      kind: 'function',
      owner: 'LuaScriptInstance',
      name: 'UnsubscribeFromEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'LuaScriptInstance:UnsubscribeFromEvent(sender, eventName) end',
      annotations: ['@param sender Object', '@param eventName string', '@return nil'],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 42,
      kind: 'function',
      owner: 'LuaScriptInstance',
      name: 'UnsubscribeFromEvents',
      documentation: '',
      invocation: 'instance',
      declaration: 'LuaScriptInstance:UnsubscribeFromEvents(sender) end',
      annotations: ['@param sender Object', '@return nil'],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 45,
      kind: 'function',
      owner: 'LuaScriptInstance',
      name: 'UnsubscribeFromAllEvents',
      documentation: '',
      invocation: 'instance',
      declaration: 'LuaScriptInstance:UnsubscribeFromAllEvents() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 49,
      kind: 'function',
      owner: 'LuaScriptInstance',
      name: 'UnsubscribeFromAllEventsExcept',
      documentation: '',
      invocation: 'instance',
      declaration: 'LuaScriptInstance:UnsubscribeFromAllEventsExcept(exceptionNames) end',
      annotations: ['@param exceptionNames string[]', '@return nil'],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 53,
      kind: 'function',
      owner: 'LuaScriptInstance',
      name: 'HasSubscribedToEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'LuaScriptInstance:HasSubscribedToEvent(eventName) end',
      annotations: ['@param eventName string', '@return boolean'],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 58,
      kind: 'function',
      owner: 'LuaScriptInstance',
      name: 'HasSubscribedToEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'LuaScriptInstance:HasSubscribedToEvent(sender, eventName) end',
      annotations: ['@param sender Object', '@param eventName string', '@return boolean'],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 61,
      kind: 'function',
      owner: 'LuaScriptInstance',
      name: 'GetScriptFile',
      documentation: '',
      invocation: 'instance',
      declaration: 'LuaScriptInstance:GetScriptFile() end',
      annotations: ['@return LuaFile'],
    },
    {
      source: '.emmylua/LuaScriptInstance.d.lua',
      line: 64,
      kind: 'function',
      owner: 'LuaScriptInstance',
      name: 'GetScriptObjectType',
      documentation: '',
      invocation: 'instance',
      declaration: 'LuaScriptInstance:GetScriptObjectType() end',
      annotations: ['@return string'],
    },
  ]
}
