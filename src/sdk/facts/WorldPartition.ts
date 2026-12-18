import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Scene/WorldPartition
// ---@class WorldPartitionComponent : Component
// ---@field numGridLevels integer
// ---@field debugDrawEnabled boolean
// ---@field maxLoadingCells integer
// ---@field activationBudgetUsec integer
// ---@field initialLoadComplete boolean
// ---@field loadingProgress number
// ---@field totalCellsInRange integer
// ---@field activatedCellsInRange integer
// ---@param level integer
// ---@param cellSize number
// ---@param loadingRange number
// ---@param unloadMargin? number
// ---@return nil
// ---@param worldPartitionJsonPath string
// ---@return boolean
// ---@return integer
// ---@param enabled boolean
// ---@return nil
// ---@return boolean
// ---@param maxCells integer
// ---@return nil
// ---@return integer
// ---@param usec integer
// ---@return nil
// ---@return integer
// ---@return boolean
// ---@return number
// ---@return integer
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'WorldPartitionComponent',
      documentation: '',
      invocation: 'global',
      declaration: 'WorldPartitionComponent : Component',
      annotations: [],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 6,
      kind: 'field',
      owner: 'WorldPartitionComponent',
      name: 'numGridLevels',
      documentation: '',
      invocation: 'instance',
      declaration: 'numGridLevels integer',
      annotations: [],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 7,
      kind: 'field',
      owner: 'WorldPartitionComponent',
      name: 'debugDrawEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'debugDrawEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 8,
      kind: 'field',
      owner: 'WorldPartitionComponent',
      name: 'maxLoadingCells',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxLoadingCells integer',
      annotations: [],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 9,
      kind: 'field',
      owner: 'WorldPartitionComponent',
      name: 'activationBudgetUsec',
      documentation: '',
      invocation: 'instance',
      declaration: 'activationBudgetUsec integer',
      annotations: [],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 10,
      kind: 'field',
      owner: 'WorldPartitionComponent',
      name: 'initialLoadComplete',
      documentation: '',
      invocation: 'instance',
      declaration: 'initialLoadComplete boolean',
      annotations: [],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 11,
      kind: 'field',
      owner: 'WorldPartitionComponent',
      name: 'loadingProgress',
      documentation: '',
      invocation: 'instance',
      declaration: 'loadingProgress number',
      annotations: [],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 12,
      kind: 'field',
      owner: 'WorldPartitionComponent',
      name: 'totalCellsInRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'totalCellsInRange integer',
      annotations: [],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 13,
      kind: 'field',
      owner: 'WorldPartitionComponent',
      name: 'activatedCellsInRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'activatedCellsInRange integer',
      annotations: [],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 14,
      kind: 'value',
      owner: '',
      name: 'WorldPartitionComponent',
      documentation: '',
      invocation: 'global',
      declaration: 'WorldPartitionComponent = {}',
      annotations: [],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 21,
      kind: 'function',
      owner: 'WorldPartitionComponent',
      name: 'AddGridLevel',
      documentation: '',
      invocation: 'instance',
      declaration:
        'WorldPartitionComponent:AddGridLevel(level, cellSize, loadingRange, unloadMargin) end',
      annotations: [
        '@param level integer',
        '@param cellSize number',
        '@param loadingRange number',
        '@param unloadMargin? number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 25,
      kind: 'function',
      owner: 'WorldPartitionComponent',
      name: 'LoadWorldData',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionComponent:LoadWorldData(worldPartitionJsonPath) end',
      annotations: ['@param worldPartitionJsonPath string', '@return boolean'],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 28,
      kind: 'function',
      owner: 'WorldPartitionComponent',
      name: 'GetNumGridLevels',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionComponent:GetNumGridLevels() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 32,
      kind: 'function',
      owner: 'WorldPartitionComponent',
      name: 'SetDebugDrawEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionComponent:SetDebugDrawEnabled(enabled) end',
      annotations: ['@param enabled boolean', '@return nil'],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 35,
      kind: 'function',
      owner: 'WorldPartitionComponent',
      name: 'GetDebugDrawEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionComponent:GetDebugDrawEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 39,
      kind: 'function',
      owner: 'WorldPartitionComponent',
      name: 'SetMaxLoadingCells',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionComponent:SetMaxLoadingCells(maxCells) end',
      annotations: ['@param maxCells integer', '@return nil'],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 42,
      kind: 'function',
      owner: 'WorldPartitionComponent',
      name: 'GetMaxLoadingCells',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionComponent:GetMaxLoadingCells() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 46,
      kind: 'function',
      owner: 'WorldPartitionComponent',
      name: 'SetActivationBudgetUsec',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionComponent:SetActivationBudgetUsec(usec) end',
      annotations: ['@param usec integer', '@return nil'],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 49,
      kind: 'function',
      owner: 'WorldPartitionComponent',
      name: 'GetActivationBudgetUsec',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionComponent:GetActivationBudgetUsec() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 52,
      kind: 'function',
      owner: 'WorldPartitionComponent',
      name: 'IsInitialLoadComplete',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionComponent:IsInitialLoadComplete() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 55,
      kind: 'function',
      owner: 'WorldPartitionComponent',
      name: 'GetLoadingProgress',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionComponent:GetLoadingProgress() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 58,
      kind: 'function',
      owner: 'WorldPartitionComponent',
      name: 'GetTotalCellsInRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionComponent:GetTotalCellsInRange() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/WorldPartition.d.lua',
      line: 61,
      kind: 'function',
      owner: 'WorldPartitionComponent',
      name: 'GetActivatedCellsInRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'WorldPartitionComponent:GetActivatedCellsInRange() end',
      annotations: ['@return integer'],
    },
  ]
}
