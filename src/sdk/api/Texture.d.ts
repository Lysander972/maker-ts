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
    SetComputeWrite(enabled: boolean): LuaMultiReturn<[undefined]>
    IsComputeWrite(): boolean
    SetNumLevels(levels: number): LuaMultiReturn<[undefined]>
    SetFilterMode(filter: TextureFilterMode): LuaMultiReturn<[undefined]>
    SetAddressMode(
      coord: TextureCoordinate,
      address: TextureAddressMode,
    ): LuaMultiReturn<[undefined]>
    SetAnisotropy(level: number): LuaMultiReturn<[undefined]>
    SetBorderColor(color: Color): LuaMultiReturn<[undefined]>
    SetShadowCompare(enable: boolean): LuaMultiReturn<[undefined]>
    SetSRGB(enable: boolean): LuaMultiReturn<[undefined]>
    SetBackupTexture(texture: Texture): LuaMultiReturn<[undefined]>
    SetMipsToSkip(quality: MaterialQuality, toSkip: number): LuaMultiReturn<[undefined]>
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
    ): LuaMultiReturn<[undefined]>
    GetDataAsyncCPU(
      level: number,
      callback: (this: void, success: boolean, texture: CPUTexture) => undefined,
    ): LuaMultiReturn<[undefined]>
  }
  const Texture: {}
}
