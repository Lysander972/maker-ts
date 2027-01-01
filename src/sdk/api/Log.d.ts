/** @noSelf */
declare module 'maker/internal' {
  interface Log extends Omit<
    Object,
    | 'level'
    | 'timeStamp'
    | 'quiet'
    | 'Open'
    | 'Close'
    | 'SetLevel'
    | 'SetTimeStamp'
    | 'SetQuiet'
    | 'GetLevel'
    | 'GetTimeStamp'
    | 'GetLastMessage'
    | 'IsQuiet'
    | 'Write'
    | 'WriteRaw'
  > {
    level: number
    timeStamp: boolean
    quiet: boolean
    Open(fileName: string): LuaMultiReturn<[undefined]>
    Close(): LuaMultiReturn<[undefined]>
    SetLevel(level: number): LuaMultiReturn<[undefined]>
    SetTimeStamp(enable: boolean): LuaMultiReturn<[undefined]>
    SetQuiet(quiet: boolean): LuaMultiReturn<[undefined]>
    GetLevel(): number
    GetTimeStamp(): boolean
    GetLastMessage(): string
    IsQuiet(): boolean
    Write(level: number, message: string): LuaMultiReturn<[undefined]>
    WriteRaw(message: string, error?: boolean): LuaMultiReturn<[undefined]>
  }
  const Log: {}
  function GetLog(): Log
  const LOG_TRACE: number
  const LOG_DEBUG: number
  const LOG_INFO: number
  const LOG_WARNING: number
  const LOG_ERROR: number
  const LOG_NONE: number
  const log: Log
}
