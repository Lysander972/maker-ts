/** @noSelf */
declare module 'maker/internal' {
  interface EnvironmentBakeCache {
    gpuBakeEnabled: boolean
    /** Enable or disable GPU baking (on by default). When off, baking always runs on the CPU; when on but unsupported by the hardware, it falls back to the CPU. */
    SetGPUBakeEnabled(enabled: boolean): LuaMultiReturn<[undefined]>
    GetGPUBakeEnabled(): boolean
    /** Clear the cache; the next SetSourceTexture bakes again. */
    ClearCache(): LuaMultiReturn<[undefined]>
    /**
     * Call after the source texture's content changed (e.g. a runtime sky cubemap was rewritten): drops old results and bakes again.
     * Zones using the texture only pick up the new result after resetting sourceTexture (set it to nil, then back).
     */
    InvalidateSource(sourceTexture: Texture): LuaMultiReturn<[undefined]>
    /**
     * Request an IBL + SH bake of the source texture (panorama Texture2D or TextureCube); the result is stored in the cache.
     * Returns whether the result is ready (cache hit).
     */
    RequestBake(sourceTexture: Texture): boolean
  }
  const EnvironmentBakeCache: {}
  function GetEnvironmentBakeCache(): EnvironmentBakeCache
  const environmentBakeCache: EnvironmentBakeCache
}
