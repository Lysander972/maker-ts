import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Resource/XMLFile
// ---@class XMLFile : Resource
// ---@overload fun(): XMLFile
// ---@return XMLFile
// ---@param source string
// ---@return boolean
// ---@param name? string
// ---@return XMLElement
// ---@param name? string
// ---@return XMLElement
// ---@param name? string
// ---@return XMLElement
// ---@param indentation? string
// ---@return string
// ---@param patchFile XMLFile
// ---@return nil
// ---@param patchElement XMLElement
// ---@return nil
// ---@param fileName string
// ---@param indentation? string
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/XMLFile.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'XMLFile',
      documentation: '',
      invocation: 'global',
      declaration: 'XMLFile : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/XMLFile.d.lua',
      line: 7,
      kind: 'value',
      owner: '',
      name: 'XMLFile',
      documentation: '',
      invocation: 'global',
      declaration: 'XMLFile = {}',
      annotations: ['@overload fun(): XMLFile'],
    },
    {
      source: '.emmylua/XMLFile.d.lua',
      line: 10,
      kind: 'function',
      owner: 'XMLFile',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'XMLFile.new() end',
      annotations: ['@return XMLFile'],
    },
    {
      source: '.emmylua/XMLFile.d.lua',
      line: 14,
      kind: 'function',
      owner: 'XMLFile',
      name: 'FromString',
      documentation: '',
      invocation: 'instance',
      declaration: 'XMLFile:FromString(source) end',
      annotations: ['@param source string', '@return boolean'],
    },
    {
      source: '.emmylua/XMLFile.d.lua',
      line: 18,
      kind: 'function',
      owner: 'XMLFile',
      name: 'CreateRoot',
      documentation: '',
      invocation: 'instance',
      declaration: 'XMLFile:CreateRoot(name) end',
      annotations: ['@param name? string', '@return XMLElement'],
    },
    {
      source: '.emmylua/XMLFile.d.lua',
      line: 22,
      kind: 'function',
      owner: 'XMLFile',
      name: 'GetOrCreateRoot',
      documentation: '',
      invocation: 'instance',
      declaration: 'XMLFile:GetOrCreateRoot(name) end',
      annotations: ['@param name? string', '@return XMLElement'],
    },
    {
      source: '.emmylua/XMLFile.d.lua',
      line: 26,
      kind: 'function',
      owner: 'XMLFile',
      name: 'GetRoot',
      documentation: '',
      invocation: 'instance',
      declaration: 'XMLFile:GetRoot(name) end',
      annotations: ['@param name? string', '@return XMLElement'],
    },
    {
      source: '.emmylua/XMLFile.d.lua',
      line: 30,
      kind: 'function',
      owner: 'XMLFile',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'XMLFile:ToString(indentation) end',
      annotations: ['@param indentation? string', '@return string'],
    },
    {
      source: '.emmylua/XMLFile.d.lua',
      line: 34,
      kind: 'function',
      owner: 'XMLFile',
      name: 'Patch',
      documentation: '',
      invocation: 'instance',
      declaration: 'XMLFile:Patch(patchFile) end',
      annotations: ['@param patchFile XMLFile', '@return nil'],
    },
    {
      source: '.emmylua/XMLFile.d.lua',
      line: 38,
      kind: 'function',
      owner: 'XMLFile',
      name: 'Patch',
      documentation: '',
      invocation: 'instance',
      declaration: 'XMLFile:Patch(patchElement) end',
      annotations: ['@param patchElement XMLElement', '@return nil'],
    },
    {
      source: '.emmylua/XMLFile.d.lua',
      line: 43,
      kind: 'function',
      owner: 'XMLFile',
      name: 'Save',
      documentation: '',
      invocation: 'instance',
      declaration: 'XMLFile:Save(fileName, indentation) end',
      annotations: ['@param fileName string', '@param indentation? string', '@return boolean'],
    },
  ]
}
