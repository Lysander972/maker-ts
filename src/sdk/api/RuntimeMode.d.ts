/** @noSelf */
declare module 'maker/internal' {
  /** Get the current runtime mode ("server" or "client"). */
  function GetRuntimeMode(): string
  /** Check if running in server mode. */
  function IsServerMode(): boolean
  /** Check if running in client mode. */
  function IsClientMode(): boolean
}
