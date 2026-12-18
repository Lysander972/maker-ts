import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Navigation/NavArea
// ---@class NavArea : Component
// ---@field areaID integer
// ---@field boundingBox BoundingBox
// ---@field worldBoundingBox BoundingBox
// ---@return integer
// ---@param param0 integer
// ---@return nil
// ---@return BoundingBox
// ---@param bnds BoundingBox
// ---@return nil
// ---@return BoundingBox
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/NavArea.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'NavArea',
      documentation: '',
      invocation: 'global',
      declaration: 'NavArea : Component',
      annotations: [],
    },
    {
      source: '.emmylua/NavArea.d.lua',
      line: 6,
      kind: 'field',
      owner: 'NavArea',
      name: 'areaID',
      documentation: '',
      invocation: 'instance',
      declaration: 'areaID integer',
      annotations: [],
    },
    {
      source: '.emmylua/NavArea.d.lua',
      line: 7,
      kind: 'field',
      owner: 'NavArea',
      name: 'boundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'boundingBox BoundingBox',
      annotations: [],
    },
    {
      source: '.emmylua/NavArea.d.lua',
      line: 8,
      kind: 'field',
      owner: 'NavArea',
      name: 'worldBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldBoundingBox BoundingBox',
      annotations: [],
    },
    {
      source: '.emmylua/NavArea.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'NavArea',
      documentation: '',
      invocation: 'global',
      declaration: 'NavArea = {}',
      annotations: [],
    },
    {
      source: '.emmylua/NavArea.d.lua',
      line: 12,
      kind: 'function',
      owner: 'NavArea',
      name: 'GetAreaID',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavArea:GetAreaID() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/NavArea.d.lua',
      line: 16,
      kind: 'function',
      owner: 'NavArea',
      name: 'SetAreaID',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavArea:SetAreaID(param0) end',
      annotations: ['@param param0 integer', '@return nil'],
    },
    {
      source: '.emmylua/NavArea.d.lua',
      line: 19,
      kind: 'function',
      owner: 'NavArea',
      name: 'GetBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavArea:GetBoundingBox() end',
      annotations: ['@return BoundingBox'],
    },
    {
      source: '.emmylua/NavArea.d.lua',
      line: 23,
      kind: 'function',
      owner: 'NavArea',
      name: 'SetBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavArea:SetBoundingBox(bnds) end',
      annotations: ['@param bnds BoundingBox', '@return nil'],
    },
    {
      source: '.emmylua/NavArea.d.lua',
      line: 26,
      kind: 'function',
      owner: 'NavArea',
      name: 'GetWorldBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'NavArea:GetWorldBoundingBox() end',
      annotations: ['@return BoundingBox'],
    },
  ]
}
