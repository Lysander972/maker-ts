/** @noSelf */
declare module 'maker/internal' {
  /** PackageIOMode enum values */
  type PackageIOMode = number
  const PACKAGE_AUTO_CLOSE: PackageIOMode
  const PACKAGE_HOLDING: PackageIOMode
  const MAX_PACKAGE_IOMODE: PackageIOMode
  interface PackageEntry {
    offset: number
    size: number
    checksum: number
  }
  const PackageEntry: {}
  interface PackageFile extends Omit<
    Object,
    | 'name'
    | 'nameHash'
    | 'numFiles'
    | 'totalSize'
    | 'totalDataSize'
    | 'checksum'
    | 'compressed'
    | 'Open'
    | 'Exists'
    | 'GetEntry'
    | 'GetName'
    | 'GetNameHash'
    | 'GetNumFiles'
    | 'GetTotalSize'
    | 'GetTotalDataSize'
    | 'GetChecksum'
    | 'IsCompressed'
  > {
    name: string
    nameHash: StringHash | string
    numFiles: number
    totalSize: number
    totalDataSize: number
    checksum: number
    compressed: boolean
    Open(fileName: string, mode?: PackageIOMode, startOffset?: number): boolean
    Exists(fileName: string): boolean
    GetEntry(fileName: string): PackageEntry
    GetName(): string
    GetNameHash(): StringHash | string
    GetNumFiles(): number
    GetTotalSize(): number
    GetTotalDataSize(): number
    GetChecksum(): number
    IsCompressed(): boolean
  }
  const PackageFile: {
    /** @luaParameterTypes string,PackageIOMode,integer */
    (fileName: string, mode?: PackageIOMode, startOffset?: number): PackageFile
    (): PackageFile
    /**
     * @luaParameterTypes string,PackageIOMode,integer
     * @noSelf
     */
    'new'(fileName: string, mode?: PackageIOMode, startOffset?: number): PackageFile
    /** @noSelf */
    'new'(): PackageFile
  }
}
