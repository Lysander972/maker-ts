/** @noSelf */
declare module 'maker/internal' {
  interface Localization extends Omit<
    Object,
    | 'numLanguages'
    | 'languageIndex'
    | 'language'
    | 'GetNumLanguages'
    | 'GetLanguageIndex'
    | 'GetLanguageIndex'
    | 'GetLanguage'
    | 'GetLanguage'
    | 'SetLanguage'
    | 'SetLanguage'
    | 'Get'
    | 'Reset'
    | 'LoadJSON'
    | 'LoadJSONFile'
    | 'SetUserPrefPath'
    | 'ReadUserPrefLanguage'
    | 'SaveUserPrefLanguage'
    | 'GetSystemLanguage'
    | 'MatchLanguage'
    | 'MatchLanguage'
  > {
    numLanguages: number
    languageIndex: number
    language: string
    GetNumLanguages(): number
    GetLanguageIndex(): number
    GetLanguageIndex(language: string): number
    GetLanguage(): string
    GetLanguage(index: number): string
    SetLanguage(language: string): LuaMultiReturn<[undefined]>
    SetLanguage(index: number): LuaMultiReturn<[undefined]>
    Get(id: string): string
    Reset(): LuaMultiReturn<[undefined]>
    LoadJSON(source: JSONValue): LuaMultiReturn<[undefined]>
    LoadJSONFile(name: string): LuaMultiReturn<[undefined]>
    SetUserPrefPath(path: string): LuaMultiReturn<[undefined]>
    ReadUserPrefLanguage(): string
    SaveUserPrefLanguage(language: string): LuaMultiReturn<[undefined]>
    GetSystemLanguage(): string
    MatchLanguage(lang: string): string
    MatchLanguage(lang: string, availableLangs: string): string
  }
  const Localization: {}
  function GetLocalization(): Localization
  const localization: Localization
}
