import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Resource/JSONFile
// ---@class JSONFile : Resource
// ---@overload fun(): JSONFile
// ---@return JSONFile
// ---@param source string
// ---@return boolean
// ---@param indendation? string
// ---@return string
// ---@return JSONValue # const
// ---@param fileName string
// ---@param indentation? string
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/JSONFile.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'JSONFile',
      documentation: '',
      invocation: 'global',
      declaration: 'JSONFile : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/JSONFile.d.lua',
      line: 7,
      kind: 'value',
      owner: '',
      name: 'JSONFile',
      documentation: '',
      invocation: 'global',
      declaration: 'JSONFile = {}',
      annotations: ['@overload fun(): JSONFile'],
    },
    {
      source: '.emmylua/JSONFile.d.lua',
      line: 10,
      kind: 'function',
      owner: 'JSONFile',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'JSONFile.new() end',
      annotations: ['@return JSONFile'],
    },
    {
      source: '.emmylua/JSONFile.d.lua',
      line: 14,
      kind: 'function',
      owner: 'JSONFile',
      name: 'FromString',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONFile:FromString(source) end',
      annotations: ['@param source string', '@return boolean'],
    },
    {
      source: '.emmylua/JSONFile.d.lua',
      line: 18,
      kind: 'function',
      owner: 'JSONFile',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONFile:ToString(indendation) end',
      annotations: ['@param indendation? string', '@return string'],
    },
    {
      source: '.emmylua/JSONFile.d.lua',
      line: 21,
      kind: 'function',
      owner: 'JSONFile',
      name: 'GetRoot',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONFile:GetRoot() end',
      annotations: ['@return JSONValue # const'],
    },
    {
      source: '.emmylua/JSONFile.d.lua',
      line: 26,
      kind: 'function',
      owner: 'JSONFile',
      name: 'Save',
      documentation: '',
      invocation: 'instance',
      declaration: 'JSONFile:Save(fileName, indentation) end',
      annotations: ['@param fileName string', '@param indentation? string', '@return boolean'],
    },
  ]
}
