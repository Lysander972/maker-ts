import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Database/DbConnection
// ---@class DbConnection : Object
// ---@field connectionString string
// ---@field connected boolean
// ---@return nil
// ---@param sql string
// ---@param useCursorEvent? boolean
// ---@return DbResult
// ---@return string
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/DbConnection.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'DbConnection',
      documentation: '',
      invocation: 'global',
      declaration: 'DbConnection : Object',
      annotations: [],
    },
    {
      source: '.emmylua/DbConnection.d.lua',
      line: 6,
      kind: 'field',
      owner: 'DbConnection',
      name: 'connectionString',
      documentation: '',
      invocation: 'instance',
      declaration: 'connectionString string',
      annotations: [],
    },
    {
      source: '.emmylua/DbConnection.d.lua',
      line: 7,
      kind: 'field',
      owner: 'DbConnection',
      name: 'connected',
      documentation: '',
      invocation: 'instance',
      declaration: 'connected boolean',
      annotations: [],
    },
    {
      source: '.emmylua/DbConnection.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'DbConnection',
      documentation: '',
      invocation: 'global',
      declaration: 'DbConnection = {}',
      annotations: [],
    },
    {
      source: '.emmylua/DbConnection.d.lua',
      line: 11,
      kind: 'function',
      owner: 'DbConnection',
      name: 'Finalize',
      documentation: '',
      invocation: 'instance',
      declaration: 'DbConnection:Finalize() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/DbConnection.d.lua',
      line: 16,
      kind: 'function',
      owner: 'DbConnection',
      name: 'Execute',
      documentation: '',
      invocation: 'instance',
      declaration: 'DbConnection:Execute(sql, useCursorEvent) end',
      annotations: ['@param sql string', '@param useCursorEvent? boolean', '@return DbResult'],
    },
    {
      source: '.emmylua/DbConnection.d.lua',
      line: 19,
      kind: 'function',
      owner: 'DbConnection',
      name: 'GetConnectionString',
      documentation: '',
      invocation: 'instance',
      declaration: 'DbConnection:GetConnectionString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/DbConnection.d.lua',
      line: 22,
      kind: 'function',
      owner: 'DbConnection',
      name: 'IsConnected',
      documentation: '',
      invocation: 'instance',
      declaration: 'DbConnection:IsConnected() end',
      annotations: ['@return boolean'],
    },
  ]
}
