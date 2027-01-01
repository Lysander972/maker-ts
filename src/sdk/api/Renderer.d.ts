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
    /**
     * Dump ready atmosphere LUTs as raw float DDS files asynchronously; the output directory must exist.
     * Returns false while the scene has no matching ready atmosphere version.
     */
    DumpSkyAtmosphereLuts(scene: Scene, pathPrefix: string): boolean
    SetNumViewports(num: number): LuaMultiReturn<[undefined]>
    SetViewport(index: number, viewport: Viewport): LuaMultiReturn<[undefined]>
    SetDefaultRenderPath(renderPath: RenderPath): LuaMultiReturn<[undefined]>
    SetDefaultRenderPath(file: XMLFile): LuaMultiReturn<[undefined]>
    SetDefaultTechnique(technique: Technique): LuaMultiReturn<[undefined]>
    SetHDRRendering(enable: boolean): LuaMultiReturn<[undefined]>
    /**
     * Limit the shorter side of the main scene view in pixels; zero or negative disables scaling.
     * Applies next frame, preserves aspect ratio, never supersamples, and leaves UI and explicit texture targets unchanged.
     * Only viewport 0 rendering to the backbuffer scales, and only when its RenderPath has no renderui commands.
     */
    SetMaxRenderShortSide(pixels: number): LuaMultiReturn<[undefined]>
    /** Return the scene resolution limit; zero means native output resolution. */
    GetMaxRenderShortSide(): number
    SetSpecularLighting(enable: boolean): LuaMultiReturn<[undefined]>
    SetTextureAnisotropy(level: number): LuaMultiReturn<[undefined]>
    SetTextureFilterMode(mode: TextureFilterMode): LuaMultiReturn<[undefined]>
    SetTextureQuality(quality: MaterialQuality): LuaMultiReturn<[undefined]>
    SetMaterialQuality(quality: MaterialQuality): LuaMultiReturn<[undefined]>
    SetDrawShadows(enable: boolean): LuaMultiReturn<[undefined]>
    /**
     * Enable clustered spot/point shadows for surfaces and froxel fog. Defaults on for desktop and off for mobile.
     * The global shadow setting and backend capabilities also determine whether shadows are generated.
     * Changes take effect during the next View update; queue shader keys and froxel history follow the effective state.
     */
    SetClusterLocalShadowsEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    /**
     * Enable reuse of unchanged clustered local shadow maps. Defaults to true on all platforms.
     * Changes take effect during the next View update. Disabling forces depth redraws without disabling shadow sampling.
     */
    SetClusterLocalShadowCacheEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    /**
     * Set the per-View clustered local shadow light limit. Defaults to 8 on desktop and 4 on mobile.
     * Negative values clamp to zero; zero selects no local shadows. Cached lights also count toward the limit.
     * Changes take effect during the next View update without resizing the atlas or discarding cached depth.
     */
    SetClusterLocalShadowMaxLights(maxLights: number): LuaMultiReturn<[undefined]>
    /**
     * Set the per-View clustered local shadow face limit. Defaults to 48 on desktop and 6 on mobile.
     * Spot lights cost one face; point and rect lights cost six. Negative values clamp to zero.
     * Changes take effect during the next View update; actual selection also depends on the light limit and atlas space.
     */
    SetClusterLocalShadowMaxFaces(maxFaces: number): LuaMultiReturn<[undefined]>
    SetShadowMapSize(size: number): LuaMultiReturn<[undefined]>
    SetShadowQuality(quality: ShadowQuality): LuaMultiReturn<[undefined]>
    SetShadowPCFSamples(samples: number): LuaMultiReturn<[undefined]>
    /**
     * Set the directional shadow cascade layout: SHADOW_CASCADE_DESKTOP allows up to 4 cascades, SHADOW_CASCADE_MOBILE
     * up to 2. Defaults to desktop on desktop and web builds and mobile on mobile builds. A layout other than the build
     * default compiles the shadow shader programs (both stages) on demand. Changing it reloads shaders and resets shadow
     * maps; light split distances are kept and the extra splits fold into the last active cascade.
     */
    SetShadowCascadeLayout(layout: ShadowCascadeLayout): LuaMultiReturn<[undefined]>
    /** Return the directional shadow cascade layout. */
    GetShadowCascadeLayout(): ShadowCascadeLayout
    /** Return the directional shadow cascade count limit of the current layout (4 desktop, 2 mobile). */
    GetMaxShadowCascades(): number
    SetShadowSoftness(shadowSoftness: number): LuaMultiReturn<[undefined]>
    SetVSMShadowParameters(
      minVariance: number,
      lightBleedingReduction: number,
    ): LuaMultiReturn<[undefined]>
    SetVSMMultiSample(multiSample: number): LuaMultiReturn<[undefined]>
    SetReuseShadowMaps(enable: boolean): LuaMultiReturn<[undefined]>
    /** Set the global temporal-shadow kill switch; lights remain opt-in. */
    SetTemporalShadows(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return the current temporal shadows setting. */
    GetTemporalShadows(): boolean
    /** Set the persistent atlas limit in 0..2, effective at the next frame boundary. */
    SetTemporalShadowMaxAtlases(count: number): LuaMultiReturn<[undefined]>
    /** Return the current temporal shadow max atlases setting. */
    GetTemporalShadowMaxAtlases(): number
    /** Set the persistent atlas budget in 0..268435456 bytes. Defaults to 134217728 bytes, excluding screen history and ordinary shadow maps. */
    SetTemporalShadowMaxBytes(bytes: number): LuaMultiReturn<[undefined]>
    /** Return the current temporal shadow max bytes setting. */
    GetTemporalShadowMaxBytes(): number
    /** Return the resident persistent directional atlas count. */
    GetNumTemporalShadowAtlases(): number
    /** Return accounted persistent atlas bytes, excluding ordinary maps and screen history. */
    GetTemporalShadowMemoryUse(): number
    /** Return scheduled, reused, hard-required tile counts and executed caster queries for this renderer frame. */
    GetTemporalShadowStatistics(): Vector4
    /** Return examined dirty regions per atlas, marked cascades, dirty-priority selections, and overflowed atlas snapshots. */
    GetTemporalShadowDirtyStatistics(): Vector4
    /** Set the shared normal far-cascade update budget per prepared view in 0..8. */
    SetTemporalShadowFarUpdates(count: number): LuaMultiReturn<[undefined]>
    /** Return the current temporal shadow far updates setting. */
    GetTemporalShadowFarUpdates(): number
    /**
     * Measurement override: when nonzero, update exactly the cascades whose bits are set (bit i = cascade i) plus
     * hard-invalidated ones every frame, ignoring periods, dirty priority and the far budget. Zero restores normal scheduling.
     * Measurement only; not intended for shipping content.
     */
    SetTemporalShadowForcedUpdateMask(mask: number): LuaMultiReturn<[undefined]>
    /** Return the measurement update-mask override; zero means normal scheduling. */
    GetTemporalShadowForcedUpdateMask(): number
    /**
     * Opt-in prototype: far cascades (C1 and beyond) of Temporal lights copy a static depth source, then draw only the
     * remaining casters. Default false. Unsupported or over-budget requests retain ordinary Temporal rendering. The source
     * scrolls with camera translation and repairs changed members locally; drift along the light direction or a light
     * rotation starts a new generation, built over several updates.
     */
    SetTemporalShadowStaticCache(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return whether static sources are requested; individual entries may fall back. */
    GetTemporalShadowStaticCache(): boolean
    /**
     * Return this frame's source build bands (each new generation is rasterized in several), F copies, batches drawn
     * into sources and batches drawn into F after skipping source members.
     */
    GetTemporalShadowStaticCacheStatistics(): Vector4
    /**
     * Return this frame's source scrolls, redrawn regions, redrawn texels in thousands and members pruned after leaving
     * the window.
     */
    GetTemporalShadowStaticScrollStatistics(): Vector4
    /**
     * Return this frame's source repairs: dirty footprints of forgotten members repaired, repair regions, repaired texels
     * in thousands, and repairs too large to do locally that rebuilt the source instead.
     */
    GetTemporalShadowStaticRepairStatistics(): Vector4
    /**
     * Return far-cascade hard-update causes for this renderer frame: invalid state, projection coverage misses,
     * camera translation that may cross caster distance limits, and light direction changes.
     */
    GetTemporalShadowHardReasonStatistics(): Vector4
    /**
     * Enable independent full-resolution temporal PCF visibility for each eligible shading View. Defaults to false.
     * Requires deferred depth, normals and object velocity; unsupported paths keep sampling the atlas directly.
     */
    SetTemporalShadowFilter(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return whether the independent deferred visibility filter is requested. */
    GetTemporalShadowFilter(): boolean
    /**
     * Set the total screen-history budget shared by all Views in 0..268435456 bytes. Defaults to 67108864 bytes.
     * Over-budget Views fall back without lowering resolution or consuming the depth-atlas budget.
     */
    SetTemporalShadowHistoryBytes(bytes: number): LuaMultiReturn<[undefined]>
    /** Return the total full-resolution screen-history byte budget shared by all Views. */
    GetTemporalShadowHistoryBytes(): number
    /** Return total allocated bytes, successful resolves, resets and fallbacks across all Views this renderer frame. */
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
    /** Return the requested clustered local shadow setting, before global and backend capability checks. */
    GetClusterLocalShadowsEnabled(): boolean
    /** Return whether reuse of unchanged clustered local shadow maps is enabled. */
    GetClusterLocalShadowCacheEnabled(): boolean
    /** Return the requested per-View clustered local shadow light limit, before atlas capacity checks. */
    GetClusterLocalShadowMaxLights(): number
    /** Return the requested per-View clustered local shadow face limit, including cached faces. */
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
