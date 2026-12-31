/** @noSelf */
declare module 'maker/internal' {
  function GetRuntimeMode(): string
  function IsServerMode(): boolean
  function IsClientMode(): boolean
}
