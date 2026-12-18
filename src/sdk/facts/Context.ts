import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Core/Context
// ---@class Context
// ---@return Object
// ---@return EventHandler
// ---@param objectType StringHash|string
// ---@return string
// -- Global functions
// ---@return Context
// ---@return Object
// -- Global variables
// ---@type Context
// ---@type EventSender
// ---@type EventHandler
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Context.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Context',
      documentation: '',
      invocation: 'global',
      declaration: 'Context',
      annotations: [],
    },
    {
      source: '.emmylua/Context.d.lua',
      line: 6,
      kind: 'value',
      owner: '',
      name: 'Context',
      documentation: '',
      invocation: 'global',
      declaration: 'Context = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Context.d.lua',
      line: 9,
      kind: 'function',
      owner: 'Context',
      name: 'GetEventSender',
      documentation: '',
      invocation: 'instance',
      declaration: 'Context:GetEventSender() end',
      annotations: ['@return Object'],
    },
    {
      source: '.emmylua/Context.d.lua',
      line: 12,
      kind: 'function',
      owner: 'Context',
      name: 'GetEventHandler',
      documentation: '',
      invocation: 'instance',
      declaration: 'Context:GetEventHandler() end',
      annotations: ['@return EventHandler'],
    },
    {
      source: '.emmylua/Context.d.lua',
      line: 16,
      kind: 'function',
      owner: 'Context',
      name: 'GetTypeName',
      documentation: '',
      invocation: 'instance',
      declaration: 'Context:GetTypeName(objectType) end',
      annotations: ['@param objectType StringHash|string', '@return string'],
    },
    {
      source: '.emmylua/Context.d.lua',
      line: 21,
      kind: 'function',
      owner: '',
      name: 'GetContext',
      documentation: '',
      invocation: 'global',
      declaration: 'GetContext() end',
      annotations: ['@return Context'],
    },
    {
      source: '.emmylua/Context.d.lua',
      line: 24,
      kind: 'function',
      owner: '',
      name: 'GetEventSender',
      documentation: '',
      invocation: 'global',
      declaration: 'GetEventSender() end',
      annotations: ['@return Object'],
    },
    {
      source: '.emmylua/Context.d.lua',
      line: 28,
      kind: 'value',
      owner: '',
      name: 'context',
      documentation: '',
      invocation: 'global',
      declaration: 'context = nil',
      annotations: ['@type Context'],
    },
    {
      source: '.emmylua/Context.d.lua',
      line: 30,
      kind: 'value',
      owner: '',
      name: 'eventSender',
      documentation: '',
      invocation: 'global',
      declaration: 'eventSender = nil',
      annotations: ['@type EventSender'],
    },
    {
      source: '.emmylua/Context.d.lua',
      line: 32,
      kind: 'value',
      owner: '',
      name: 'eventHandler',
      documentation: '',
      invocation: 'global',
      declaration: 'eventHandler = nil',
      annotations: ['@type EventHandler'],
    },
  ]
}
