/** @noSelf */
declare module 'maker/internal' {
  interface EnvironmentBakeCache {
    gpuBakeEnabled: boolean
    SetGPUBakeEnabled(enabled: boolean): LuaMultiReturn<[undefined]>
    GetGPUBakeEnabled(): boolean
    ClearCache(): LuaMultiReturn<[undefined]>
    InvalidateSource(sourceTexture: Texture): LuaMultiReturn<[undefined]>
    RequestBake(sourceTexture: Texture): boolean
  }
  const EnvironmentBakeCache: {}
  function GetEnvironmentBakeCache(): EnvironmentBakeCache
  const environmentBakeCache: EnvironmentBakeCache
}
