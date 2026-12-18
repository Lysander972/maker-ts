import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Scene/WorldPartitionCell
// ---@class WorldPartitionCell : Component
// ---@field pendingCount integer
// ---@field ready boolean
// ---@return nil
// ---@return nil
// ---@return integer
// ---@return boolean
// ---@param node Node
// ---@return WorldPartitionCell
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/WorldPartitionCell.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'WorldPartitionCell',
      documentation: '',
      invocation: 'global',
      declaration: 'WorldPartitionCell : Component',
      annotations: [],
    },
    {
      source: '.emmylua/WorldPartitionCell.d.lua',
      line: 6,
      kind: 'field',
      owner: 'WorldPartitionCell',
      name: 'pendingCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'pendingCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/WorldPartitionCell.d.lua',
      line: 7,
      kind: 'field',
      owner: 'WorldPartitionCell',
      name: 'ready',
      documentation: '',
      invocation: 'instance',
      declaration: 'ready boolean',
      annotations: [],
    },
    {
      source: '.emmylua/WorldPartitionCell.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'WorldPartitionCell',
      documentation: '',
      invocation: 'global',
      declaration: 'WorldPartitionCell = {}',
      annotations: [],
    },
    {
      source: '.emmylua/WorldPartitionCell.d.lua',
      line: 11,
      kind: 'function',
      owner: 'WorldPartitionCell',
      name: 'IncrementPending',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionCell:IncrementPending() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/WorldPartitionCell.d.lua',
      line: 14,
      kind: 'function',
      owner: 'WorldPartitionCell',
      name: 'DecrementPending',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionCell:DecrementPending() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/WorldPartitionCell.d.lua',
      line: 17,
      kind: 'function',
      owner: 'WorldPartitionCell',
      name: 'GetPendingCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionCell:GetPendingCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/WorldPartitionCell.d.lua',
      line: 20,
      kind: 'function',
      owner: 'WorldPartitionCell',
      name: 'IsReady',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionCell:IsReady() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/WorldPartitionCell.d.lua',
      line: 24,
      kind: 'function',
      owner: 'WorldPartitionCell',
      name: 'FindInParents',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionCell:FindInParents(node) end',
      annotations: ['@param node Node', '@return WorldPartitionCell'],
    },
  ]
}
