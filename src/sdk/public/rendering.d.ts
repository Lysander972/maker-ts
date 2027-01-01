import * as ApiResources from './resources.js';
import * as ApiMath from './math.js';
import { Option } from 'static-oop-for-aot';
import { type Material, type RenderPath, type Technique, type Texture, type Texture2D, type VectorBuffer, type VideoTexture, type WaterViewState, type XMLFile, type Model, type Skeleton, type SurfaceShader } from './resources.js';
import { type Camera, type CustomGeometry, type Scene, type Zone } from './scene.js';
import { type BoundingBox, type Color, type IntRect, type IntVector2, type IntVector3, type Matrix3x4, type Quaternion, type Ray, type Vector2, type Vector3, type Vector4 } from './math.js';
/**
 * 管理渲染视口、阴影和渲染质量。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RendererInstance {
    private constructor();
    /** The Renderer number of viewports. */
    get numViewports(): number;
    /** Set the Renderer number of viewports. */
    set numViewports(value: number);
    /** The Renderer default render path. */
    get defaultRenderPath(): RenderPath;
    /** Set the Renderer default render path. */
    set defaultRenderPath(value: RenderPath);
    /** The Renderer default technique. */
    get defaultTechnique(): Technique;
    /** Set the Renderer default technique. */
    set defaultTechnique(value: Technique);
    /** 是否启用了高动态范围渲染。 */
    get hdrRendering(): boolean;
    /** 是否启用了镜面光照。 */
    get specularLighting(): boolean;
    /** Enable or disable specular lighting for Renderer. */
    set specularLighting(value: boolean);
    /** 是否绘制阴影。 */
    get drawShadows(): boolean;
    /** Enable or disable draw shadows for Renderer. */
    set drawShadows(value: boolean);
    /** The Renderer texture anisotropy. */
    get textureAnisotropy(): number;
    /** Set the Renderer texture anisotropy. */
    set textureAnisotropy(value: number);
    /** The Renderer texture filter mode. */
    get textureFilterMode(): number;
    /** Set the Renderer texture filter mode. */
    set textureFilterMode(value: number);
    /** The Renderer texture quality. */
    get textureQuality(): number;
    /** Set the Renderer texture quality. */
    set textureQuality(value: number);
    /** The Renderer material quality. */
    get materialQuality(): number;
    /** Set the Renderer material quality. */
    set materialQuality(value: number);
    /** The Renderer shadow map size. */
    get shadowMapSize(): number;
    /** Set the Renderer shadow map size. */
    set shadowMapSize(value: number);
    /** The Renderer shadow quality. */
    get shadowQuality(): number;
    /** Set the Renderer shadow quality. */
    set shadowQuality(value: number);
    /** The Renderer shadow PCF samples. */
    get shadowPCFSamples(): number;
    /** Set the Renderer shadow PCF samples. */
    set shadowPCFSamples(value: number);
    /** The Renderer shadow softness. */
    get shadowSoftness(): number;
    /** Set the Renderer shadow softness. */
    set shadowSoftness(value: number);
    /** The Renderer vsm multi sample. */
    get vsmMultiSample(): number;
    /** 是否复用阴影贴图。 */
    get reuseShadowMaps(): boolean;
    /** Enable or disable reuse shadow maps for Renderer. */
    set reuseShadowMaps(value: boolean);
    /** 是否启用了时域阴影。 */
    get temporalShadows(): boolean;
    /** Enable or disable temporal shadows for Renderer. */
    set temporalShadows(value: boolean);
    /** The Renderer temporal shadow maximum atlases. */
    get temporalShadowMaxAtlases(): number;
    /** Set the Renderer temporal shadow maximum atlases. */
    set temporalShadowMaxAtlases(value: number);
    /** The Renderer temporal shadow maximum bytes. */
    get temporalShadowMaxBytes(): number;
    /** Set the Renderer temporal shadow maximum bytes. */
    set temporalShadowMaxBytes(value: number);
    /** The Renderer temporal shadow far updates. */
    get temporalShadowFarUpdates(): number;
    /** Set the Renderer temporal shadow far updates. */
    set temporalShadowFarUpdates(value: number);
    /** The Renderer maximum shadow maps. */
    get maxShadowMaps(): number;
    /** Set the Renderer maximum shadow maps. */
    set maxShadowMaps(value: number);
    /** 是否启用了动态实例化。 */
    get dynamicInstancing(): boolean;
    /** Enable or disable dynamic instancing for Renderer. */
    set dynamicInstancing(value: boolean);
    /** The Renderer number of extra instancing buffer elements. */
    get numExtraInstancingBufferElements(): number;
    /** Set the Renderer number of extra instancing buffer elements. */
    set numExtraInstancingBufferElements(value: number);
    /** The Renderer minimum instances. */
    get minInstances(): number;
    /** Set the Renderer minimum instances. */
    set minInstances(value: number);
    /** The Renderer maximum sorted instances. */
    get maxSortedInstances(): number;
    /** Set the Renderer maximum sorted instances. */
    set maxSortedInstances(value: number);
    /** The Renderer maximum occluder triangles. */
    get maxOccluderTriangles(): number;
    /** Set the Renderer maximum occluder triangles. */
    set maxOccluderTriangles(value: number);
    /** The Renderer occlusion buffer size. */
    get occlusionBufferSize(): number;
    /** Set the Renderer occlusion buffer size. */
    set occlusionBufferSize(value: number);
    /** The Renderer occluder size threshold. */
    get occluderSizeThreshold(): number;
    /** Set the Renderer occluder size threshold. */
    set occluderSizeThreshold(value: number);
    /** 是否并行执行遮挡测试。 */
    get threadedOcclusion(): boolean;
    /** Enable or disable threaded occlusion for Renderer. */
    set threadedOcclusion(value: boolean);
    /** The Renderer mobile shadow bias mul. */
    get mobileShadowBiasMul(): number;
    /** Set the Renderer mobile shadow bias mul. */
    set mobileShadowBiasMul(value: number);
    /** The Renderer mobile shadow bias add. */
    get mobileShadowBiasAdd(): number;
    /** Set the Renderer mobile shadow bias add. */
    set mobileShadowBiasAdd(value: number);
    /** The Renderer mobile normal offset mul. */
    get mobileNormalOffsetMul(): number;
    /** Set the Renderer mobile normal offset mul. */
    set mobileNormalOffsetMul(value: number);
    /** The Renderer number of views. */
    get numViews(): number;
    /** The Renderer number of primitives. */
    get numPrimitives(): number;
    /** The Renderer number of batches. */
    get numBatches(): number;
    /** The Renderer default zone. */
    get defaultZone(): Zone;
    /** The Renderer default material. */
    get defaultMaterial(): Material;
    /** The Renderer default light ramp. */
    get defaultLightRamp(): Texture2D;
    /** The Renderer default light spot. */
    get defaultLightSpot(): Texture2D;
    /**
     * Dump ready atmosphere LUTs as raw float DDS files asynchronously; the output directory must exist.
     * Returns false while the scene has no matching ready atmosphere version.
     */
    DumpSkyAtmosphereLuts(scene: Scene, pathPrefix: string): boolean;
    /** Set Renderer number of viewports. */
    SetNumViewports(num: number): void;
    /** 把视口绑定到指定的渲染槽，首个槽的索引为 0。 */
    SetViewport(index: number, viewport: Viewport): void;
    /** Set Renderer default render path. */
    SetDefaultRenderPath(renderPath: RenderPath): void;
    /** Set Renderer default technique. */
    SetDefaultTechnique(technique: Technique): void;
    /** Set Renderer HDR rendering. */
    SetHDRRendering(enable: boolean): void;
    /**
     * Limit the shorter side of the main scene view in pixels; zero or negative disables scaling.
     * Applies next frame, preserves aspect ratio, never supersamples, and leaves UI and explicit texture targets unchanged.
     * Only viewport 0 rendering to the backbuffer scales, and only when its RenderPath has no renderui commands.
     */
    SetMaxRenderShortSide(pixels: number): void;
    /** Return the scene resolution limit; zero means native output resolution. */
    GetMaxRenderShortSide(): number;
    /** Set Renderer specular lighting. */
    SetSpecularLighting(enable: boolean): void;
    /** Set Renderer texture anisotropy. */
    SetTextureAnisotropy(level: number): void;
    /** Set Renderer texture filter mode. */
    SetTextureFilterMode(mode: number): void;
    /** Set Renderer texture quality. */
    SetTextureQuality(quality: number): void;
    /** Set Renderer material quality. */
    SetMaterialQuality(quality: number): void;
    /** Set Renderer draw shadows. */
    SetDrawShadows(enable: boolean): void;
    /**
     * Enable clustered spot/point shadows for surfaces and froxel fog. Defaults on for desktop and off for mobile.
     * The global shadow setting and backend capabilities also determine whether shadows are generated.
     * Changes take effect during the next View update; queue shader keys and froxel history follow the effective state.
     */
    SetClusterLocalShadowsEnabled(enable: boolean): void;
    /**
     * Enable reuse of unchanged clustered local shadow maps. Defaults to true on all platforms.
     * Changes take effect during the next View update. Disabling forces depth redraws without disabling shadow sampling.
     */
    SetClusterLocalShadowCacheEnabled(enable: boolean): void;
    /**
     * Set the per-View clustered local shadow light limit. Defaults to 8 on desktop and 4 on mobile.
     * Negative values clamp to zero; zero selects no local shadows. Cached lights also count toward the limit.
     * Changes take effect during the next View update without resizing the atlas or discarding cached depth.
     */
    SetClusterLocalShadowMaxLights(maxLights: number): void;
    /**
     * Set the per-View clustered local shadow face limit. Defaults to 48 on desktop and 6 on mobile.
     * Spot lights cost one face; point and rect lights cost six. Negative values clamp to zero.
     * Changes take effect during the next View update; actual selection also depends on the light limit and atlas space.
     */
    SetClusterLocalShadowMaxFaces(maxFaces: number): void;
    /** Set Renderer shadow map size. */
    SetShadowMapSize(size: number): void;
    /** Set Renderer shadow quality. */
    SetShadowQuality(quality: number): void;
    /** Set Renderer shadow PCF samples. */
    SetShadowPCFSamples(samples: number): void;
    /**
     * Set the directional shadow cascade layout: SHADOW_CASCADE_DESKTOP allows up to 4 cascades, SHADOW_CASCADE_MOBILE
     * up to 2. Defaults to desktop on desktop and web builds and mobile on mobile builds. A layout other than the build
     * default compiles the shadow shader programs (both stages) on demand. Changing it reloads shaders and resets shadow
     * maps; light split distances are kept and the extra splits fold into the last active cascade.
     */
    SetShadowCascadeLayout(layout: number): void;
    /** Return the directional shadow cascade layout. */
    GetShadowCascadeLayout(): number;
    /** Return the directional shadow cascade count limit of the current layout (4 desktop, 2 mobile). */
    GetMaxShadowCascades(): number;
    /** Set Renderer shadow softness. */
    SetShadowSoftness(shadowSoftness: number): void;
    /** Set Renderer VSM shadow parameters. */
    SetVSMShadowParameters(minVariance: number, lightBleedingReduction: number): void;
    /** Set Renderer VSM multi sample. */
    SetVSMMultiSample(multiSample: number): void;
    /** Set Renderer reuse shadow maps. */
    SetReuseShadowMaps(enable: boolean): void;
    /** Set the global temporal-shadow kill switch; lights remain opt-in. */
    SetTemporalShadows(enable: boolean): void;
    /** Return the current temporal shadows setting. */
    GetTemporalShadows(): boolean;
    /** Set the persistent atlas limit in 0..2, effective at the next frame boundary. */
    SetTemporalShadowMaxAtlases(count: number): void;
    /** Return the current temporal shadow max atlases setting. */
    GetTemporalShadowMaxAtlases(): number;
    /** Set the persistent atlas budget in 0..268435456 bytes. Defaults to 134217728 bytes, excluding screen history and ordinary shadow maps. */
    SetTemporalShadowMaxBytes(bytes: number): void;
    /** Return the current temporal shadow max bytes setting. */
    GetTemporalShadowMaxBytes(): number;
    /** Return the resident persistent directional atlas count. */
    GetNumTemporalShadowAtlases(): number;
    /** Return accounted persistent atlas bytes, excluding ordinary maps and screen history. */
    GetTemporalShadowMemoryUse(): number;
    /** Return scheduled, reused, hard-required tile counts and executed caster queries for this renderer frame. */
    GetTemporalShadowStatistics(): Vector4;
    /** Return examined dirty regions per atlas, marked cascades, dirty-priority selections, and overflowed atlas snapshots. */
    GetTemporalShadowDirtyStatistics(): Vector4;
    /** Set the shared normal far-cascade update budget per prepared view in 0..8. */
    SetTemporalShadowFarUpdates(count: number): void;
    /** Return the current temporal shadow far updates setting. */
    GetTemporalShadowFarUpdates(): number;
    /**
     * Measurement override: when nonzero, update exactly the cascades whose bits are set (bit i = cascade i) plus
     * hard-invalidated ones every frame, ignoring periods, dirty priority and the far budget. Zero restores normal scheduling.
     * Measurement only; not intended for shipping content.
     */
    SetTemporalShadowForcedUpdateMask(mask: number): void;
    /** Return the measurement update-mask override; zero means normal scheduling. */
    GetTemporalShadowForcedUpdateMask(): number;
    /**
     * Opt-in prototype: far cascades (C1 and beyond) of Temporal lights copy a static depth source, then draw only the
     * remaining casters. Default false. Unsupported or over-budget requests retain ordinary Temporal rendering. The source
     * scrolls with camera translation and repairs changed members locally; drift along the light direction or a light
     * rotation starts a new generation, built over several updates.
     */
    SetTemporalShadowStaticCache(enable: boolean): void;
    /** Return whether static sources are requested; individual entries may fall back. */
    GetTemporalShadowStaticCache(): boolean;
    /**
     * Return this frame's source build bands (each new generation is rasterized in several), F copies, batches drawn
     * into sources and batches drawn into F after skipping source members.
     */
    GetTemporalShadowStaticCacheStatistics(): Vector4;
    /**
     * Return this frame's source scrolls, redrawn regions, redrawn texels in thousands and members pruned after leaving
     * the window.
     */
    GetTemporalShadowStaticScrollStatistics(): Vector4;
    /**
     * Return this frame's source repairs: dirty footprints of forgotten members repaired, repair regions, repaired texels
     * in thousands, and repairs too large to do locally that rebuilt the source instead.
     */
    GetTemporalShadowStaticRepairStatistics(): Vector4;
    /**
     * Return far-cascade hard-update causes for this renderer frame: invalid state, projection coverage misses,
     * camera translation that may cross caster distance limits, and light direction changes.
     */
    GetTemporalShadowHardReasonStatistics(): Vector4;
    /**
     * Enable independent full-resolution temporal PCF visibility for each eligible shading View. Defaults to false.
     * Requires deferred depth, normals and object velocity; unsupported paths keep sampling the atlas directly.
     */
    SetTemporalShadowFilter(enable: boolean): void;
    /** Return whether the independent deferred visibility filter is requested. */
    GetTemporalShadowFilter(): boolean;
    /**
     * Set the total screen-history budget shared by all Views in 0..268435456 bytes. Defaults to 67108864 bytes.
     * Over-budget Views fall back without lowering resolution or consuming the depth-atlas budget.
     */
    SetTemporalShadowHistoryBytes(bytes: number): void;
    /** Return the total full-resolution screen-history byte budget shared by all Views. */
    GetTemporalShadowHistoryBytes(): number;
    /** Return total allocated bytes, successful resolves, resets and fallbacks across all Views this renderer frame. */
    GetTemporalShadowFilterStatistics(): Vector4;
    /** Set Renderer maximum shadow maps. */
    SetMaxShadowMaps(shadowMaps: number): void;
    /** Set Renderer dynamic instancing. */
    SetDynamicInstancing(enable: boolean): void;
    /** Set Renderer number of extra instancing buffer elements. */
    SetNumExtraInstancingBufferElements(elements: number): void;
    /** Set Renderer minimum instances. */
    SetMinInstances(instances: number): void;
    /** Set Renderer maximum sorted instances. */
    SetMaxSortedInstances(instances: number): void;
    /** Set Renderer maximum occluder triangles. */
    SetMaxOccluderTriangles(triangles: number): void;
    /** Set Renderer occlusion buffer size. */
    SetOcclusionBufferSize(size: number): void;
    /** Set Renderer occluder size threshold. */
    SetOccluderSizeThreshold(screenSize: number): void;
    /** Set Renderer threaded occlusion. */
    SetThreadedOcclusion(enable: boolean): void;
    /** Set Renderer mobile shadow bias mul. */
    SetMobileShadowBiasMul(mul: number): void;
    /** Set Renderer mobile shadow bias add. */
    SetMobileShadowBiasAdd(add: number): void;
    /** Set Renderer mobile normal offset mul. */
    SetMobileNormalOffsetMul(mul: number): void;
    /** Set Renderer volumetric fog froxel enabled. */
    SetVolumetricFogFroxelEnabled(enable: boolean): void;
    /** Set Renderer water medium half resolution. */
    SetWaterMediumHalfResolution(enable: boolean): void;
    /** Set Renderer volumetric fog conservative depth enabled. */
    SetVolumetricFogConservativeDepthEnabled(enable: boolean): void;
    /** Set Renderer volumetric fog debug mode. */
    SetVolumetricFogDebugMode(mode: number): void;
    /** Set Renderer volumetric fog grid pixel size. */
    SetVolumetricFogGridPixelSize(pixels: number): void;
    /** Set Renderer volumetric fog grid size Z. */
    SetVolumetricFogGridSizeZ(slices: number): void;
    /** Set Renderer volumetric fog quality. */
    SetVolumetricFogQuality(quality: number): void;
    /** Set Renderer volumetric fog history weight. */
    SetVolumetricFogHistoryWeight(weight: number): void;
    /** Set Renderer volumetric fog light soft fading. */
    SetVolumetricFogLightSoftFading(value: number): void;
    /** Reload Renderer shaders. */
    ReloadShaders(): void;
    /** Return Renderer number of viewports. */
    GetNumViewports(): number;
    /** 按索引读取渲染视口，首个视口的索引为 0。 */
    GetViewport(index: number): Viewport;
    /** Return Renderer viewport for scene. */
    GetViewportForScene(scene: Scene, index: number): Viewport;
    /** Return Renderer default render path. */
    GetDefaultRenderPath(): RenderPath;
    /** Return Renderer default technique. */
    GetDefaultTechnique(): Technique;
    /** Return Renderer HDR rendering. */
    GetHDRRendering(): boolean;
    /** Return Renderer specular lighting. */
    GetSpecularLighting(): boolean;
    /** Return Renderer draw shadows. */
    GetDrawShadows(): boolean;
    /** Return the requested clustered local shadow setting, before global and backend capability checks. */
    GetClusterLocalShadowsEnabled(): boolean;
    /** Return whether reuse of unchanged clustered local shadow maps is enabled. */
    GetClusterLocalShadowCacheEnabled(): boolean;
    /** Return the requested per-View clustered local shadow light limit, before atlas capacity checks. */
    GetClusterLocalShadowMaxLights(): number;
    /** Return the requested per-View clustered local shadow face limit, including cached faces. */
    GetClusterLocalShadowMaxFaces(): number;
    /** Return Renderer texture anisotropy. */
    GetTextureAnisotropy(): number;
    /** Return Renderer texture filter mode. */
    GetTextureFilterMode(): number;
    /** Return Renderer texture quality. */
    GetTextureQuality(): number;
    /** Return Renderer material quality. */
    GetMaterialQuality(): number;
    /** Return Renderer shadow map size. */
    GetShadowMapSize(): number;
    /** Return Renderer shadow quality. */
    GetShadowQuality(): number;
    /** Return Renderer shadow PCF samples. */
    GetShadowPCFSamples(): number;
    /** Return Renderer volumetric fog froxel enabled. */
    GetVolumetricFogFroxelEnabled(): boolean;
    /** Return Renderer water medium half resolution. */
    GetWaterMediumHalfResolution(): boolean;
    /** Return Renderer volumetric fog conservative depth enabled. */
    GetVolumetricFogConservativeDepthEnabled(): boolean;
    /** Return Renderer volumetric fog debug mode. */
    GetVolumetricFogDebugMode(): number;
    /** Return Renderer volumetric fog grid pixel size. */
    GetVolumetricFogGridPixelSize(): number;
    /** Return Renderer volumetric fog grid size Z. */
    GetVolumetricFogGridSizeZ(): number;
    /** Return Renderer volumetric fog quality. */
    GetVolumetricFogQuality(): number;
    /** Return Renderer volumetric fog history weight. */
    GetVolumetricFogHistoryWeight(): number;
    /** Return Renderer volumetric fog light soft fading. */
    GetVolumetricFogLightSoftFading(): number;
    /** Return Renderer shadow softness. */
    GetShadowSoftness(): number;
    /** Return Renderer VSM shadow parameters. */
    GetVSMShadowParameters(): Vector2;
    /** Return Renderer VSM multi sample. */
    GetVSMMultiSample(): number;
    /** Return Renderer reuse shadow maps. */
    GetReuseShadowMaps(): boolean;
    /** Return Renderer maximum shadow maps. */
    GetMaxShadowMaps(): number;
    /** Return Renderer dynamic instancing. */
    GetDynamicInstancing(): boolean;
    /** Return Renderer number of extra instancing buffer elements. */
    GetNumExtraInstancingBufferElements(): number;
    /** Return Renderer minimum instances. */
    GetMinInstances(): number;
    /** Return Renderer maximum sorted instances. */
    GetMaxSortedInstances(): number;
    /** Return Renderer maximum occluder triangles. */
    GetMaxOccluderTriangles(): number;
    /** Return Renderer occlusion buffer size. */
    GetOcclusionBufferSize(): number;
    /** Return Renderer occluder size threshold. */
    GetOccluderSizeThreshold(): number;
    /** Return Renderer threaded occlusion. */
    GetThreadedOcclusion(): boolean;
    /** Return Renderer mobile shadow bias mul. */
    GetMobileShadowBiasMul(): number;
    /** Return Renderer mobile shadow bias add. */
    GetMobileShadowBiasAdd(): number;
    /** Return Renderer mobile normal offset mul. */
    GetMobileNormalOffsetMul(): number;
    /** Return Renderer number of views. */
    GetNumViews(): number;
    /** Return Renderer number of primitives. */
    GetNumPrimitives(): number;
    /** Return Renderer number of batches. */
    GetNumBatches(): number;
    /** Return Renderer number of geometries. */
    GetNumGeometries(...options: [allViews?: boolean]): number;
    /** Return Renderer number of lights. */
    GetNumLights(...options: [allViews?: boolean]): number;
    /** Return Renderer number of shadow maps. */
    GetNumShadowMaps(...options: [allViews?: boolean]): number;
    /** Return Renderer number of occluders. */
    GetNumOccluders(...options: [allViews?: boolean]): number;
    /** Return Renderer default zone. */
    GetDefaultZone(): Zone;
    /** Return Renderer default material. */
    GetDefaultMaterial(): Material;
    /** Return Renderer default light ramp. */
    GetDefaultLightRamp(): Texture2D;
    /** Return Renderer default light spot. */
    GetDefaultLightSpot(): Texture2D;
    /** 将当前对象的调试几何图形提交给调试渲染器。 */
    DrawDebugGeometry(depthTest: boolean): void;
    /** Set Renderer default render path by XML file. */
    SetDefaultRenderPathByXMLFile(file: XMLFile): void;
}
/** 管理渲染视口、阴影和渲染质量。 */
export type Renderer = RendererInstance;
/** 全局渲染器，在此设置要绘制的视口。 */
export declare const renderer: Renderer;
/**
 * 把场景、相机和绘制区域关联到一个渲染视口。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ViewportInstance {
    private constructor();
    /** 所属场景。 */
    get scene(): Scene;
    /** 设置所属场景。 */
    set scene(value: Scene);
    /** The Viewport camera. */
    get camera(): Camera;
    /** Set the Viewport camera. */
    set camera(value: Camera);
    /** The Viewport cull camera. */
    get cullCamera(): Camera;
    /** Set the Viewport cull camera. */
    set cullCamera(value: Camera);
    /** The Viewport rect. */
    get rect(): IntRect;
    /** Set the Viewport rect. */
    set rect(value: IntRect);
    /** The Viewport render path. */
    get renderPath(): RenderPath;
    /** Set the Viewport render path. */
    set renderPath(value: RenderPath);
    /** 是否绘制调试信息。 */
    get drawDebug(): boolean;
    /** Enable or disable draw debug for Viewport. */
    set drawDebug(value: boolean);
    /** Set Viewport scene. */
    SetScene(scene: Scene): void;
    /** Set Viewport camera. */
    SetCamera(camera: Camera): void;
    /** Set Viewport cull camera. */
    SetCullCamera(camera: Camera): void;
    /** Set Viewport rect. */
    SetRect(rect: IntRect): void;
    /** Set Viewport render path. */
    SetRenderPath(path: RenderPath): void;
    /** Set Viewport draw debug. */
    SetDrawDebug(enable: boolean): void;
    /** Set Viewport view cluster enabled. */
    SetViewClusterEnabled(enable: boolean): void;
    /** Check whether Viewport is view cluster enabled. */
    IsViewClusterEnabled(): boolean;
    /** Discard the view and all temporal histories after an explicit camera cut. */
    ResetView(): void;
    /** 返回当前对象所属的场景。 */
    GetScene(): Scene;
    /** Return Viewport camera. */
    GetCamera(): Camera;
    /** 读取当前视口的水体状态快照，需在视口遇到已注册的水域后调用。 */
    GetWaterState(): WaterViewState;
    /** Return Viewport cull camera. */
    GetCullCamera(): Camera;
    /** Return Viewport rect. */
    GetRect(): IntRect;
    /** Return Viewport render path. */
    GetRenderPath(): RenderPath;
    /** Return Viewport draw debug. */
    GetDrawDebug(): boolean;
    /** 从归一化的屏幕坐标生成指向场景的世界空间射线。 */
    GetScreenRay(x: number, y: number): Ray;
    /** 将世界坐标中的点投影到屏幕。 */
    WorldToScreenPoint(worldPos: Vector3): IntVector2;
    /** 根据屏幕位置和深度计算世界坐标。 */
    ScreenToWorldPoint(x: number, y: number, depth: number): Vector3;
    /** 创建使用默认参数的 Viewport。 */
    static new(): Viewport;
    /** Set Viewport render path by XML file. */
    SetRenderPathByXMLFile(file: XMLFile): void;
    /**
     * Capture Viewport render target.
     * @param callback - Data-ready callback; image is valid only during callback and raises an error if used afterwards, None on failure
     */
    CaptureRenderTarget(targetName: string, callback: (this: void, success: boolean, image: ApiResources.ImageInstance) => void): void;
    /**
     * Capture Viewport render target CPU.
     * @param targetName - Named render target, captured after this view renders
     * @param callback - Original-format pixels, valid only during callback and raises an error if used afterwards; None on failure or format fallback
     */
    CaptureRenderTargetCPU(targetName: string, callback: (this: void, success: boolean, image: ApiResources.CPUTextureInstance) => void): void;
    /** Initialize from camera. */
    static fromCamera(scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport;
    /** Initialize from rect. */
    static fromRect(scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport;
}
/** 把场景、相机和绘制区域关联到一个渲染视口。 */
export type Viewport = ViewportInstance;
/** 创建使用默认参数的 Viewport。 */
export declare function Viewport(...args: []): Viewport;
/** 为给定场景和相机创建渲染视口。 */
export declare function Viewport(...args: [scene: Scene, camera: Camera]): Viewport;
/** 为给定场景和相机创建渲染视口。 */
export declare function Viewport(...args: [scene: Scene, camera: Camera, rect: IntRect]): Viewport;
/**
 * 可作为渲染目标的纹理表面。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RenderSurfaceInstance {
    private constructor();
    /** The RenderSurface parent texture. */
    get parentTexture(): Texture;
    /** 宽度。 */
    get width(): number;
    /** 高度。 */
    get height(): number;
    /** The RenderSurface usage. */
    get usage(): number;
    /** The RenderSurface number of viewports. */
    get numViewports(): number;
    /** Set the RenderSurface number of viewports. */
    set numViewports(value: number);
    /** The RenderSurface update mode. */
    get updateMode(): number;
    /** Set the RenderSurface update mode. */
    set updateMode(value: number);
    /** The RenderSurface linked render target. */
    get linkedRenderTarget(): RenderSurface;
    /** Set the RenderSurface linked render target. */
    set linkedRenderTarget(value: RenderSurface);
    /** The RenderSurface linked depth stencil. */
    get linkedDepthStencil(): RenderSurface;
    /** Set the RenderSurface linked depth stencil. */
    set linkedDepthStencil(value: RenderSurface);
    /** 是否需要重新解析渲染结果。 */
    get resolveDirty(): boolean;
    /** Set RenderSurface number of viewports. */
    SetNumViewports(num: number): void;
    /** 将视口绑定到指定的渲染槽。 */
    SetViewport(index: number, viewport: Viewport): void;
    /** Set RenderSurface update mode. */
    SetUpdateMode(mode: number): void;
    /** Set RenderSurface linked render target. */
    SetLinkedRenderTarget(renderTarget: RenderSurface): void;
    /** Set RenderSurface linked depth stencil. */
    SetLinkedDepthStencil(depthStencil: RenderSurface): void;
    /** Queue RenderSurface update. */
    QueueUpdate(): void;
    /** Release on RenderSurface. */
    Release(): void;
    /** Return RenderSurface parent texture. */
    GetParentTexture(): Texture;
    /** 返回水平方向的尺寸。 */
    GetWidth(): number;
    /** 返回垂直方向的尺寸。 */
    GetHeight(): number;
    /** Return RenderSurface usage. */
    GetUsage(): number;
    /** Return RenderSurface number of viewports. */
    GetNumViewports(): number;
    /** 按索引读取渲染视口，首个视口的索引为 0。 */
    GetViewport(index: number): Viewport;
    /** Return RenderSurface update mode. */
    GetUpdateMode(): number;
    /** Return RenderSurface linked render target. */
    GetLinkedRenderTarget(): RenderSurface;
    /** Return RenderSurface linked depth stencil. */
    GetLinkedDepthStencil(): RenderSurface;
    /** 判断是否需要重新解析渲染结果。 */
    IsResolveDirty(): boolean;
    /** 用 parentTexture 创建 RenderSurface。 */
    static new(...args: [parentTexture: Texture]): RenderSurface;
    /** 创建使用默认参数的 RenderSurface。 */
    static new(...args: []): RenderSurface;
}
/** 可作为渲染目标的纹理表面。 */
export type RenderSurface = RenderSurfaceInstance;
/** 用 parentTexture 创建 RenderSurface。 */
export declare function RenderSurface(...args: [parentTexture: Texture]): RenderSurface;
/** 创建使用默认参数的 RenderSurface。 */
export declare function RenderSurface(...args: []): RenderSurface;
/**
 * Procedural geometry，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ProceduralGeometryInstance {
    private constructor();
    /** Set ProceduralGeometry convert handedness. */
    SetConvertHandedness(enable: boolean): void;
    /** Set ProceduralGeometry dynamic. */
    SetDynamic(enable: boolean): void;
    /** Set ProceduralGeometry shadowed. */
    SetShadowed(enable: boolean): void;
    /** Set ProceduralGeometry generate tangents. */
    SetGenerateTangents(enable: boolean): void;
    /**
     * Transform by an affine matrix in the geometry's own coordinates (engine axes). Normals stay perpendicular to
     * the surface, and a mirroring matrix (negative determinant) also reverses winding so faces keep facing outward.
     */
    ApplyMatrix4(matrix: Matrix3x4): ProceduralGeometry;
    /** Rotate in the geometry's own coordinates (engine axes). */
    ApplyQuaternion(rotation: Quaternion): ProceduralGeometry;
    /** Translate in the geometry's own coordinates (engine axes). */
    Translate(x: number, y: number, z: number): ProceduralGeometry;
    /** Scale per axis in the geometry's own coordinates (engine axes). */
    Scale(x: number, y: number, z: number): ProceduralGeometry;
    /**
     * Recompute smooth normals from the triangles. By default only vertices shared through the index buffer are
     * smoothed, so a box keeps its hard edges. With weldPositions, all vertices at the same position share one
     * normal: seams close, but hard edges such as box corners get rounded too (ToCreasedNormals() keeps them).
     */
    ComputeVertexNormals(...options: [weldPositions?: boolean]): ProceduralGeometry;
    /**
     * Scale the UVs so one UV unit spans `meters` on the surface (default 1), for textures that tile by real size.
     * Each UV island scales u and v separately by its average length per UV unit: box faces, cylinder sides and
     * caps, lathe and tube surfaces get UVs in metres; spheres and cones, whose scale varies, get the average. UV
     * seams and hard edges keep their islands apart. Uses the current positions, so call it after scaling.
     * Tangents are refreshed. `meters` must be greater than 0.
     */
    ScaleUVToMeters(...options: [meters?: number]): ProceduralGeometry;
    /** Return a deep copy. */
    Clone(): ProceduralGeometry;
    /** Replace every vertex color. */
    SetVertexColor(color: Color): ProceduralGeometry;
    /** Multiply every vertex color by color (missing colors start as white), on top of earlier color operations. */
    MultiplyVertexColor(color: Color): ProceduralGeometry;
    /**
     * Bind every vertex rigidly to skeleton bone boneIndex (0-based, at most 255) with full weight, replacing an
     * earlier binding. Only ToModel(skeleton) uses the binding. MergeGeometries() keeps it and binds the inputs that
     * have none to bone 0.
     */
    SetBone(boneIndex: number): ProceduralGeometry;
    /** Fill custom geometry on ProceduralGeometry using geometry. */
    FillCustomGeometry(geometry: CustomGeometry): boolean;
    /** Return ProceduralGeometry vertex count. */
    GetVertexCount(): number;
    /** Return ProceduralGeometry index count. */
    GetIndexCount(): number;
    /** Return ProceduralGeometry group count. */
    GetGroupCount(): number;
    /** Bounding box in engine space (matches the Model produced by ToModel()). */
    GetBoundingBox(): BoundingBox;
    /** Whether the data has been baked into engine space by an edit or merge. */
    IsBaked(): boolean;
    /**
     * Map every UV to uv * scale + offset, component-wise: for example to place a 0..1 mapping inside a rectangle of
     * an atlas texture, or to repeat a texture. Tangents are refreshed; a negative scale component mirrors the
     * mapping. No-op without UVs. Every component must be a finite number.
     */
    TransformUV(...args: [scale: Vector2]): ProceduralGeometry;
    /**
     * Map every UV to uv * scale + offset, component-wise: for example to place a 0..1 mapping inside a rectangle of
     * an atlas texture, or to repeat a texture. Tangents are refreshed; a negative scale component mirrors the
     * mapping. No-op without UVs. Every component must be a finite number.
     */
    TransformUV(...args: [scale: Vector2, offset: Vector2]): ProceduralGeometry;
    /**
     * Build a Model. With a skeleton the model is skinned for an AnimatedModel: it carries the bone bindings (see
     * SetBone(); unbound vertices use bone 0) and a copy of the skeleton whose bones get bounding boxes around their
     * vertices, which AnimatedModel culls with. Returns Lua nil, logging an error, when the skeleton is empty or has
     * more than 256 bones, or a bound bone index is out of its range.
     * 封装要求返回有效对象，原生返回空值时会触发 SDK 返回值检查。
     */
    ToModel(...args: []): Model;
    /**
     * Build a Model. With a skeleton the model is skinned for an AnimatedModel: it carries the bone bindings (see
     * SetBone(); unbound vertices use bone 0) and a copy of the skeleton whose bones get bounding boxes around their
     * vertices, which AnimatedModel culls with. Returns Lua nil, logging an error, when the skeleton is empty or has
     * more than 256 bones, or a bound bone index is out of its range.
     * 封装要求返回有效对象，原生返回空值时会触发 SDK 返回值检查。
     */
    ToModel(...args: [skeleton: Skeleton]): Model;
    /**
     * Multiply vertex RGB by base + range * noise, with noise in [0, 1) sampled at the current vertex positions.
     * Fields (default): scale (1) noise frequency, a number or a per-axis Vector3 (a zero component ignores that
     * axis: Vector3(4, 0, 4) varies only across X and Z); base (0.8) factor where the noise is 0; range (0.2) added
     * where the noise is 1; seed (0) integer in [0, 4294967295], the same seed always gives the same pattern.
     */
    ApplyNoiseColor(options?: NoiseColorOptions): ProceduralGeometry;
    /**
     * Multiply vertex colors by a linear blend from colorFrom to colorTo along axis, at the current vertex positions.
     * Fields (default): axis (Vector3.UP, normalized); from (0) and to (1) are positions along the axis, that is
     * dot(position, axis): at or below from the factor is colorFrom, at or above to it is colorTo; colorFrom and
     * colorTo (both Color.WHITE, so pass at least one of them or nothing changes).
     */
    ApplyGradientColor(options?: GradientColorOptions): ProceduralGeometry;
    /**
     * Multiply vertex RGB by a grime pattern computed from the current vertex positions and normals: call it on the
     * assembled prop in its own coordinates, with the ground at y = 0. Fields (default): strength (1) 0 = no effect,
     * 1 = full effect; seed (0) integer pattern seed; largeScale (1.9) and largeAmount (0.18) frequency and darkening
     * of the large blotches; smallScale (9) and smallAmount (0.08) the same for fine speckles; upFacingAmount (0.24)
     * extra darkening that grows from up-facing to down-facing faces; groundHeight (0.2) height of the dirt band above
     * y = 0 (<= 0 disables it); groundDarken (0.42) darkening at y = 0; groundTint (Color(1, 0.95, 0.88)) color
     * multiplier reached at y = 0, which warms the band.
     */
    ApplyGrime(options?: GrimeOptions): ProceduralGeometry;
    /**
     * Move every vertex through fn(x, y, z), which returns the new position as x, y, z or as a Vector3. Positions are
     * in the geometry's own coordinates (engine axes). One Lua call per vertex: keep it to parts with a few hundred
     * vertices, and do not edit or delete this geometry inside fn. Tangents and the bounding box are refreshed
     * afterwards; normals are not, so call ComputeVertexNormals() when the shape changes noticeably.
     */
    Deform(transform: (this: void, x: number, y: number, z: number) => Vector3): ProceduralGeometry;
}
/** 以 ProceduralGeometryInstance 访问 ProceduralGeometry 的属性和实例方法。 */
export type ProceduralGeometry = ProceduralGeometryInstance;
/**
 * Compute buffer，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ComputeBufferInstance {
    private constructor();
    /** Allocate zero-initialized storage with 1..2^24 elements; failure preserves previous storage. */
    SetSize(elementType: string, count: number): boolean;
    /** Release storage and invalidate queued bindings. */
    Release(): void;
    /** Return the element spelling used by shader buffer declarations. */
    GetElementType(): string;
    /** Return the allocated element count. */
    GetCount(): number;
    /** Return the element size in bytes. */
    GetStride(): number;
    /**
     * Queue an asynchronous snapshot at this point in the compute queue.
     * Lua retains the returned request after completion, rejection or cancellation.
     */
    RequestReadback(): ComputeReadback;
    /** Return the most recent allocation error; readback requests carry their own diagnostics. */
    GetLastError(): string;
    /** 创建使用默认参数的 ComputeBuffer。 */
    static new(): ComputeBuffer;
    /** Allocate storage initialized with exactly count * stride bytes. */
    SetSizeByVectorBuffer(elementType: string, count: number, data: VectorBuffer): boolean;
}
/** 以 ComputeBufferInstance 访问 ComputeBuffer 的属性和实例方法。 */
export type ComputeBuffer = ComputeBufferInstance;
/** 创建使用默认参数的 ComputeBuffer。 */
export declare function ComputeBuffer(): ComputeBuffer;
/**
 * Compute dispatch，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ComputeDispatchInstance {
    private constructor();
    /** Load and prepare a compute .shader for the active device; failure preserves previous state. */
    SetShader(resourceName: string): boolean;
    /** Bind a single-sample Texture2D sampler input. */
    SetTexture(name: string, texture: Texture): boolean;
    /** Bind a linear storage image with matching format, mip and compute-write capability. */
    SetImage(name: string, texture: Texture, ...options: [mip?: number]): boolean;
    /** Bind independently created storage with matching element type. */
    SetBuffer(name: string, buffer: ComputeBuffer): boolean;
    /**
     * Create and bind a writable single-mip texture using the declared image format.
     * Lua retains the texture after unbinding or resetting the shader; failure returns Lua nil.
     * 封装要求返回有效对象，原生返回空值时会触发 SDK 返回值检查。
     */
    CreateImage2D(name: string, width: number, height: number): Texture2D;
    /**
     * Create and bind zero-initialized storage using the declared element type.
     * Lua retains the buffer after unbinding or resetting the shader; failure returns Lua nil.
     * 封装要求返回有效对象，原生返回空值时会触发 SDK 返回值检查。
     */
    CreateBuffer(name: string, count: number): ComputeBuffer;
    /** Return the declared local workgroup dimensions, or zero before successful preparation. */
    GetWorkgroupSize(): IntVector3;
    /** Queue logical threads; padded invocations are masked. Axes must be nonnegative integers. */
    DispatchThreads(x: number, ...options: [y?: number, z?: number]): boolean;
    /** Queue complete workgroups; the shader must guard its own data bounds. */
    DispatchGroups(x: number, ...options: [y?: number, z?: number]): boolean;
    /** Return the most recent preparation, binding or submission error. */
    GetLastError(): string;
    /** 创建使用默认参数的 ComputeDispatch。 */
    static new(): ComputeDispatch;
    /** Bind a compute resource, resetting parameters and bindings after successful preparation. */
    SetShaderBySurfaceShader(shader: SurfaceShader): boolean;
    /**
     * Create and bind storage initialized with exactly count * stride bytes.
     * Lua retains the buffer after unbinding or resetting the shader; failure returns Lua nil.
     * 封装要求返回有效对象，原生返回空值时会触发 SDK 返回值检查。
     */
    CreateBufferByVectorBuffer(name: string, count: number, data: VectorBuffer): ComputeBuffer;
    /** Set a uniform by source name; dense Lua tables represent vectors, matrices or uniform arrays. */
    SetShaderParameter(name: string, value: ComputeShaderValue): boolean;
}
/** 以 ComputeDispatchInstance 访问 ComputeDispatch 的属性和实例方法。 */
export type ComputeDispatch = ComputeDispatchInstance;
/** 创建使用默认参数的 ComputeDispatch。 */
export declare function ComputeDispatch(): ComputeDispatch;
/**
 * Compute readback，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ComputeReadbackInstance {
    private constructor();
    /** Return whether data or an error is available without waiting for the GPU. */
    IsReady(): boolean;
    /** Return whether the request failed or was cancelled. */
    HasError(): boolean;
    /** Return the failure diagnostic, or an empty string. */
    GetError(): string;
    /** Return a copy of the completed snapshot, or an empty buffer before success. */
    GetData(): VectorBuffer;
}
/** 以 ComputeReadbackInstance 访问 ComputeReadback 的属性和实例方法。 */
export type ComputeReadback = ComputeReadbackInstance;
/**
 * Environment bake cache rendering interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class EnvironmentBakeCacheInstance {
    private constructor();
    /** Whether gpu bake is enabled for EnvironmentBakeCache. */
    get gpuBakeEnabled(): boolean;
    /** Enable or disable GPU baking (on by default). When off, baking always runs on the CPU; when on but unsupported by the hardware, it falls back to the CPU. */
    SetGPUBakeEnabled(enabled: boolean): void;
    /** Return EnvironmentBakeCache GPU bake enabled. */
    GetGPUBakeEnabled(): boolean;
    /** Clear the cache; the next SetSourceTexture bakes again. */
    ClearCache(): void;
    /** 源纹理内容改变后使其缓存失效，以便下次重新处理。 */
    InvalidateSource(sourceTexture: Texture): void;
    /**
     * Request an IBL + SH bake of the source texture (panorama Texture2D or TextureCube); the result is stored in the cache.
     * Returns whether the result is ready (cache hit).
     */
    RequestBake(sourceTexture: Texture): boolean;
}
/** 以 EnvironmentBakeCacheInstance 访问 EnvironmentBakeCache 的属性和实例方法。 */
export type EnvironmentBakeCache = EnvironmentBakeCacheInstance;
/** 管理烘焙生成的环境光照资源缓存。 */
export declare const environmentBakeCache: EnvironmentBakeCache;
/**
 * Spine instance，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SpineInstanceInstance {
    private constructor();
    /** 从指定数据源加载对象内容。 */
    Load(skeletonPath: string): boolean;
    /** Unload on SpineInstance. */
    Unload(): void;
    /** 按给定的时间间隔推进一次更新。 */
    Update(dt: number): void;
    /** Update SpineInstance world transform. */
    UpdateWorldTransform(): void;
    /** Set SpineInstance animation. */
    SetAnimation(trackIndex: number, name: string, loop: boolean): boolean;
    /** Add SpineInstance animation. */
    AddAnimation(trackIndex: number, name: string, loop: boolean, delay: number): boolean;
    /** Set SpineInstance empty animation. */
    SetEmptyAnimation(trackIndex: number, mixDuration: number): void;
    /** Add SpineInstance empty animation. */
    AddEmptyAnimation(trackIndex: number, mixDuration: number, delay: number): void;
    /** Clear SpineInstance track. */
    ClearTrack(trackIndex: number): void;
    /** Clear SpineInstance tracks. */
    ClearTracks(): void;
    /** Set SpineInstance default mix. */
    SetDefaultMix(duration: number): void;
    /** Set SpineInstance speed. */
    SetSpeed(speed: number): void;
    /** Return SpineInstance speed. */
    GetSpeed(): number;
    /** Set SpineInstance time scale. */
    SetTimeScale(timeScale: number): void;
    /** Return SpineInstance time scale. */
    GetTimeScale(): number;
    /** Set SpineInstance flip X. */
    SetFlipX(flip: boolean): void;
    /** Set SpineInstance flip Y. */
    SetFlipY(flip: boolean): void;
    /** Set SpineInstance skin. */
    SetSkin(skinName: string): void;
    /** Set SpineInstance to setup pose. */
    SetToSetupPose(): void;
    /** Set SpineInstance bones to setup pose. */
    SetBonesToSetupPose(): void;
    /** Set SpineInstance slots to setup pose. */
    SetSlotsToSetupPose(): void;
    /** 设置当前对象的位置。 */
    SetPosition(x: number, y: number): void;
    /** 设置当前对象的缩放系数。 */
    SetScale(scaleX: number, scaleY: number): void;
    /** Find SpineInstance bone. */
    FindBone(name: string): SpineBone;
    /** Find SpineInstance slot. */
    FindSlot(name: string): SpineSlot;
    /**
     * instance:SetColor(r, g, b, a) — values 0.0-1.0
     * @param options - a — Alpha; defaults to 1 (fully opaque)
     */
    SetColor(r: number, g: number, b: number, ...options: [a?: number]): void;
    /** local r, g, b, a = instance:GetColor() */
    GetColor(): void;
    /** Return SpineInstance data width. */
    GetDataWidth(): number;
    /** Return SpineInstance data height. */
    GetDataHeight(): number;
    /** Return SpineInstance data X. */
    GetDataX(): number;
    /** Return SpineInstance data Y. */
    GetDataY(): number;
    /** Check whether SpineInstance is loaded. */
    IsLoaded(): boolean;
    /** Check whether SpineInstance is animation complete. */
    IsAnimationComplete(trackIndex: number): boolean;
    /** Return SpineInstance track time. */
    GetTrackTime(trackIndex: number): number;
    /** Return SpineInstance animation duration. */
    GetAnimationDuration(trackIndex: number): number;
    /** Return SpineInstance track alpha. */
    GetTrackAlpha(trackIndex: number): number;
    /** Set SpineInstance track alpha. */
    SetTrackAlpha(trackIndex: number, alpha: number): void;
    /** Set SpineInstance premultiplied alpha. */
    SetPremultipliedAlpha(pma: boolean): void;
    /** Check whether SpineInstance is premultiplied alpha. */
    IsPremultipliedAlpha(): boolean;
    /** Return SpineInstance animation names. */
    GetAnimationNames(): ReadonlyArray<string>;
    /** Return SpineInstance skin names. */
    GetSkinNames(): ReadonlyArray<string>;
    /** Return SpineInstance bone names. */
    GetBoneNames(): ReadonlyArray<string>;
    /** Return SpineInstance slot names. */
    GetSlotNames(): ReadonlyArray<string>;
    /** Set SpineInstance attachment. */
    SetAttachment(slotName: string, attachmentName: string): void;
    /** Set SpineInstance mix. */
    SetMix(fromAnim: string, toAnim: string, duration: number): void;
}
/** 以 SpineInstanceInstance 访问 SpineInstance 的属性和实例方法。 */
export type SpineInstance = SpineInstanceInstance;
/**
 * Spine bone，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SpineBoneInstance {
    private constructor();
    /** Check whether SpineBone is valid. */
    IsValid(): boolean;
    /** 返回当前对象的名称。 */
    GetName(): string;
    /** Return SpineBone X. */
    GetX(): number;
    /** Return SpineBone Y. */
    GetY(): number;
    /** Set SpineBone X. */
    SetX(x: number): void;
    /** Set SpineBone Y. */
    SetY(y: number): void;
    /** 返回当前对象的旋转。 */
    GetRotation(): number;
    /** 设置当前对象的旋转。 */
    SetRotation(degrees: number): void;
    /** Return SpineBone scale X. */
    GetScaleX(): number;
    /** Return SpineBone scale Y. */
    GetScaleY(): number;
    /** Set SpineBone scale X. */
    SetScaleX(sx: number): void;
    /** Set SpineBone scale Y. */
    SetScaleY(sy: number): void;
    /** Return SpineBone world X. */
    GetWorldX(): number;
    /** Return SpineBone world Y. */
    GetWorldY(): number;
    /** Return SpineBone world rotation. */
    GetWorldRotation(): number;
    /** Return SpineBone world scale X. */
    GetWorldScaleX(): number;
    /** Return SpineBone world scale Y. */
    GetWorldScaleY(): number;
    /** Set SpineBone applied valid. */
    SetAppliedValid(valid: boolean): void;
    /** 判断是否处于活动状态。 */
    IsActive(): boolean;
    /** 返回当前对象的直接父级。 */
    GetParent(): SpineBone;
    /** local lx, ly = bone:WorldToLocal(worldX, worldY) */
    WorldToLocal(worldX: number, worldY: number): void;
    /** local wx, wy = bone:LocalToWorld(localX, localY) */
    LocalToWorld(localX: number, localY: number): void;
}
/** 以 SpineBoneInstance 访问 SpineBone 的属性和实例方法。 */
export type SpineBone = SpineBoneInstance;
/**
 * Spine slot，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SpineSlotInstance {
    private constructor();
    /** Check whether SpineSlot is valid. */
    IsValid(): boolean;
    /** 返回当前对象的名称。 */
    GetName(): string;
    /** Return SpineSlot bone. */
    GetBone(): SpineBone;
    /** Check for dark color on SpineSlot. */
    HasDarkColor(): boolean;
    /** local r, g, b, a = slot:GetColor() */
    GetColor(): void;
    /** slot:SetColor(r, g, b, a) — values 0.0-1.0 */
    SetColor(r: number, g: number, b: number, a: number): void;
    /** local r, g, b = slot:GetDarkColor() */
    GetDarkColor(): void;
    /** slot:SetDarkColor(r, g, b) — values 0.0-1.0 */
    SetDarkColor(r: number, g: number, b: number): void;
    /** Set SpineSlot to setup pose. */
    SetToSetupPose(): void;
}
/** 以 SpineSlotInstance 访问 SpineSlot 的属性和实例方法。 */
export type SpineSlot = SpineSlotInstance;
/**
 * Video player，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VideoPlayerInstance {
    private constructor();
    /** 是否正在异步加载。 */
    get asyncLoading(): boolean;
    /** The VideoPlayer volume. */
    get volume(): number;
    /** Set the VideoPlayer volume. */
    set volume(value: number);
    /** The VideoPlayer playback rate. */
    get playbackRate(): number;
    /** Set the VideoPlayer playback rate. */
    set playbackRate(value: number);
    /** 是否已静音。 */
    get muted(): boolean;
    /** Enable or disable muted for VideoPlayer. */
    set muted(value: boolean);
    /** 是否循环播放。 */
    get looping(): boolean;
    /** The VideoPlayer current time. */
    get currentTime(): number;
    /** 持续时间。 */
    get duration(): number;
    /** The VideoPlayer state. */
    get state(): number;
    /** 是否正在播放。 */
    get playing(): boolean;
    /** 是否已就绪。 */
    get ready(): boolean;
    /** The VideoPlayer texture. */
    get texture(): VideoTexture;
    /** The VideoPlayer video width. */
    get videoWidth(): number;
    /** The VideoPlayer video height. */
    get videoHeight(): number;
    /**
     * Load on VideoPlayer using source, width, height.
     * @param source - Video source: virtual path (e.g. "videos/intro.mp4"), uuid reference (e.g. "uuid://..."), or https URL
     */
    Load(source: string, ...options: [width?: number, height?: number]): boolean;
    /** Play on VideoPlayer. */
    Play(): void;
    /** Pause on VideoPlayer. */
    Pause(): void;
    /** Stop on VideoPlayer. */
    Stop(): void;
    /** 把读写或播放位置移动到指定位置。 */
    Seek(time: number): void;
    /** Set VideoPlayer volume. */
    SetVolume(volume: number): void;
    /** Set VideoPlayer muted. */
    SetMuted(muted: boolean): void;
    /** Set VideoPlayer loop. */
    SetLoop(loop: boolean): void;
    /**
     * Set VideoPlayer playback rate.
     * @param rate - Playback rate (0.25 to 4.0, default 1.0)
     */
    SetPlaybackRate(rate: number): void;
    /** Return VideoPlayer volume. */
    GetVolume(): number;
    /** 判断是否已静音。 */
    IsMuted(): boolean;
    /** 判断是否循环播放。 */
    IsLooping(): boolean;
    /** Return VideoPlayer playback rate. */
    GetPlaybackRate(): number;
    /** Return VideoPlayer current time. */
    GetCurrentTime(): number;
    /** Return VideoPlayer duration. */
    GetDuration(): number;
    /** Return VideoPlayer state. */
    GetState(): number;
    /** 判断是否正在播放。 */
    IsPlaying(): boolean;
    /** 判断是否已就绪。 */
    IsReady(): boolean;
    /** 读取绑定的纹理资源。 */
    GetTexture(): VideoTexture;
    /** Return VideoPlayer video width. */
    GetVideoWidth(): number;
    /** Return VideoPlayer video height. */
    GetVideoHeight(): number;
    /** Update on VideoPlayer. */
    Update(): void;
    /** 判断是否正在异步加载。 */
    IsAsyncLoading(): boolean;
    /** 创建使用默认参数的 VideoPlayer。 */
    static new(): VideoPlayer;
    /**
     * Asynchronously load video from URL/path (non-blocking).
     * Loading happens on background thread (native) or natively async (WASM).
     * @param source - Video URL or path
     * @param options - width — Texture width (default 1920)；height — Texture height (default 1080)；callback — Completion callback with VideoLoadResult error code (0=success)
     * @returns true if async load was successfully started
     */
    AsyncLoad(source: string, ...options: [width?: number, height?: number, callback?: (this: void, result: number) => void]): boolean;
}
/** 以 VideoPlayerInstance 访问 VideoPlayer 的属性和实例方法。 */
export type VideoPlayer = VideoPlayerInstance;
/** 创建使用默认参数的 VideoPlayer。 */
export declare function VideoPlayer(): VideoPlayer;
/** Return environment bake cache. */
export declare function GetEnvironmentBakeCache(): EnvironmentBakeCache;
/** Plane geometry using width, height, widthSegments, heightSegments. */
export declare function PlaneGeometry(...options: [width?: number, height?: number, widthSegments?: number, heightSegments?: number]): ProceduralGeometry;
/** Box geometry using width, height, depth, widthSegments, heightSegments, depthSegments. */
export declare function BoxGeometry(...options: [
    width?: number,
    height?: number,
    depth?: number,
    widthSegments?: number,
    heightSegments?: number,
    depthSegments?: number
]): ProceduralGeometry;
/** Sphere geometry using radius, widthSegments, heightSegments, phiStart, phiLength, thetaStart, thetaLength. */
export declare function SphereGeometry(...options: [
    radius?: number,
    widthSegments?: number,
    heightSegments?: number,
    phiStart?: number,
    phiLength?: number,
    thetaStart?: number,
    thetaLength?: number
]): ProceduralGeometry;
/** Cylinder geometry using radiusTop, radiusBottom, height, radialSegments, heightSegments, openEnded, thetaStart, thetaLength. */
export declare function CylinderGeometry(...options: [
    radiusTop?: number,
    radiusBottom?: number,
    height?: number,
    radialSegments?: number,
    heightSegments?: number,
    openEnded?: boolean,
    thetaStart?: number,
    thetaLength?: number
]): ProceduralGeometry;
/** Cone geometry using radius, height, radialSegments, heightSegments, openEnded, thetaStart, thetaLength. */
export declare function ConeGeometry(...options: [
    radius?: number,
    height?: number,
    radialSegments?: number,
    heightSegments?: number,
    openEnded?: boolean,
    thetaStart?: number,
    thetaLength?: number
]): ProceduralGeometry;
/** Circle geometry using radius, segments, thetaStart, thetaLength. */
export declare function CircleGeometry(...options: [radius?: number, segments?: number, thetaStart?: number, thetaLength?: number]): ProceduralGeometry;
/** Ring geometry using innerRadius, outerRadius, thetaSegments, phiSegments, thetaStart, thetaLength. */
export declare function RingGeometry(...options: [
    innerRadius?: number,
    outerRadius?: number,
    thetaSegments?: number,
    phiSegments?: number,
    thetaStart?: number,
    thetaLength?: number
]): ProceduralGeometry;
/** Torus geometry using radius, tube, radialSegments, tubularSegments, arc. */
export declare function TorusGeometry(...options: [
    radius?: number,
    tube?: number,
    radialSegments?: number,
    tubularSegments?: number,
    arc?: number
]): ProceduralGeometry;
/** Tetrahedron geometry using radius, detail. */
export declare function TetrahedronGeometry(...options: [radius?: number, detail?: number]): ProceduralGeometry;
/** Octahedron geometry using radius, detail. */
export declare function OctahedronGeometry(...options: [radius?: number, detail?: number]): ProceduralGeometry;
/** Icosahedron geometry using radius, detail. */
export declare function IcosahedronGeometry(...options: [radius?: number, detail?: number]): ProceduralGeometry;
/** Dodecahedron geometry using radius, detail. */
export declare function DodecahedronGeometry(...options: [radius?: number, detail?: number]): ProceduralGeometry;
/** Polyhedron geometry using vertices, indices, radius, detail. */
export declare function PolyhedronGeometry(vertices: ReadonlyArray<number>, indices: ReadonlyArray<number>, ...options: [radius?: number, detail?: number]): ProceduralGeometry;
/** Wireframe geometry using geometry. */
export declare function WireframeGeometry(geometry: ProceduralGeometry): ProceduralGeometry;
/** Edges geometry using geometry, thresholdAngle. */
export declare function EdgesGeometry(geometry: ProceduralGeometry, ...options: [thresholdAngle?: number]): ProceduralGeometry;
/** Box line geometry using width, height, depth, widthSegments, heightSegments, depthSegments. */
export declare function BoxLineGeometry(...options: [
    width?: number,
    height?: number,
    depth?: number,
    widthSegments?: number,
    heightSegments?: number,
    depthSegments?: number
]): ProceduralGeometry;
/** Torus knot geometry using radius, tube, tubularSegments, radialSegments, p, q. */
export declare function TorusKnotGeometry(...options: [
    radius?: number,
    tube?: number,
    tubularSegments?: number,
    radialSegments?: number,
    p?: number,
    q?: number
]): ProceduralGeometry;
/** Lathe geometry using points, segments, phiStart, phiLength. */
export declare function LatheGeometry(points: ReadonlyArray<Vector2>, ...options: [segments?: number, phiStart?: number, phiLength?: number]): ProceduralGeometry;
/** Tube geometry using points, tubularSegments, radius, radialSegments, closed. */
export declare function TubeGeometry(points: ReadonlyArray<Vector3>, ...options: [tubularSegments?: number, radius?: number, radialSegments?: number, closed?: boolean]): ProceduralGeometry;
/** Capsule geometry using radius, height, capSegments, radialSegments, heightSegments. */
export declare function CapsuleGeometry(...options: [
    radius?: number,
    height?: number,
    capSegments?: number,
    radialSegments?: number,
    heightSegments?: number
]): ProceduralGeometry;
/** Rounded box geometry using width, height, depth, segments, radius. */
export declare function RoundedBoxGeometry(...options: [width?: number, height?: number, depth?: number, segments?: number, radius?: number]): ProceduralGeometry;
/** Convex geometry using points. */
export declare function ConvexGeometry(points: ReadonlyArray<Vector3>): ProceduralGeometry;
/** Shape geometry using contour. */
export declare function ShapeGeometry(contour: ReadonlyArray<Vector2>): ProceduralGeometry;
/** Extrude geometry using contour, depth. */
export declare function ExtrudeGeometry(contour: ReadonlyArray<Vector2>, ...options: [depth?: number]): ProceduralGeometry;
/** Decal geometry using mesh, position, orientation, size. */
export declare function DecalGeometry(mesh: ProceduralGeometry, position: Vector3, orientation: Quaternion, size: Vector3): ProceduralGeometry;
/** Teapot geometry using size, segments, bottom, lid, body, fitLid, blinn. */
export declare function TeapotGeometry(...options: [
    size?: number,
    segments?: number,
    bottom?: boolean,
    lid?: boolean,
    body?: boolean,
    fitLid?: boolean,
    blinn?: boolean
]): ProceduralGeometry;
/**
 * Box with narrow flat chamfers on every edge and corner (chamfer defaults to 0.008 and is clamped to 90% of the
 * smallest half extent), which gives soft highlights along the edges. UVs are in length units (one UV unit per
 * meter), so a tiling texture keeps one density on every face; textures meant to cover a whole face once do not
 * fit. 96 vertices, 44 triangles.
 */
