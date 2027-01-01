/** @noSelf */
declare module 'maker/internal' {
  function ErrorDialog(title: string, message: string): LuaMultiReturn<[undefined]>
  function ErrorExit(message?: string, exitCode?: number): LuaMultiReturn<[undefined]>
  function OpenConsoleWindow(): LuaMultiReturn<[undefined]>
  function PrintLine(str: string, error?: boolean): LuaMultiReturn<[undefined]>
  function GetArguments(): ReadonlyArray<string>
  function GetConsoleInput(): string
  function GetPlatform(): string
  function GetNativePlatform(): string
  function GetNumPhysicalCPUs(): number
  function GetNumLogicalCPUs(): number
  function SetMiniDumpDir(pathName: string): LuaMultiReturn<[undefined]>
  function GetMiniDumpDir(): string
  function GetTotalMemory(): number
  function GetLoginName(): string
  function GetHostName(): string
  function GetOSVersion(): string
}
