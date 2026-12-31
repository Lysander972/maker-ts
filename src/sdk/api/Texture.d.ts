/** @noSelf */
declare module 'maker/internal' {
  interface Texture extends Omit<
    ResourceWithMetadata,
    | 'format'
    | 'compressed'
    | 'levels'
    | 'width'
    | 'height'
    | 'components'
    | 'filterMode'
    | 'anisotropy'
    | 'borderColor'
    | 'sRGB'
    | 'multiSample'
    | 'autoResolve'
    | 'resolveDirty'
    | 'levelsDirty'
    | 'backupTexture'
    | 'usage'
    | 'SetComputeWrite'
    | 'IsComputeWrite'
    | 'SetNumLevels'
    | 'SetFilterMode'
    | 'SetAddressMode'
    | 'SetAnisotropy'
    | 'SetBorderColor'
    | 'SetShadowCompare'
    | 'SetSRGB'
    | 'SetBackupTexture'
    | 'SetMipsToSkip'
    | 'GetFormat'
    | 'IsCompressed'
    | 'GetLevels'
    | 'GetWidth'
    | 'GetHeight'
    | 'GetFilterMode'
    | 'GetAddressMode'
    | 'GetAnisotropy'
    | 'GetBorderColor'
    | 'GetShadowCompare'
    | 'GetSRGB'
    | 'GetMultiSample'
    | 'GetAutoResolve'
    | 'IsResolveDirty'
    | 'GetLevelsDirty'
    | 'GetBackupTexture'
    | 'GetMipsToSkip'
    | 'GetLevelWidth'
    | 'GetLevelHeight'
    | 'GetUsage'
    | 'GetDataSize'
    | 'GetRowDataSize'
    | 'GetComponents'
    | 'GetDataAsync'
    | 'GetDataAsyncCPU'
  > {
    format: number
    compressed: boolean
    levels: number
    width: number
    height: number
    components: number
    filterMode: TextureFilterMode
    anisotropy: number
    borderColor: Color
    sRGB: boolean
    multiSample: number
    autoResolve: boolean
    resolveDirty: boolean
    levelsDirty: boolean
    backupTexture: Texture
    usage: TextureUsage
    SetComputeWrite(enabled: boolean): undefined
    IsComputeWrite(): boolean
    SetNumLevels(levels: number): undefined
    SetFilterMode(filter: TextureFilterMode): undefined
    SetAddressMode(coord: TextureCoordinate, address: TextureAddressMode): undefined
    SetAnisotropy(level: number): undefined
    SetBorderColor(color: Color): undefined
    SetShadowCompare(enable: boolean): undefined
    SetSRGB(enable: boolean): undefined
    SetBackupTexture(texture: Texture): undefined
    SetMipsToSkip(quality: MaterialQuality, toSkip: number): undefined
    GetFormat(): number
    IsCompressed(): boolean
    GetLevels(): number
    GetWidth(): number
    GetHeight(): number
    GetFilterMode(): TextureFilterMode
    GetAddressMode(coord: TextureCoordinate): TextureAddressMode
    GetAnisotropy(): number
    GetBorderColor(): Color
    GetShadowCompare(): boolean
    GetSRGB(): boolean
    GetMultiSample(): number
    GetAutoResolve(): boolean
    IsResolveDirty(): boolean
    GetLevelsDirty(): boolean
    GetBackupTexture(): Texture
    GetMipsToSkip(quality: MaterialQuality): number
    GetLevelWidth(level: number): number
    GetLevelHeight(level: number): number
    GetUsage(): TextureUsage
    GetDataSize(width: number, height: number): number
    GetRowDataSize(width: number): number
    GetComponents(): number
    GetDataAsync(
      level: number,
      callback: (this: void, success: boolean, image: Image) => undefined,
    ): undefined
    GetDataAsyncCPU(
      level: number,
      callback: (this: void, success: boolean, texture: CPUTexture) => undefined,
    ): undefined
  }
  const Texture: {}
}
