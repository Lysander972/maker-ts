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
    SetLanguage(language: string): undefined
    SetLanguage(index: number): undefined
    Get(id: string): string
    Reset(): undefined
    LoadJSON(source: JSONValue): undefined
    LoadJSONFile(name: string): undefined
    SetUserPrefPath(path: string): undefined
    ReadUserPrefLanguage(): string
    SaveUserPrefLanguage(language: string): undefined
    GetSystemLanguage(): string
    MatchLanguage(lang: string): string
    MatchLanguage(lang: string, availableLangs: string): string
  }
  const Localization: {}
  function GetLocalization(): Localization
  const localization: Localization
}
