import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from IO/PackageFile
// --- PackageIOMode enum values
// ---@alias PackageIOMode integer
// ---@type PackageIOMode
// ---@type PackageIOMode
// ---@type PackageIOMode
// ---@class PackageEntry
// ---@field offset integer
// ---@field size integer
// ---@field checksum integer
// ---@class PackageFile : Object
// ---@overload fun(fileName: string, mode?: PackageIOMode, startOffset?: integer): PackageFile
// ---@overload fun(): PackageFile
// ---@field name string
// ---@field nameHash StringHash|string
// ---@field numFiles integer
// ---@field totalSize integer
// ---@field totalDataSize integer
// ---@field checksum integer
// ---@field compressed boolean
// ---@overload fun(self: PackageFile, fileName: string, mode?: PackageIOMode, startOffset?: integer): PackageFile
// ---@overload fun(fileName: string, mode?: PackageIOMode, startOffset?: integer): PackageFile
// ---@return PackageFile
// ---@param fileName string
// ---@param mode? PackageIOMode
// ---@param startOffset? integer
// ---@return boolean
// ---@param fileName string
// ---@return boolean
// ---@param fileName string
// ---@return PackageEntry
// ---@return string
// ---@return StringHash|string
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'PackageIOMode',
      documentation: 'PackageIOMode enum values',
      invocation: 'global',
      declaration: 'PackageIOMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'PACKAGE_AUTO_CLOSE',
      documentation: '',
      invocation: 'global',
      declaration: 'PACKAGE_AUTO_CLOSE = 0',
      annotations: ['@type PackageIOMode'],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'PACKAGE_HOLDING',
      documentation: '',
      invocation: 'global',
      declaration: 'PACKAGE_HOLDING = PACKAGE_HOLDING',
      annotations: ['@type PackageIOMode'],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'MAX_PACKAGE_IOMODE',
      documentation: '',
      invocation: 'global',
      declaration: 'MAX_PACKAGE_IOMODE = MAX_PACKAGE_IOMODE',
      annotations: ['@type PackageIOMode'],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 15,
      kind: 'class',
      owner: '',
      name: 'PackageEntry',
      documentation: '',
      invocation: 'global',
      declaration: 'PackageEntry',
      annotations: [],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 16,
      kind: 'field',
      owner: 'PackageEntry',
      name: 'offset',
      documentation: '',
      invocation: 'instance',
      declaration: 'offset integer',
      annotations: [],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 17,
      kind: 'field',
      owner: 'PackageEntry',
      name: 'size',
      documentation: '',
      invocation: 'instance',
      declaration: 'size integer',
      annotations: [],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 18,
      kind: 'field',
      owner: 'PackageEntry',
      name: 'checksum',
      documentation: '',
      invocation: 'instance',
      declaration: 'checksum integer',
      annotations: [],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'PackageEntry',
      documentation: '',
      invocation: 'global',
      declaration: 'PackageEntry = {}',
      annotations: [],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 22,
      kind: 'class',
      owner: '',
      name: 'PackageFile',
      documentation: '',
      invocation: 'global',
      declaration: 'PackageFile : Object',
      annotations: [],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 25,
      kind: 'field',
      owner: 'PackageFile',
      name: 'name',
      documentation: '',
      invocation: 'instance',
      declaration: 'name string',
      annotations: [],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 26,
      kind: 'field',
      owner: 'PackageFile',
      name: 'nameHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'nameHash StringHash|string',
      annotations: [],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 27,
      kind: 'field',
      owner: 'PackageFile',
      name: 'numFiles',
      documentation: '',
      invocation: 'instance',
      declaration: 'numFiles integer',
      annotations: [],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 28,
      kind: 'field',
      owner: 'PackageFile',
      name: 'totalSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'totalSize integer',
      annotations: [],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 29,
      kind: 'field',
      owner: 'PackageFile',
      name: 'totalDataSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'totalDataSize integer',
      annotations: [],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 30,
      kind: 'field',
      owner: 'PackageFile',
      name: 'checksum',
      documentation: '',
      invocation: 'instance',
      declaration: 'checksum integer',
      annotations: [],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 31,
      kind: 'field',
      owner: 'PackageFile',
      name: 'compressed',
      documentation: '',
      invocation: 'instance',
      declaration: 'compressed boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 32,
      kind: 'value',
      owner: '',
      name: 'PackageFile',
      documentation: '',
      invocation: 'global',
      declaration: 'PackageFile = {}',
      annotations: [
        '@overload fun(fileName: string, mode?: PackageIOMode, startOffset?: integer): PackageFile',
        '@overload fun(): PackageFile',
      ],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 37,
      kind: 'function',
      owner: 'PackageFile',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'PackageFile.new() end',
      annotations: [
        '@overload fun(self: PackageFile, fileName: string, mode?: PackageIOMode, startOffset?: integer): PackageFile',
        '@overload fun(fileName: string, mode?: PackageIOMode, startOffset?: integer): PackageFile',
        '@return PackageFile',
      ],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 43,
      kind: 'function',
      owner: 'PackageFile',
      name: 'Open',
      documentation: '',
      invocation: 'instance',
      declaration: 'PackageFile:Open(fileName, mode, startOffset) end',
      annotations: [
        '@param fileName string',
        '@param mode? PackageIOMode',
        '@param startOffset? integer',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 47,
      kind: 'function',
      owner: 'PackageFile',
      name: 'Exists',
      documentation: '',
      invocation: 'instance',
      declaration: 'PackageFile:Exists(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 51,
      kind: 'function',
      owner: 'PackageFile',
      name: 'GetEntry',
      documentation: '',
      invocation: 'instance',
      declaration: 'PackageFile:GetEntry(fileName) end',
      annotations: ['@param fileName string', '@return PackageEntry'],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 54,
      kind: 'function',
      owner: 'PackageFile',
      name: 'GetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'PackageFile:GetName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 57,
      kind: 'function',
      owner: 'PackageFile',
      name: 'GetNameHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'PackageFile:GetNameHash() end',
      annotations: ['@return StringHash|string'],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 60,
      kind: 'function',
      owner: 'PackageFile',
      name: 'GetNumFiles',
      documentation: '',
      invocation: 'instance',
      declaration: 'PackageFile:GetNumFiles() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 63,
      kind: 'function',
      owner: 'PackageFile',
      name: 'GetTotalSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'PackageFile:GetTotalSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 66,
      kind: 'function',
      owner: 'PackageFile',
      name: 'GetTotalDataSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'PackageFile:GetTotalDataSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 69,
      kind: 'function',
      owner: 'PackageFile',
      name: 'GetChecksum',
      documentation: '',
      invocation: 'instance',
      declaration: 'PackageFile:GetChecksum() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/PackageFile.d.lua',
      line: 72,
      kind: 'function',
      owner: 'PackageFile',
      name: 'IsCompressed',
      documentation: '',
      invocation: 'instance',
      declaration: 'PackageFile:IsCompressed() end',
      annotations: ['@return boolean'],
    },
  ]
}