export declare function ChamferBoxGeometry(...options: [width?: number, height?: number, depth?: number, chamfer?: number]): ProceduralGeometry;
/**
 * Return a copy in which vertices whose position, normal, UV and color all match within tolerance (default 1e-4)
 * are merged (three.js mergeVertices). Vertices on hard edges differ in normal and stay separate.
 */
export declare function MergeVertices(geometry: ProceduralGeometry, ...options: [tolerance?: number]): ProceduralGeometry;
/**
 * Return a copy whose normals are smoothed across faces meeting at less than creaseAngle radians (default pi / 3)
 * and stay hard above it (three.js toCreasedNormals). The result is non-indexed: three vertices per triangle.
 */
export declare function ToCreasedNormals(geometry: ProceduralGeometry, ...options: [creaseAngle?: number]): ProceduralGeometry;
/** Return renderer. */
export declare function GetRenderer(): Renderer;
/** Parametric geometry using functionName, slices, stacks. */
export declare function ParametricGeometry(functionName: string, ...options: [slices?: number, stacks?: number]): ProceduralGeometry;
/**
 * Loft geometry using sections, closedSections.
 * @param sections - Array of cross-sections, each a Lua array of Vector3 (uniform length)
 */
export declare function LoftGeometry(sections: ReadonlyArray<ReadonlyArray<Vector3>>, ...options: [closedSections?: boolean]): ProceduralGeometry;
/**
 * Concatenate geometries into a new one (three.js mergeGeometries); the inputs are not modified. With useGroups,
 * entry i becomes material group i - 1, which is sub-geometry i - 1 of ToModel(). Unlike three.js, the inputs may
 * have different attributes: when any input has vertex colors the others get white ones, and missing UVs become
 * zero. Returns Option.None() (and logs an error) when triangle and line geometries are mixed.
 */
