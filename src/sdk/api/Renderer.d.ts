/** @noSelf */
declare module 'maker/internal' {
  interface Renderer {
    numViewports: number
    defaultRenderPath: RenderPath
    defaultTechnique: Technique
    hdrRendering: boolean
    specularLighting: boolean
    drawShadows: boolean
    textureAnisotropy: number
    textureFilterMode: TextureFilterMode
    textureQuality: MaterialQuality
    materialQuality: MaterialQuality
    shadowMapSize: number
    shadowQuality: ShadowQuality
    shadowPCFSamples: number
    shadowSoftness: number
    vsmMultiSample: number
    reuseShadowMaps: boolean
    temporalShadows: boolean
    temporalShadowMaxAtlases: number
    temporalShadowMaxBytes: number
    temporalShadowFarUpdates: number
    maxShadowMaps: number
    dynamicInstancing: boolean
    numExtraInstancingBufferElements: number
    minInstances: number
    maxSortedInstances: number
    maxOccluderTriangles: number
    occlusionBufferSize: number
    occluderSizeThreshold: number
    threadedOcclusion: boolean
    mobileShadowBiasMul: number
    mobileShadowBiasAdd: number
    mobileNormalOffsetMul: number
    numViews: number
    numPrimitives: number
    numBatches: number
    defaultZone: Zone
    defaultMaterial: Material
    defaultLightRamp: Texture2D
    defaultLightSpot: Texture2D
    DumpSkyAtmosphereLuts(scene: Scene, pathPrefix: string): boolean
    SetNumViewports(num: number): LuaMultiReturn<[undefined]>
    SetViewport(index: number, viewport: Viewport): LuaMultiReturn<[undefined]>
    SetDefaultRenderPath(renderPath: RenderPath): LuaMultiReturn<[undefined]>
    SetDefaultRenderPath(file: XMLFile): LuaMultiReturn<[undefined]>
    SetDefaultTechnique(technique: Technique): LuaMultiReturn<[undefined]>
    SetHDRRendering(enable: boolean): LuaMultiReturn<[undefined]>
    SetMaxRenderShortSide(pixels: number): LuaMultiReturn<[undefined]>
    GetMaxRenderShortSide(): number
    SetSpecularLighting(enable: boolean): LuaMultiReturn<[undefined]>
    SetTextureAnisotropy(level: number): LuaMultiReturn<[undefined]>
    SetTextureFilterMode(mode: TextureFilterMode): LuaMultiReturn<[undefined]>
    SetTextureQuality(quality: MaterialQuality): LuaMultiReturn<[undefined]>
    SetMaterialQuality(quality: MaterialQuality): LuaMultiReturn<[undefined]>
    SetDrawShadows(enable: boolean): LuaMultiReturn<[undefined]>
    SetClusterLocalShadowsEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetClusterLocalShadowCacheEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetClusterLocalShadowMaxLights(maxLights: number): LuaMultiReturn<[undefined]>
    SetClusterLocalShadowMaxFaces(maxFaces: number): LuaMultiReturn<[undefined]>
    SetShadowMapSize(size: number): LuaMultiReturn<[undefined]>
    SetShadowQuality(quality: ShadowQuality): LuaMultiReturn<[undefined]>
    SetShadowPCFSamples(samples: number): LuaMultiReturn<[undefined]>
    SetShadowCascadeLayout(layout: ShadowCascadeLayout): LuaMultiReturn<[undefined]>
    GetShadowCascadeLayout(): ShadowCascadeLayout
    GetMaxShadowCascades(): number
    SetShadowSoftness(shadowSoftness: number): LuaMultiReturn<[undefined]>
    SetVSMShadowParameters(
      minVariance: number,
      lightBleedingReduction: number,
    ): LuaMultiReturn<[undefined]>
    SetVSMMultiSample(multiSample: number): LuaMultiReturn<[undefined]>
    SetReuseShadowMaps(enable: boolean): LuaMultiReturn<[undefined]>
    SetTemporalShadows(enable: boolean): LuaMultiReturn<[undefined]>
    GetTemporalShadows(): boolean
    SetTemporalShadowMaxAtlases(count: number): LuaMultiReturn<[undefined]>
    GetTemporalShadowMaxAtlases(): number
    SetTemporalShadowMaxBytes(bytes: number): LuaMultiReturn<[undefined]>
    GetTemporalShadowMaxBytes(): number
    GetNumTemporalShadowAtlases(): number
    GetTemporalShadowMemoryUse(): number
    GetTemporalShadowStatistics(): Vector4
    GetTemporalShadowDirtyStatistics(): Vector4
    SetTemporalShadowFarUpdates(count: number): LuaMultiReturn<[undefined]>
    GetTemporalShadowFarUpdates(): number
    SetTemporalShadowForcedUpdateMask(mask: number): LuaMultiReturn<[undefined]>
    GetTemporalShadowForcedUpdateMask(): number
    SetTemporalShadowStaticCache(enable: boolean): LuaMultiReturn<[undefined]>
    GetTemporalShadowStaticCache(): boolean
    GetTemporalShadowStaticCacheStatistics(): Vector4
    GetTemporalShadowStaticScrollStatistics(): Vector4
    GetTemporalShadowStaticRepairStatistics(): Vector4
    GetTemporalShadowHardReasonStatistics(): Vector4
    SetTemporalShadowFilter(enable: boolean): LuaMultiReturn<[undefined]>
    GetTemporalShadowFilter(): boolean
    SetTemporalShadowHistoryBytes(bytes: number): LuaMultiReturn<[undefined]>
    GetTemporalShadowHistoryBytes(): number
    GetTemporalShadowFilterStatistics(): Vector4
    SetMaxShadowMaps(shadowMaps: number): LuaMultiReturn<[undefined]>
    SetDynamicInstancing(enable: boolean): LuaMultiReturn<[undefined]>
    SetNumExtraInstancingBufferElements(elements: number): LuaMultiReturn<[undefined]>
    SetMinInstances(instances: number): LuaMultiReturn<[undefined]>
    SetMaxSortedInstances(instances: number): LuaMultiReturn<[undefined]>
    SetMaxOccluderTriangles(triangles: number): LuaMultiReturn<[undefined]>
    SetOcclusionBufferSize(size: number): LuaMultiReturn<[undefined]>
    SetOccluderSizeThreshold(screenSize: number): LuaMultiReturn<[undefined]>
    SetThreadedOcclusion(enable: boolean): LuaMultiReturn<[undefined]>
    SetMobileShadowBiasMul(mul: number): LuaMultiReturn<[undefined]>
    SetMobileShadowBiasAdd(add: number): LuaMultiReturn<[undefined]>
    SetMobileNormalOffsetMul(mul: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogFroxelEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetWaterMediumHalfResolution(enable: boolean): LuaMultiReturn<[undefined]>
    SetVolumetricFogConservativeDepthEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetVolumetricFogDebugMode(mode: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogGridPixelSize(pixels: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogGridSizeZ(slices: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogQuality(quality: VolumetricFogQuality): LuaMultiReturn<[undefined]>
    SetVolumetricFogHistoryWeight(weight: number): LuaMultiReturn<[undefined]>
    SetVolumetricFogLightSoftFading(value: number): LuaMultiReturn<[undefined]>
    ReloadShaders(): LuaMultiReturn<[undefined]>
    GetNumViewports(): number
    GetViewport(index: number): Viewport
    GetViewportForScene(scene: Scene, index: number): Viewport
    GetDefaultRenderPath(): RenderPath
    GetDefaultTechnique(): Technique
    GetHDRRendering(): boolean
    GetSpecularLighting(): boolean
    GetDrawShadows(): boolean
    GetClusterLocalShadowsEnabled(): boolean
    GetClusterLocalShadowCacheEnabled(): boolean
    GetClusterLocalShadowMaxLights(): number
    GetClusterLocalShadowMaxFaces(): number
    GetTextureAnisotropy(): number
    GetTextureFilterMode(): TextureFilterMode
    GetTextureQuality(): MaterialQuality
    GetMaterialQuality(): MaterialQuality
    GetShadowMapSize(): number
    GetShadowQuality(): ShadowQuality
    GetShadowPCFSamples(): number
    GetVolumetricFogFroxelEnabled(): boolean
    GetWaterMediumHalfResolution(): boolean
    GetVolumetricFogConservativeDepthEnabled(): boolean
    GetVolumetricFogDebugMode(): number
    GetVolumetricFogGridPixelSize(): number
    GetVolumetricFogGridSizeZ(): number
    GetVolumetricFogQuality(): VolumetricFogQuality
    GetVolumetricFogHistoryWeight(): number
    GetVolumetricFogLightSoftFading(): number
    GetShadowSoftness(): number
    GetVSMShadowParameters(): Vector2
    GetVSMMultiSample(): number
    GetReuseShadowMaps(): boolean
    GetMaxShadowMaps(): number
    GetDynamicInstancing(): boolean
    GetNumExtraInstancingBufferElements(): number
    GetMinInstances(): number
    GetMaxSortedInstances(): number
    GetMaxOccluderTriangles(): number
    GetOcclusionBufferSize(): number
    GetOccluderSizeThreshold(): number
    GetThreadedOcclusion(): boolean
    GetMobileShadowBiasMul(): number
    GetMobileShadowBiasAdd(): number
    GetMobileNormalOffsetMul(): number
    GetNumViews(): number
    GetNumPrimitives(): number
    GetNumBatches(): number
    GetNumGeometries(allViews?: boolean): number
    GetNumLights(allViews?: boolean): number
    GetNumShadowMaps(allViews?: boolean): number
    GetNumOccluders(allViews?: boolean): number
    GetDefaultZone(): Zone
    GetDefaultMaterial(): Material
    GetDefaultLightRamp(): Texture2D
    GetDefaultLightSpot(): Texture2D
    DrawDebugGeometry(depthTest: boolean): LuaMultiReturn<[undefined]>
  }
  const Renderer: {}
  function GetRenderer(): Renderer
  const renderer: Renderer
}
