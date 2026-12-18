import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Core/ProcessUtils
// -- Global functions
// ---@param title string
// ---@param message string
// ---@return nil
// ---@param message? string
// ---@param exitCode? integer
// ---@return nil
// ---@return nil
// ---@param str string
// ---@param error? boolean
// ---@return nil
// ---@param str string
// ---@param error? boolean
// ---@return nil
// ---@return string[]
// ---@return string
// ---@return string
// ---@return string
// ---@return integer
// ---@return integer
// ---@param pathName string
// ---@return nil
// ---@return string
// ---@return integer
// ---@return string
// ---@return string
// ---@return string
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 9,
      kind: 'function',
      owner: '',
      name: 'ErrorDialog',
      documentation: '',
      invocation: 'global',
      declaration: 'ErrorDialog(title, message) end',
      annotations: ['@param title string', '@param message string', '@return nil'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 14,
      kind: 'function',
      owner: '',
      name: 'ErrorExit',
      documentation: '',
      invocation: 'global',
      declaration: 'ErrorExit(message, exitCode) end',
      annotations: ['@param message? string', '@param exitCode? integer', '@return nil'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 17,
      kind: 'function',
      owner: '',
      name: 'OpenConsoleWindow',
      documentation: '',
      invocation: 'global',
      declaration: 'OpenConsoleWindow() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 22,
      kind: 'function',
      owner: '',
      name: 'PrintLine',
      documentation: '',
      invocation: 'global',
      declaration: 'PrintLine(str, error) end',
      annotations: ['@param str string', '@param error? boolean', '@return nil'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 27,
      kind: 'function',
      owner: '',
      name: 'PrintLine',
      documentation: '',
      invocation: 'global',
      declaration: 'PrintLine(str, error) end',
      annotations: ['@param str string', '@param error? boolean', '@return nil'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 30,
      kind: 'function',
      owner: '',
      name: 'GetArguments',
      documentation: '',
      invocation: 'global',
      declaration: 'GetArguments() end',
      annotations: ['@return string[]'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 33,
      kind: 'function',
      owner: '',
      name: 'GetConsoleInput',
      documentation: '',
      invocation: 'global',
      declaration: 'GetConsoleInput() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 36,
      kind: 'function',
      owner: '',
      name: 'GetPlatform',
      documentation: '',
      invocation: 'global',
      declaration: 'GetPlatform() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 39,
      kind: 'function',
      owner: '',
      name: 'GetNativePlatform',
      documentation: '',
      invocation: 'global',
      declaration: 'GetNativePlatform() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 42,
      kind: 'function',
      owner: '',
      name: 'GetNumPhysicalCPUs',
      documentation: '',
      invocation: 'global',
      declaration: 'GetNumPhysicalCPUs() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 45,
      kind: 'function',
      owner: '',
      name: 'GetNumLogicalCPUs',
      documentation: '',
      invocation: 'global',
      declaration: 'GetNumLogicalCPUs() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 49,
      kind: 'function',
      owner: '',
      name: 'SetMiniDumpDir',
      documentation: '',
      invocation: 'global',
      declaration: 'SetMiniDumpDir(pathName) end',
      annotations: ['@param pathName string', '@return nil'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 52,
      kind: 'function',
      owner: '',
      name: 'GetMiniDumpDir',
      documentation: '',
      invocation: 'global',
      declaration: 'GetMiniDumpDir() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 55,
      kind: 'function',
      owner: '',
      name: 'GetTotalMemory',
      documentation: '',
      invocation: 'global',
      declaration: 'GetTotalMemory() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 58,
      kind: 'function',
      owner: '',
      name: 'GetLoginName',
      documentation: '',
      invocation: 'global',
      declaration: 'GetLoginName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 61,
      kind: 'function',
      owner: '',
      name: 'GetHostName',
      documentation: '',
      invocation: 'global',
      declaration: 'GetHostName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/ProcessUtils.d.lua',
      line: 64,
      kind: 'function',
      owner: '',
      name: 'GetOSVersion',
      documentation: '',
      invocation: 'global',
      declaration: 'GetOSVersion() end',
      annotations: ['@return string'],
    },
  ]
}
