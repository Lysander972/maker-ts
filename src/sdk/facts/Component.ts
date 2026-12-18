import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Scene/Component
// --- AutoRemoveMode enum values
// ---@alias AutoRemoveMode integer
// ---@type AutoRemoveMode
// ---@type AutoRemoveMode
// ---@type AutoRemoveMode
// ---@class Component : Animatable
// ---@field ID integer
// ---@field replicated boolean
// ---@field enabled boolean
// ---@field enabledEffective boolean
// ---@field node Node
// ---@field scene Scene
// ---@field GetComponent __union_func__type_str__ret_ComponentT
// ---@param enable boolean
// ---@return nil
// ---@return nil
// ---@return nil
// ---@param debug DebugRenderer
// ---@param depthTest boolean
// ---@return nil
// ---@return integer
// ---@return boolean
// ---@return Node
// ---@return Scene
// ---@return boolean
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Component.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'AutoRemoveMode',
      documentation: 'AutoRemoveMode enum values',
      invocation: 'global',
      declaration: 'AutoRemoveMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'REMOVE_DISABLED',
      documentation: '',
      invocation: 'global',
      declaration: 'REMOVE_DISABLED = 0',
      annotations: ['@type AutoRemoveMode'],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'REMOVE_COMPONENT',
      documentation: '',
      invocation: 'global',
      declaration: 'REMOVE_COMPONENT = REMOVE_COMPONENT',
      annotations: ['@type AutoRemoveMode'],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'REMOVE_NODE',
      documentation: '',
      invocation: 'global',
      declaration: 'REMOVE_NODE = REMOVE_NODE',
      annotations: ['@type AutoRemoveMode'],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 15,
      kind: 'class',
      owner: '',
      name: 'Component',
      documentation: '',
      invocation: 'global',
      declaration: 'Component : Animatable',
      annotations: [],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Component',
      name: 'ID',
      documentation: '',
      invocation: 'instance',
      declaration: 'ID integer',
      annotations: [],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Component',
      name: 'replicated',
      documentation: '',
      invocation: 'instance',
      declaration: 'replicated boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Component',
      name: 'enabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'enabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Component',
      name: 'enabledEffective',
      documentation: '',
      invocation: 'instance',
      declaration: 'enabledEffective boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Component',
      name: 'node',
      documentation: '',
      invocation: 'instance',
      declaration: 'node Node',
      annotations: [],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 21,
      kind: 'field',
      owner: 'Component',
      name: 'scene',
      documentation: '',
      invocation: 'instance',
      declaration: 'scene Scene',
      annotations: [],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 22,
      kind: 'field',
      owner: 'Component',
      name: 'GetComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetComponent __union_func__type_str__ret_ComponentT',
      annotations: [],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 23,
      kind: 'value',
      owner: '',
      name: 'Component',
      documentation: '',
      invocation: 'global',
      declaration: 'Component = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 27,
      kind: 'function',
      owner: 'Component',
      name: 'SetEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Component:SetEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 30,
      kind: 'function',
      owner: 'Component',
      name: 'Remove',
      documentation: '',
      invocation: 'instance',
      declaration: 'Component:Remove() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 33,
      kind: 'function',
      owner: 'Component',
      name: 'Dispose',
      documentation: '',
      invocation: 'instance',
      declaration: 'Component:Dispose() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 38,
      kind: 'function',
      owner: 'Component',
      name: 'DrawDebugGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'Component:DrawDebugGeometry(debug, depthTest) end',
      annotations: ['@param debug DebugRenderer', '@param depthTest boolean', '@return nil'],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 41,
      kind: 'function',
      owner: 'Component',
      name: 'GetID',
      documentation: '',
      invocation: 'instance',
      declaration: 'Component:GetID() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 44,
      kind: 'function',
      owner: 'Component',
      name: 'IsReplicated',
      documentation: '',
      invocation: 'instance',
      declaration: 'Component:IsReplicated() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 47,
      kind: 'function',
      owner: 'Component',
      name: 'GetNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Component:GetNode() end',
      annotations: ['@return Node'],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 50,
      kind: 'function',
      owner: 'Component',
      name: 'GetScene',
      documentation: '',
      invocation: 'instance',
      declaration: 'Component:GetScene() end',
      annotations: ['@return Scene'],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 53,
      kind: 'function',
      owner: 'Component',
      name: 'IsEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Component:IsEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Component.d.lua',
      line: 56,
      kind: 'function',
      owner: 'Component',
      name: 'IsEnabledEffective',
      documentation: '',
      invocation: 'instance',
      declaration: 'Component:IsEnabledEffective() end',
      annotations: ['@return boolean'],
    },
  ]
}