export declare function MergeGeometries(geometries: ReadonlyArray<ProceduralGeometry>, ...options: [useGroups?: boolean]): Option<ProceduralGeometry>;
/**
 * Noise color options rendering interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NoiseColorOptions {
    /** Set NoiseColorOptions scale. */
    setScale(value: number): this;
    /** Set NoiseColorOptions scale vector. */
    setScaleVector(value: ApiMath.Vector3Instance): this;
    /** Set NoiseColorOptions base. */
    setBase(value: number): this;
    /** Set NoiseColorOptions range. */
    setRange(value: number): this;
    /** Set NoiseColorOptions seed. */
    setSeed(value: number): this;
}
/**
 * Gradient color options rendering interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class GradientColorOptions {
    /** Set GradientColorOptions axis. */
    setAxis(value: ApiMath.Vector3Instance): this;
    /** Set GradientColorOptions from. */
    setFrom(value: number): this;
    /** Set GradientColorOptions to. */
    setTo(value: number): this;
    /** Set GradientColorOptions color from. */
    setColorFrom(value: ApiMath.ColorInstance): this;
    /** Set GradientColorOptions color to. */
    setColorTo(value: ApiMath.ColorInstance): this;
}
/**
 * Grime options rendering interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class GrimeOptions {
    /** Set GrimeOptions strength. */
    setStrength(value: number): this;
    /** Set GrimeOptions seed. */
    setSeed(value: number): this;
    /** Set GrimeOptions large scale. */
    setLargeScale(value: number): this;
    /** Set GrimeOptions large amount. */
    setLargeAmount(value: number): this;
    /** Set GrimeOptions small scale. */
    setSmallScale(value: number): this;
    /** Set GrimeOptions small amount. */
    setSmallAmount(value: number): this;
    /** Set GrimeOptions up facing amount. */
    setUpFacingAmount(value: number): this;
    /** Set GrimeOptions ground height. */
    setGroundHeight(value: number): this;
    /** Set GrimeOptions ground darken. */
    setGroundDarken(value: number): this;
    /** Set GrimeOptions ground tint. */
    setGroundTint(value: ApiMath.ColorInstance): this;
}
/**
 * Compute shader value rendering interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ComputeShaderValue {
    private constructor();
    /** 构造数值类型的值。 */
    static number(value: number): ComputeShaderValue;
    /** 用 boolean 值构造着色器参数。 */
    static boolean(value: boolean): ComputeShaderValue;
    /** 用 Vector2 值构造着色器参数。 */
    static Vector2(value: ApiMath.Vector2Instance): ComputeShaderValue;
    /** 用 Vector3 值构造着色器参数。 */
    static Vector3(value: ApiMath.Vector3Instance): ComputeShaderValue;
    /** 用 Vector4 值构造着色器参数。 */
    static Vector4(value: ApiMath.Vector4Instance): ComputeShaderValue;
    /** 用 Color 值构造着色器参数。 */
    static Color(value: ApiMath.ColorInstance): ComputeShaderValue;
    /** 用 IntVector2 值构造着色器参数。 */
    static IntVector2(value: ApiMath.IntVector2Instance): ComputeShaderValue;
    /** 用 IntVector3 值构造着色器参数。 */
    static IntVector3(value: ApiMath.IntVector3Instance): ComputeShaderValue;
    /** 用 Matrix3 值构造着色器参数。 */
    static Matrix3(value: ApiMath.Matrix3Instance): ComputeShaderValue;
    /** 用 Matrix4 值构造着色器参数。 */
    static Matrix4(value: ApiMath.Matrix4Instance): ComputeShaderValue;
    /** 用 VectorBuffer 值构造着色器参数。 */
    static VectorBuffer(value: ApiResources.VectorBufferInstance): ComputeShaderValue;
    /** 用 Variant 值构造着色器参数。 */
    static Variant(value: ApiResources.VariantInstance): ComputeShaderValue;
}
