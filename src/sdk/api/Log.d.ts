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
    Open(fileName: string): undefined
    Close(): undefined
    SetLevel(level: number): undefined
    SetTimeStamp(enable: boolean): undefined
    SetQuiet(quiet: boolean): undefined
    GetLevel(): number
    GetTimeStamp(): boolean
    GetLastMessage(): string
    IsQuiet(): boolean
    Write(level: number, message: string): undefined
    WriteRaw(message: string, error?: boolean): undefined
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
