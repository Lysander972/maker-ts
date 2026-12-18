import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Database/Database
// --- DBAPI enum values
// ---@alias DBAPI integer
// ---@type DBAPI
// ---@type DBAPI
// ---@class Database : Object
// ---@field pooling boolean
// ---@field poolSize integer
// ---@param connectionString string
// ---@return DbConnection
// ---@param connection DbConnection
// ---@return nil
// ---@return boolean
// ---@return integer
// ---@param poolSize integer
// ---@return nil
// -- Global functions
// ---@return DBAPI
// ---@return Database
// -- Global variables
// ---@type Database
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Database.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'DBAPI',
      documentation: 'DBAPI enum values',
      invocation: 'global',
      declaration: 'DBAPI integer',
      annotations: [],
    },
    {
      source: '.emmylua/Database.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'DBAPI_SQLITE',
      documentation: '',
      invocation: 'global',
      declaration: 'DBAPI_SQLITE = 0',
      annotations: ['@type DBAPI'],
    },
    {
      source: '.emmylua/Database.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'DBAPI_ODBC',
      documentation: '',
      invocation: 'global',
      declaration: 'DBAPI_ODBC = DBAPI_ODBC',
      annotations: ['@type DBAPI'],
    },
    {
      source: '.emmylua/Database.d.lua',
      line: 13,
      kind: 'class',
      owner: '',
      name: 'Database',
      documentation: '',
      invocation: 'global',
      declaration: 'Database : Object',
      annotations: [],
    },
    {
      source: '.emmylua/Database.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Database',
      name: 'pooling',
      documentation: '',
      invocation: 'instance',
      declaration: 'pooling boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Database.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Database',
      name: 'poolSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'poolSize integer',
      annotations: [],
    },
    {
      source: '.emmylua/Database.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'Database',
      documentation: '',
      invocation: 'global',
      declaration: 'Database = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Database.d.lua',
      line: 20,
      kind: 'function',
      owner: 'Database',
      name: 'Connect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Database:Connect(connectionString) end',
      annotations: ['@param connectionString string', '@return DbConnection'],
    },
    {
      source: '.emmylua/Database.d.lua',
      line: 24,
      kind: 'function',
      owner: 'Database',
      name: 'Disconnect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Database:Disconnect(connection) end',
      annotations: ['@param connection DbConnection', '@return nil'],
    },
    {
      source: '.emmylua/Database.d.lua',
      line: 27,
      kind: 'function',
      owner: 'Database',
      name: 'IsPooling',
      documentation: '',
      invocation: 'instance',
      declaration: 'Database:IsPooling() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Database.d.lua',
      line: 30,
      kind: 'function',
      owner: 'Database',
      name: 'GetPoolSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Database:GetPoolSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Database.d.lua',
      line: 34,
      kind: 'function',
      owner: 'Database',
      name: 'SetPoolSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Database:SetPoolSize(poolSize) end',
      annotations: ['@param poolSize integer', '@return nil'],
    },
    {
      source: '.emmylua/Database.d.lua',
      line: 39,
      kind: 'function',
      owner: '',
      name: 'GetDBAPI',
      documentation: '',
      invocation: 'global',
      declaration: 'GetDBAPI() end',
      annotations: ['@return DBAPI'],
    },
    {
      source: '.emmylua/Database.d.lua',
      line: 42,
      kind: 'function',
      owner: '',
      name: 'GetDatabase',
      documentation: '',
      invocation: 'global',
      declaration: 'GetDatabase() end',
      annotations: ['@return Database'],
    },
    {
      source: '.emmylua/Database.d.lua',
      line: 46,
      kind: 'value',
      owner: '',
      name: 'database',
      documentation: '',
      invocation: 'global',
      declaration: 'database = nil',
      annotations: ['@type Database'],
    },
  ]
}
