/** @noSelf */
declare module 'maker/internal' {
  function ErrorDialog(title: string, message: string): undefined
  function ErrorExit(message?: string, exitCode?: number): undefined
  function OpenConsoleWindow(): undefined
  function PrintLine(str: string, error?: boolean): undefined
  function PrintLine(str: string, error?: boolean): undefined
  function GetArguments(): ReadonlyArray<string>
  function GetConsoleInput(): string
  function GetPlatform(): string
  function GetNativePlatform(): string
  function GetNumPhysicalCPUs(): number
  function GetNumLogicalCPUs(): number
  function SetMiniDumpDir(pathName: string): undefined
  function GetMiniDumpDir(): string
  function GetTotalMemory(): number
  function GetLoginName(): string
  function GetHostName(): string
  function GetOSVersion(): string
}
