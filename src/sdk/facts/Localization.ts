import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Resource/Localization
// ---@class Localization : Object
// ---@field numLanguages integer
// ---@field languageIndex integer
// ---@field language string
// ---@return integer
// ---@return integer
// ---@param language string
// ---@return integer
// ---@return string
// ---@param index integer
// ---@return string
// ---@param language string
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@param id string
// ---@return string
// ---@return nil
// ---@param source JSONValue
// ---@return nil
// ---@param name string
// ---@return nil
// ---@param path string
// ---@return nil
// ---@return string
// ---@param language string
// ---@return nil
// ---@return string
// ---@param lang string
// ---@return string
// ---@param lang string
// ---@param availableLangs string
// ---@return string
// -- Global functions
// ---@return Localization
// -- Global variables
// ---@type Localization
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Localization.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Localization',
      documentation: '',
      invocation: 'global',
      declaration: 'Localization : Object',
      annotations: [],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Localization',
      name: 'numLanguages',
      documentation: '',
      invocation: 'instance',
      declaration: 'numLanguages integer',
      annotations: [],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Localization',
      name: 'languageIndex',
      documentation: '',
      invocation: 'instance',
      declaration: 'languageIndex integer',
      annotations: [],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Localization',
      name: 'language',
      documentation: '',
      invocation: 'instance',
      declaration: 'language string',
      annotations: [],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'Localization',
      documentation: '',
      invocation: 'global',
      declaration: 'Localization = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 12,
      kind: 'function',
      owner: 'Localization',
      name: 'GetNumLanguages',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:GetNumLanguages() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 15,
      kind: 'function',
      owner: 'Localization',
      name: 'GetLanguageIndex',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:GetLanguageIndex() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 19,
      kind: 'function',
      owner: 'Localization',
      name: 'GetLanguageIndex',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:GetLanguageIndex(language) end',
      annotations: ['@param language string', '@return integer'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 22,
      kind: 'function',
      owner: 'Localization',
      name: 'GetLanguage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:GetLanguage() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 26,
      kind: 'function',
      owner: 'Localization',
      name: 'GetLanguage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:GetLanguage(index) end',
      annotations: ['@param index integer', '@return string'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 30,
      kind: 'function',
      owner: 'Localization',
      name: 'SetLanguage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:SetLanguage(language) end',
      annotations: ['@param language string', '@return nil'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 34,
      kind: 'function',
      owner: 'Localization',
      name: 'SetLanguage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:SetLanguage(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 38,
      kind: 'function',
      owner: 'Localization',
      name: 'Get',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:Get(id) end',
      annotations: ['@param id string', '@return string'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 41,
      kind: 'function',
      owner: 'Localization',
      name: 'Reset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:Reset() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 45,
      kind: 'function',
      owner: 'Localization',
      name: 'LoadJSON',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:LoadJSON(source) end',
      annotations: ['@param source JSONValue', '@return nil'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 49,
      kind: 'function',
      owner: 'Localization',
      name: 'LoadJSONFile',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:LoadJSONFile(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 53,
      kind: 'function',
      owner: 'Localization',
      name: 'SetUserPrefPath',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:SetUserPrefPath(path) end',
      annotations: ['@param path string', '@return nil'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 56,
      kind: 'function',
      owner: 'Localization',
      name: 'ReadUserPrefLanguage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:ReadUserPrefLanguage() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 60,
      kind: 'function',
      owner: 'Localization',
      name: 'SaveUserPrefLanguage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:SaveUserPrefLanguage(language) end',
      annotations: ['@param language string', '@return nil'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 63,
      kind: 'function',
      owner: 'Localization',
      name: 'GetSystemLanguage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:GetSystemLanguage() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 67,
      kind: 'function',
      owner: 'Localization',
      name: 'MatchLanguage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:MatchLanguage(lang) end',
      annotations: ['@param lang string', '@return string'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 72,
      kind: 'function',
      owner: 'Localization',
      name: 'MatchLanguage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Localization:MatchLanguage(lang, availableLangs) end',
      annotations: ['@param lang string', '@param availableLangs string', '@return string'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 77,
      kind: 'function',
      owner: '',
      name: 'GetLocalization',
      documentation: '',
      invocation: 'global',
      declaration: 'GetLocalization() end',
      annotations: ['@return Localization'],
    },
    {
      source: '.emmylua/Localization.d.lua',
      line: 81,
      kind: 'value',
      owner: '',
      name: 'localization',
      documentation: '',
      invocation: 'global',
      declaration: 'localization = nil',
      annotations: ['@type Localization'],
    },
  ]
}
