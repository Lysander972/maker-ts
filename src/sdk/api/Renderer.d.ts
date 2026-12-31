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
    SetNumViewports(num: number): undefined
    SetViewport(index: number, viewport: Viewport): undefined
    SetDefaultRenderPath(renderPath: RenderPath): undefined
    SetDefaultRenderPath(file: XMLFile): undefined
    SetDefaultTechnique(technique: Technique): undefined
    SetHDRRendering(enable: boolean): undefined
    SetMaxRenderShortSide(pixels: number): undefined
    GetMaxRenderShortSide(): number
    SetSpecularLighting(enable: boolean): undefined
    SetTextureAnisotropy(level: number): undefined
    SetTextureFilterMode(mode: TextureFilterMode): undefined
    SetTextureQuality(quality: MaterialQuality): undefined
    SetMaterialQuality(quality: MaterialQuality): undefined
    SetDrawShadows(enable: boolean): undefined
    SetClusterLocalShadowsEnabled(enable: boolean): undefined
    SetClusterLocalShadowCacheEnabled(enable: boolean): undefined
    SetClusterLocalShadowMaxLights(maxLights: number): undefined
    SetClusterLocalShadowMaxFaces(maxFaces: number): undefined
    SetShadowMapSize(size: number): undefined
    SetShadowQuality(quality: ShadowQuality): undefined
    SetShadowPCFSamples(samples: number): undefined
    SetShadowCascadeLayout(layout: ShadowCascadeLayout): undefined
    GetShadowCascadeLayout(): ShadowCascadeLayout
    GetMaxShadowCascades(): number
    SetShadowSoftness(shadowSoftness: number): undefined
    SetVSMShadowParameters(minVariance: number, lightBleedingReduction: number): undefined
    SetVSMMultiSample(multiSample: number): undefined
    SetReuseShadowMaps(enable: boolean): undefined
    SetTemporalShadows(enable: boolean): undefined
    GetTemporalShadows(): boolean
    SetTemporalShadowMaxAtlases(count: number): undefined
    GetTemporalShadowMaxAtlases(): number
    SetTemporalShadowMaxBytes(bytes: number): undefined
    GetTemporalShadowMaxBytes(): number
    GetNumTemporalShadowAtlases(): number
    GetTemporalShadowMemoryUse(): number
    GetTemporalShadowStatistics(): Vector4
    GetTemporalShadowDirtyStatistics(): Vector4
    SetTemporalShadowFarUpdates(count: number): undefined
    GetTemporalShadowFarUpdates(): number
    SetTemporalShadowForcedUpdateMask(mask: number): undefined
    GetTemporalShadowForcedUpdateMask(): number
    SetTemporalShadowStaticCache(enable: boolean): undefined
    GetTemporalShadowStaticCache(): boolean
    GetTemporalShadowStaticCacheStatistics(): Vector4
    GetTemporalShadowStaticScrollStatistics(): Vector4
    GetTemporalShadowStaticRepairStatistics(): Vector4
    GetTemporalShadowHardReasonStatistics(): Vector4
    SetTemporalShadowFilter(enable: boolean): undefined
    GetTemporalShadowFilter(): boolean
    SetTemporalShadowHistoryBytes(bytes: number): undefined
    GetTemporalShadowHistoryBytes(): number
    GetTemporalShadowFilterStatistics(): Vector4
    SetMaxShadowMaps(shadowMaps: number): undefined
    SetDynamicInstancing(enable: boolean): undefined
    SetNumExtraInstancingBufferElements(elements: number): undefined
    SetMinInstances(instances: number): undefined
    SetMaxSortedInstances(instances: number): undefined
    SetMaxOccluderTriangles(triangles: number): undefined
    SetOcclusionBufferSize(size: number): undefined
    SetOccluderSizeThreshold(screenSize: number): undefined
    SetThreadedOcclusion(enable: boolean): undefined
    SetMobileShadowBiasMul(mul: number): undefined
    SetMobileShadowBiasAdd(add: number): undefined
    SetMobileNormalOffsetMul(mul: number): undefined
    SetVolumetricFogFroxelEnabled(enable: boolean): undefined
    SetWaterMediumHalfResolution(enable: boolean): undefined
    SetVolumetricFogConservativeDepthEnabled(enable: boolean): undefined
    SetVolumetricFogDebugMode(mode: number): undefined
    SetVolumetricFogGridPixelSize(pixels: number): undefined
    SetVolumetricFogGridSizeZ(slices: number): undefined
    SetVolumetricFogQuality(quality: VolumetricFogQuality): undefined
    SetVolumetricFogHistoryWeight(weight: number): undefined
    SetVolumetricFogLightSoftFading(value: number): undefined
    ReloadShaders(): undefined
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
    DrawDebugGeometry(depthTest: boolean): undefined
  }
  const Renderer: {}
  function GetRenderer(): Renderer
  const renderer: Renderer
}
