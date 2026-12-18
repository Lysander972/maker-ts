import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Network/NetworkPriority
// ---@class NetworkPriority : Component
// ---@field basePriority number
// ---@field distanceFactor number
// ---@field minPriority number
// ---@field alwaysUpdateOwner boolean
// ---@param priority number
// ---@return nil
// ---@param factor number
// ---@return nil
// ---@param priority number
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@return number
// ---@return number
// ---@return number
// ---@return boolean
// ---@param distance number
// ---@param accumulator number
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/NetworkPriority.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'NetworkPriority',
      documentation: '',
      invocation: 'global',
      declaration: 'NetworkPriority : Component',
      annotations: [],
    },
    {
      source: '.emmylua/NetworkPriority.d.lua',
      line: 6,
      kind: 'field',
      owner: 'NetworkPriority',
      name: 'basePriority',
      documentation: '',
      invocation: 'instance',
      declaration: 'basePriority number',
      annotations: [],
    },
    {
      source: '.emmylua/NetworkPriority.d.lua',
      line: 7,
      kind: 'field',
      owner: 'NetworkPriority',
      name: 'distanceFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'distanceFactor number',
      annotations: [],
    },
    {
      source: '.emmylua/NetworkPriority.d.lua',
      line: 8,
      kind: 'field',
      owner: 'NetworkPriority',
      name: 'minPriority',
      documentation: '',
      invocation: 'instance',
      declaration: 'minPriority number',
      annotations: [],
    },
    {
      source: '.emmylua/NetworkPriority.d.lua',
      line: 9,
      kind: 'field',
      owner: 'NetworkPriority',
      name: 'alwaysUpdateOwner',
      documentation: '',
      invocation: 'instance',
      declaration: 'alwaysUpdateOwner boolean',
      annotations: [],
    },
    {
      source: '.emmylua/NetworkPriority.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'NetworkPriority',
      documentation: '',
      invocation: 'global',
      declaration: 'NetworkPriority = {}',
      annotations: [],
    },
    {
      source: '.emmylua/NetworkPriority.d.lua',
      line: 14,
      kind: 'function',
      owner: 'NetworkPriority',
      name: 'SetBasePriority',
      documentation: '',
      invocation: 'instance',
      declaration: 'NetworkPriority:SetBasePriority(priority) end',
      annotations: ['@param priority number', '@return nil'],
    },
    {
      source: '.emmylua/NetworkPriority.d.lua',
      line: 18,
      kind: 'function',
      owner: 'NetworkPriority',
      name: 'SetDistanceFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'NetworkPriority:SetDistanceFactor(factor) end',
      annotations: ['@param factor number', '@return nil'],
    },
    {
      source: '.emmylua/NetworkPriority.d.lua',
      line: 22,
      kind: 'function',
      owner: 'NetworkPriority',
      name: 'SetMinPriority',
      documentation: '',
      invocation: 'instance',
      declaration: 'NetworkPriority:SetMinPriority(priority) end',
      annotations: ['@param priority number', '@return nil'],
    },
    {
      source: '.emmylua/NetworkPriority.d.lua',
      line: 26,
      kind: 'function',
      owner: 'NetworkPriority',
      name: 'SetAlwaysUpdateOwner',
      documentation: '',
      invocation: 'instance',
      declaration: 'NetworkPriority:SetAlwaysUpdateOwner(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/NetworkPriority.d.lua',
      line: 29,
      kind: 'function',
      owner: 'NetworkPriority',
      name: 'GetBasePriority',
      documentation: '',
      invocation: 'instance',
      declaration: 'NetworkPriority:GetBasePriority() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NetworkPriority.d.lua',
      line: 32,
      kind: 'function',
      owner: 'NetworkPriority',
      name: 'GetDistanceFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'NetworkPriority:GetDistanceFactor() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NetworkPriority.d.lua',
      line: 35,
      kind: 'function',
      owner: 'NetworkPriority',
      name: 'GetMinPriority',
      documentation: '',
      invocation: 'instance',
      declaration: 'NetworkPriority:GetMinPriority() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/NetworkPriority.d.lua',
      line: 38,
      kind: 'function',
      owner: 'NetworkPriority',
      name: 'GetAlwaysUpdateOwner',
      documentation: '',
      invocation: 'instance',
      declaration: 'NetworkPriority:GetAlwaysUpdateOwner() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/NetworkPriority.d.lua',
      line: 43,
      kind: 'function',
      owner: 'NetworkPriority',
      name: 'CheckUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'NetworkPriority:CheckUpdate(distance, accumulator) end',
      annotations: ['@param distance number', '@param accumulator number', '@return boolean'],
    },
  ]
}
