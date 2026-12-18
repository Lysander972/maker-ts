import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Database/DbResult
// ---@class DbResult
// ---@field numColumns integer
// ---@field numRows integer
// ---@field numAffectedRows integer
// ---@return integer
// ---@return integer
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/DbResult.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'DbResult',
      documentation: '',
      invocation: 'global',
      declaration: 'DbResult',
      annotations: [],
    },
    {
      source: '.emmylua/DbResult.d.lua',
      line: 6,
      kind: 'field',
      owner: 'DbResult',
      name: 'numColumns',
      documentation: '',
      invocation: 'instance',
      declaration: 'numColumns integer',
      annotations: [],
    },
    {
      source: '.emmylua/DbResult.d.lua',
      line: 7,
      kind: 'field',
      owner: 'DbResult',
      name: 'numRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'numRows integer',
      annotations: [],
    },
    {
      source: '.emmylua/DbResult.d.lua',
      line: 8,
      kind: 'field',
      owner: 'DbResult',
      name: 'numAffectedRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'numAffectedRows integer',
      annotations: [],
    },
    {
      source: '.emmylua/DbResult.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'DbResult',
      documentation: '',
      invocation: 'global',
      declaration: 'DbResult = {}',
      annotations: [],
    },
    {
      source: '.emmylua/DbResult.d.lua',
      line: 12,
      kind: 'function',
      owner: 'DbResult',
      name: 'GetNumColumns',
      documentation: '',
      invocation: 'instance',
      declaration: 'DbResult:GetNumColumns() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DbResult.d.lua',
      line: 15,
      kind: 'function',
      owner: 'DbResult',
      name: 'GetNumRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'DbResult:GetNumRows() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DbResult.d.lua',
      line: 18,
      kind: 'function',
      owner: 'DbResult',
      name: 'GetNumAffectedRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'DbResult:GetNumAffectedRows() end',
      annotations: ['@return integer'],
    },
  ]
}
