import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/StaticModelGroup
// ---@class StaticModelGroup : StaticModel
// ---@field numInstanceNodes integer
// ---@param node Node
// ---@return nil
// ---@param node Node
// ---@return nil
// ---@return nil
// ---@return integer
// ---@param index integer
// ---@return Node
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/StaticModelGroup.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'StaticModelGroup',
      documentation: '',
      invocation: 'global',
      declaration: 'StaticModelGroup : StaticModel',
      annotations: [],
    },
    {
      source: '.emmylua/StaticModelGroup.d.lua',
      line: 6,
      kind: 'field',
      owner: 'StaticModelGroup',
      name: 'numInstanceNodes',
      documentation: '',
      invocation: 'instance',
      declaration: 'numInstanceNodes integer',
      annotations: [],
    },
    {
      source: '.emmylua/StaticModelGroup.d.lua',
      line: 7,
      kind: 'value',
      owner: '',
      name: 'StaticModelGroup',
      documentation: '',
      invocation: 'global',
      declaration: 'StaticModelGroup = {}',
      annotations: [],
    },
    {
      source: '.emmylua/StaticModelGroup.d.lua',
      line: 11,
      kind: 'function',
      owner: 'StaticModelGroup',
      name: 'AddInstanceNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModelGroup:AddInstanceNode(node) end',
      annotations: ['@param node Node', '@return nil'],
    },
    {
      source: '.emmylua/StaticModelGroup.d.lua',
      line: 15,
      kind: 'function',
      owner: 'StaticModelGroup',
      name: 'RemoveInstanceNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModelGroup:RemoveInstanceNode(node) end',
      annotations: ['@param node Node', '@return nil'],
    },
    {
      source: '.emmylua/StaticModelGroup.d.lua',
      line: 18,
      kind: 'function',
      owner: 'StaticModelGroup',
      name: 'RemoveAllInstanceNodes',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModelGroup:RemoveAllInstanceNodes() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/StaticModelGroup.d.lua',
      line: 21,
      kind: 'function',
      owner: 'StaticModelGroup',
      name: 'GetNumInstanceNodes',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModelGroup:GetNumInstanceNodes() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/StaticModelGroup.d.lua',
      line: 25,
      kind: 'function',
      owner: 'StaticModelGroup',
      name: 'GetInstanceNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModelGroup:GetInstanceNode(index) end',
      annotations: ['@param index integer', '@return Node'],
    },
  ]
}
