/** @noSelf */
declare module 'maker' {
  interface EnvironmentBakeCache {
    gpuBakeEnabled: boolean
    SetGPUBakeEnabled(enabled: boolean): undefined
    GetGPUBakeEnabled(): boolean
    ClearCache(): undefined
    InvalidateSource(sourceTexture: Texture): undefined
    RequestBake(sourceTexture: Texture): boolean
  }
  const EnvironmentBakeCache: {}
  function GetEnvironmentBakeCache(): EnvironmentBakeCache
  const environmentBakeCache: EnvironmentBakeCache
}
