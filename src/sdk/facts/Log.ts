import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from IO/Log
// ---@class Log : Object
// ---@field level integer
// ---@field timeStamp boolean
// ---@field quiet boolean
// ---@param fileName string
// ---@return nil
// ---@return nil
// ---@param level integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param quiet boolean
// ---@return nil
// ---@return integer
// ---@return boolean
// ---@return string
// ---@return boolean
// ---@param level integer
// ---@param message string
// ---@return nil
// ---@param message string
// ---@param error? boolean
// ---@return nil
// -- Global functions
// ---@return Log
// -- Global variables
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type Log
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Log.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Log',
      documentation: '',
      invocation: 'global',
      declaration: 'Log : Object',
      annotations: [],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Log',
      name: 'level',
      documentation: '',
      invocation: 'instance',
      declaration: 'level integer',
      annotations: [],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Log',
      name: 'timeStamp',
      documentation: '',
      invocation: 'instance',
      declaration: 'timeStamp boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Log',
      name: 'quiet',
      documentation: '',
      invocation: 'instance',
      declaration: 'quiet boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'Log',
      documentation: '',
      invocation: 'global',
      declaration: 'Log = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 13,
      kind: 'function',
      owner: 'Log',
      name: 'Open',
      documentation: '',
      invocation: 'instance',
      declaration: 'Log:Open(fileName) end',
      annotations: ['@param fileName string', '@return nil'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 16,
      kind: 'function',
      owner: 'Log',
      name: 'Close',
      documentation: '',
      invocation: 'instance',
      declaration: 'Log:Close() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 20,
      kind: 'function',
      owner: 'Log',
      name: 'SetLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'Log:SetLevel(level) end',
      annotations: ['@param level integer', '@return nil'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 24,
      kind: 'function',
      owner: 'Log',
      name: 'SetTimeStamp',
      documentation: '',
      invocation: 'instance',
      declaration: 'Log:SetTimeStamp(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Log',
      name: 'SetQuiet',
      documentation: '',
      invocation: 'instance',
      declaration: 'Log:SetQuiet(quiet) end',
      annotations: ['@param quiet boolean', '@return nil'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 31,
      kind: 'function',
      owner: 'Log',
      name: 'GetLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'Log:GetLevel() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 34,
      kind: 'function',
      owner: 'Log',
      name: 'GetTimeStamp',
      documentation: '',
      invocation: 'instance',
      declaration: 'Log:GetTimeStamp() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 37,
      kind: 'function',
      owner: 'Log',
      name: 'GetLastMessage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Log:GetLastMessage() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 40,
      kind: 'function',
      owner: 'Log',
      name: 'IsQuiet',
      documentation: '',
      invocation: 'instance',
      declaration: 'Log:IsQuiet() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 45,
      kind: 'function',
      owner: 'Log',
      name: 'Write',
      documentation: '',
      invocation: 'instance',
      declaration: 'Log:Write(level, message) end',
      annotations: ['@param level integer', '@param message string', '@return nil'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 50,
      kind: 'function',
      owner: 'Log',
      name: 'WriteRaw',
      documentation: '',
      invocation: 'instance',
      declaration: 'Log:WriteRaw(message, error) end',
      annotations: ['@param message string', '@param error? boolean', '@return nil'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 55,
      kind: 'function',
      owner: '',
      name: 'GetLog',
      documentation: '',
      invocation: 'global',
      declaration: 'GetLog() end',
      annotations: ['@return Log'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 59,
      kind: 'value',
      owner: '',
      name: 'LOG_TRACE',
      documentation: '',
      invocation: 'global',
      declaration: 'LOG_TRACE = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 61,
      kind: 'value',
      owner: '',
      name: 'LOG_DEBUG',
      documentation: '',
      invocation: 'global',
      declaration: 'LOG_DEBUG = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 63,
      kind: 'value',
      owner: '',
      name: 'LOG_INFO',
      documentation: '',
      invocation: 'global',
      declaration: 'LOG_INFO = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 65,
      kind: 'value',
      owner: '',
      name: 'LOG_WARNING',
      documentation: '',
      invocation: 'global',
      declaration: 'LOG_WARNING = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 67,
      kind: 'value',
      owner: '',
      name: 'LOG_ERROR',
      documentation: '',
      invocation: 'global',
      declaration: 'LOG_ERROR = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 69,
      kind: 'value',
      owner: '',
      name: 'LOG_NONE',
      documentation: '',
      invocation: 'global',
      declaration: 'LOG_NONE = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Log.d.lua',
      line: 71,
      kind: 'value',
      owner: '',
      name: 'log',
      documentation: '',
      invocation: 'global',
      declaration: 'log = nil',
      annotations: ['@type Log'],
    },
  ]
}
