/** @noSelf */
declare module 'maker/internal' {
  interface FileSystem extends Omit<
    Object,
    | 'SetCurrentDir'
    | 'CreateDir'
    | 'SetExecuteConsoleCommands'
    | 'SystemCommand'
    | 'SystemRun'
    | 'SystemCommandAsync'
    | 'SystemRunAsync'
    | 'SystemOpen'
    | 'Copy'
    | 'Rename'
    | 'Delete'
    | 'SetLastModifiedTime'
    | 'GetCurrentDir'
    | 'GetExecuteConsoleCommands'
    | 'HasRegisteredPaths'
    | 'CheckAccess'
    | 'GetLastModifiedTime'
    | 'FileExists'
    | 'DirExists'
    | 'ScanDir'
    | 'GetProgramDir'
    | 'GetUserDocumentsDir'
    | 'GetAppPreferencesDir'
    | 'GetTemporaryDir'
    | 'HasPersistentFS'
  > {
    SetCurrentDir(pathName: string): boolean
    /** Create a directory and any missing parents. If existOk is false, an existing target is an error. */
    CreateDir(pathName: string, existOk?: boolean): boolean
    SetExecuteConsoleCommands(enable: boolean): LuaMultiReturn<[undefined]>
    SystemCommand(commandLine: string, redirectStdOutToLog?: boolean): number
    SystemRun(fileName: string, arguments: ReadonlyArray<string>): number
    SystemCommandAsync(commandLine: string): number
    SystemRunAsync(fileName: string, arguments: ReadonlyArray<string>): number
    SystemOpen(fileName: string, mode?: string): boolean
    Copy(srcFileName: string, destFileName: string): boolean
    /** Rename a file or directory. Windows Shell fallback may merge directories and is not atomic. */
    Rename(srcFileName: string, destFileName: string, allowFallback?: boolean): boolean
    Delete(fileName: string): boolean
    SetLastModifiedTime(fileName: string, newTime: number): boolean
    /** @returns Web Runtime: not allowed */
    GetCurrentDir(): string
    GetExecuteConsoleCommands(): boolean
    HasRegisteredPaths(): boolean
    CheckAccess(pathName: string): boolean
    GetLastModifiedTime(fileName: string): number
    FileExists(fileName: string): boolean
    DirExists(pathName: string): boolean
    ScanDir(
      pathName: string,
      filter: string,
      flags: number,
      recursive: boolean,
    ): ReadonlyArray<string>
    /** @returns Web Runtime: not allowed */
    GetProgramDir(): string
    /** @returns Web Runtime: not allowed */
    GetUserDocumentsDir(): string
    GetAppPreferencesDir(org: string, app: string): string
    /** @returns Web Runtime: not allowed */
    GetTemporaryDir(): string
    HasPersistentFS(): boolean
  }
  const FileSystem: {}
  function GetPath(fullPath: string): string
  function GetFileName(fullPath: string): string
  function GetExtension(fullPath: string, lowercaseExtension?: boolean): string
  function GetFileNameAndExtension(fullPath: string, lowercaseExtension?: boolean): string
  function ReplaceExtension(fullPath: string, newExtension: string): string
  function AddTrailingSlash(pathName: string): string
  function RemoveTrailingSlash(pathName: string): string
  function GetParentPath(pathName: string): string
  function GetInternalPath(pathName: string): string
  function GetNativePath(pathName: string): string
  function IsAbsolutePath(pathName: string): boolean
  function GetFileSizeString(memorySize: number): string
  function GetFileSystem(): FileSystem
  const SCAN_FILES: number
  const SCAN_DIRS: number
  const SCAN_HIDDEN: number
  const fileSystem: FileSystem
}
