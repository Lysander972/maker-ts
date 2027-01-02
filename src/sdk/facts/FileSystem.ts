import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from IO/FileSystem
// ---@class FileSystem : Object
// ---@param pathName string
// ---@return boolean
// --- Create a directory and any missing parents. If existOk is false, an existing target is an error.
// ---@param pathName string
// ---@param existOk? boolean
// ---@return boolean
// ---@param enable boolean
// ---@return nil
// ---@param commandLine string
// ---@param redirectStdOutToLog? boolean
// ---@return integer
// ---@param fileName string
// ---@param arguments string[]
// ---@return integer
// ---@param commandLine string
// ---@return integer
// ---@param fileName string
// ---@param arguments string[]
// ---@return integer
// ---@param fileName string
// ---@param mode? string
// ---@return boolean
// ---@param srcFileName string
// ---@param destFileName string
// ---@return boolean
// --- Rename a file or directory. Windows Shell fallback may merge directories and is not atomic.
// ---@param srcFileName string
// ---@param destFileName string
// ---@param allowFallback? boolean
// ---@return boolean
// ---@param fileName string
// ---@return boolean
// ---@param fileName string
// ---@param newTime integer
// ---@return boolean
// ---@return string # Web Runtime: not allowed
// ---@return boolean
// ---@return boolean
// ---@param pathName string
// ---@return boolean
// ---@param fileName string
// ---@return integer
// ---@param fileName string
// ---@return boolean
// ---@param pathName string
// ---@return boolean
// ---@param pathName string
// ---@param filter string
// ---@param flags integer
// ---@param recursive boolean
// ---@return string[]
// ---@return string # Web Runtime: not allowed
// ---@return string # Web Runtime: not allowed
// ---@param org string
// ---@param app string
// ---@return string
// ---@return string # Web Runtime: not allowed
// ---@return boolean
// -- Global functions
// ---@param fullPath string
// ---@return string
// ---@param fullPath string
// ---@return string
// ---@param fullPath string
// ---@param lowercaseExtension? boolean
// ---@return string
// ---@param fullPath string
// ---@param lowercaseExtension? boolean
// ---@return string
// ---@param fullPath string
// ---@param newExtension string
// ---@return string
// ---@param pathName string
// ---@return string
// ---@param pathName string
// ---@return string
// ---@param pathName string
// ---@return string
// ---@param pathName string
// ---@return string
// ---@param pathName string
// ---@return string
// ---@param pathName string
// ---@return boolean
// ---@param memorySize integer
// ---@return string
// ---@return FileSystem
// -- Global variables
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type FileSystem
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'FileSystem',
      documentation: '',
      invocation: 'global',
      declaration: 'FileSystem : Object',
      annotations: [],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 6,
      kind: 'value',
      owner: '',
      name: 'FileSystem',
      documentation: '',
      invocation: 'global',
      declaration: 'FileSystem = {}',
      annotations: [],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 10,
      kind: 'function',
      owner: 'FileSystem',
      name: 'SetCurrentDir',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:SetCurrentDir(pathName) end',
      annotations: ['@param pathName string', '@return boolean'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 16,
      kind: 'function',
      owner: 'FileSystem',
      name: 'CreateDir',
      documentation:
        'Create a directory and any missing parents. If existOk is false, an existing target is an error.',
      invocation: 'instance',
      declaration: 'FileSystem:CreateDir(pathName, existOk) end',
      annotations: ['@param pathName string', '@param existOk? boolean', '@return boolean'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 20,
      kind: 'function',
      owner: 'FileSystem',
      name: 'SetExecuteConsoleCommands',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:SetExecuteConsoleCommands(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 25,
      kind: 'function',
      owner: 'FileSystem',
      name: 'SystemCommand',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:SystemCommand(commandLine, redirectStdOutToLog) end',
      annotations: [
        '@param commandLine string',
        '@param redirectStdOutToLog? boolean',
        '@return integer',
      ],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 30,
      kind: 'function',
      owner: 'FileSystem',
      name: 'SystemRun',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:SystemRun(fileName, arguments) end',
      annotations: ['@param fileName string', '@param arguments string[]', '@return integer'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 34,
      kind: 'function',
      owner: 'FileSystem',
      name: 'SystemCommandAsync',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:SystemCommandAsync(commandLine) end',
      annotations: ['@param commandLine string', '@return integer'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 39,
      kind: 'function',
      owner: 'FileSystem',
      name: 'SystemRunAsync',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:SystemRunAsync(fileName, arguments) end',
      annotations: ['@param fileName string', '@param arguments string[]', '@return integer'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 44,
      kind: 'function',
      owner: 'FileSystem',
      name: 'SystemOpen',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:SystemOpen(fileName, mode) end',
      annotations: ['@param fileName string', '@param mode? string', '@return boolean'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 49,
      kind: 'function',
      owner: 'FileSystem',
      name: 'Copy',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:Copy(srcFileName, destFileName) end',
      annotations: ['@param srcFileName string', '@param destFileName string', '@return boolean'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 56,
      kind: 'function',
      owner: 'FileSystem',
      name: 'Rename',
      documentation:
        'Rename a file or directory. Windows Shell fallback may merge directories and is not atomic.',
      invocation: 'instance',
      declaration: 'FileSystem:Rename(srcFileName, destFileName, allowFallback) end',
      annotations: [
        '@param srcFileName string',
        '@param destFileName string',
        '@param allowFallback? boolean',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 60,
      kind: 'function',
      owner: 'FileSystem',
      name: 'Delete',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:Delete(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 65,
      kind: 'function',
      owner: 'FileSystem',
      name: 'SetLastModifiedTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:SetLastModifiedTime(fileName, newTime) end',
      annotations: ['@param fileName string', '@param newTime integer', '@return boolean'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 68,
      kind: 'function',
      owner: 'FileSystem',
      name: 'GetCurrentDir',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:GetCurrentDir() end',
      annotations: ['@return string # Web Runtime: not allowed'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 71,
      kind: 'function',
      owner: 'FileSystem',
      name: 'GetExecuteConsoleCommands',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:GetExecuteConsoleCommands() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 74,
      kind: 'function',
      owner: 'FileSystem',
      name: 'HasRegisteredPaths',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:HasRegisteredPaths() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 78,
      kind: 'function',
      owner: 'FileSystem',
      name: 'CheckAccess',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:CheckAccess(pathName) end',
      annotations: ['@param pathName string', '@return boolean'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 82,
      kind: 'function',
      owner: 'FileSystem',
      name: 'GetLastModifiedTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:GetLastModifiedTime(fileName) end',
      annotations: ['@param fileName string', '@return integer'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 86,
      kind: 'function',
      owner: 'FileSystem',
      name: 'FileExists',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:FileExists(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 90,
      kind: 'function',
      owner: 'FileSystem',
      name: 'DirExists',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:DirExists(pathName) end',
      annotations: ['@param pathName string', '@return boolean'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 97,
      kind: 'function',
      owner: 'FileSystem',
      name: 'ScanDir',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:ScanDir(pathName, filter, flags, recursive) end',
      annotations: [
        '@param pathName string',
        '@param filter string',
        '@param flags integer',
        '@param recursive boolean',
        '@return string[]',
      ],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 100,
      kind: 'function',
      owner: 'FileSystem',
      name: 'GetProgramDir',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:GetProgramDir() end',
      annotations: ['@return string # Web Runtime: not allowed'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 103,
      kind: 'function',
      owner: 'FileSystem',
      name: 'GetUserDocumentsDir',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:GetUserDocumentsDir() end',
      annotations: ['@return string # Web Runtime: not allowed'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 108,
      kind: 'function',
      owner: 'FileSystem',
      name: 'GetAppPreferencesDir',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:GetAppPreferencesDir(org, app) end',
      annotations: ['@param org string', '@param app string', '@return string'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 111,
      kind: 'function',
      owner: 'FileSystem',
      name: 'GetTemporaryDir',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:GetTemporaryDir() end',
      annotations: ['@return string # Web Runtime: not allowed'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 114,
      kind: 'function',
      owner: 'FileSystem',
      name: 'HasPersistentFS',
      documentation: '',
      invocation: 'instance',
      declaration: 'FileSystem:HasPersistentFS() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 120,
      kind: 'function',
      owner: '',
      name: 'GetPath',
      documentation: '',
      invocation: 'global',
      declaration: 'GetPath(fullPath) end',
      annotations: ['@param fullPath string', '@return string'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 124,
      kind: 'function',
      owner: '',
      name: 'GetFileName',
      documentation: '',
      invocation: 'global',
      declaration: 'GetFileName(fullPath) end',
      annotations: ['@param fullPath string', '@return string'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 129,
      kind: 'function',
      owner: '',
      name: 'GetExtension',
      documentation: '',
      invocation: 'global',
      declaration: 'GetExtension(fullPath, lowercaseExtension) end',
      annotations: [
        '@param fullPath string',
        '@param lowercaseExtension? boolean',
        '@return string',
      ],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 134,
      kind: 'function',
      owner: '',
      name: 'GetFileNameAndExtension',
      documentation: '',
      invocation: 'global',
      declaration: 'GetFileNameAndExtension(fullPath, lowercaseExtension) end',
      annotations: [
        '@param fullPath string',
        '@param lowercaseExtension? boolean',
        '@return string',
      ],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 139,
      kind: 'function',
      owner: '',
      name: 'ReplaceExtension',
      documentation: '',
      invocation: 'global',
      declaration: 'ReplaceExtension(fullPath, newExtension) end',
      annotations: ['@param fullPath string', '@param newExtension string', '@return string'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 143,
      kind: 'function',
      owner: '',
      name: 'AddTrailingSlash',
      documentation: '',
      invocation: 'global',
      declaration: 'AddTrailingSlash(pathName) end',
      annotations: ['@param pathName string', '@return string'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 147,
      kind: 'function',
      owner: '',
      name: 'RemoveTrailingSlash',
      documentation: '',
      invocation: 'global',
      declaration: 'RemoveTrailingSlash(pathName) end',
      annotations: ['@param pathName string', '@return string'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 151,
      kind: 'function',
      owner: '',
      name: 'GetParentPath',
      documentation: '',
      invocation: 'global',
      declaration: 'GetParentPath(pathName) end',
      annotations: ['@param pathName string', '@return string'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 155,
      kind: 'function',
      owner: '',
      name: 'GetInternalPath',
      documentation: '',
      invocation: 'global',
      declaration: 'GetInternalPath(pathName) end',
      annotations: ['@param pathName string', '@return string'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 159,
      kind: 'function',
      owner: '',
      name: 'GetNativePath',
      documentation: '',
      invocation: 'global',
      declaration: 'GetNativePath(pathName) end',
      annotations: ['@param pathName string', '@return string'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 163,
      kind: 'function',
      owner: '',
      name: 'IsAbsolutePath',
      documentation: '',
      invocation: 'global',
      declaration: 'IsAbsolutePath(pathName) end',
      annotations: ['@param pathName string', '@return boolean'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 167,
      kind: 'function',
      owner: '',
      name: 'GetFileSizeString',
      documentation: '',
      invocation: 'global',
      declaration: 'GetFileSizeString(memorySize) end',
      annotations: ['@param memorySize integer', '@return string'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 170,
      kind: 'function',
      owner: '',
      name: 'GetFileSystem',
      documentation: '',
      invocation: 'global',
      declaration: 'GetFileSystem() end',
      annotations: ['@return FileSystem'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 174,
      kind: 'value',
      owner: '',
      name: 'SCAN_FILES',
      documentation: '',
      invocation: 'global',
      declaration: 'SCAN_FILES = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 176,
      kind: 'value',
      owner: '',
      name: 'SCAN_DIRS',
      documentation: '',
      invocation: 'global',
      declaration: 'SCAN_DIRS = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 178,
      kind: 'value',
      owner: '',
      name: 'SCAN_HIDDEN',
      documentation: '',
      invocation: 'global',
      declaration: 'SCAN_HIDDEN = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/FileSystem.d.lua',
      line: 180,
      kind: 'value',
      owner: '',
      name: 'fileSystem',
      documentation: '',
      invocation: 'global',
      declaration: 'fileSystem = nil',
      annotations: ['@type FileSystem'],
    },
  ]
}
