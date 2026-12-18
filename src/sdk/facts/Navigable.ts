import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Navigation/Navigable
// ---@class Navigable : Component
// ---@field recursive boolean
// ---@param enable boolean
// ---@return nil
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Navigable.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Navigable',
      documentation: '',
      invocation: 'global',
      declaration: 'Navigable : Component',
      annotations: [],
    },
    {
      source: '.emmylua/Navigable.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Navigable',
      name: 'recursive',
      documentation: '',
      invocation: 'instance',
      declaration: 'recursive boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Navigable.d.lua',
      line: 7,
      kind: 'value',
      owner: '',
      name: 'Navigable',
      documentation: '',
      invocation: 'global',
      declaration: 'Navigable = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Navigable.d.lua',
      line: 11,
      kind: 'function',
      owner: 'Navigable',
      name: 'SetRecursive',
      documentation: '',
      invocation: 'instance',
      declaration: 'Navigable:SetRecursive(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Navigable.d.lua',
      line: 14,
      kind: 'function',
      owner: 'Navigable',
      name: 'IsRecursive',
      documentation: '',
      invocation: 'instance',
      declaration: 'Navigable:IsRecursive() end',
      annotations: ['@return boolean'],
    },
  ]
}
