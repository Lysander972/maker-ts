import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// -- =============================================================================
// -- LuaScriptObject - Base class for Lua script objects
// -- =============================================================================
// --- Base class for Lua script objects created via ScriptObject()
// --- Script objects can be attached to nodes via Node:CreateScriptObject()
// ---@class LuaScriptObject : table
// ---@field node Node # The scene node this script is attached to
// ---@field instance LuaScriptInstance # The LuaScriptInstance component
// ---@field [string] any # Custom fields
// -- =============================================================================
// -- Lifecycle Methods (implement these in your script object)
// -- =============================================================================
// --- Called when the script object is created
// ---@type fun(self: LuaScriptObject)?
// --- Called when the script object is destroyed
// ---@type fun(self: LuaScriptObject)?
// --- Called before the first Update (only once)
// ---@type fun(self: LuaScriptObject)?
// --- Called every frame during scene update
// ---@type fun(self: LuaScriptObject, timeStep: number)?
// --- Called every frame after scene update
// ---@type fun(self: LuaScriptObject, timeStep: number)?
// --- Called at fixed physics update intervals
// ---@type fun(self: LuaScriptObject, timeStep: number)?
// --- Called after physics update
// ---@type fun(self: LuaScriptObject, timeStep: number)?
// --- Called when loading from file/network
// ---@type fun(self: LuaScriptObject, deserializer: Deserializer)?
// --- Called when saving to file/network
// ---@type fun(self: LuaScriptObject, serializer: Serializer)?
// --- Called when receiving network update
// ---@type fun(self: LuaScriptObject, deserializer: Deserializer)?
// --- Called when sending network update
// ---@type fun(self: LuaScriptObject, serializer: Serializer)?
// --- Called after attributes are applied
// ---@type fun(self: LuaScriptObject)?
// --- Called when the node's transform changes
// ---@type fun(self: LuaScriptObject)?
// -- =============================================================================
// -- Instance Methods
// -- =============================================================================
// --- Get the scene node this script is attached to
// ---@return Node
// -- =============================================================================
// -- Event Subscription Methods
// -- =============================================================================
// -- Subscribe to a global event
// --- When using self:SubscribeToEvent(), the callback receives (self, eventType, eventData)
// ---@see SubscribeToEvent
// ---@param eventType StringHash|string # Event type
// ---@param callback fun(self: LuaScriptObject, eventType: StringHash, eventData: VariantMap)|string # Handler function or method name
// --- Subscribe to an event from a specific sender
// --- When using self:SubscribeToEvent(), the callback receives (self, eventType, eventData)
// ---@param sender Object # Event sender
// ---@param eventType StringHash|string # Event type
// ---@param callback fun(self: LuaScriptObject, eventType: StringHash, eventData: VariantMap)|string # Handler function or method name
// --- Unsubscribe from a global event
// ---@param eventType StringHash|string # Event type
// --- Unsubscribe from an event from a specific sender
// ---@param sender Object # Event sender
// ---@param eventType StringHash|string # Event type
// --- Unsubscribe from all events from a sender
// ---@param sender Object # Event sender
// --- Unsubscribe from all events
// --- Unsubscribe from all events except specified ones
// ---@param exceptions string[] # Event names to keep
// --- Check if subscribed to a global event
// ---@param eventType StringHash|string # Event type
// ---@return boolean
// --- Check if subscribed to an event from a specific sender
// ---@param sender Object # Event sender
// ---@param eventType StringHash|string # Event type
// ---@return boolean
// -- =============================================================================
// -- ScriptObject Factory Function
// -- =============================================================================
// --- Create a new script object class that inherits from LuaScriptObject
// --- Usage:
// ---   MyClass = ScriptObject()
// ---   function MyClass:Start() ... end
// ---   function MyClass:Update(timeStep) ... end
// ---@return {GetNode: function} # A new script object class
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 9,
      kind: 'class',
      owner: '',
      name: 'LuaScriptObject',
      documentation:
        'Base class for Lua script objects created via ScriptObject()\nScript objects can be attached to nodes via Node:CreateScriptObject()',
      invocation: 'global',
      declaration: 'LuaScriptObject : table',
      annotations: [],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 10,
      kind: 'field',
      owner: 'LuaScriptObject',
      name: 'node',
      documentation: '',
      invocation: 'instance',
      declaration: 'node Node # The scene node this script is attached to',
      annotations: [],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 11,
      kind: 'field',
      owner: 'LuaScriptObject',
      name: 'instance',
      documentation: '',
      invocation: 'instance',
      declaration: 'instance LuaScriptInstance # The LuaScriptInstance component',
      annotations: [],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 12,
      kind: 'field',
      owner: 'LuaScriptObject',
      name: '[string]',
      documentation: '',
      invocation: 'instance',
      declaration: '[string] any # Custom fields',
      annotations: [],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'LuaScriptObject',
      documentation: '',
      invocation: 'global',
      declaration: 'LuaScriptObject = {}',
      annotations: [],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 21,
      kind: 'value',
      owner: 'LuaScriptObject',
      name: 'Start',
      documentation: 'Called when the script object is created',
      invocation: 'static',
      declaration: 'LuaScriptObject.Start = nil',
      annotations: ['@type fun(self: LuaScriptObject)?'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 25,
      kind: 'value',
      owner: 'LuaScriptObject',
      name: 'Stop',
      documentation: 'Called when the script object is destroyed',
      invocation: 'static',
      declaration: 'LuaScriptObject.Stop = nil',
      annotations: ['@type fun(self: LuaScriptObject)?'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 29,
      kind: 'value',
      owner: 'LuaScriptObject',
      name: 'DelayedStart',
      documentation: 'Called before the first Update (only once)',
      invocation: 'static',
      declaration: 'LuaScriptObject.DelayedStart = nil',
      annotations: ['@type fun(self: LuaScriptObject)?'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 33,
      kind: 'value',
      owner: 'LuaScriptObject',
      name: 'Update',
      documentation: 'Called every frame during scene update',
      invocation: 'static',
      declaration: 'LuaScriptObject.Update = nil',
      annotations: ['@type fun(self: LuaScriptObject, timeStep: number)?'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 37,
      kind: 'value',
      owner: 'LuaScriptObject',
      name: 'PostUpdate',
      documentation: 'Called every frame after scene update',
      invocation: 'static',
      declaration: 'LuaScriptObject.PostUpdate = nil',
      annotations: ['@type fun(self: LuaScriptObject, timeStep: number)?'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 41,
      kind: 'value',
      owner: 'LuaScriptObject',
      name: 'FixedUpdate',
      documentation: 'Called at fixed physics update intervals',
      invocation: 'static',
      declaration: 'LuaScriptObject.FixedUpdate = nil',
      annotations: ['@type fun(self: LuaScriptObject, timeStep: number)?'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 45,
      kind: 'value',
      owner: 'LuaScriptObject',
      name: 'FixedPostUpdate',
      documentation: 'Called after physics update',
      invocation: 'static',
      declaration: 'LuaScriptObject.FixedPostUpdate = nil',
      annotations: ['@type fun(self: LuaScriptObject, timeStep: number)?'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 49,
      kind: 'value',
      owner: 'LuaScriptObject',
      name: 'Load',
      documentation: 'Called when loading from file/network',
      invocation: 'static',
      declaration: 'LuaScriptObject.Load = nil',
      annotations: ['@type fun(self: LuaScriptObject, deserializer: Deserializer)?'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 53,
      kind: 'value',
      owner: 'LuaScriptObject',
      name: 'Save',
      documentation: 'Called when saving to file/network',
      invocation: 'static',
      declaration: 'LuaScriptObject.Save = nil',
      annotations: ['@type fun(self: LuaScriptObject, serializer: Serializer)?'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 57,
      kind: 'value',
      owner: 'LuaScriptObject',
      name: 'ReadNetworkUpdate',
      documentation: 'Called when receiving network update',
      invocation: 'static',
      declaration: 'LuaScriptObject.ReadNetworkUpdate = nil',
      annotations: ['@type fun(self: LuaScriptObject, deserializer: Deserializer)?'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 61,
      kind: 'value',
      owner: 'LuaScriptObject',
      name: 'WriteNetworkUpdate',
      documentation: 'Called when sending network update',
      invocation: 'static',
      declaration: 'LuaScriptObject.WriteNetworkUpdate = nil',
      annotations: ['@type fun(self: LuaScriptObject, serializer: Serializer)?'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 65,
      kind: 'value',
      owner: 'LuaScriptObject',
      name: 'ApplyAttributes',
      documentation: 'Called after attributes are applied',
      invocation: 'static',
      declaration: 'LuaScriptObject.ApplyAttributes = nil',
      annotations: ['@type fun(self: LuaScriptObject)?'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 69,
      kind: 'value',
      owner: 'LuaScriptObject',
      name: 'TransformChanged',
      documentation: "Called when the node's transform changes",
      invocation: 'static',
      declaration: 'LuaScriptObject.TransformChanged = nil',
      annotations: ['@type fun(self: LuaScriptObject)?'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 77,
      kind: 'function',
      owner: 'LuaScriptObject',
      name: 'GetNode',
      documentation: 'Get the scene node this script is attached to',
      invocation: 'instance',
      declaration: 'LuaScriptObject:GetNode() end',
      annotations: ['@return Node'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 88,
      kind: 'function',
      owner: 'LuaScriptObject',
      name: 'SubscribeToEvent',
      documentation:
        'When using self:SubscribeToEvent(), the callback receives (self, eventType, eventData)',
      invocation: 'instance',
      declaration: 'LuaScriptObject:SubscribeToEvent(eventType, callback) end',
      annotations: [
        '@param eventType StringHash|string # Event type',
        '@param callback fun(self: LuaScriptObject, eventType: StringHash, eventData: VariantMap)|string # Handler function or method name',
      ],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 95,
      kind: 'function',
      owner: 'LuaScriptObject',
      name: 'SubscribeToEvent',
      documentation:
        'Subscribe to an event from a specific sender\nWhen using self:SubscribeToEvent(), the callback receives (self, eventType, eventData)',
      invocation: 'instance',
      declaration: 'LuaScriptObject:SubscribeToEvent(sender, eventType, callback) end',
      annotations: [
        '@param sender Object # Event sender',
        '@param eventType StringHash|string # Event type',
        '@param callback fun(self: LuaScriptObject, eventType: StringHash, eventData: VariantMap)|string # Handler function or method name',
      ],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 99,
      kind: 'function',
      owner: 'LuaScriptObject',
      name: 'UnsubscribeFromEvent',
      documentation: 'Unsubscribe from a global event',
      invocation: 'instance',
      declaration: 'LuaScriptObject:UnsubscribeFromEvent(eventType) end',
      annotations: ['@param eventType StringHash|string # Event type'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 104,
      kind: 'function',
      owner: 'LuaScriptObject',
      name: 'UnsubscribeFromEvent',
      documentation: 'Unsubscribe from an event from a specific sender',
      invocation: 'instance',
      declaration: 'LuaScriptObject:UnsubscribeFromEvent(sender, eventType) end',
      annotations: [
        '@param sender Object # Event sender',
        '@param eventType StringHash|string # Event type',
      ],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 108,
      kind: 'function',
      owner: 'LuaScriptObject',
      name: 'UnsubscribeFromEvents',
      documentation: 'Unsubscribe from all events from a sender',
      invocation: 'instance',
      declaration: 'LuaScriptObject:UnsubscribeFromEvents(sender) end',
      annotations: ['@param sender Object # Event sender'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 111,
      kind: 'function',
      owner: 'LuaScriptObject',
      name: 'UnsubscribeFromAllEvents',
      documentation: 'Unsubscribe from all events',
      invocation: 'instance',
      declaration: 'LuaScriptObject:UnsubscribeFromAllEvents() end',
      annotations: [],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 115,
      kind: 'function',
      owner: 'LuaScriptObject',
      name: 'UnsubscribeFromAllEventsExcept',
      documentation: 'Unsubscribe from all events except specified ones',
      invocation: 'instance',
      declaration: 'LuaScriptObject:UnsubscribeFromAllEventsExcept(exceptions) end',
      annotations: ['@param exceptions string[] # Event names to keep'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 120,
      kind: 'function',
      owner: 'LuaScriptObject',
      name: 'HasSubscribedToEvent',
      documentation: 'Check if subscribed to a global event',
      invocation: 'instance',
      declaration: 'LuaScriptObject:HasSubscribedToEvent(eventType) end',
      annotations: ['@param eventType StringHash|string # Event type', '@return boolean'],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 126,
      kind: 'function',
      owner: 'LuaScriptObject',
      name: 'HasSubscribedToEvent',
      documentation: 'Check if subscribed to an event from a specific sender',
      invocation: 'instance',
      declaration: 'LuaScriptObject:HasSubscribedToEvent(sender, eventType) end',
      annotations: [
        '@param sender Object # Event sender',
        '@param eventType StringHash|string # Event type',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/LuaScriptObject.manual.d.lua',
      line: 138,
      kind: 'function',
      owner: '',
      name: 'ScriptObject',
      documentation:
        'Create a new script object class that inherits from LuaScriptObject\nUsage:\n  MyClass = ScriptObject()\n  function MyClass:Start() ... end\n  function MyClass:Update(timeStep) ... end',
      invocation: 'global',
      declaration: 'ScriptObject() end',
      annotations: ['@return {GetNode: function} # A new script object class'],
    },
  ]
}
