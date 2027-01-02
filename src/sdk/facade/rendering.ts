import {
  RefCounted,
  EngineObject,
  Material,
  RenderPath,
  Technique,
  Texture2D,
  Texture,
  VectorBuffer,
  VideoTexture,
  WaterViewState,
  type XMLFile,
  Model,
  type Skeleton,
  type SurfaceShader,
  Image,
  CPUTexture,
  type Variant,
} from './resources.js'

import {
  BoundingBox,
  IntRect,
  IntVector2,
  IntVector3,
  Ray,
  Vector2,
  Vector3,
  Vector4,
  type Color,
  type Matrix3x4,
  type Quaternion,
  type Matrix3,
  type Matrix4,
} from './math.js'

import { Option } from 'static-oop-for-aot'
import * as Raw from 'maker/internal'
import { SdkReturn } from './checkSdkReturn.js'

import { Camera, Scene, Zone, type CustomGeometry } from './scene.js'

/**
 * 管理渲染视口、阴影和渲染质量。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Renderer {
  declare private readonly __Renderer: never
  /** @internal */
  public readonly native: Raw.Renderer
  private constructor(value: Raw.Renderer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Renderer): Renderer {
    return new Renderer(value)
  }
  /** The Renderer number of viewports. */
  public get numViewports(): number {
    return this.native.numViewports
  }
  /** Set the Renderer number of viewports. */
  public set numViewports(value: number) {
    this.native.numViewports = value
  }
  /** The Renderer default render path. */
  public get defaultRenderPath(): RenderPath {
    return RenderPath.wrap(this.native.defaultRenderPath)
  }
  /** Set the Renderer default render path. */
  public set defaultRenderPath(value: RenderPath) {
    this.native.defaultRenderPath = value.native
  }
  /** The Renderer default technique. */
  public get defaultTechnique(): Technique {
    return Technique.wrap(this.native.defaultTechnique)
  }
  /** Set the Renderer default technique. */
  public set defaultTechnique(value: Technique) {
    this.native.defaultTechnique = value.native
  }
  /** 是否启用了高动态范围渲染。 */
  public get hdrRendering(): boolean {
    return this.native.hdrRendering
  }
  /** 是否启用了镜面光照。 */
  public get specularLighting(): boolean {
    return this.native.specularLighting
  }
  /** Enable or disable specular lighting for Renderer. */
  public set specularLighting(value: boolean) {
    this.native.specularLighting = value
  }
  /** 是否绘制阴影。 */
  public get drawShadows(): boolean {
    return this.native.drawShadows
  }
  /** Enable or disable draw shadows for Renderer. */
  public set drawShadows(value: boolean) {
    this.native.drawShadows = value
  }
  /** The Renderer texture anisotropy. */
  public get textureAnisotropy(): number {
    return this.native.textureAnisotropy
  }
  /** Set the Renderer texture anisotropy. */
  public set textureAnisotropy(value: number) {
    this.native.textureAnisotropy = value
  }
  /** The Renderer texture filter mode. */
  public get textureFilterMode(): number {
    return this.native.textureFilterMode
  }
  /** Set the Renderer texture filter mode. */
  public set textureFilterMode(value: number) {
    this.native.textureFilterMode = value
  }
  /** The Renderer texture quality. */
  public get textureQuality(): number {
    return this.native.textureQuality
  }
  /** Set the Renderer texture quality. */
  public set textureQuality(value: number) {
    this.native.textureQuality = value
  }
  /** The Renderer material quality. */
  public get materialQuality(): number {
    return this.native.materialQuality
  }
  /** Set the Renderer material quality. */
  public set materialQuality(value: number) {
    this.native.materialQuality = value
  }
  /** The Renderer shadow map size. */
  public get shadowMapSize(): number {
    return this.native.shadowMapSize
  }
  /** Set the Renderer shadow map size. */
  public set shadowMapSize(value: number) {
    this.native.shadowMapSize = value
  }
  /** The Renderer shadow quality. */
  public get shadowQuality(): number {
    return this.native.shadowQuality
  }
  /** Set the Renderer shadow quality. */
  public set shadowQuality(value: number) {
    this.native.shadowQuality = value
  }
  /** The Renderer shadow PCF samples. */
  public get shadowPCFSamples(): number {
    return this.native.shadowPCFSamples
  }
  /** Set the Renderer shadow PCF samples. */
  public set shadowPCFSamples(value: number) {
    this.native.shadowPCFSamples = value
  }
  /** The Renderer shadow softness. */
  public get shadowSoftness(): number {
    return this.native.shadowSoftness
  }
  /** Set the Renderer shadow softness. */
  public set shadowSoftness(value: number) {
    this.native.shadowSoftness = value
  }
  /** The Renderer vsm multi sample. */
  public get vsmMultiSample(): number {
    return this.native.vsmMultiSample
  }
  /** 是否复用阴影贴图。 */
  public get reuseShadowMaps(): boolean {
    return this.native.reuseShadowMaps
  }
  /** Enable or disable reuse shadow maps for Renderer. */
  public set reuseShadowMaps(value: boolean) {
    this.native.reuseShadowMaps = value
  }
  /** 是否启用了时域阴影。 */
  public get temporalShadows(): boolean {
    return this.native.temporalShadows
  }
  /** Enable or disable temporal shadows for Renderer. */
  public set temporalShadows(value: boolean) {
    this.native.temporalShadows = value
  }
  /** The Renderer temporal shadow maximum atlases. */
  public get temporalShadowMaxAtlases(): number {
    return this.native.temporalShadowMaxAtlases
  }
  /** Set the Renderer temporal shadow maximum atlases. */
  public set temporalShadowMaxAtlases(value: number) {
    this.native.temporalShadowMaxAtlases = value
  }
  /** The Renderer temporal shadow maximum bytes. */
  public get temporalShadowMaxBytes(): number {
    return this.native.temporalShadowMaxBytes
  }
  /** Set the Renderer temporal shadow maximum bytes. */
  public set temporalShadowMaxBytes(value: number) {
    this.native.temporalShadowMaxBytes = value
  }
  /** The Renderer temporal shadow far updates. */
  public get temporalShadowFarUpdates(): number {
    return this.native.temporalShadowFarUpdates
  }
  /** Set the Renderer temporal shadow far updates. */
  public set temporalShadowFarUpdates(value: number) {
    this.native.temporalShadowFarUpdates = value
  }
  /** The Renderer maximum shadow maps. */
  public get maxShadowMaps(): number {
    return this.native.maxShadowMaps
  }
  /** Set the Renderer maximum shadow maps. */
  public set maxShadowMaps(value: number) {
    this.native.maxShadowMaps = value
  }
  /** 是否启用了动态实例化。 */
  public get dynamicInstancing(): boolean {
    return this.native.dynamicInstancing
  }
  /** Enable or disable dynamic instancing for Renderer. */
  public set dynamicInstancing(value: boolean) {
    this.native.dynamicInstancing = value
  }
  /** The Renderer number of extra instancing buffer elements. */
  public get numExtraInstancingBufferElements(): number {
    return this.native.numExtraInstancingBufferElements
  }
  /** Set the Renderer number of extra instancing buffer elements. */
  public set numExtraInstancingBufferElements(value: number) {
    this.native.numExtraInstancingBufferElements = value
  }
  /** The Renderer minimum instances. */
  public get minInstances(): number {
    return this.native.minInstances
  }
  /** Set the Renderer minimum instances. */
  public set minInstances(value: number) {
    this.native.minInstances = value
  }
  /** The Renderer maximum sorted instances. */
  public get maxSortedInstances(): number {
    return this.native.maxSortedInstances
  }
  /** Set the Renderer maximum sorted instances. */
  public set maxSortedInstances(value: number) {
    this.native.maxSortedInstances = value
  }
  /** The Renderer maximum occluder triangles. */
  public get maxOccluderTriangles(): number {
    return this.native.maxOccluderTriangles
  }
  /** Set the Renderer maximum occluder triangles. */
  public set maxOccluderTriangles(value: number) {
    this.native.maxOccluderTriangles = value
  }
  /** The Renderer occlusion buffer size. */
  public get occlusionBufferSize(): number {
    return this.native.occlusionBufferSize
  }
  /** Set the Renderer occlusion buffer size. */
  public set occlusionBufferSize(value: number) {
    this.native.occlusionBufferSize = value
  }
  /** The Renderer occluder size threshold. */
  public get occluderSizeThreshold(): number {
    return this.native.occluderSizeThreshold
  }
  /** Set the Renderer occluder size threshold. */
  public set occluderSizeThreshold(value: number) {
    this.native.occluderSizeThreshold = value
  }
  /** 是否并行执行遮挡测试。 */
  public get threadedOcclusion(): boolean {
    return this.native.threadedOcclusion
  }
  /** Enable or disable threaded occlusion for Renderer. */
  public set threadedOcclusion(value: boolean) {
    this.native.threadedOcclusion = value
  }
  /** The Renderer mobile shadow bias mul. */
  public get mobileShadowBiasMul(): number {
    return this.native.mobileShadowBiasMul
  }
  /** Set the Renderer mobile shadow bias mul. */
  public set mobileShadowBiasMul(value: number) {
    this.native.mobileShadowBiasMul = value
  }
  /** The Renderer mobile shadow bias add. */
  public get mobileShadowBiasAdd(): number {
    return this.native.mobileShadowBiasAdd
  }
  /** Set the Renderer mobile shadow bias add. */
  public set mobileShadowBiasAdd(value: number) {
    this.native.mobileShadowBiasAdd = value
  }
  /** The Renderer mobile normal offset mul. */
  public get mobileNormalOffsetMul(): number {
    return this.native.mobileNormalOffsetMul
  }
  /** Set the Renderer mobile normal offset mul. */
  public set mobileNormalOffsetMul(value: number) {
    this.native.mobileNormalOffsetMul = value
  }
  /** The Renderer number of views. */
  public get numViews(): number {
    return this.native.numViews
  }
  /** The Renderer number of primitives. */
  public get numPrimitives(): number {
    return this.native.numPrimitives
  }
  /** The Renderer number of batches. */
  public get numBatches(): number {
    return this.native.numBatches
  }
  /** The Renderer default zone. */
  public get defaultZone(): Zone {
    return Zone.wrap(this.native.defaultZone)
  }
  /** The Renderer default material. */
  public get defaultMaterial(): Material {
    return Material.wrap(this.native.defaultMaterial)
  }
  /** The Renderer default light ramp. */
  public get defaultLightRamp(): Texture2D {
    return Texture2D.wrap(this.native.defaultLightRamp)
  }
  /** The Renderer default light spot. */
  public get defaultLightSpot(): Texture2D {
    return Texture2D.wrap(this.native.defaultLightSpot)
  }
  /**
   * Dump ready atmosphere LUTs as raw float DDS files asynchronously; the output directory must exist.
   * Returns false while the scene has no matching ready atmosphere version.
   */
  public DumpSkyAtmosphereLuts(scene: Scene, pathPrefix: string): boolean {
    return SdkReturn.check(
      this.native.DumpSkyAtmosphereLuts(scene.native, pathPrefix),
      'Renderer:DumpSkyAtmosphereLuts .emmylua/Renderer.d.lua:51 #1',
      { kind: 'boolean' },
    )
  }
  /** Set Renderer number of viewports. */
  public SetNumViewports(num: number): void {
    const [result] = this.native.SetNumViewports(num)
    SdkReturn.check(result, 'Renderer:SetNumViewports .emmylua/Renderer.d.lua:55 #1', {
      kind: 'nil',
    })
  }
  /** 把视口绑定到指定的渲染槽，首个槽的索引为 0。 */
  public SetViewport(index: number, viewport: Viewport): void {
    const [result] = this.native.SetViewport(index, viewport.native)
    SdkReturn.check(result, 'Renderer:SetViewport .emmylua/Renderer.d.lua:60 #1', { kind: 'nil' })
  }
  /** Set Renderer default render path. */
  public SetDefaultRenderPath(renderPath: RenderPath): void {
    const [result] = this.native.SetDefaultRenderPath(renderPath.native)
    SdkReturn.check(result, 'Renderer:SetDefaultRenderPath .emmylua/Renderer.d.lua:64 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer default technique. */
  public SetDefaultTechnique(technique: Technique): void {
    const [result] = this.native.SetDefaultTechnique(technique.native)
    SdkReturn.check(result, 'Renderer:SetDefaultTechnique .emmylua/Renderer.d.lua:72 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer HDR rendering. */
  public SetHDRRendering(enable: boolean): void {
    const [result] = this.native.SetHDRRendering(enable)
    SdkReturn.check(result, 'Renderer:SetHDRRendering .emmylua/Renderer.d.lua:76 #1', {
      kind: 'nil',
    })
  }
  /**
   * Limit the shorter side of the main scene view in pixels; zero or negative disables scaling.
   * Applies next frame, preserves aspect ratio, never supersamples, and leaves UI and explicit texture targets unchanged.
   * Only viewport 0 rendering to the backbuffer scales, and only when its RenderPath has no renderui commands.
   */
  public SetMaxRenderShortSide(pixels: number): void {
    const [result] = this.native.SetMaxRenderShortSide(pixels)
    SdkReturn.check(result, 'Renderer:SetMaxRenderShortSide .emmylua/Renderer.d.lua:83 #1', {
      kind: 'nil',
    })
  }
  /** Return the scene resolution limit; zero means native output resolution. */
  public GetMaxRenderShortSide(): number {
    return SdkReturn.check(
      this.native.GetMaxRenderShortSide(),
      'Renderer:GetMaxRenderShortSide .emmylua/Renderer.d.lua:87 #1',
      { kind: 'integer' },
    )
  }
  /** Set Renderer specular lighting. */
  public SetSpecularLighting(enable: boolean): void {
    const [result] = this.native.SetSpecularLighting(enable)
    SdkReturn.check(result, 'Renderer:SetSpecularLighting .emmylua/Renderer.d.lua:91 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer texture anisotropy. */
  public SetTextureAnisotropy(level: number): void {
    const [result] = this.native.SetTextureAnisotropy(level)
    SdkReturn.check(result, 'Renderer:SetTextureAnisotropy .emmylua/Renderer.d.lua:95 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer texture filter mode. */
  public SetTextureFilterMode(mode: number): void {
    const [result] = this.native.SetTextureFilterMode(mode)
    SdkReturn.check(result, 'Renderer:SetTextureFilterMode .emmylua/Renderer.d.lua:99 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer texture quality. */
  public SetTextureQuality(quality: number): void {
    const [result] = this.native.SetTextureQuality(quality)
    SdkReturn.check(result, 'Renderer:SetTextureQuality .emmylua/Renderer.d.lua:103 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer material quality. */
  public SetMaterialQuality(quality: number): void {
    const [result] = this.native.SetMaterialQuality(quality)
    SdkReturn.check(result, 'Renderer:SetMaterialQuality .emmylua/Renderer.d.lua:107 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer draw shadows. */
  public SetDrawShadows(enable: boolean): void {
    const [result] = this.native.SetDrawShadows(enable)
    SdkReturn.check(result, 'Renderer:SetDrawShadows .emmylua/Renderer.d.lua:111 #1', {
      kind: 'nil',
    })
  }
  /**
   * Enable clustered spot/point shadows for surfaces and froxel fog. Defaults on for desktop and off for mobile.
   * The global shadow setting and backend capabilities also determine whether shadows are generated.
   * Changes take effect during the next View update; queue shader keys and froxel history follow the effective state.
   */
  public SetClusterLocalShadowsEnabled(enable: boolean): void {
    const [result] = this.native.SetClusterLocalShadowsEnabled(enable)
    SdkReturn.check(
      result,
      'Renderer:SetClusterLocalShadowsEnabled .emmylua/Renderer.d.lua:118 #1',
      { kind: 'nil' },
    )
  }
  /**
   * Enable reuse of unchanged clustered local shadow maps. Defaults to true on all platforms.
   * Changes take effect during the next View update. Disabling forces depth redraws without disabling shadow sampling.
   */
  public SetClusterLocalShadowCacheEnabled(enable: boolean): void {
    const [result] = this.native.SetClusterLocalShadowCacheEnabled(enable)
    SdkReturn.check(
      result,
      'Renderer:SetClusterLocalShadowCacheEnabled .emmylua/Renderer.d.lua:124 #1',
      { kind: 'nil' },
    )
  }
  /**
   * Set the per-View clustered local shadow light limit. Defaults to 8 on desktop and 4 on mobile.
   * Negative values clamp to zero; zero selects no local shadows. Cached lights also count toward the limit.
   * Changes take effect during the next View update without resizing the atlas or discarding cached depth.
   */
  public SetClusterLocalShadowMaxLights(maxLights: number): void {
    const [result] = this.native.SetClusterLocalShadowMaxLights(maxLights)
    SdkReturn.check(
      result,
      'Renderer:SetClusterLocalShadowMaxLights .emmylua/Renderer.d.lua:131 #1',
      { kind: 'nil' },
    )
  }
  /**
   * Set the per-View clustered local shadow face limit. Defaults to 48 on desktop and 6 on mobile.
   * Spot lights cost one face; point and rect lights cost six. Negative values clamp to zero.
   * Changes take effect during the next View update; actual selection also depends on the light limit and atlas space.
   */
  public SetClusterLocalShadowMaxFaces(maxFaces: number): void {
    const [result] = this.native.SetClusterLocalShadowMaxFaces(maxFaces)
    SdkReturn.check(
      result,
      'Renderer:SetClusterLocalShadowMaxFaces .emmylua/Renderer.d.lua:138 #1',
      { kind: 'nil' },
    )
  }
  /** Set Renderer shadow map size. */
  public SetShadowMapSize(size: number): void {
    const [result] = this.native.SetShadowMapSize(size)
    SdkReturn.check(result, 'Renderer:SetShadowMapSize .emmylua/Renderer.d.lua:142 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer shadow quality. */
  public SetShadowQuality(quality: number): void {
    const [result] = this.native.SetShadowQuality(quality)
    SdkReturn.check(result, 'Renderer:SetShadowQuality .emmylua/Renderer.d.lua:146 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer shadow PCF samples. */
  public SetShadowPCFSamples(samples: number): void {
    const [result] = this.native.SetShadowPCFSamples(samples)
    SdkReturn.check(result, 'Renderer:SetShadowPCFSamples .emmylua/Renderer.d.lua:150 #1', {
      kind: 'nil',
    })
  }
  /**
   * Set the directional shadow cascade layout: SHADOW_CASCADE_DESKTOP allows up to 4 cascades, SHADOW_CASCADE_MOBILE
   * up to 2. Defaults to desktop on desktop and web builds and mobile on mobile builds. A layout other than the build
   * default compiles the shadow shader programs (both stages) on demand. Changing it reloads shaders and resets shadow
   * maps; light split distances are kept and the extra splits fold into the last active cascade.
   */
  public SetShadowCascadeLayout(layout: number): void {
    const [result] = this.native.SetShadowCascadeLayout(layout)
    SdkReturn.check(result, 'Renderer:SetShadowCascadeLayout .emmylua/Renderer.d.lua:158 #1', {
      kind: 'nil',
    })
  }
  /** Return the directional shadow cascade layout. */
  public GetShadowCascadeLayout(): number {
    return SdkReturn.check(
      this.native.GetShadowCascadeLayout(),
      'Renderer:GetShadowCascadeLayout .emmylua/Renderer.d.lua:162 #1',
      { kind: 'integer' },
    )
  }
  /** Return the directional shadow cascade count limit of the current layout (4 desktop, 2 mobile). */
  public GetMaxShadowCascades(): number {
    return SdkReturn.check(
      this.native.GetMaxShadowCascades(),
      'Renderer:GetMaxShadowCascades .emmylua/Renderer.d.lua:166 #1',
      { kind: 'integer' },
    )
  }
  /** Set Renderer shadow softness. */
  public SetShadowSoftness(shadowSoftness: number): void {
    const [result] = this.native.SetShadowSoftness(shadowSoftness)
    SdkReturn.check(result, 'Renderer:SetShadowSoftness .emmylua/Renderer.d.lua:170 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer VSM shadow parameters. */
  public SetVSMShadowParameters(minVariance: number, lightBleedingReduction: number): void {
    const [result] = this.native.SetVSMShadowParameters(minVariance, lightBleedingReduction)
    SdkReturn.check(result, 'Renderer:SetVSMShadowParameters .emmylua/Renderer.d.lua:175 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer VSM multi sample. */
  public SetVSMMultiSample(multiSample: number): void {
    const [result] = this.native.SetVSMMultiSample(multiSample)
    SdkReturn.check(result, 'Renderer:SetVSMMultiSample .emmylua/Renderer.d.lua:179 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer reuse shadow maps. */
  public SetReuseShadowMaps(enable: boolean): void {
    const [result] = this.native.SetReuseShadowMaps(enable)
    SdkReturn.check(result, 'Renderer:SetReuseShadowMaps .emmylua/Renderer.d.lua:183 #1', {
      kind: 'nil',
    })
  }
  /** Set the global temporal-shadow kill switch; lights remain opt-in. */
  public SetTemporalShadows(enable: boolean): void {
    const [result] = this.native.SetTemporalShadows(enable)
    SdkReturn.check(result, 'Renderer:SetTemporalShadows .emmylua/Renderer.d.lua:188 #1', {
      kind: 'nil',
    })
  }
  /** Return the current temporal shadows setting. */
  public GetTemporalShadows(): boolean {
    return SdkReturn.check(
      this.native.GetTemporalShadows(),
      'Renderer:GetTemporalShadows .emmylua/Renderer.d.lua:192 #1',
      { kind: 'boolean' },
    )
  }
  /** Set the persistent atlas limit in 0..2, effective at the next frame boundary. */
  public SetTemporalShadowMaxAtlases(count: number): void {
    const [result] = this.native.SetTemporalShadowMaxAtlases(count)
    SdkReturn.check(result, 'Renderer:SetTemporalShadowMaxAtlases .emmylua/Renderer.d.lua:197 #1', {
      kind: 'nil',
    })
  }
  /** Return the current temporal shadow max atlases setting. */
  public GetTemporalShadowMaxAtlases(): number {
    return SdkReturn.check(
      this.native.GetTemporalShadowMaxAtlases(),
      'Renderer:GetTemporalShadowMaxAtlases .emmylua/Renderer.d.lua:201 #1',
      { kind: 'integer' },
    )
  }
  /** Set the persistent atlas budget in 0..268435456 bytes. Defaults to 134217728 bytes, excluding screen history and ordinary shadow maps. */
  public SetTemporalShadowMaxBytes(bytes: number): void {
    const [result] = this.native.SetTemporalShadowMaxBytes(bytes)
    SdkReturn.check(result, 'Renderer:SetTemporalShadowMaxBytes .emmylua/Renderer.d.lua:206 #1', {
      kind: 'nil',
    })
  }
  /** Return the current temporal shadow max bytes setting. */
  public GetTemporalShadowMaxBytes(): number {
    return SdkReturn.check(
      this.native.GetTemporalShadowMaxBytes(),
      'Renderer:GetTemporalShadowMaxBytes .emmylua/Renderer.d.lua:210 #1',
      { kind: 'integer' },
    )
  }
  /** Return the resident persistent directional atlas count. */
  public GetNumTemporalShadowAtlases(): number {
    return SdkReturn.check(
      this.native.GetNumTemporalShadowAtlases(),
      'Renderer:GetNumTemporalShadowAtlases .emmylua/Renderer.d.lua:214 #1',
      { kind: 'integer' },
    )
  }
  /** Return accounted persistent atlas bytes, excluding ordinary maps and screen history. */
  public GetTemporalShadowMemoryUse(): number {
    return SdkReturn.check(
      this.native.GetTemporalShadowMemoryUse(),
      'Renderer:GetTemporalShadowMemoryUse .emmylua/Renderer.d.lua:218 #1',
      { kind: 'integer' },
    )
  }
  /** Return scheduled, reused, hard-required tile counts and executed caster queries for this renderer frame. */
  public GetTemporalShadowStatistics(): Vector4 {
    return Vector4.wrap(
      SdkReturn.check(
        this.native.GetTemporalShadowStatistics(),
        'Renderer:GetTemporalShadowStatistics .emmylua/Renderer.d.lua:222 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /** Return examined dirty regions per atlas, marked cascades, dirty-priority selections, and overflowed atlas snapshots. */
  public GetTemporalShadowDirtyStatistics(): Vector4 {
    return Vector4.wrap(
      SdkReturn.check(
        this.native.GetTemporalShadowDirtyStatistics(),
        'Renderer:GetTemporalShadowDirtyStatistics .emmylua/Renderer.d.lua:226 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /** Set the shared normal far-cascade update budget per prepared view in 0..8. */
  public SetTemporalShadowFarUpdates(count: number): void {
    const [result] = this.native.SetTemporalShadowFarUpdates(count)
    SdkReturn.check(result, 'Renderer:SetTemporalShadowFarUpdates .emmylua/Renderer.d.lua:231 #1', {
      kind: 'nil',
    })
  }
  /** Return the current temporal shadow far updates setting. */
  public GetTemporalShadowFarUpdates(): number {
    return SdkReturn.check(
      this.native.GetTemporalShadowFarUpdates(),
      'Renderer:GetTemporalShadowFarUpdates .emmylua/Renderer.d.lua:235 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Measurement override: when nonzero, update exactly the cascades whose bits are set (bit i = cascade i) plus
   * hard-invalidated ones every frame, ignoring periods, dirty priority and the far budget. Zero restores normal scheduling.
   * Measurement only; not intended for shipping content.
   */
  public SetTemporalShadowForcedUpdateMask(mask: number): void {
    const [result] = this.native.SetTemporalShadowForcedUpdateMask(mask)
    SdkReturn.check(
      result,
      'Renderer:SetTemporalShadowForcedUpdateMask .emmylua/Renderer.d.lua:242 #1',
      { kind: 'nil' },
    )
  }
  /** Return the measurement update-mask override; zero means normal scheduling. */
  public GetTemporalShadowForcedUpdateMask(): number {
    return SdkReturn.check(
      this.native.GetTemporalShadowForcedUpdateMask(),
      'Renderer:GetTemporalShadowForcedUpdateMask .emmylua/Renderer.d.lua:246 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Opt-in prototype: far cascades (C1 and beyond) of Temporal lights copy a static depth source, then draw only the
   * remaining casters. Default false. Unsupported or over-budget requests retain ordinary Temporal rendering. The source
   * scrolls with camera translation and repairs changed members locally; drift along the light direction or a light
   * rotation starts a new generation, built over several updates.
   */
  public SetTemporalShadowStaticCache(enable: boolean): void {
    const [result] = this.native.SetTemporalShadowStaticCache(enable)
    SdkReturn.check(
      result,
      'Renderer:SetTemporalShadowStaticCache .emmylua/Renderer.d.lua:254 #1',
      {
        kind: 'nil',
      },
    )
  }
  /** Return whether static sources are requested; individual entries may fall back. */
  public GetTemporalShadowStaticCache(): boolean {
    return SdkReturn.check(
      this.native.GetTemporalShadowStaticCache(),
      'Renderer:GetTemporalShadowStaticCache .emmylua/Renderer.d.lua:258 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Return this frame's source build bands (each new generation is rasterized in several), F copies, batches drawn
   * into sources and batches drawn into F after skipping source members.
   */
  public GetTemporalShadowStaticCacheStatistics(): Vector4 {
    return Vector4.wrap(
      SdkReturn.check(
        this.native.GetTemporalShadowStaticCacheStatistics(),
        'Renderer:GetTemporalShadowStaticCacheStatistics .emmylua/Renderer.d.lua:263 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /**
   * Return this frame's source scrolls, redrawn regions, redrawn texels in thousands and members pruned after leaving
   * the window.
   */
  public GetTemporalShadowStaticScrollStatistics(): Vector4 {
    return Vector4.wrap(
      SdkReturn.check(
        this.native.GetTemporalShadowStaticScrollStatistics(),
        'Renderer:GetTemporalShadowStaticScrollStatistics .emmylua/Renderer.d.lua:268 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /**
   * Return this frame's source repairs: dirty footprints of forgotten members repaired, repair regions, repaired texels
   * in thousands, and repairs too large to do locally that rebuilt the source instead.
   */
  public GetTemporalShadowStaticRepairStatistics(): Vector4 {
    return Vector4.wrap(
      SdkReturn.check(
        this.native.GetTemporalShadowStaticRepairStatistics(),
        'Renderer:GetTemporalShadowStaticRepairStatistics .emmylua/Renderer.d.lua:273 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /**
   * Return far-cascade hard-update causes for this renderer frame: invalid state, projection coverage misses,
   * camera translation that may cross caster distance limits, and light direction changes.
   */
  public GetTemporalShadowHardReasonStatistics(): Vector4 {
    return Vector4.wrap(
      SdkReturn.check(
        this.native.GetTemporalShadowHardReasonStatistics(),
        'Renderer:GetTemporalShadowHardReasonStatistics .emmylua/Renderer.d.lua:278 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /**
   * Enable independent full-resolution temporal PCF visibility for each eligible shading View. Defaults to false.
   * Requires deferred depth, normals and object velocity; unsupported paths keep sampling the atlas directly.
   */
  public SetTemporalShadowFilter(enable: boolean): void {
    const [result] = this.native.SetTemporalShadowFilter(enable)
    SdkReturn.check(result, 'Renderer:SetTemporalShadowFilter .emmylua/Renderer.d.lua:284 #1', {
      kind: 'nil',
    })
  }
  /** Return whether the independent deferred visibility filter is requested. */
  public GetTemporalShadowFilter(): boolean {
    return SdkReturn.check(
      this.native.GetTemporalShadowFilter(),
      'Renderer:GetTemporalShadowFilter .emmylua/Renderer.d.lua:288 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Set the total screen-history budget shared by all Views in 0..268435456 bytes. Defaults to 67108864 bytes.
   * Over-budget Views fall back without lowering resolution or consuming the depth-atlas budget.
   */
  public SetTemporalShadowHistoryBytes(bytes: number): void {
    const [result] = this.native.SetTemporalShadowHistoryBytes(bytes)
    SdkReturn.check(
      result,
      'Renderer:SetTemporalShadowHistoryBytes .emmylua/Renderer.d.lua:294 #1',
      { kind: 'nil' },
    )
  }
  /** Return the total full-resolution screen-history byte budget shared by all Views. */
  public GetTemporalShadowHistoryBytes(): number {
    return SdkReturn.check(
      this.native.GetTemporalShadowHistoryBytes(),
      'Renderer:GetTemporalShadowHistoryBytes .emmylua/Renderer.d.lua:298 #1',
      { kind: 'integer' },
    )
  }
  /** Return total allocated bytes, successful resolves, resets and fallbacks across all Views this renderer frame. */
  public GetTemporalShadowFilterStatistics(): Vector4 {
    return Vector4.wrap(
      SdkReturn.check(
        this.native.GetTemporalShadowFilterStatistics(),
        'Renderer:GetTemporalShadowFilterStatistics .emmylua/Renderer.d.lua:302 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  /** Set Renderer maximum shadow maps. */
  public SetMaxShadowMaps(shadowMaps: number): void {
    const [result] = this.native.SetMaxShadowMaps(shadowMaps)
    SdkReturn.check(result, 'Renderer:SetMaxShadowMaps .emmylua/Renderer.d.lua:306 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer dynamic instancing. */
  public SetDynamicInstancing(enable: boolean): void {
    const [result] = this.native.SetDynamicInstancing(enable)
    SdkReturn.check(result, 'Renderer:SetDynamicInstancing .emmylua/Renderer.d.lua:310 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer number of extra instancing buffer elements. */
  public SetNumExtraInstancingBufferElements(elements: number): void {
    const [result] = this.native.SetNumExtraInstancingBufferElements(elements)
    SdkReturn.check(
      result,
      'Renderer:SetNumExtraInstancingBufferElements .emmylua/Renderer.d.lua:314 #1',
      { kind: 'nil' },
    )
  }
  /** Set Renderer minimum instances. */
  public SetMinInstances(instances: number): void {
    const [result] = this.native.SetMinInstances(instances)
    SdkReturn.check(result, 'Renderer:SetMinInstances .emmylua/Renderer.d.lua:318 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer maximum sorted instances. */
  public SetMaxSortedInstances(instances: number): void {
    const [result] = this.native.SetMaxSortedInstances(instances)
    SdkReturn.check(result, 'Renderer:SetMaxSortedInstances .emmylua/Renderer.d.lua:322 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer maximum occluder triangles. */
  public SetMaxOccluderTriangles(triangles: number): void {
    const [result] = this.native.SetMaxOccluderTriangles(triangles)
    SdkReturn.check(result, 'Renderer:SetMaxOccluderTriangles .emmylua/Renderer.d.lua:326 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer occlusion buffer size. */
  public SetOcclusionBufferSize(size: number): void {
    const [result] = this.native.SetOcclusionBufferSize(size)
    SdkReturn.check(result, 'Renderer:SetOcclusionBufferSize .emmylua/Renderer.d.lua:330 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer occluder size threshold. */
  public SetOccluderSizeThreshold(screenSize: number): void {
    const [result] = this.native.SetOccluderSizeThreshold(screenSize)
    SdkReturn.check(result, 'Renderer:SetOccluderSizeThreshold .emmylua/Renderer.d.lua:334 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer threaded occlusion. */
  public SetThreadedOcclusion(enable: boolean): void {
    const [result] = this.native.SetThreadedOcclusion(enable)
    SdkReturn.check(result, 'Renderer:SetThreadedOcclusion .emmylua/Renderer.d.lua:338 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer mobile shadow bias mul. */
  public SetMobileShadowBiasMul(mul: number): void {
    const [result] = this.native.SetMobileShadowBiasMul(mul)
    SdkReturn.check(result, 'Renderer:SetMobileShadowBiasMul .emmylua/Renderer.d.lua:342 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer mobile shadow bias add. */
  public SetMobileShadowBiasAdd(add: number): void {
    const [result] = this.native.SetMobileShadowBiasAdd(add)
    SdkReturn.check(result, 'Renderer:SetMobileShadowBiasAdd .emmylua/Renderer.d.lua:346 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer mobile normal offset mul. */
  public SetMobileNormalOffsetMul(mul: number): void {
    const [result] = this.native.SetMobileNormalOffsetMul(mul)
    SdkReturn.check(result, 'Renderer:SetMobileNormalOffsetMul .emmylua/Renderer.d.lua:350 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer volumetric fog froxel enabled. */
  public SetVolumetricFogFroxelEnabled(enable: boolean): void {
    const [result] = this.native.SetVolumetricFogFroxelEnabled(enable)
    SdkReturn.check(
      result,
      'Renderer:SetVolumetricFogFroxelEnabled .emmylua/Renderer.d.lua:354 #1',
      { kind: 'nil' },
    )
  }
  /** Set Renderer water medium half resolution. */
  public SetWaterMediumHalfResolution(enable: boolean): void {
    const [result] = this.native.SetWaterMediumHalfResolution(enable)
    SdkReturn.check(
      result,
      'Renderer:SetWaterMediumHalfResolution .emmylua/Renderer.d.lua:358 #1',
      {
        kind: 'nil',
      },
    )
  }
  /** Set Renderer volumetric fog conservative depth enabled. */
  public SetVolumetricFogConservativeDepthEnabled(enable: boolean): void {
    const [result] = this.native.SetVolumetricFogConservativeDepthEnabled(enable)
    SdkReturn.check(
      result,
      'Renderer:SetVolumetricFogConservativeDepthEnabled .emmylua/Renderer.d.lua:362 #1',
      { kind: 'nil' },
    )
  }
  /** Set Renderer volumetric fog debug mode. */
  public SetVolumetricFogDebugMode(mode: number): void {
    const [result] = this.native.SetVolumetricFogDebugMode(mode)
    SdkReturn.check(result, 'Renderer:SetVolumetricFogDebugMode .emmylua/Renderer.d.lua:366 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer volumetric fog grid pixel size. */
  public SetVolumetricFogGridPixelSize(pixels: number): void {
    const [result] = this.native.SetVolumetricFogGridPixelSize(pixels)
    SdkReturn.check(
      result,
      'Renderer:SetVolumetricFogGridPixelSize .emmylua/Renderer.d.lua:370 #1',
      { kind: 'nil' },
    )
  }
  /** Set Renderer volumetric fog grid size Z. */
  public SetVolumetricFogGridSizeZ(slices: number): void {
    const [result] = this.native.SetVolumetricFogGridSizeZ(slices)
    SdkReturn.check(result, 'Renderer:SetVolumetricFogGridSizeZ .emmylua/Renderer.d.lua:374 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer volumetric fog quality. */
  public SetVolumetricFogQuality(quality: number): void {
    const [result] = this.native.SetVolumetricFogQuality(quality)
    SdkReturn.check(result, 'Renderer:SetVolumetricFogQuality .emmylua/Renderer.d.lua:378 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer volumetric fog history weight. */
  public SetVolumetricFogHistoryWeight(weight: number): void {
    const [result] = this.native.SetVolumetricFogHistoryWeight(weight)
    SdkReturn.check(
      result,
      'Renderer:SetVolumetricFogHistoryWeight .emmylua/Renderer.d.lua:382 #1',
      { kind: 'nil' },
    )
  }
  /** Set Renderer volumetric fog light soft fading. */
  public SetVolumetricFogLightSoftFading(value: number): void {
    const [result] = this.native.SetVolumetricFogLightSoftFading(value)
    SdkReturn.check(
      result,
      'Renderer:SetVolumetricFogLightSoftFading .emmylua/Renderer.d.lua:386 #1',
      { kind: 'nil' },
    )
  }
  /** Reload Renderer shaders. */
  public ReloadShaders(): void {
    const [result] = this.native.ReloadShaders()
    SdkReturn.check(result, 'Renderer:ReloadShaders .emmylua/Renderer.d.lua:389 #1', {
      kind: 'nil',
    })
  }
  /** Return Renderer number of viewports. */
  public GetNumViewports(): number {
    return SdkReturn.check(
      this.native.GetNumViewports(),
      'Renderer:GetNumViewports .emmylua/Renderer.d.lua:392 #1',
      { kind: 'integer' },
    )
  }
  /** 按索引读取渲染视口，首个视口的索引为 0。 */
  public GetViewport(index: number): Viewport {
    return Viewport.wrap(
      SdkReturn.check(
        this.native.GetViewport(index),
        'Renderer:GetViewport .emmylua/Renderer.d.lua:396 #1',
        { kind: 'Viewport', classes: ['Viewport'] },
      ),
    )
  }
  /** Return Renderer viewport for scene. */
  public GetViewportForScene(scene: Scene, index: number): Viewport {
    return Viewport.wrap(
      SdkReturn.check(
        this.native.GetViewportForScene(scene.native, index),
        'Renderer:GetViewportForScene .emmylua/Renderer.d.lua:401 #1',
        { kind: 'Viewport', classes: ['Viewport'] },
      ),
    )
  }
  /** Return Renderer default render path. */
  public GetDefaultRenderPath(): RenderPath {
    return RenderPath.wrap(
      SdkReturn.check(
        this.native.GetDefaultRenderPath(),
        'Renderer:GetDefaultRenderPath .emmylua/Renderer.d.lua:404 #1',
        { kind: 'RenderPath', classes: ['RenderPath'] },
      ),
    )
  }
  /** Return Renderer default technique. */
  public GetDefaultTechnique(): Technique {
    return Technique.wrap(
      SdkReturn.check(
        this.native.GetDefaultTechnique(),
        'Renderer:GetDefaultTechnique .emmylua/Renderer.d.lua:407 #1',
        { kind: 'Technique', classes: ['Technique'] },
      ),
    )
  }
  /** Return Renderer HDR rendering. */
  public GetHDRRendering(): boolean {
    return SdkReturn.check(
      this.native.GetHDRRendering(),
      'Renderer:GetHDRRendering .emmylua/Renderer.d.lua:410 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Renderer specular lighting. */
  public GetSpecularLighting(): boolean {
    return SdkReturn.check(
      this.native.GetSpecularLighting(),
      'Renderer:GetSpecularLighting .emmylua/Renderer.d.lua:413 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Renderer draw shadows. */
  public GetDrawShadows(): boolean {
    return SdkReturn.check(
      this.native.GetDrawShadows(),
      'Renderer:GetDrawShadows .emmylua/Renderer.d.lua:416 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the requested clustered local shadow setting, before global and backend capability checks. */
  public GetClusterLocalShadowsEnabled(): boolean {
    return SdkReturn.check(
      this.native.GetClusterLocalShadowsEnabled(),
      'Renderer:GetClusterLocalShadowsEnabled .emmylua/Renderer.d.lua:420 #1',
      { kind: 'boolean' },
    )
  }
  /** Return whether reuse of unchanged clustered local shadow maps is enabled. */
  public GetClusterLocalShadowCacheEnabled(): boolean {
    return SdkReturn.check(
      this.native.GetClusterLocalShadowCacheEnabled(),
      'Renderer:GetClusterLocalShadowCacheEnabled .emmylua/Renderer.d.lua:424 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the requested per-View clustered local shadow light limit, before atlas capacity checks. */
  public GetClusterLocalShadowMaxLights(): number {
    return SdkReturn.check(
      this.native.GetClusterLocalShadowMaxLights(),
      'Renderer:GetClusterLocalShadowMaxLights .emmylua/Renderer.d.lua:428 #1',
      { kind: 'integer' },
    )
  }
  /** Return the requested per-View clustered local shadow face limit, including cached faces. */
  public GetClusterLocalShadowMaxFaces(): number {
    return SdkReturn.check(
      this.native.GetClusterLocalShadowMaxFaces(),
      'Renderer:GetClusterLocalShadowMaxFaces .emmylua/Renderer.d.lua:432 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer texture anisotropy. */
  public GetTextureAnisotropy(): number {
    return SdkReturn.check(
      this.native.GetTextureAnisotropy(),
      'Renderer:GetTextureAnisotropy .emmylua/Renderer.d.lua:435 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer texture filter mode. */
  public GetTextureFilterMode(): number {
    return SdkReturn.check(
      this.native.GetTextureFilterMode(),
      'Renderer:GetTextureFilterMode .emmylua/Renderer.d.lua:438 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer texture quality. */
  public GetTextureQuality(): number {
    return SdkReturn.check(
      this.native.GetTextureQuality(),
      'Renderer:GetTextureQuality .emmylua/Renderer.d.lua:441 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer material quality. */
  public GetMaterialQuality(): number {
    return SdkReturn.check(
      this.native.GetMaterialQuality(),
      'Renderer:GetMaterialQuality .emmylua/Renderer.d.lua:444 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer shadow map size. */
  public GetShadowMapSize(): number {
    return SdkReturn.check(
      this.native.GetShadowMapSize(),
      'Renderer:GetShadowMapSize .emmylua/Renderer.d.lua:447 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer shadow quality. */
  public GetShadowQuality(): number {
    return SdkReturn.check(
      this.native.GetShadowQuality(),
      'Renderer:GetShadowQuality .emmylua/Renderer.d.lua:450 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer shadow PCF samples. */
  public GetShadowPCFSamples(): number {
    return SdkReturn.check(
      this.native.GetShadowPCFSamples(),
      'Renderer:GetShadowPCFSamples .emmylua/Renderer.d.lua:453 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer volumetric fog froxel enabled. */
  public GetVolumetricFogFroxelEnabled(): boolean {
    return SdkReturn.check(
      this.native.GetVolumetricFogFroxelEnabled(),
      'Renderer:GetVolumetricFogFroxelEnabled .emmylua/Renderer.d.lua:456 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Renderer water medium half resolution. */
  public GetWaterMediumHalfResolution(): boolean {
    return SdkReturn.check(
      this.native.GetWaterMediumHalfResolution(),
      'Renderer:GetWaterMediumHalfResolution .emmylua/Renderer.d.lua:459 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Renderer volumetric fog conservative depth enabled. */
  public GetVolumetricFogConservativeDepthEnabled(): boolean {
    return SdkReturn.check(
      this.native.GetVolumetricFogConservativeDepthEnabled(),
      'Renderer:GetVolumetricFogConservativeDepthEnabled .emmylua/Renderer.d.lua:462 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Renderer volumetric fog debug mode. */
  public GetVolumetricFogDebugMode(): number {
    return SdkReturn.check(
      this.native.GetVolumetricFogDebugMode(),
      'Renderer:GetVolumetricFogDebugMode .emmylua/Renderer.d.lua:465 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer volumetric fog grid pixel size. */
  public GetVolumetricFogGridPixelSize(): number {
    return SdkReturn.check(
      this.native.GetVolumetricFogGridPixelSize(),
      'Renderer:GetVolumetricFogGridPixelSize .emmylua/Renderer.d.lua:468 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer volumetric fog grid size Z. */
  public GetVolumetricFogGridSizeZ(): number {
    return SdkReturn.check(
      this.native.GetVolumetricFogGridSizeZ(),
      'Renderer:GetVolumetricFogGridSizeZ .emmylua/Renderer.d.lua:471 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer volumetric fog quality. */
  public GetVolumetricFogQuality(): number {
    return SdkReturn.check(
      this.native.GetVolumetricFogQuality(),
      'Renderer:GetVolumetricFogQuality .emmylua/Renderer.d.lua:474 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer volumetric fog history weight. */
  public GetVolumetricFogHistoryWeight(): number {
    return SdkReturn.check(
      this.native.GetVolumetricFogHistoryWeight(),
      'Renderer:GetVolumetricFogHistoryWeight .emmylua/Renderer.d.lua:477 #1',
      { kind: 'number' },
    )
  }
  /** Return Renderer volumetric fog light soft fading. */
  public GetVolumetricFogLightSoftFading(): number {
    return SdkReturn.check(
      this.native.GetVolumetricFogLightSoftFading(),
      'Renderer:GetVolumetricFogLightSoftFading .emmylua/Renderer.d.lua:480 #1',
      { kind: 'number' },
    )
  }
  /** Return Renderer shadow softness. */
  public GetShadowSoftness(): number {
    return SdkReturn.check(
      this.native.GetShadowSoftness(),
      'Renderer:GetShadowSoftness .emmylua/Renderer.d.lua:483 #1',
      { kind: 'number' },
    )
  }
  /** Return Renderer VSM shadow parameters. */
  public GetVSMShadowParameters(): Vector2 {
    return Vector2.wrap(
      SdkReturn.check(
        this.native.GetVSMShadowParameters(),
        'Renderer:GetVSMShadowParameters .emmylua/Renderer.d.lua:486 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  /** Return Renderer VSM multi sample. */
  public GetVSMMultiSample(): number {
    return SdkReturn.check(
      this.native.GetVSMMultiSample(),
      'Renderer:GetVSMMultiSample .emmylua/Renderer.d.lua:489 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer reuse shadow maps. */
  public GetReuseShadowMaps(): boolean {
    return SdkReturn.check(
      this.native.GetReuseShadowMaps(),
      'Renderer:GetReuseShadowMaps .emmylua/Renderer.d.lua:492 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Renderer maximum shadow maps. */
  public GetMaxShadowMaps(): number {
    return SdkReturn.check(
      this.native.GetMaxShadowMaps(),
      'Renderer:GetMaxShadowMaps .emmylua/Renderer.d.lua:495 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer dynamic instancing. */
  public GetDynamicInstancing(): boolean {
    return SdkReturn.check(
      this.native.GetDynamicInstancing(),
      'Renderer:GetDynamicInstancing .emmylua/Renderer.d.lua:498 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Renderer number of extra instancing buffer elements. */
  public GetNumExtraInstancingBufferElements(): number {
    return SdkReturn.check(
      this.native.GetNumExtraInstancingBufferElements(),
      'Renderer:GetNumExtraInstancingBufferElements .emmylua/Renderer.d.lua:501 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer minimum instances. */
  public GetMinInstances(): number {
    return SdkReturn.check(
      this.native.GetMinInstances(),
      'Renderer:GetMinInstances .emmylua/Renderer.d.lua:504 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer maximum sorted instances. */
  public GetMaxSortedInstances(): number {
    return SdkReturn.check(
      this.native.GetMaxSortedInstances(),
      'Renderer:GetMaxSortedInstances .emmylua/Renderer.d.lua:507 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer maximum occluder triangles. */
  public GetMaxOccluderTriangles(): number {
    return SdkReturn.check(
      this.native.GetMaxOccluderTriangles(),
      'Renderer:GetMaxOccluderTriangles .emmylua/Renderer.d.lua:510 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer occlusion buffer size. */
  public GetOcclusionBufferSize(): number {
    return SdkReturn.check(
      this.native.GetOcclusionBufferSize(),
      'Renderer:GetOcclusionBufferSize .emmylua/Renderer.d.lua:513 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer occluder size threshold. */
  public GetOccluderSizeThreshold(): number {
    return SdkReturn.check(
      this.native.GetOccluderSizeThreshold(),
      'Renderer:GetOccluderSizeThreshold .emmylua/Renderer.d.lua:516 #1',
      { kind: 'number' },
    )
  }
  /** Return Renderer threaded occlusion. */
  public GetThreadedOcclusion(): boolean {
    return SdkReturn.check(
      this.native.GetThreadedOcclusion(),
      'Renderer:GetThreadedOcclusion .emmylua/Renderer.d.lua:519 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Renderer mobile shadow bias mul. */
  public GetMobileShadowBiasMul(): number {
    return SdkReturn.check(
      this.native.GetMobileShadowBiasMul(),
      'Renderer:GetMobileShadowBiasMul .emmylua/Renderer.d.lua:522 #1',
      { kind: 'number' },
    )
  }
  /** Return Renderer mobile shadow bias add. */
  public GetMobileShadowBiasAdd(): number {
    return SdkReturn.check(
      this.native.GetMobileShadowBiasAdd(),
      'Renderer:GetMobileShadowBiasAdd .emmylua/Renderer.d.lua:525 #1',
      { kind: 'number' },
    )
  }
  /** Return Renderer mobile normal offset mul. */
  public GetMobileNormalOffsetMul(): number {
    return SdkReturn.check(
      this.native.GetMobileNormalOffsetMul(),
      'Renderer:GetMobileNormalOffsetMul .emmylua/Renderer.d.lua:528 #1',
      { kind: 'number' },
    )
  }
  /** Return Renderer number of views. */
  public GetNumViews(): number {
    return SdkReturn.check(
      this.native.GetNumViews(),
      'Renderer:GetNumViews .emmylua/Renderer.d.lua:531 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer number of primitives. */
  public GetNumPrimitives(): number {
    return SdkReturn.check(
      this.native.GetNumPrimitives(),
      'Renderer:GetNumPrimitives .emmylua/Renderer.d.lua:534 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer number of batches. */
  public GetNumBatches(): number {
    return SdkReturn.check(
      this.native.GetNumBatches(),
      'Renderer:GetNumBatches .emmylua/Renderer.d.lua:537 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer number of geometries. */
  public GetNumGeometries(...options: [allViews?: boolean]): number {
    return SdkReturn.check(
      this.native.GetNumGeometries(...options),
      'Renderer:GetNumGeometries .emmylua/Renderer.d.lua:541 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer number of lights. */
  public GetNumLights(...options: [allViews?: boolean]): number {
    return SdkReturn.check(
      this.native.GetNumLights(...options),
      'Renderer:GetNumLights .emmylua/Renderer.d.lua:545 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer number of shadow maps. */
  public GetNumShadowMaps(...options: [allViews?: boolean]): number {
    return SdkReturn.check(
      this.native.GetNumShadowMaps(...options),
      'Renderer:GetNumShadowMaps .emmylua/Renderer.d.lua:549 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer number of occluders. */
  public GetNumOccluders(...options: [allViews?: boolean]): number {
    return SdkReturn.check(
      this.native.GetNumOccluders(...options),
      'Renderer:GetNumOccluders .emmylua/Renderer.d.lua:553 #1',
      { kind: 'integer' },
    )
  }
  /** Return Renderer default zone. */
  public GetDefaultZone(): Zone {
    return Zone.wrap(
      SdkReturn.check(
        this.native.GetDefaultZone(),
        'Renderer:GetDefaultZone .emmylua/Renderer.d.lua:556 #1',
        { kind: 'Zone', classes: ['Zone'] },
      ),
    )
  }
  /** Return Renderer default material. */
  public GetDefaultMaterial(): Material {
    return Material.wrap(
      SdkReturn.check(
        this.native.GetDefaultMaterial(),
        'Renderer:GetDefaultMaterial .emmylua/Renderer.d.lua:559 #1',
        { kind: 'Material', classes: ['Material'] },
      ),
    )
  }
  /** Return Renderer default light ramp. */
  public GetDefaultLightRamp(): Texture2D {
    return Texture2D.wrap(
      SdkReturn.check(
        this.native.GetDefaultLightRamp(),
        'Renderer:GetDefaultLightRamp .emmylua/Renderer.d.lua:562 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  /** Return Renderer default light spot. */
  public GetDefaultLightSpot(): Texture2D {
    return Texture2D.wrap(
      SdkReturn.check(
        this.native.GetDefaultLightSpot(),
        'Renderer:GetDefaultLightSpot .emmylua/Renderer.d.lua:565 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  /** 将当前对象的调试几何图形提交给调试渲染器。 */
  public DrawDebugGeometry(depthTest: boolean): void {
    const [result] = this.native.DrawDebugGeometry(depthTest)
    SdkReturn.check(result, 'Renderer:DrawDebugGeometry .emmylua/Renderer.d.lua:569 #1', {
      kind: 'nil',
    })
  }
  /** Set Renderer default render path by XML file. */
  public SetDefaultRenderPathByXMLFile(file: XMLFile): void {
    const [result] = this.native.SetDefaultRenderPath(file.native)
    SdkReturn.check(result, 'Renderer:SetDefaultRenderPath .emmylua/Renderer.d.lua:68 #1', {
      kind: 'nil',
    })
  }

  /** Return renderer. */
  public static getInstance(): Renderer {
    return Renderer.wrap(
      SdkReturn.check(Raw.GetRenderer(), 'GetRenderer .emmylua/Renderer.d.lua:574 #1', {
        kind: 'Renderer',
        classes: ['Renderer'],
      }),
    )
  }

  /** 全局渲染器，在此设置要绘制的视口。 */
  public static readonly instance: Renderer = Renderer.wrap(Raw.renderer)
}

/**
 * 把场景、相机和绘制区域关联到一个渲染视口。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Viewport {
  declare private readonly __Viewport: never
  /** @internal */
  public readonly native: Raw.Viewport
  private constructor(value: Raw.Viewport) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Viewport): Viewport {
    return new Viewport(value)
  }
  /** 所属场景。 */
  public get scene(): Scene {
    return Scene.wrap(this.native.scene)
  }
  /** 设置所属场景。 */
  public set scene(value: Scene) {
    this.native.scene = value.native
  }
  /** The Viewport camera. */
  public get camera(): Camera {
    return Camera.wrap(this.native.camera)
  }
  /** Set the Viewport camera. */
  public set camera(value: Camera) {
    this.native.camera = value.native
  }
  /** The Viewport cull camera. */
  public get cullCamera(): Camera {
    return Camera.wrap(this.native.cullCamera)
  }
  /** Set the Viewport cull camera. */
  public set cullCamera(value: Camera) {
    this.native.cullCamera = value.native
  }
  /** The Viewport rect. */
  public get rect(): IntRect {
    return IntRect.wrap(this.native.rect)
  }
  /** Set the Viewport rect. */
  public set rect(value: IntRect) {
    this.native.rect = value.native
  }
  /** The Viewport render path. */
  public get renderPath(): RenderPath {
    return RenderPath.wrap(this.native.renderPath)
  }
  /** Set the Viewport render path. */
  public set renderPath(value: RenderPath) {
    this.native.renderPath = value.native
  }
  /** 是否绘制调试信息。 */
  public get drawDebug(): boolean {
    return this.native.drawDebug
  }
  /** Enable or disable draw debug for Viewport. */
  public set drawDebug(value: boolean) {
    this.native.drawDebug = value
  }
  /** Set Viewport scene. */
  public SetScene(scene: Scene): void {
    const [result] = this.native.SetScene(scene.native)
    SdkReturn.check(result, 'Viewport:SetScene .emmylua/Viewport.d.lua:25 #1', { kind: 'nil' })
  }
  /** Set Viewport camera. */
  public SetCamera(camera: Camera): void {
    const [result] = this.native.SetCamera(camera.native)
    SdkReturn.check(result, 'Viewport:SetCamera .emmylua/Viewport.d.lua:29 #1', { kind: 'nil' })
  }
  /** Set Viewport cull camera. */
  public SetCullCamera(camera: Camera): void {
    const [result] = this.native.SetCullCamera(camera.native)
    SdkReturn.check(result, 'Viewport:SetCullCamera .emmylua/Viewport.d.lua:33 #1', { kind: 'nil' })
  }
  /** Set Viewport rect. */
  public SetRect(rect: IntRect): void {
    const [result] = this.native.SetRect(rect.native)
    SdkReturn.check(result, 'Viewport:SetRect .emmylua/Viewport.d.lua:37 #1', { kind: 'nil' })
  }
  /** Set Viewport render path. */
  public SetRenderPath(path: RenderPath): void {
    const [result] = this.native.SetRenderPath(path.native)
    SdkReturn.check(result, 'Viewport:SetRenderPath .emmylua/Viewport.d.lua:41 #1', { kind: 'nil' })
  }
  /** Set Viewport draw debug. */
  public SetDrawDebug(enable: boolean): void {
    const [result] = this.native.SetDrawDebug(enable)
    SdkReturn.check(result, 'Viewport:SetDrawDebug .emmylua/Viewport.d.lua:49 #1', { kind: 'nil' })
  }
  /** Set Viewport view cluster enabled. */
  public SetViewClusterEnabled(enable: boolean): void {
    const [result] = this.native.SetViewClusterEnabled(enable)
    SdkReturn.check(result, 'Viewport:SetViewClusterEnabled .emmylua/Viewport.d.lua:53 #1', {
      kind: 'nil',
    })
  }
  /** Check whether Viewport is view cluster enabled. */
  public IsViewClusterEnabled(): boolean {
    return SdkReturn.check(
      this.native.IsViewClusterEnabled(),
      'Viewport:IsViewClusterEnabled .emmylua/Viewport.d.lua:56 #1',
      { kind: 'boolean' },
    )
  }
  /** Discard the view and all temporal histories after an explicit camera cut. */
  public ResetView(): void {
    const [result] = this.native.ResetView()
    SdkReturn.check(result, 'Viewport:ResetView .emmylua/Viewport.d.lua:60 #1', {
      kind: 'nil',
    })
  }
  /** 返回当前对象所属的场景。 */
  public GetScene(): Scene {
    return Scene.wrap(
      SdkReturn.check(this.native.GetScene(), 'Viewport:GetScene .emmylua/Viewport.d.lua:63 #1', {
        kind: 'Scene',
        classes: ['Scene'],
      }),
    )
  }
  /** Return Viewport camera. */
  public GetCamera(): Camera {
    return Camera.wrap(
      SdkReturn.check(this.native.GetCamera(), 'Viewport:GetCamera .emmylua/Viewport.d.lua:66 #1', {
        kind: 'Camera',
        classes: ['Camera'],
      }),
    )
  }
  /** 读取当前视口的水体状态快照，需在视口遇到已注册的水域后调用。 */
  public GetWaterState(): WaterViewState {
    return WaterViewState.wrap(
      SdkReturn.check(
        this.native.GetWaterState(),
        'Viewport:GetWaterState .emmylua/Viewport.d.lua:70 #1',
        { kind: 'WaterViewState', classes: ['WaterViewState'] },
      ),
    )
  }
  /** Return Viewport cull camera. */
  public GetCullCamera(): Camera {
    return Camera.wrap(
      SdkReturn.check(
        this.native.GetCullCamera(),
        'Viewport:GetCullCamera .emmylua/Viewport.d.lua:73 #1',
        { kind: 'Camera', classes: ['Camera'] },
      ),
    )
  }
  /** Return Viewport rect. */
  public GetRect(): IntRect {
    return IntRect.wrap(
      SdkReturn.check(this.native.GetRect(), 'Viewport:GetRect .emmylua/Viewport.d.lua:76 #1', {
        kind: 'IntRect',
        classes: ['IntRect'],
      }),
    )
  }
  /** Return Viewport render path. */
  public GetRenderPath(): RenderPath {
    return RenderPath.wrap(
      SdkReturn.check(
        this.native.GetRenderPath(),
        'Viewport:GetRenderPath .emmylua/Viewport.d.lua:79 #1',
        { kind: 'RenderPath', classes: ['RenderPath'] },
      ),
    )
  }
  /** Return Viewport draw debug. */
  public GetDrawDebug(): boolean {
    return SdkReturn.check(
      this.native.GetDrawDebug(),
      'Viewport:GetDrawDebug .emmylua/Viewport.d.lua:82 #1',
      { kind: 'boolean' },
    )
  }
  /** 从归一化的屏幕坐标生成指向场景的世界空间射线。 */
  public GetScreenRay(x: number, y: number): Ray {
    return Ray.wrap(
      SdkReturn.check(
        this.native.GetScreenRay(x, y),
        'Viewport:GetScreenRay .emmylua/Viewport.d.lua:87 #1',
        { kind: 'Ray', classes: ['Ray'] },
      ),
    )
  }
  /** 将世界坐标中的点投影到屏幕。 */
  public WorldToScreenPoint(worldPos: Vector3): IntVector2 {
    return IntVector2.wrap(
      SdkReturn.check(
        this.native.WorldToScreenPoint(worldPos.native),
        'Viewport:WorldToScreenPoint .emmylua/Viewport.d.lua:91 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** 根据屏幕位置和深度计算世界坐标。 */
  public ScreenToWorldPoint(x: number, y: number, depth: number): Vector3 {
    return Vector3.wrap(
      SdkReturn.check(
        this.native.ScreenToWorldPoint(x, y, depth),
        'Viewport:ScreenToWorldPoint .emmylua/Viewport.d.lua:97 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** 创建使用默认参数的 Viewport。 */
  public static construct(): Viewport {
    return Viewport.wrap(
      SdkReturn.check(Raw.Viewport.new(), 'Viewport.new .emmylua/Viewport.d.lua:21 #1', {
        kind: 'Viewport',
        classes: ['Viewport'],
      }),
    )
  }
  /** Set Viewport render path by XML file. */
  public SetRenderPathByXMLFile(file: XMLFile): void {
    const [result] = this.native.SetRenderPath(file.native)
    SdkReturn.check(result, 'Viewport:SetRenderPath .emmylua/Viewport.d.lua:45 #1', { kind: 'nil' })
  }
  /**
   * Capture Viewport render target.
   * @param callback - Data-ready callback; image is valid only during callback and raises an error if used afterwards, None on failure
   */
  public CaptureRenderTarget(
    targetName: string,
    callback: (this: void, success: boolean, image: Image) => void,
  ): void {
    const [result] = this.native.CaptureRenderTarget(targetName, (ok, image) => {
      callback(ok, Image.wrap(image))
      return undefined
    })
    SdkReturn.check(result, 'Viewport:CaptureRenderTarget .emmylua/Viewport.d.lua:102 #1', {
      kind: 'nil',
    })
  }

  /**
   * Capture Viewport render target CPU.
   * @param targetName - Named render target, captured after this view renders
   * @param callback - Original-format pixels, valid only during callback and raises an error if used afterwards; None on failure or format fallback
   */
  public CaptureRenderTargetCPU(
    targetName: string,
    callback: (this: void, success: boolean, image: CPUTexture) => void,
  ): void {
    const [result] = this.native.CaptureRenderTargetCPU(targetName, (ok, image) => {
      callback(ok, CPUTexture.wrap(image))
      return undefined
    })
    SdkReturn.check(result, 'Viewport:CaptureRenderTargetCPU .emmylua/Viewport.d.lua:107 #1', {
      kind: 'nil',
    })
  }
  /** Initialize from camera. */
  public static fromCamera(scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport {
    return Viewport.wrap(
      SdkReturn.check(
        Raw.Viewport.new(scene.native, camera.native, renderPath?.native),
        'Viewport.new .emmylua/Viewport.d.lua:17 #1',
        { kind: 'Viewport', classes: ['Viewport'] },
      ),
    )
  }
  /** Initialize from rect. */
  public static fromRect(
    scene: Scene,
    camera: Camera,
    rect: IntRect,
    renderPath?: RenderPath,
  ): Viewport {
    return Viewport.wrap(
      SdkReturn.check(
        Raw.Viewport.new(scene.native, camera.native, rect.native, renderPath?.native),
        'Viewport.new .emmylua/Viewport.d.lua:19 #1',
        { kind: 'Viewport', classes: ['Viewport'] },
      ),
    )
  }

  /** 创建使用默认参数的 Viewport。 */
  public static create(...args: []): Viewport
  /** 为给定场景和相机创建渲染视口。 */
  public static create(...args: [scene: Scene, camera: Camera]): Viewport
  /** 为给定场景和相机创建渲染视口。 */
  public static create(...args: [scene: Scene, camera: Camera, rect: IntRect]): Viewport
  public static create(
    ...args: [] | [scene: Scene, camera: Camera] | [scene: Scene, camera: Camera, rect: IntRect]
  ): Viewport {
    switch (args.length) {
      case 0:
        return Viewport.wrap(
          SdkReturn.check(Raw.Viewport(), 'Viewport .emmylua/Viewport.d.lua:8 #1', {
            kind: 'Viewport',
            classes: ['Viewport'],
          }),
        )
      case 2:
        return Viewport.wrap(
          SdkReturn.check(
            Raw.Viewport(args[0].native, args[1].native),
            'Viewport .emmylua/Viewport.d.lua:6 #1',
            { kind: 'Viewport', classes: ['Viewport'] },
          ),
        )
      case 3:
        return Viewport.wrap(
          SdkReturn.check(
            Raw.Viewport(args[0].native, args[1].native, args[2].native),
            'Viewport .emmylua/Viewport.d.lua:7 #1',
            { kind: 'Viewport', classes: ['Viewport'] },
          ),
        )
    }
  }
}

/**
 * 可作为渲染目标的纹理表面。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RenderSurface {
  declare private readonly __RenderSurface: never
  /** @internal */
  public readonly native: Raw.RenderSurface
  private constructor(value: Raw.RenderSurface) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.RenderSurface): RenderSurface {
    return new RenderSurface(value)
  }
  /** The RenderSurface parent texture. */
  public get parentTexture(): Texture {
    return Texture.wrap(this.native.parentTexture)
  }
  /** 宽度。 */
  public get width(): number {
    return this.native.width
  }
  /** 高度。 */
  public get height(): number {
    return this.native.height
  }
  /** The RenderSurface usage. */
  public get usage(): number {
    return this.native.usage
  }
  /** The RenderSurface number of viewports. */
  public get numViewports(): number {
    return this.native.numViewports
  }
  /** Set the RenderSurface number of viewports. */
  public set numViewports(value: number) {
    this.native.numViewports = value
  }
  /** The RenderSurface update mode. */
  public get updateMode(): number {
    return this.native.updateMode
  }
  /** Set the RenderSurface update mode. */
  public set updateMode(value: number) {
    this.native.updateMode = value
  }
  /** The RenderSurface linked render target. */
  public get linkedRenderTarget(): RenderSurface {
    return RenderSurface.wrap(this.native.linkedRenderTarget)
  }
  /** Set the RenderSurface linked render target. */
  public set linkedRenderTarget(value: RenderSurface) {
    this.native.linkedRenderTarget = value.native
  }
  /** The RenderSurface linked depth stencil. */
  public get linkedDepthStencil(): RenderSurface {
    return RenderSurface.wrap(this.native.linkedDepthStencil)
  }
  /** Set the RenderSurface linked depth stencil. */
  public set linkedDepthStencil(value: RenderSurface) {
    this.native.linkedDepthStencil = value.native
  }
  /** 是否需要重新解析渲染结果。 */
  public get resolveDirty(): boolean {
    return this.native.resolveDirty
  }
  /** Set RenderSurface number of viewports. */
  public SetNumViewports(num: number): void {
    const [result] = this.native.SetNumViewports(num)
    SdkReturn.check(result, 'RenderSurface:SetNumViewports .emmylua/RenderSurface.d.lua:25 #1', {
      kind: 'nil',
    })
  }
  /** 将视口绑定到指定的渲染槽。 */
  public SetViewport(index: number, viewport: Viewport): void {
    const [result] = this.native.SetViewport(index, viewport.native)
    SdkReturn.check(result, 'RenderSurface:SetViewport .emmylua/RenderSurface.d.lua:30 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderSurface update mode. */
  public SetUpdateMode(mode: number): void {
    const [result] = this.native.SetUpdateMode(mode)
    SdkReturn.check(result, 'RenderSurface:SetUpdateMode .emmylua/RenderSurface.d.lua:34 #1', {
      kind: 'nil',
    })
  }
  /** Set RenderSurface linked render target. */
  public SetLinkedRenderTarget(renderTarget: RenderSurface): void {
    const [result] = this.native.SetLinkedRenderTarget(renderTarget.native)
    SdkReturn.check(
      result,
      'RenderSurface:SetLinkedRenderTarget .emmylua/RenderSurface.d.lua:38 #1',
      { kind: 'nil' },
    )
  }
  /** Set RenderSurface linked depth stencil. */
  public SetLinkedDepthStencil(depthStencil: RenderSurface): void {
    const [result] = this.native.SetLinkedDepthStencil(depthStencil.native)
    SdkReturn.check(
      result,
      'RenderSurface:SetLinkedDepthStencil .emmylua/RenderSurface.d.lua:42 #1',
      { kind: 'nil' },
    )
  }
  /** Queue RenderSurface update. */
  public QueueUpdate(): void {
    const [result] = this.native.QueueUpdate()
    SdkReturn.check(result, 'RenderSurface:QueueUpdate .emmylua/RenderSurface.d.lua:45 #1', {
      kind: 'nil',
    })
  }
  /** Release on RenderSurface. */
  public Release(): void {
    const [result] = this.native.Release()
    SdkReturn.check(result, 'RenderSurface:Release .emmylua/RenderSurface.d.lua:48 #1', {
      kind: 'nil',
    })
  }
  /** Return RenderSurface parent texture. */
  public GetParentTexture(): Texture {
    return Texture.wrap(
      SdkReturn.check(
        this.native.GetParentTexture(),
        'RenderSurface:GetParentTexture .emmylua/RenderSurface.d.lua:51 #1',
        {
          kind: 'Texture',
          classes: [
            'Texture',
            'Texture2D',
            'Texture2DArray',
            'Texture3D',
            'TextureCube',
            'VideoTexture',
          ],
        },
      ),
    )
  }
  /** 返回水平方向的尺寸。 */
  public GetWidth(): number {
    return SdkReturn.check(
      this.native.GetWidth(),
      'RenderSurface:GetWidth .emmylua/RenderSurface.d.lua:54 #1',
      { kind: 'integer' },
    )
  }
  /** 返回垂直方向的尺寸。 */
  public GetHeight(): number {
    return SdkReturn.check(
      this.native.GetHeight(),
      'RenderSurface:GetHeight .emmylua/RenderSurface.d.lua:57 #1',
      { kind: 'integer' },
    )
  }
  /** Return RenderSurface usage. */
  public GetUsage(): number {
    return SdkReturn.check(
      this.native.GetUsage(),
      'RenderSurface:GetUsage .emmylua/RenderSurface.d.lua:60 #1',
      { kind: 'integer' },
    )
  }
  /** Return RenderSurface number of viewports. */
  public GetNumViewports(): number {
    return SdkReturn.check(
      this.native.GetNumViewports(),
      'RenderSurface:GetNumViewports .emmylua/RenderSurface.d.lua:63 #1',
      { kind: 'integer' },
    )
  }
  /** 按索引读取渲染视口，首个视口的索引为 0。 */
  public GetViewport(index: number): Viewport {
    return Viewport.wrap(
      SdkReturn.check(
        this.native.GetViewport(index),
        'RenderSurface:GetViewport .emmylua/RenderSurface.d.lua:67 #1',
        { kind: 'Viewport', classes: ['Viewport'] },
      ),
    )
  }
  /** Return RenderSurface update mode. */
  public GetUpdateMode(): number {
    return SdkReturn.check(
      this.native.GetUpdateMode(),
      'RenderSurface:GetUpdateMode .emmylua/RenderSurface.d.lua:70 #1',
      { kind: 'integer' },
    )
  }
  /** Return RenderSurface linked render target. */
  public GetLinkedRenderTarget(): RenderSurface {
    return RenderSurface.wrap(
      SdkReturn.check(
        this.native.GetLinkedRenderTarget(),
        'RenderSurface:GetLinkedRenderTarget .emmylua/RenderSurface.d.lua:73 #1',
        { kind: 'RenderSurface', classes: ['RenderSurface'] },
      ),
    )
  }
  /** Return RenderSurface linked depth stencil. */
  public GetLinkedDepthStencil(): RenderSurface {
    return RenderSurface.wrap(
      SdkReturn.check(
        this.native.GetLinkedDepthStencil(),
        'RenderSurface:GetLinkedDepthStencil .emmylua/RenderSurface.d.lua:76 #1',
        { kind: 'RenderSurface', classes: ['RenderSurface'] },
      ),
    )
  }
  /** 判断是否需要重新解析渲染结果。 */
  public IsResolveDirty(): boolean {
    return SdkReturn.check(
      this.native.IsResolveDirty(),
      'RenderSurface:IsResolveDirty .emmylua/RenderSurface.d.lua:79 #1',
      { kind: 'boolean' },
    )
  }
  /** 用 parentTexture 创建 RenderSurface。 */
  public static construct(...args: [parentTexture: Texture]): RenderSurface
  /** 创建使用默认参数的 RenderSurface。 */
  public static construct(...args: []): RenderSurface
  public static construct(...args: [parentTexture: Texture] | []): RenderSurface {
    switch (args.length) {
      case 0: {
        return RenderSurface.wrap(
          SdkReturn.check(
            Raw.RenderSurface.new(),
            'RenderSurface.new .emmylua/RenderSurface.d.lua:21 #1',
            { kind: 'RenderSurface', classes: ['RenderSurface'] },
          ),
        )
      }
      case 1: {
        const [v0] = args
        return RenderSurface.wrap(
          SdkReturn.check(
            Raw.RenderSurface.new(v0.native),
            'RenderSurface.new .emmylua/RenderSurface.d.lua:19 #1',
            { kind: 'RenderSurface', classes: ['RenderSurface'] },
          ),
        )
      }
    }
  }

  /** 用 parentTexture 创建 RenderSurface。 */
  public static create(...args: [parentTexture: Texture]): RenderSurface
  /** 创建使用默认参数的 RenderSurface。 */
  public static create(...args: []): RenderSurface
  public static create(...values: [parentTexture: Texture] | []): RenderSurface {
    switch (values.length) {
      case 0: {
        return RenderSurface.wrap(
          SdkReturn.check(Raw.RenderSurface(), 'RenderSurface .emmylua/RenderSurface.d.lua:7 #1', {
            kind: 'RenderSurface',
            classes: ['RenderSurface'],
          }),
        )
      }
      case 1: {
        const [arg0] = values
        return RenderSurface.wrap(
          SdkReturn.check(
            Raw.RenderSurface(arg0.native),
            'RenderSurface .emmylua/RenderSurface.d.lua:6 #1',
            { kind: 'RenderSurface', classes: ['RenderSurface'] },
          ),
        )
      }
    }
  }
}

/**
 * Procedural geometry，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ProceduralGeometry {
  declare private readonly __ProceduralGeometry: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): RefCounted {
    return RefCounted.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.ProceduralGeometry
  private constructor(value: Raw.ProceduralGeometry) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ProceduralGeometry): ProceduralGeometry {
    return new ProceduralGeometry(value)
  }
  /** Set ProceduralGeometry convert handedness. */
  public SetConvertHandedness(enable: boolean): void {
    const [result] = this.native.SetConvertHandedness(enable)
    SdkReturn.check(
      result,
      'ProceduralGeometry:SetConvertHandedness .emmylua/ProceduralGeometry.d.lua:9 #1',
      { kind: 'nil' },
    )
  }
  /** Set ProceduralGeometry dynamic. */
  public SetDynamic(enable: boolean): void {
    const [result] = this.native.SetDynamic(enable)
    SdkReturn.check(
      result,
      'ProceduralGeometry:SetDynamic .emmylua/ProceduralGeometry.d.lua:13 #1',
      { kind: 'nil' },
    )
  }
  /** Set ProceduralGeometry shadowed. */
  public SetShadowed(enable: boolean): void {
    const [result] = this.native.SetShadowed(enable)
    SdkReturn.check(
      result,
      'ProceduralGeometry:SetShadowed .emmylua/ProceduralGeometry.d.lua:17 #1',
      { kind: 'nil' },
    )
  }
  /** Set ProceduralGeometry generate tangents. */
  public SetGenerateTangents(enable: boolean): void {
    const [result] = this.native.SetGenerateTangents(enable)
    SdkReturn.check(
      result,
      'ProceduralGeometry:SetGenerateTangents .emmylua/ProceduralGeometry.d.lua:21 #1',
      { kind: 'nil' },
    )
  }
  /**
   * Transform by an affine matrix in the geometry's own coordinates (engine axes). Normals stay perpendicular to
   * the surface, and a mirroring matrix (negative determinant) also reverses winding so faces keep facing outward.
   */
  public ApplyMatrix4(matrix: Matrix3x4): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        this.native.ApplyMatrix4(matrix.native),
        'ProceduralGeometry:ApplyMatrix4 .emmylua/ProceduralGeometry.d.lua:27 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Rotate in the geometry's own coordinates (engine axes). */
  public ApplyQuaternion(rotation: Quaternion): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        this.native.ApplyQuaternion(rotation.native),
        'ProceduralGeometry:ApplyQuaternion .emmylua/ProceduralGeometry.d.lua:32 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Translate in the geometry's own coordinates (engine axes). */
  public Translate(x: number, y: number, z: number): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        this.native.Translate(x, y, z),
        'ProceduralGeometry:Translate .emmylua/ProceduralGeometry.d.lua:39 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Scale per axis in the geometry's own coordinates (engine axes). */
  public Scale(x: number, y: number, z: number): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        this.native.Scale(x, y, z),
        'ProceduralGeometry:Scale .emmylua/ProceduralGeometry.d.lua:46 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /**
   * Recompute smooth normals from the triangles. By default only vertices shared through the index buffer are
   * smoothed, so a box keeps its hard edges. With weldPositions, all vertices at the same position share one
   * normal: seams close, but hard edges such as box corners get rounded too (ToCreasedNormals() keeps them).
   */
  public ComputeVertexNormals(...options: [weldPositions?: boolean]): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        this.native.ComputeVertexNormals(...options),
        'ProceduralGeometry:ComputeVertexNormals .emmylua/ProceduralGeometry.d.lua:53 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /**
   * Scale the UVs so one UV unit spans `meters` on the surface (default 1), for textures that tile by real size.
   * Each UV island scales u and v separately by its average length per UV unit: box faces, cylinder sides and
   * caps, lathe and tube surfaces get UVs in metres; spheres and cones, whose scale varies, get the average. UV
   * seams and hard edges keep their islands apart. Uses the current positions, so call it after scaling.
   * Tangents are refreshed. `meters` must be greater than 0.
   */
  public ScaleUVToMeters(...options: [meters?: number]): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        this.native.ScaleUVToMeters(...options),
        'ProceduralGeometry:ScaleUVToMeters .emmylua/ProceduralGeometry.d.lua:62 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Return a deep copy. */
  public Clone(): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        this.native.Clone(),
        'ProceduralGeometry:Clone .emmylua/ProceduralGeometry.d.lua:74 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Replace every vertex color. */
  public SetVertexColor(color: Color): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        this.native.SetVertexColor(color.native),
        'ProceduralGeometry:SetVertexColor .emmylua/ProceduralGeometry.d.lua:79 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Multiply every vertex color by color (missing colors start as white), on top of earlier color operations. */
  public MultiplyVertexColor(color: Color): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        this.native.MultiplyVertexColor(color.native),
        'ProceduralGeometry:MultiplyVertexColor .emmylua/ProceduralGeometry.d.lua:84 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /**
   * Bind every vertex rigidly to skeleton bone boneIndex (0-based, at most 255) with full weight, replacing an
   * earlier binding. Only ToModel(skeleton) uses the binding. MergeGeometries() keeps it and binds the inputs that
   * have none to bone 0.
   */
  public SetBone(boneIndex: number): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        this.native.SetBone(boneIndex),
        'ProceduralGeometry:SetBone .emmylua/ProceduralGeometry.d.lua:91 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Fill custom geometry on ProceduralGeometry using geometry. */
  public FillCustomGeometry(geometry: CustomGeometry): boolean {
    return SdkReturn.check(
      this.native.FillCustomGeometry(geometry.native),
      'ProceduralGeometry:FillCustomGeometry .emmylua/ProceduralGeometry.d.lua:138 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ProceduralGeometry vertex count. */
  public GetVertexCount(): number {
    return SdkReturn.check(
      this.native.GetVertexCount(),
      'ProceduralGeometry:GetVertexCount .emmylua/ProceduralGeometry.d.lua:141 #1',
      { kind: 'integer' },
    )
  }
  /** Return ProceduralGeometry index count. */
  public GetIndexCount(): number {
    return SdkReturn.check(
      this.native.GetIndexCount(),
      'ProceduralGeometry:GetIndexCount .emmylua/ProceduralGeometry.d.lua:144 #1',
      { kind: 'integer' },
    )
  }
  /** Return ProceduralGeometry group count. */
  public GetGroupCount(): number {
    return SdkReturn.check(
      this.native.GetGroupCount(),
      'ProceduralGeometry:GetGroupCount .emmylua/ProceduralGeometry.d.lua:147 #1',
      { kind: 'integer' },
    )
  }
  /** Bounding box in engine space (matches the Model produced by ToModel()). */
  public GetBoundingBox(): BoundingBox {
    return BoundingBox.wrap(
      SdkReturn.check(
        this.native.GetBoundingBox(),
        'ProceduralGeometry:GetBoundingBox .emmylua/ProceduralGeometry.d.lua:151 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  /** Whether the data has been baked into engine space by an edit or merge. */
  public IsBaked(): boolean {
    return SdkReturn.check(
      this.native.IsBaked(),
      'ProceduralGeometry:IsBaked .emmylua/ProceduralGeometry.d.lua:155 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Map every UV to uv * scale + offset, component-wise: for example to place a 0..1 mapping inside a rectangle of
   * an atlas texture, or to repeat a texture. Tangents are refreshed; a negative scale component mirrors the
   * mapping. No-op without UVs. Every component must be a finite number.
   */
  public TransformUV(...args: [scale: Vector2]): ProceduralGeometry
  /**
   * Map every UV to uv * scale + offset, component-wise: for example to place a 0..1 mapping inside a rectangle of
   * an atlas texture, or to repeat a texture. Tangents are refreshed; a negative scale component mirrors the
   * mapping. No-op without UVs. Every component must be a finite number.
   */
  public TransformUV(...args: [scale: Vector2, offset: Vector2]): ProceduralGeometry
  public TransformUV(scale: Vector2, ...options: [] | [offset: Vector2]): ProceduralGeometry {
    switch (options.length) {
      case 0: {
        return ProceduralGeometry.wrap(
          SdkReturn.check(
            this.native.TransformUV(scale.native),
            'ProceduralGeometry:TransformUV .emmylua/ProceduralGeometry.d.lua:70 #1',
            { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
          ),
        )
      }
      case 1: {
        const [offset] = options
        return ProceduralGeometry.wrap(
          SdkReturn.check(
            this.native.TransformUV(scale.native, offset.native),
            'ProceduralGeometry:TransformUV .emmylua/ProceduralGeometry.d.lua:70 #1',
            { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
          ),
        )
      }
    }
  }

  /**
   * Build a Model. With a skeleton the model is skinned for an AnimatedModel: it carries the bone bindings (see
   * SetBone(); unbound vertices use bone 0) and a copy of the skeleton whose bones get bounding boxes around their
   * vertices, which AnimatedModel culls with. Returns Lua nil, logging an error, when the skeleton is empty or has
   * more than 256 bones, or a bound bone index is out of its range.
   * 封装要求返回有效对象，原生返回空值时会触发 SDK 返回值检查。
   */
  public ToModel(...args: []): Model
  /**
   * Build a Model. With a skeleton the model is skinned for an AnimatedModel: it carries the bone bindings (see
   * SetBone(); unbound vertices use bone 0) and a copy of the skeleton whose bones get bounding boxes around their
   * vertices, which AnimatedModel culls with. Returns Lua nil, logging an error, when the skeleton is empty or has
   * more than 256 bones, or a bound bone index is out of its range.
   * 封装要求返回有效对象，原生返回空值时会触发 SDK 返回值检查。
   */
  public ToModel(...args: [skeleton: Skeleton]): Model
  public ToModel(...options: [] | [skeleton: Skeleton]): Model {
    switch (options.length) {
      case 0: {
        return Model.wrap(
          SdkReturn.check(
            this.native.ToModel(),
            'ProceduralGeometry:ToModel .emmylua/ProceduralGeometry.d.lua:134 #1',
            { kind: 'Model', classes: ['Model'] },
          ),
        )
      }
      case 1: {
        const [skeleton] = options
        return Model.wrap(
          SdkReturn.check(
            this.native.ToModel(skeleton.native),
            'ProceduralGeometry:ToModel .emmylua/ProceduralGeometry.d.lua:134 #1',
            { kind: 'Model', classes: ['Model'] },
          ),
        )
      }
    }
  }
  /**
   * Multiply vertex RGB by base + range * noise, with noise in [0, 1) sampled at the current vertex positions.
   * Fields (default): scale (1) noise frequency, a number or a per-axis Vector3 (a zero component ignores that
   * axis: Vector3(4, 0, 4) varies only across X and Z); base (0.8) factor where the noise is 0; range (0.2) added
   * where the noise is 1; seed (0) integer in [0, 4294967295], the same seed always gives the same pattern.
   */
  public ApplyNoiseColor(options?: NoiseColorOptions): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        this.native.ApplyNoiseColor(options?.native),
        'ProceduralGeometry:ApplyNoiseColor .emmylua/ProceduralGeometry.d.lua:99 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }

  /**
   * Multiply vertex colors by a linear blend from colorFrom to colorTo along axis, at the current vertex positions.
   * Fields (default): axis (Vector3.UP, normalized); from (0) and to (1) are positions along the axis, that is
   * dot(position, axis): at or below from the factor is colorFrom, at or above to it is colorTo; colorFrom and
   * colorTo (both Color.WHITE, so pass at least one of them or nothing changes).
   */
  public ApplyGradientColor(options?: GradientColorOptions): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        this.native.ApplyGradientColor(options?.native),
        'ProceduralGeometry:ApplyGradientColor .emmylua/ProceduralGeometry.d.lua:107 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }

  /**
   * Multiply vertex RGB by a grime pattern computed from the current vertex positions and normals: call it on the
   * assembled prop in its own coordinates, with the ground at y = 0. Fields (default): strength (1) 0 = no effect,
   * 1 = full effect; seed (0) integer pattern seed; largeScale (1.9) and largeAmount (0.18) frequency and darkening
   * of the large blotches; smallScale (9) and smallAmount (0.08) the same for fine speckles; upFacingAmount (0.24)
   * extra darkening that grows from up-facing to down-facing faces; groundHeight (0.2) height of the dirt band above
   * y = 0 (<= 0 disables it); groundDarken (0.42) darkening at y = 0; groundTint (Color(1, 0.95, 0.88)) color
   * multiplier reached at y = 0, which warms the band.
   */
  public ApplyGrime(options?: GrimeOptions): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        this.native.ApplyGrime(options?.native),
        'ProceduralGeometry:ApplyGrime .emmylua/ProceduralGeometry.d.lua:118 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /**
   * Move every vertex through fn(x, y, z), which returns the new position as x, y, z or as a Vector3. Positions are
   * in the geometry's own coordinates (engine axes). One Lua call per vertex: keep it to parts with a few hundred
   * vertices, and do not edit or delete this geometry inside fn. Tangents and the bounding box are refreshed
   * afterwards; normals are not, so call ComputeVertexNormals() when the shape changes noticeably.
   */
  public Deform(
    transform: (this: void, x: number, y: number, z: number) => Vector3,
  ): ProceduralGeometry {
    const deform = function (
      this: void,
      x: number,
      y: number,
      z: number,
    ): Raw.LuaMultiReturn<[Raw.Vector3, undefined, undefined]> {
      return $multi(transform(x, y, z).native, undefined, undefined)
    }
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        this.native.Deform(deform),
        'ProceduralGeometry:Deform .emmylua/ProceduralGeometry.d.lua:126 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }

  /** Plane geometry using width, height, widthSegments, heightSegments. */
  public static PlaneGeometry(
    ...options: [width?: number, height?: number, widthSegments?: number, heightSegments?: number]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.PlaneGeometry(...options),
        'PlaneGeometry .emmylua/ProceduralGeometry.d.lua:164 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Box geometry using width, height, depth, widthSegments, heightSegments, depthSegments. */
  public static BoxGeometry(
    ...options: [
      width?: number,
      height?: number,
      depth?: number,
      widthSegments?: number,
      heightSegments?: number,
      depthSegments?: number,
    ]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.BoxGeometry(...options),
        'BoxGeometry .emmylua/ProceduralGeometry.d.lua:173 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Sphere geometry using radius, widthSegments, heightSegments, phiStart, phiLength, thetaStart, thetaLength. */
  public static SphereGeometry(
    ...options: [
      radius?: number,
      widthSegments?: number,
      heightSegments?: number,
      phiStart?: number,
      phiLength?: number,
      thetaStart?: number,
      thetaLength?: number,
    ]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.SphereGeometry(...options),
        'SphereGeometry .emmylua/ProceduralGeometry.d.lua:183 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Cylinder geometry using radiusTop, radiusBottom, height, radialSegments, heightSegments, openEnded, thetaStart, thetaLength. */
  public static CylinderGeometry(
    ...options: [
      radiusTop?: number,
      radiusBottom?: number,
      height?: number,
      radialSegments?: number,
      heightSegments?: number,
      openEnded?: boolean,
      thetaStart?: number,
      thetaLength?: number,
    ]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.CylinderGeometry(...options),
        'CylinderGeometry .emmylua/ProceduralGeometry.d.lua:194 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Cone geometry using radius, height, radialSegments, heightSegments, openEnded, thetaStart, thetaLength. */
  public static ConeGeometry(
    ...options: [
      radius?: number,
      height?: number,
      radialSegments?: number,
      heightSegments?: number,
      openEnded?: boolean,
      thetaStart?: number,
      thetaLength?: number,
    ]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.ConeGeometry(...options),
        'ConeGeometry .emmylua/ProceduralGeometry.d.lua:204 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Circle geometry using radius, segments, thetaStart, thetaLength. */
  public static CircleGeometry(
    ...options: [radius?: number, segments?: number, thetaStart?: number, thetaLength?: number]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.CircleGeometry(...options),
        'CircleGeometry .emmylua/ProceduralGeometry.d.lua:211 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Ring geometry using innerRadius, outerRadius, thetaSegments, phiSegments, thetaStart, thetaLength. */
  public static RingGeometry(
    ...options: [
      innerRadius?: number,
      outerRadius?: number,
      thetaSegments?: number,
      phiSegments?: number,
      thetaStart?: number,
      thetaLength?: number,
    ]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.RingGeometry(...options),
        'RingGeometry .emmylua/ProceduralGeometry.d.lua:220 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Torus geometry using radius, tube, radialSegments, tubularSegments, arc. */
  public static TorusGeometry(
    ...options: [
      radius?: number,
      tube?: number,
      radialSegments?: number,
      tubularSegments?: number,
      arc?: number,
    ]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.TorusGeometry(...options),
        'TorusGeometry .emmylua/ProceduralGeometry.d.lua:228 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Tetrahedron geometry using radius, detail. */
  public static TetrahedronGeometry(
    ...options: [radius?: number, detail?: number]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.TetrahedronGeometry(...options),
        'TetrahedronGeometry .emmylua/ProceduralGeometry.d.lua:233 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Octahedron geometry using radius, detail. */
  public static OctahedronGeometry(
    ...options: [radius?: number, detail?: number]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.OctahedronGeometry(...options),
        'OctahedronGeometry .emmylua/ProceduralGeometry.d.lua:238 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Icosahedron geometry using radius, detail. */
  public static IcosahedronGeometry(
    ...options: [radius?: number, detail?: number]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.IcosahedronGeometry(...options),
        'IcosahedronGeometry .emmylua/ProceduralGeometry.d.lua:243 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Dodecahedron geometry using radius, detail. */
  public static DodecahedronGeometry(
    ...options: [radius?: number, detail?: number]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.DodecahedronGeometry(...options),
        'DodecahedronGeometry .emmylua/ProceduralGeometry.d.lua:248 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Polyhedron geometry using vertices, indices, radius, detail. */
  public static PolyhedronGeometry(
    vertices: ReadonlyArray<number>,
    indices: ReadonlyArray<number>,
    ...options: [radius?: number, detail?: number]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.PolyhedronGeometry(vertices, indices, ...options),
        'PolyhedronGeometry .emmylua/ProceduralGeometry.d.lua:255 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Wireframe geometry using geometry. */
  public static WireframeGeometry(geometry: ProceduralGeometry): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.WireframeGeometry(geometry.native),
        'WireframeGeometry .emmylua/ProceduralGeometry.d.lua:265 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Edges geometry using geometry, thresholdAngle. */
  public static EdgesGeometry(
    geometry: ProceduralGeometry,
    ...options: [thresholdAngle?: number]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.EdgesGeometry(geometry.native, ...options),
        'EdgesGeometry .emmylua/ProceduralGeometry.d.lua:270 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Box line geometry using width, height, depth, widthSegments, heightSegments, depthSegments. */
  public static BoxLineGeometry(
    ...options: [
      width?: number,
      height?: number,
      depth?: number,
      widthSegments?: number,
      heightSegments?: number,
      depthSegments?: number,
    ]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.BoxLineGeometry(...options),
        'BoxLineGeometry .emmylua/ProceduralGeometry.d.lua:279 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Torus knot geometry using radius, tube, tubularSegments, radialSegments, p, q. */
  public static TorusKnotGeometry(
    ...options: [
      radius?: number,
      tube?: number,
      tubularSegments?: number,
      radialSegments?: number,
      p?: number,
      q?: number,
    ]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.TorusKnotGeometry(...options),
        'TorusKnotGeometry .emmylua/ProceduralGeometry.d.lua:288 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Lathe geometry using points, segments, phiStart, phiLength. */
  public static LatheGeometry(
    points: ReadonlyArray<Vector2>,
    ...options: [segments?: number, phiStart?: number, phiLength?: number]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.LatheGeometry(
          points.map((v) => v.native),
          ...options,
        ),
        'LatheGeometry .emmylua/ProceduralGeometry.d.lua:295 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Tube geometry using points, tubularSegments, radius, radialSegments, closed. */
  public static TubeGeometry(
    points: ReadonlyArray<Vector3>,
    ...options: [
      tubularSegments?: number,
      radius?: number,
      radialSegments?: number,
      closed?: boolean,
    ]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.TubeGeometry(
          points.map((v) => v.native),
          ...options,
        ),
        'TubeGeometry .emmylua/ProceduralGeometry.d.lua:303 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Capsule geometry using radius, height, capSegments, radialSegments, heightSegments. */
  public static CapsuleGeometry(
    ...options: [
      radius?: number,
      height?: number,
      capSegments?: number,
      radialSegments?: number,
      heightSegments?: number,
    ]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.CapsuleGeometry(...options),
        'CapsuleGeometry .emmylua/ProceduralGeometry.d.lua:311 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Rounded box geometry using width, height, depth, segments, radius. */
  public static RoundedBoxGeometry(
    ...options: [
      width?: number,
      height?: number,
      depth?: number,
      segments?: number,
      radius?: number,
    ]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.RoundedBoxGeometry(...options),
        'RoundedBoxGeometry .emmylua/ProceduralGeometry.d.lua:319 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Convex geometry using points. */
  public static ConvexGeometry(points: ReadonlyArray<Vector3>): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.ConvexGeometry(points.map((v) => v.native)),
        'ConvexGeometry .emmylua/ProceduralGeometry.d.lua:323 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Shape geometry using contour. */
  public static ShapeGeometry(contour: ReadonlyArray<Vector2>): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.ShapeGeometry(contour.map((v) => v.native)),
        'ShapeGeometry .emmylua/ProceduralGeometry.d.lua:332 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Extrude geometry using contour, depth. */
  public static ExtrudeGeometry(
    contour: ReadonlyArray<Vector2>,
    ...options: [depth?: number]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.ExtrudeGeometry(
          contour.map((v) => v.native),
          ...options,
        ),
        'ExtrudeGeometry .emmylua/ProceduralGeometry.d.lua:337 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Decal geometry using mesh, position, orientation, size. */
  public static DecalGeometry(
    mesh: ProceduralGeometry,
    position: Vector3,
    orientation: Quaternion,
    size: Vector3,
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.DecalGeometry(mesh.native, position.native, orientation.native, size.native),
        'DecalGeometry .emmylua/ProceduralGeometry.d.lua:344 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Teapot geometry using size, segments, bottom, lid, body, fitLid, blinn. */
  public static TeapotGeometry(
    ...options: [
      size?: number,
      segments?: number,
      bottom?: boolean,
      lid?: boolean,
      body?: boolean,
      fitLid?: boolean,
      blinn?: boolean,
    ]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.TeapotGeometry(...options),
        'TeapotGeometry .emmylua/ProceduralGeometry.d.lua:354 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /**
   * Box with narrow flat chamfers on every edge and corner (chamfer defaults to 0.008 and is clamped to 90% of the
   * smallest half extent), which gives soft highlights along the edges. UVs are in length units (one UV unit per
   * meter), so a tiling texture keeps one density on every face; textures meant to cover a whole face once do not
   * fit. 96 vertices, 44 triangles.
   */
  public static ChamferBoxGeometry(
    ...options: [width?: number, height?: number, depth?: number, chamfer?: number]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.ChamferBoxGeometry(...options),
        'ChamferBoxGeometry .emmylua/ProceduralGeometry.d.lua:365 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /**
   * Return a copy in which vertices whose position, normal, UV and color all match within tolerance (default 1e-4)
   * are merged (three.js mergeVertices). Vertices on hard edges differ in normal and stay separate.
   */
  public static MergeVertices(
    geometry: ProceduralGeometry,
    ...options: [tolerance?: number]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.MergeVertices(geometry.native, ...options),
        'MergeVertices .emmylua/ProceduralGeometry.d.lua:381 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /**
   * Return a copy whose normals are smoothed across faces meeting at less than creaseAngle radians (default pi / 3)
   * and stay hard above it (three.js toCreasedNormals). The result is non-indexed: three vertices per triangle.
   */
  public static ToCreasedNormals(
    geometry: ProceduralGeometry,
    ...options: [creaseAngle?: number]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.ToCreasedNormals(geometry.native, ...options),
        'ToCreasedNormals .emmylua/ProceduralGeometry.d.lua:388 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /** Parametric geometry using functionName, slices, stacks. */
  public static ParametricGeometry(
    functionName: string,
    ...options: [slices?: number, stacks?: number]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.ParametricGeometry(functionName, ...options),
        'ParametricGeometry .emmylua/ProceduralGeometry.d.lua:261 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /**
   * Loft geometry using sections, closedSections.
   * @param sections - Array of cross-sections, each a Lua array of Vector3 (uniform length)
   */
  public static LoftGeometry(
    sections: ReadonlyArray<ReadonlyArray<Vector3>>,
    ...options: [closedSections?: boolean]
  ): ProceduralGeometry {
    return ProceduralGeometry.wrap(
      SdkReturn.check(
        Raw.LoftGeometry(
          sections.map((section) => section.map((point) => point.native)),
          ...options,
        ),
        'LoftGeometry .emmylua/ProceduralGeometry.d.lua:328 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  /**
   * Concatenate geometries into a new one (three.js mergeGeometries); the inputs are not modified. With useGroups,
   * entry i becomes material group i - 1, which is sub-geometry i - 1 of ToModel(). Unlike three.js, the inputs may
   * have different attributes: when any input has vertex colors the others get white ones, and missing UVs become
   * zero. Returns Option.None() (and logs an error) when triangle and line geometries are mixed.
   */
  public static MergeGeometries(
    geometries: ReadonlyArray<ProceduralGeometry>,
    ...options: [useGroups?: boolean]
  ): Option<ProceduralGeometry> {
    return Option.fromUndefined(
      SdkReturn.check(
        Raw.MergeGeometries(
          geometries.map((item) => item.native),
          ...options,
        ),
        'MergeGeometries .emmylua/ProceduralGeometry.d.lua:374 #1',
        {
          kind: 'union',
          alternatives: [
            { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
            { kind: 'nil' },
          ],
        },
      ),
    ).map((item) => ProceduralGeometry.wrap(item))
  }
}

/**
 * Compute buffer，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ComputeBuffer {
  declare private readonly __ComputeBuffer: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.ComputeBuffer
  private constructor(value: Raw.ComputeBuffer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ComputeBuffer): ComputeBuffer {
    return new ComputeBuffer(value)
  }
  /** Allocate zero-initialized storage with 1..2^24 elements; failure preserves previous storage. */
  public SetSize(elementType: string, count: number): boolean {
    return SdkReturn.check(
      this.native.SetSize(elementType, count),
      'ComputeBuffer:SetSize .emmylua/ComputeDispatch.d.lua:35 #1',
      { kind: 'boolean' },
    )
  }
  /** Release storage and invalidate queued bindings. */
  public Release(): void {
    const [result] = this.native.Release()
    SdkReturn.check(result, 'ComputeBuffer:Release .emmylua/ComputeDispatch.d.lua:46 #1', {
      kind: 'nil',
    })
  }
  /** Return the element spelling used by shader buffer declarations. */
  public GetElementType(): string {
    return SdkReturn.check(
      this.native.GetElementType(),
      'ComputeBuffer:GetElementType .emmylua/ComputeDispatch.d.lua:50 #1',
      { kind: 'string' },
    )
  }
  /** Return the allocated element count. */
  public GetCount(): number {
    return SdkReturn.check(
      this.native.GetCount(),
      'ComputeBuffer:GetCount .emmylua/ComputeDispatch.d.lua:54 #1',
      { kind: 'integer' },
    )
  }
  /** Return the element size in bytes. */
  public GetStride(): number {
    return SdkReturn.check(
      this.native.GetStride(),
      'ComputeBuffer:GetStride .emmylua/ComputeDispatch.d.lua:58 #1',
      { kind: 'integer' },
    )
  }
  /**
   * Queue an asynchronous snapshot at this point in the compute queue.
   * Lua retains the returned request after completion, rejection or cancellation.
   */
  public RequestReadback(): ComputeReadback {
    return ComputeReadback.wrap(
      SdkReturn.check(
        this.native.RequestReadback(),
        'ComputeBuffer:RequestReadback .emmylua/ComputeDispatch.d.lua:63 #1',
        { kind: 'ComputeReadback', classes: ['ComputeReadback'] },
      ),
    )
  }
  /** Return the most recent allocation error; readback requests carry their own diagnostics. */
  public GetLastError(): string {
    return SdkReturn.check(
      this.native.GetLastError(),
      'ComputeBuffer:GetLastError .emmylua/ComputeDispatch.d.lua:67 #1',
      { kind: 'string' },
    )
  }
  /** 创建使用默认参数的 ComputeBuffer。 */
  public static construct(): ComputeBuffer {
    return ComputeBuffer.wrap(
      SdkReturn.check(
        Raw.ComputeBuffer.new(),
        'ComputeBuffer.new .emmylua/ComputeDispatch.d.lua:29 #1',
        { kind: 'ComputeBuffer', classes: ['ComputeBuffer'] },
      ),
    )
  }
  /** Allocate storage initialized with exactly count * stride bytes. */
  public SetSizeByVectorBuffer(elementType: string, count: number, data: VectorBuffer): boolean {
    return SdkReturn.check(
      this.native.SetSize(elementType, count, data.native),
      'ComputeBuffer:SetSize .emmylua/ComputeDispatch.d.lua:42 #1',
      { kind: 'boolean' },
    )
  }

  /** 创建使用默认参数的 ComputeBuffer。 */
  public static create(): ComputeBuffer {
    return ComputeBuffer.wrap(
      SdkReturn.check(Raw.ComputeBuffer(), 'ComputeBuffer .emmylua/ComputeDispatch.d.lua:26 #1', {
        kind: 'ComputeBuffer',
        classes: ['ComputeBuffer'],
      }),
    )
  }
}

/**
 * Compute dispatch，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ComputeDispatch {
  declare private readonly __ComputeDispatch: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.ComputeDispatch
  private constructor(value: Raw.ComputeDispatch) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ComputeDispatch): ComputeDispatch {
    return new ComputeDispatch(value)
  }
  /** Load and prepare a compute .shader for the active device; failure preserves previous state. */
  public SetShader(resourceName: string): boolean {
    return SdkReturn.check(
      this.native.SetShader(resourceName),
      'ComputeDispatch:SetShader .emmylua/ComputeDispatch.d.lua:80 #1',
      { kind: 'boolean' },
    )
  }
  /** Bind a single-sample Texture2D sampler input. */
  public SetTexture(name: string, texture: Texture): boolean {
    return SdkReturn.check(
      this.native.SetTexture(name, texture.native),
      'ComputeDispatch:SetTexture .emmylua/ComputeDispatch.d.lua:97 #1',
      { kind: 'boolean' },
    )
  }
  /** Bind a linear storage image with matching format, mip and compute-write capability. */
  public SetImage(name: string, texture: Texture, ...options: [mip?: number]): boolean {
    return SdkReturn.check(
      this.native.SetImage(name, texture.native, ...options),
      'ComputeDispatch:SetImage .emmylua/ComputeDispatch.d.lua:104 #1',
      { kind: 'boolean' },
    )
  }
  /** Bind independently created storage with matching element type. */
  public SetBuffer(name: string, buffer: ComputeBuffer): boolean {
    return SdkReturn.check(
      this.native.SetBuffer(name, buffer.native),
      'ComputeDispatch:SetBuffer .emmylua/ComputeDispatch.d.lua:110 #1',
      { kind: 'boolean' },
    )
  }
  /**
   * Create and bind a writable single-mip texture using the declared image format.
   * Lua retains the texture after unbinding or resetting the shader; failure returns Lua nil.
   * 封装要求返回有效对象，原生返回空值时会触发 SDK 返回值检查。
   */
  public CreateImage2D(name: string, width: number, height: number): Texture2D {
    return Texture2D.wrap(
      SdkReturn.check(
        this.native.CreateImage2D(name, width, height),
        'ComputeDispatch:CreateImage2D .emmylua/ComputeDispatch.d.lua:118 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  /**
   * Create and bind zero-initialized storage using the declared element type.
   * Lua retains the buffer after unbinding or resetting the shader; failure returns Lua nil.
   * 封装要求返回有效对象，原生返回空值时会触发 SDK 返回值检查。
   */
  public CreateBuffer(name: string, count: number): ComputeBuffer {
    return ComputeBuffer.wrap(
      SdkReturn.check(
        this.native.CreateBuffer(name, count),
        'ComputeDispatch:CreateBuffer .emmylua/ComputeDispatch.d.lua:125 #1',
        { kind: 'ComputeBuffer', classes: ['ComputeBuffer'] },
      ),
    )
  }
  /** Return the declared local workgroup dimensions, or zero before successful preparation. */
  public GetWorkgroupSize(): IntVector3 {
    return IntVector3.wrap(
      SdkReturn.check(
        this.native.GetWorkgroupSize(),
        'ComputeDispatch:GetWorkgroupSize .emmylua/ComputeDispatch.d.lua:137 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  /** Queue logical threads; padded invocations are masked. Axes must be nonnegative integers. */
  public DispatchThreads(x: number, ...options: [y?: number, z?: number]): boolean {
    return SdkReturn.check(
      this.native.DispatchThreads(x, ...options),
      'ComputeDispatch:DispatchThreads .emmylua/ComputeDispatch.d.lua:144 #1',
      { kind: 'boolean' },
    )
  }
  /** Queue complete workgroups; the shader must guard its own data bounds. */
  public DispatchGroups(x: number, ...options: [y?: number, z?: number]): boolean {
    return SdkReturn.check(
      this.native.DispatchGroups(x, ...options),
      'ComputeDispatch:DispatchGroups .emmylua/ComputeDispatch.d.lua:151 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the most recent preparation, binding or submission error. */
  public GetLastError(): string {
    return SdkReturn.check(
      this.native.GetLastError(),
      'ComputeDispatch:GetLastError .emmylua/ComputeDispatch.d.lua:155 #1',
      { kind: 'string' },
    )
  }
  /** 创建使用默认参数的 ComputeDispatch。 */
  public static construct(): ComputeDispatch {
    return ComputeDispatch.wrap(
      SdkReturn.check(
        Raw.ComputeDispatch.new(),
        'ComputeDispatch.new .emmylua/ComputeDispatch.d.lua:75 #1',
        { kind: 'ComputeDispatch', classes: ['ComputeDispatch'] },
      ),
    )
  }
  /** Bind a compute resource, resetting parameters and bindings after successful preparation. */
  public SetShaderBySurfaceShader(shader: SurfaceShader): boolean {
    return SdkReturn.check(
      this.native.SetShader(shader.native),
      'ComputeDispatch:SetShader .emmylua/ComputeDispatch.d.lua:85 #1',
      { kind: 'boolean' },
    )
  }

  /**
   * Create and bind storage initialized with exactly count * stride bytes.
   * Lua retains the buffer after unbinding or resetting the shader; failure returns Lua nil.
   * 封装要求返回有效对象，原生返回空值时会触发 SDK 返回值检查。
   */
  public CreateBufferByVectorBuffer(
    name: string,
    count: number,
    data: VectorBuffer,
  ): ComputeBuffer {
    return ComputeBuffer.wrap(
      SdkReturn.check(
        this.native.CreateBuffer(name, count, data.native),
        'ComputeDispatch:CreateBuffer .emmylua/ComputeDispatch.d.lua:133 #1',
        { kind: 'ComputeBuffer', classes: ['ComputeBuffer'] },
      ),
    )
  }
  /** Set a uniform by source name; dense Lua tables represent vectors, matrices or uniform arrays. */
  public SetShaderParameter(name: string, value: ComputeShaderValue): boolean {
    return SdkReturn.check(
      this.native.SetShaderParameter(name, value.native),
      'ComputeDispatch:SetShaderParameter .emmylua/ComputeDispatch.d.lua:91 #1',
      { kind: 'boolean' },
    )
  }

  /** 创建使用默认参数的 ComputeDispatch。 */
  public static create(): ComputeDispatch {
    return ComputeDispatch.wrap(
      SdkReturn.check(
        Raw.ComputeDispatch(),
        'ComputeDispatch .emmylua/ComputeDispatch.d.lua:72 #1',
        {
          kind: 'ComputeDispatch',
          classes: ['ComputeDispatch'],
        },
      ),
    )
  }
}

/**
 * Compute readback，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ComputeReadback {
  declare private readonly __ComputeReadback: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.ComputeReadback
  private constructor(value: Raw.ComputeReadback) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ComputeReadback): ComputeReadback {
    return new ComputeReadback(value)
  }
  /** Return whether data or an error is available without waiting for the GPU. */
  public IsReady(): boolean {
    return SdkReturn.check(
      this.native.IsReady(),
      'ComputeReadback:IsReady .emmylua/ComputeDispatch.d.lua:9 #1',
      { kind: 'boolean' },
    )
  }
  /** Return whether the request failed or was cancelled. */
  public HasError(): boolean {
    return SdkReturn.check(
      this.native.HasError(),
      'ComputeReadback:HasError .emmylua/ComputeDispatch.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  /** Return the failure diagnostic, or an empty string. */
  public GetError(): string {
    return SdkReturn.check(
      this.native.GetError(),
      'ComputeReadback:GetError .emmylua/ComputeDispatch.d.lua:17 #1',
      { kind: 'string' },
    )
  }
  /** Return a copy of the completed snapshot, or an empty buffer before success. */
  public GetData(): VectorBuffer {
    return VectorBuffer.wrap(
      SdkReturn.check(
        this.native.GetData(),
        'ComputeReadback:GetData .emmylua/ComputeDispatch.d.lua:21 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
}

/**
 * Environment bake cache rendering interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class EnvironmentBakeCache {
  declare private readonly __EnvironmentBakeCache: never
  /** @internal */
  public readonly native: Raw.EnvironmentBakeCache
  private constructor(value: Raw.EnvironmentBakeCache) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.EnvironmentBakeCache): EnvironmentBakeCache {
    return new EnvironmentBakeCache(value)
  }
  /** Whether gpu bake is enabled for EnvironmentBakeCache. */
  public get gpuBakeEnabled(): boolean {
    return this.native.gpuBakeEnabled
  }
  /** Enable or disable GPU baking (on by default). When off, baking always runs on the CPU; when on but unsupported by the hardware, it falls back to the CPU. */
  public SetGPUBakeEnabled(enabled: boolean): void {
    const [result] = this.native.SetGPUBakeEnabled(enabled)
    SdkReturn.check(
      result,
      'EnvironmentBakeCache:SetGPUBakeEnabled .emmylua/EnvironmentBakeCache.d.lua:11 #1',
      { kind: 'nil' },
    )
  }
  /** Return EnvironmentBakeCache GPU bake enabled. */
  public GetGPUBakeEnabled(): boolean {
    return SdkReturn.check(
      this.native.GetGPUBakeEnabled(),
      'EnvironmentBakeCache:GetGPUBakeEnabled .emmylua/EnvironmentBakeCache.d.lua:14 #1',
      { kind: 'boolean' },
    )
  }
  /** Clear the cache; the next SetSourceTexture bakes again. */
  public ClearCache(): void {
    const [result] = this.native.ClearCache()
    SdkReturn.check(
      result,
      'EnvironmentBakeCache:ClearCache .emmylua/EnvironmentBakeCache.d.lua:18 #1',
      { kind: 'nil' },
    )
  }
  /** 源纹理内容改变后使其缓存失效，以便下次重新处理。 */
  public InvalidateSource(sourceTexture: Texture): void {
    const [result] = this.native.InvalidateSource(sourceTexture.native)
    SdkReturn.check(
      result,
      'EnvironmentBakeCache:InvalidateSource .emmylua/EnvironmentBakeCache.d.lua:24 #1',
      { kind: 'nil' },
    )
  }
  /**
   * Request an IBL + SH bake of the source texture (panorama Texture2D or TextureCube); the result is stored in the cache.
   * Returns whether the result is ready (cache hit).
   */
  public RequestBake(sourceTexture: Texture): boolean {
    return SdkReturn.check(
      this.native.RequestBake(sourceTexture.native),
      'EnvironmentBakeCache:RequestBake .emmylua/EnvironmentBakeCache.d.lua:30 #1',
      { kind: 'boolean' },
    )
  }

  /** Return environment bake cache. */
  public static getInstance(): EnvironmentBakeCache {
    return EnvironmentBakeCache.wrap(
      SdkReturn.check(
        Raw.GetEnvironmentBakeCache(),
        'GetEnvironmentBakeCache .emmylua/EnvironmentBakeCache.d.lua:35 #1',
        { kind: 'EnvironmentBakeCache', classes: ['EnvironmentBakeCache'] },
      ),
    )
  }

  /** 管理烘焙生成的环境光照资源缓存。 */
  public static readonly instance: EnvironmentBakeCache = EnvironmentBakeCache.wrap(
    Raw.environmentBakeCache,
  )
}

/**
 * Spine instance，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SpineInstance {
  declare private readonly __SpineInstance: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.SpineInstance
  private constructor(value: Raw.SpineInstance) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SpineInstance): SpineInstance {
    return new SpineInstance(value)
  }
  /** 从指定数据源加载对象内容。 */
  public Load(skeletonPath: string): boolean {
    return SdkReturn.check(
      this.native.Load(skeletonPath),
      'SpineInstance:Load .emmylua/Spine.d.lua:133 #1',
      { kind: 'boolean' },
    )
  }
  /** Unload on SpineInstance. */
  public Unload(): void {
    const [result] = this.native.Unload()
    SdkReturn.check(result, 'SpineInstance:Unload .emmylua/Spine.d.lua:136 #1', {
      kind: 'nil',
    })
  }
  /** 按给定的时间间隔推进一次更新。 */
  public Update(dt: number): void {
    const [result] = this.native.Update(dt)
    SdkReturn.check(result, 'SpineInstance:Update .emmylua/Spine.d.lua:140 #1', {
      kind: 'nil',
    })
  }
  /** Update SpineInstance world transform. */
  public UpdateWorldTransform(): void {
    const [result] = this.native.UpdateWorldTransform()
    SdkReturn.check(result, 'SpineInstance:UpdateWorldTransform .emmylua/Spine.d.lua:143 #1', {
      kind: 'nil',
    })
  }
  /** Set SpineInstance animation. */
  public SetAnimation(trackIndex: number, name: string, loop: boolean): boolean {
    return SdkReturn.check(
      this.native.SetAnimation(trackIndex, name, loop),
      'SpineInstance:SetAnimation .emmylua/Spine.d.lua:149 #1',
      { kind: 'boolean' },
    )
  }
  /** Add SpineInstance animation. */
  public AddAnimation(trackIndex: number, name: string, loop: boolean, delay: number): boolean {
    return SdkReturn.check(
      this.native.AddAnimation(trackIndex, name, loop, delay),
      'SpineInstance:AddAnimation .emmylua/Spine.d.lua:156 #1',
      { kind: 'boolean' },
    )
  }
  /** Set SpineInstance empty animation. */
  public SetEmptyAnimation(trackIndex: number, mixDuration: number): void {
    const [result] = this.native.SetEmptyAnimation(trackIndex, mixDuration)
    SdkReturn.check(result, 'SpineInstance:SetEmptyAnimation .emmylua/Spine.d.lua:161 #1', {
      kind: 'nil',
    })
  }
  /** Add SpineInstance empty animation. */
  public AddEmptyAnimation(trackIndex: number, mixDuration: number, delay: number): void {
    const [result] = this.native.AddEmptyAnimation(trackIndex, mixDuration, delay)
    SdkReturn.check(result, 'SpineInstance:AddEmptyAnimation .emmylua/Spine.d.lua:167 #1', {
      kind: 'nil',
    })
  }
  /** Clear SpineInstance track. */
  public ClearTrack(trackIndex: number): void {
    const [result] = this.native.ClearTrack(trackIndex)
    SdkReturn.check(result, 'SpineInstance:ClearTrack .emmylua/Spine.d.lua:171 #1', { kind: 'nil' })
  }
  /** Clear SpineInstance tracks. */
  public ClearTracks(): void {
    const [result] = this.native.ClearTracks()
    SdkReturn.check(result, 'SpineInstance:ClearTracks .emmylua/Spine.d.lua:174 #1', {
      kind: 'nil',
    })
  }
  /** Set SpineInstance default mix. */
  public SetDefaultMix(duration: number): void {
    const [result] = this.native.SetDefaultMix(duration)
    SdkReturn.check(result, 'SpineInstance:SetDefaultMix .emmylua/Spine.d.lua:178 #1', {
      kind: 'nil',
    })
  }
  /** Set SpineInstance speed. */
  public SetSpeed(speed: number): void {
    const [result] = this.native.SetSpeed(speed)
    SdkReturn.check(result, 'SpineInstance:SetSpeed .emmylua/Spine.d.lua:182 #1', { kind: 'nil' })
  }
  /** Return SpineInstance speed. */
  public GetSpeed(): number {
    return SdkReturn.check(
      this.native.GetSpeed(),
      'SpineInstance:GetSpeed .emmylua/Spine.d.lua:185 #1',
      { kind: 'number' },
    )
  }
  /** Set SpineInstance time scale. */
  public SetTimeScale(timeScale: number): void {
    const [result] = this.native.SetTimeScale(timeScale)
    SdkReturn.check(result, 'SpineInstance:SetTimeScale .emmylua/Spine.d.lua:189 #1', {
      kind: 'nil',
    })
  }
  /** Return SpineInstance time scale. */
  public GetTimeScale(): number {
    return SdkReturn.check(
      this.native.GetTimeScale(),
      'SpineInstance:GetTimeScale .emmylua/Spine.d.lua:192 #1',
      { kind: 'number' },
    )
  }
  /** Set SpineInstance flip X. */
  public SetFlipX(flip: boolean): void {
    const [result] = this.native.SetFlipX(flip)
    SdkReturn.check(result, 'SpineInstance:SetFlipX .emmylua/Spine.d.lua:196 #1', { kind: 'nil' })
  }
  /** Set SpineInstance flip Y. */
  public SetFlipY(flip: boolean): void {
    const [result] = this.native.SetFlipY(flip)
    SdkReturn.check(result, 'SpineInstance:SetFlipY .emmylua/Spine.d.lua:200 #1', { kind: 'nil' })
  }
  /** Set SpineInstance skin. */
  public SetSkin(skinName: string): void {
    const [result] = this.native.SetSkin(skinName)
    SdkReturn.check(result, 'SpineInstance:SetSkin .emmylua/Spine.d.lua:204 #1', { kind: 'nil' })
  }
  /** Set SpineInstance to setup pose. */
  public SetToSetupPose(): void {
    const [result] = this.native.SetToSetupPose()
    SdkReturn.check(result, 'SpineInstance:SetToSetupPose .emmylua/Spine.d.lua:207 #1', {
      kind: 'nil',
    })
  }
  /** Set SpineInstance bones to setup pose. */
  public SetBonesToSetupPose(): void {
    const [result] = this.native.SetBonesToSetupPose()
    SdkReturn.check(result, 'SpineInstance:SetBonesToSetupPose .emmylua/Spine.d.lua:210 #1', {
      kind: 'nil',
    })
  }
  /** Set SpineInstance slots to setup pose. */
  public SetSlotsToSetupPose(): void {
    const [result] = this.native.SetSlotsToSetupPose()
    SdkReturn.check(result, 'SpineInstance:SetSlotsToSetupPose .emmylua/Spine.d.lua:213 #1', {
      kind: 'nil',
    })
  }
  /** 设置当前对象的位置。 */
  public SetPosition(x: number, y: number): void {
    const [result] = this.native.SetPosition(x, y)
    SdkReturn.check(result, 'SpineInstance:SetPosition .emmylua/Spine.d.lua:218 #1', {
      kind: 'nil',
    })
  }
  /** 设置当前对象的缩放系数。 */
  public SetScale(scaleX: number, scaleY: number): void {
    const [result] = this.native.SetScale(scaleX, scaleY)
    SdkReturn.check(result, 'SpineInstance:SetScale .emmylua/Spine.d.lua:223 #1', { kind: 'nil' })
  }
  /** Find SpineInstance bone. */
  public FindBone(name: string): SpineBone {
    return SpineBone.wrap(
      SdkReturn.check(
        this.native.FindBone(name),
        'SpineInstance:FindBone .emmylua/Spine.d.lua:227 #1',
        { kind: 'SpineBone', classes: ['SpineBone'] },
      ),
    )
  }
  /** Find SpineInstance slot. */
  public FindSlot(name: string): SpineSlot {
    return SpineSlot.wrap(
      SdkReturn.check(
        this.native.FindSlot(name),
        'SpineInstance:FindSlot .emmylua/Spine.d.lua:231 #1',
        { kind: 'SpineSlot', classes: ['SpineSlot'] },
      ),
    )
  }
  /**
   * instance:SetColor(r, g, b, a) — values 0.0-1.0
   * @param options - a — Alpha; defaults to 1 (fully opaque)
   */
  public SetColor(r: number, g: number, b: number, ...options: [a?: number]): void {
    const [result] = this.native.SetColor(r, g, b, ...options)
    SdkReturn.check(result, 'SpineInstance:SetColor .emmylua/Spine.d.lua:239 #1', { kind: 'nil' })
  }
  /** local r, g, b, a = instance:GetColor() */
  public GetColor(): void {
    const [result] = this.native.GetColor()
    SdkReturn.check(result, 'SpineInstance:GetColor .emmylua/Spine.d.lua:243 #1', {
      kind: 'nil',
    })
  }
  /** Return SpineInstance data width. */
  public GetDataWidth(): number {
    return SdkReturn.check(
      this.native.GetDataWidth(),
      'SpineInstance:GetDataWidth .emmylua/Spine.d.lua:246 #1',
      { kind: 'number' },
    )
  }
  /** Return SpineInstance data height. */
  public GetDataHeight(): number {
    return SdkReturn.check(
      this.native.GetDataHeight(),
      'SpineInstance:GetDataHeight .emmylua/Spine.d.lua:249 #1',
      { kind: 'number' },
    )
  }
  /** Return SpineInstance data X. */
  public GetDataX(): number {
    return SdkReturn.check(
      this.native.GetDataX(),
      'SpineInstance:GetDataX .emmylua/Spine.d.lua:252 #1',
      { kind: 'number' },
    )
  }
  /** Return SpineInstance data Y. */
  public GetDataY(): number {
    return SdkReturn.check(
      this.native.GetDataY(),
      'SpineInstance:GetDataY .emmylua/Spine.d.lua:255 #1',
      { kind: 'number' },
    )
  }
  /** Check whether SpineInstance is loaded. */
  public IsLoaded(): boolean {
    return SdkReturn.check(
      this.native.IsLoaded(),
      'SpineInstance:IsLoaded .emmylua/Spine.d.lua:258 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether SpineInstance is animation complete. */
  public IsAnimationComplete(trackIndex: number): boolean {
    return SdkReturn.check(
      this.native.IsAnimationComplete(trackIndex),
      'SpineInstance:IsAnimationComplete .emmylua/Spine.d.lua:262 #1',
      { kind: 'boolean' },
    )
  }
  /** Return SpineInstance track time. */
  public GetTrackTime(trackIndex: number): number {
    return SdkReturn.check(
      this.native.GetTrackTime(trackIndex),
      'SpineInstance:GetTrackTime .emmylua/Spine.d.lua:266 #1',
      { kind: 'number' },
    )
  }
  /** Return SpineInstance animation duration. */
  public GetAnimationDuration(trackIndex: number): number {
    return SdkReturn.check(
      this.native.GetAnimationDuration(trackIndex),
      'SpineInstance:GetAnimationDuration .emmylua/Spine.d.lua:270 #1',
      { kind: 'number' },
    )
  }
  /** Return SpineInstance track alpha. */
  public GetTrackAlpha(trackIndex: number): number {
    return SdkReturn.check(
      this.native.GetTrackAlpha(trackIndex),
      'SpineInstance:GetTrackAlpha .emmylua/Spine.d.lua:274 #1',
      { kind: 'number' },
    )
  }
  /** Set SpineInstance track alpha. */
  public SetTrackAlpha(trackIndex: number, alpha: number): void {
    const [result] = this.native.SetTrackAlpha(trackIndex, alpha)
    SdkReturn.check(result, 'SpineInstance:SetTrackAlpha .emmylua/Spine.d.lua:279 #1', {
      kind: 'nil',
    })
  }
  /** Set SpineInstance premultiplied alpha. */
  public SetPremultipliedAlpha(pma: boolean): void {
    const [result] = this.native.SetPremultipliedAlpha(pma)
    SdkReturn.check(result, 'SpineInstance:SetPremultipliedAlpha .emmylua/Spine.d.lua:283 #1', {
      kind: 'nil',
    })
  }
  /** Check whether SpineInstance is premultiplied alpha. */
  public IsPremultipliedAlpha(): boolean {
    return SdkReturn.check(
      this.native.IsPremultipliedAlpha(),
      'SpineInstance:IsPremultipliedAlpha .emmylua/Spine.d.lua:286 #1',
      { kind: 'boolean' },
    )
  }
  /** Return SpineInstance animation names. */
  public GetAnimationNames(): ReadonlyArray<string> {
    return SdkReturn.check(
      this.native.GetAnimationNames(),
      'SpineInstance:GetAnimationNames .emmylua/Spine.d.lua:289 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** Return SpineInstance skin names. */
  public GetSkinNames(): ReadonlyArray<string> {
    return SdkReturn.check(
      this.native.GetSkinNames(),
      'SpineInstance:GetSkinNames .emmylua/Spine.d.lua:292 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** Return SpineInstance bone names. */
  public GetBoneNames(): ReadonlyArray<string> {
    return SdkReturn.check(
      this.native.GetBoneNames(),
      'SpineInstance:GetBoneNames .emmylua/Spine.d.lua:295 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** Return SpineInstance slot names. */
  public GetSlotNames(): ReadonlyArray<string> {
    return SdkReturn.check(
      this.native.GetSlotNames(),
      'SpineInstance:GetSlotNames .emmylua/Spine.d.lua:298 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  /** Set SpineInstance attachment. */
  public SetAttachment(slotName: string, attachmentName: string): void {
    const [result] = this.native.SetAttachment(slotName, attachmentName)
    SdkReturn.check(result, 'SpineInstance:SetAttachment .emmylua/Spine.d.lua:303 #1', {
      kind: 'nil',
    })
  }
  /** Set SpineInstance mix. */
  public SetMix(fromAnim: string, toAnim: string, duration: number): void {
    const [result] = this.native.SetMix(fromAnim, toAnim, duration)
    SdkReturn.check(result, 'SpineInstance:SetMix .emmylua/Spine.d.lua:309 #1', { kind: 'nil' })
  }
}

/**
 * Spine bone，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SpineBone {
  declare private readonly __SpineBone: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): RefCounted {
    return RefCounted.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.SpineBone
  private constructor(value: Raw.SpineBone) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SpineBone): SpineBone {
    return new SpineBone(value)
  }
  /** Check whether SpineBone is valid. */
  public IsValid(): boolean {
    return SdkReturn.check(this.native.IsValid(), 'SpineBone:IsValid .emmylua/Spine.d.lua:8 #1', {
      kind: 'boolean',
    })
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return SdkReturn.check(this.native.GetName(), 'SpineBone:GetName .emmylua/Spine.d.lua:11 #1', {
      kind: 'string',
    })
  }
  /** Return SpineBone X. */
  public GetX(): number {
    return SdkReturn.check(this.native.GetX(), 'SpineBone:GetX .emmylua/Spine.d.lua:14 #1', {
      kind: 'number',
    })
  }
  /** Return SpineBone Y. */
  public GetY(): number {
    return SdkReturn.check(this.native.GetY(), 'SpineBone:GetY .emmylua/Spine.d.lua:17 #1', {
      kind: 'number',
    })
  }
  /** Set SpineBone X. */
  public SetX(x: number): void {
    const [result] = this.native.SetX(x)
    SdkReturn.check(result, 'SpineBone:SetX .emmylua/Spine.d.lua:21 #1', {
      kind: 'nil',
    })
  }
  /** Set SpineBone Y. */
  public SetY(y: number): void {
    const [result] = this.native.SetY(y)
    SdkReturn.check(result, 'SpineBone:SetY .emmylua/Spine.d.lua:25 #1', {
      kind: 'nil',
    })
  }
  /** 返回当前对象的旋转。 */
  public GetRotation(): number {
    return SdkReturn.check(
      this.native.GetRotation(),
      'SpineBone:GetRotation .emmylua/Spine.d.lua:28 #1',
      { kind: 'number' },
    )
  }
  /** 设置当前对象的旋转。 */
  public SetRotation(degrees: number): void {
    const [result] = this.native.SetRotation(degrees)
    SdkReturn.check(result, 'SpineBone:SetRotation .emmylua/Spine.d.lua:32 #1', { kind: 'nil' })
  }
  /** Return SpineBone scale X. */
  public GetScaleX(): number {
    return SdkReturn.check(
      this.native.GetScaleX(),
      'SpineBone:GetScaleX .emmylua/Spine.d.lua:35 #1',
      { kind: 'number' },
    )
  }
  /** Return SpineBone scale Y. */
  public GetScaleY(): number {
    return SdkReturn.check(
      this.native.GetScaleY(),
      'SpineBone:GetScaleY .emmylua/Spine.d.lua:38 #1',
      { kind: 'number' },
    )
  }
  /** Set SpineBone scale X. */
  public SetScaleX(sx: number): void {
    const [result] = this.native.SetScaleX(sx)
    SdkReturn.check(result, 'SpineBone:SetScaleX .emmylua/Spine.d.lua:42 #1', {
      kind: 'nil',
    })
  }
  /** Set SpineBone scale Y. */
  public SetScaleY(sy: number): void {
    const [result] = this.native.SetScaleY(sy)
    SdkReturn.check(result, 'SpineBone:SetScaleY .emmylua/Spine.d.lua:46 #1', {
      kind: 'nil',
    })
  }
  /** Return SpineBone world X. */
  public GetWorldX(): number {
    return SdkReturn.check(
      this.native.GetWorldX(),
      'SpineBone:GetWorldX .emmylua/Spine.d.lua:49 #1',
      { kind: 'number' },
    )
  }
  /** Return SpineBone world Y. */
  public GetWorldY(): number {
    return SdkReturn.check(
      this.native.GetWorldY(),
      'SpineBone:GetWorldY .emmylua/Spine.d.lua:52 #1',
      { kind: 'number' },
    )
  }
  /** Return SpineBone world rotation. */
  public GetWorldRotation(): number {
    return SdkReturn.check(
      this.native.GetWorldRotation(),
      'SpineBone:GetWorldRotation .emmylua/Spine.d.lua:55 #1',
      { kind: 'number' },
    )
  }
  /** Return SpineBone world scale X. */
  public GetWorldScaleX(): number {
    return SdkReturn.check(
      this.native.GetWorldScaleX(),
      'SpineBone:GetWorldScaleX .emmylua/Spine.d.lua:58 #1',
      { kind: 'number' },
    )
  }
  /** Return SpineBone world scale Y. */
  public GetWorldScaleY(): number {
    return SdkReturn.check(
      this.native.GetWorldScaleY(),
      'SpineBone:GetWorldScaleY .emmylua/Spine.d.lua:61 #1',
      { kind: 'number' },
    )
  }
  /** Set SpineBone applied valid. */
  public SetAppliedValid(valid: boolean): void {
    const [result] = this.native.SetAppliedValid(valid)
    SdkReturn.check(result, 'SpineBone:SetAppliedValid .emmylua/Spine.d.lua:65 #1', { kind: 'nil' })
  }
  /** 判断是否处于活动状态。 */
  public IsActive(): boolean {
    return SdkReturn.check(
      this.native.IsActive(),
      'SpineBone:IsActive .emmylua/Spine.d.lua:68 #1',
      {
        kind: 'boolean',
      },
    )
  }
  /** 返回当前对象的直接父级。 */
  public GetParent(): SpineBone {
    return SpineBone.wrap(
      SdkReturn.check(this.native.GetParent(), 'SpineBone:GetParent .emmylua/Spine.d.lua:71 #1', {
        kind: 'SpineBone',
        classes: ['SpineBone'],
      }),
    )
  }
  /** local lx, ly = bone:WorldToLocal(worldX, worldY) */
  public WorldToLocal(worldX: number, worldY: number): void {
    const [result] = this.native.WorldToLocal(worldX, worldY)
    SdkReturn.check(result, 'SpineBone:WorldToLocal .emmylua/Spine.d.lua:77 #1', { kind: 'nil' })
  }
  /** local wx, wy = bone:LocalToWorld(localX, localY) */
  public LocalToWorld(localX: number, localY: number): void {
    const [result] = this.native.LocalToWorld(localX, localY)
    SdkReturn.check(result, 'SpineBone:LocalToWorld .emmylua/Spine.d.lua:83 #1', { kind: 'nil' })
  }
}

/**
 * Spine slot，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SpineSlot {
  declare private readonly __SpineSlot: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): RefCounted {
    return RefCounted.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.SpineSlot
  private constructor(value: Raw.SpineSlot) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SpineSlot): SpineSlot {
    return new SpineSlot(value)
  }
  /** Check whether SpineSlot is valid. */
  public IsValid(): boolean {
    return SdkReturn.check(this.native.IsValid(), 'SpineSlot:IsValid .emmylua/Spine.d.lua:90 #1', {
      kind: 'boolean',
    })
  }
  /** 返回当前对象的名称。 */
  public GetName(): string {
    return SdkReturn.check(this.native.GetName(), 'SpineSlot:GetName .emmylua/Spine.d.lua:93 #1', {
      kind: 'string',
    })
  }
  /** Return SpineSlot bone. */
  public GetBone(): SpineBone {
    return SpineBone.wrap(
      SdkReturn.check(this.native.GetBone(), 'SpineSlot:GetBone .emmylua/Spine.d.lua:96 #1', {
        kind: 'SpineBone',
        classes: ['SpineBone'],
      }),
    )
  }
  /** Check for dark color on SpineSlot. */
  public HasDarkColor(): boolean {
    return SdkReturn.check(
      this.native.HasDarkColor(),
      'SpineSlot:HasDarkColor .emmylua/Spine.d.lua:99 #1',
      { kind: 'boolean' },
    )
  }
  /** local r, g, b, a = slot:GetColor() */
  public GetColor(): void {
    const [result] = this.native.GetColor()
    SdkReturn.check(result, 'SpineSlot:GetColor .emmylua/Spine.d.lua:103 #1', {
      kind: 'nil',
    })
  }
  /** slot:SetColor(r, g, b, a) — values 0.0-1.0 */
  public SetColor(r: number, g: number, b: number, a: number): void {
    const [result] = this.native.SetColor(r, g, b, a)
    SdkReturn.check(result, 'SpineSlot:SetColor .emmylua/Spine.d.lua:111 #1', { kind: 'nil' })
  }
  /** local r, g, b = slot:GetDarkColor() */
  public GetDarkColor(): void {
    const [result] = this.native.GetDarkColor()
    SdkReturn.check(result, 'SpineSlot:GetDarkColor .emmylua/Spine.d.lua:115 #1', { kind: 'nil' })
  }
  /** slot:SetDarkColor(r, g, b) — values 0.0-1.0 */
  public SetDarkColor(r: number, g: number, b: number): void {
    const [result] = this.native.SetDarkColor(r, g, b)
    SdkReturn.check(result, 'SpineSlot:SetDarkColor .emmylua/Spine.d.lua:122 #1', { kind: 'nil' })
  }
  /** Set SpineSlot to setup pose. */
  public SetToSetupPose(): void {
    const [result] = this.native.SetToSetupPose()
    SdkReturn.check(result, 'SpineSlot:SetToSetupPose .emmylua/Spine.d.lua:125 #1', { kind: 'nil' })
  }
}

/**
 * Video player，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VideoPlayer {
  declare private readonly __VideoPlayer: never
  /** 通过父类读取同一引擎对象的继承成员。 */
  public get base(): EngineObject {
    return EngineObject.wrap(this.native)
  }
  /** @internal */
  public readonly native: Raw.VideoPlayer
  private constructor(value: Raw.VideoPlayer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VideoPlayer): VideoPlayer {
    return new VideoPlayer(value)
  }
  /** 是否正在异步加载。 */
  public get asyncLoading(): boolean {
    return this.native.asyncLoading
  }
  /** The VideoPlayer volume. */
  public get volume(): number {
    return this.native.volume
  }
  /** Set the VideoPlayer volume. */
  public set volume(value: number) {
    this.native.volume = value
  }
  /** The VideoPlayer playback rate. */
  public get playbackRate(): number {
    return this.native.playbackRate
  }
  /** Set the VideoPlayer playback rate. */
  public set playbackRate(value: number) {
    this.native.playbackRate = value
  }
  /** 是否已静音。 */
  public get muted(): boolean {
    return this.native.muted
  }
  /** Enable or disable muted for VideoPlayer. */
  public set muted(value: boolean) {
    this.native.muted = value
  }
  /** 是否循环播放。 */
  public get looping(): boolean {
    return this.native.looping
  }
  /** The VideoPlayer current time. */
  public get currentTime(): number {
    return this.native.currentTime
  }
  /** 持续时间。 */
  public get duration(): number {
    return this.native.duration
  }
  /** The VideoPlayer state. */
  public get state(): number {
    return this.native.state
  }
  /** 是否正在播放。 */
  public get playing(): boolean {
    return this.native.playing
  }
  /** 是否已就绪。 */
  public get ready(): boolean {
    return this.native.ready
  }
  /** The VideoPlayer texture. */
  public get texture(): VideoTexture {
    return VideoTexture.wrap(this.native.texture)
  }
  /** The VideoPlayer video width. */
  public get videoWidth(): number {
    return this.native.videoWidth
  }
  /** The VideoPlayer video height. */
  public get videoHeight(): number {
    return this.native.videoHeight
  }
  /**
   * Load on VideoPlayer using source, width, height.
   * @param source - Video source: virtual path (e.g. "videos/intro.mp4"), uuid reference (e.g. "uuid://..."), or https URL
   */
  public Load(source: string, ...options: [width?: number, height?: number]): boolean {
    return SdkReturn.check(
      this.native.Load(source, ...options),
      'VideoPlayer:Load .emmylua/VideoPlayer.d.lua:86 #1',
      { kind: 'boolean' },
    )
  }
  /** Play on VideoPlayer. */
  public Play(): void {
    const [result] = this.native.Play()
    SdkReturn.check(result, 'VideoPlayer:Play .emmylua/VideoPlayer.d.lua:89 #1', {
      kind: 'nil',
    })
  }
  /** Pause on VideoPlayer. */
  public Pause(): void {
    const [result] = this.native.Pause()
    SdkReturn.check(result, 'VideoPlayer:Pause .emmylua/VideoPlayer.d.lua:92 #1', {
      kind: 'nil',
    })
  }
  /** Stop on VideoPlayer. */
  public Stop(): void {
    const [result] = this.native.Stop()
    SdkReturn.check(result, 'VideoPlayer:Stop .emmylua/VideoPlayer.d.lua:95 #1', {
      kind: 'nil',
    })
  }
  /** 把读写或播放位置移动到指定位置。 */
  public Seek(time: number): void {
    const [result] = this.native.Seek(time)
    SdkReturn.check(result, 'VideoPlayer:Seek .emmylua/VideoPlayer.d.lua:99 #1', {
      kind: 'nil',
    })
  }
  /** Set VideoPlayer volume. */
  public SetVolume(volume: number): void {
    const [result] = this.native.SetVolume(volume)
    SdkReturn.check(result, 'VideoPlayer:SetVolume .emmylua/VideoPlayer.d.lua:103 #1', {
      kind: 'nil',
    })
  }
  /** Set VideoPlayer muted. */
  public SetMuted(muted: boolean): void {
    const [result] = this.native.SetMuted(muted)
    SdkReturn.check(result, 'VideoPlayer:SetMuted .emmylua/VideoPlayer.d.lua:107 #1', {
      kind: 'nil',
    })
  }
  /** Set VideoPlayer loop. */
  public SetLoop(loop: boolean): void {
    const [result] = this.native.SetLoop(loop)
    SdkReturn.check(result, 'VideoPlayer:SetLoop .emmylua/VideoPlayer.d.lua:111 #1', {
      kind: 'nil',
    })
  }
  /**
   * Set VideoPlayer playback rate.
   * @param rate - Playback rate (0.25 to 4.0, default 1.0)
   */
  public SetPlaybackRate(rate: number): void {
    const [result] = this.native.SetPlaybackRate(rate)
    SdkReturn.check(result, 'VideoPlayer:SetPlaybackRate .emmylua/VideoPlayer.d.lua:115 #1', {
      kind: 'nil',
    })
  }
  /** Return VideoPlayer volume. */
  public GetVolume(): number {
    return SdkReturn.check(
      this.native.GetVolume(),
      'VideoPlayer:GetVolume .emmylua/VideoPlayer.d.lua:118 #1',
      { kind: 'number' },
    )
  }
  /** 判断是否已静音。 */
  public IsMuted(): boolean {
    return SdkReturn.check(
      this.native.IsMuted(),
      'VideoPlayer:IsMuted .emmylua/VideoPlayer.d.lua:121 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否循环播放。 */
  public IsLooping(): boolean {
    return SdkReturn.check(
      this.native.IsLooping(),
      'VideoPlayer:IsLooping .emmylua/VideoPlayer.d.lua:124 #1',
      { kind: 'boolean' },
    )
  }
  /** Return VideoPlayer playback rate. */
  public GetPlaybackRate(): number {
    return SdkReturn.check(
      this.native.GetPlaybackRate(),
      'VideoPlayer:GetPlaybackRate .emmylua/VideoPlayer.d.lua:127 #1',
      { kind: 'number' },
    )
  }
  /** Return VideoPlayer current time. */
  public GetCurrentTime(): number {
    return SdkReturn.check(
      this.native.GetCurrentTime(),
      'VideoPlayer:GetCurrentTime .emmylua/VideoPlayer.d.lua:130 #1',
      { kind: 'number' },
    )
  }
  /** Return VideoPlayer duration. */
  public GetDuration(): number {
    return SdkReturn.check(
      this.native.GetDuration(),
      'VideoPlayer:GetDuration .emmylua/VideoPlayer.d.lua:133 #1',
      { kind: 'number' },
    )
  }
  /** Return VideoPlayer state. */
  public GetState(): number {
    return SdkReturn.check(
      this.native.GetState(),
      'VideoPlayer:GetState .emmylua/VideoPlayer.d.lua:136 #1',
      { kind: 'integer' },
    )
  }
  /** 判断是否正在播放。 */
  public IsPlaying(): boolean {
    return SdkReturn.check(
      this.native.IsPlaying(),
      'VideoPlayer:IsPlaying .emmylua/VideoPlayer.d.lua:139 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否已就绪。 */
  public IsReady(): boolean {
    return SdkReturn.check(
      this.native.IsReady(),
      'VideoPlayer:IsReady .emmylua/VideoPlayer.d.lua:142 #1',
      { kind: 'boolean' },
    )
  }
  /** 读取绑定的纹理资源。 */
  public GetTexture(): VideoTexture {
    return VideoTexture.wrap(
      SdkReturn.check(
        this.native.GetTexture(),
        'VideoPlayer:GetTexture .emmylua/VideoPlayer.d.lua:145 #1',
        { kind: 'VideoTexture', classes: ['VideoTexture'] },
      ),
    )
  }
  /** Return VideoPlayer video width. */
  public GetVideoWidth(): number {
    return SdkReturn.check(
      this.native.GetVideoWidth(),
      'VideoPlayer:GetVideoWidth .emmylua/VideoPlayer.d.lua:148 #1',
      { kind: 'integer' },
    )
  }
  /** Return VideoPlayer video height. */
  public GetVideoHeight(): number {
    return SdkReturn.check(
      this.native.GetVideoHeight(),
      'VideoPlayer:GetVideoHeight .emmylua/VideoPlayer.d.lua:151 #1',
      { kind: 'integer' },
    )
  }
  /** Update on VideoPlayer. */
  public Update(): void {
    const [result] = this.native.Update()
    SdkReturn.check(result, 'VideoPlayer:Update .emmylua/VideoPlayer.d.lua:154 #1', {
      kind: 'nil',
    })
  }
  /** 判断是否正在异步加载。 */
  public IsAsyncLoading(): boolean {
    return SdkReturn.check(
      this.native.IsAsyncLoading(),
      'VideoPlayer:IsAsyncLoading .emmylua/VideoPlayer.d.lua:166 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 VideoPlayer。 */
  public static construct(): VideoPlayer {
    return VideoPlayer.wrap(
      SdkReturn.check(Raw.VideoPlayer.new(), 'VideoPlayer.new .emmylua/VideoPlayer.d.lua:80 #1', {
        kind: 'VideoPlayer',
        classes: ['VideoPlayer'],
      }),
    )
  }
  /**
   * Asynchronously load video from URL/path (non-blocking).
   * Loading happens on background thread (native) or natively async (WASM).
   * @param source - Video URL or path
   * @param options - width — Texture width (default 1920)；height — Texture height (default 1080)；callback — Completion callback with VideoLoadResult error code (0=success)
   * @returns true if async load was successfully started
   */
  public AsyncLoad(
    source: string,
    ...options: [width?: number, height?: number, callback?: (this: void, result: number) => void]
  ): boolean {
    return SdkReturn.check(
      this.native.AsyncLoad(source, ...options),
      'VideoPlayer:AsyncLoad .emmylua/VideoPlayer.d.lua:163 #1',
      { kind: 'boolean' },
    )
  }

  /** 创建使用默认参数的 VideoPlayer。 */
  public static create(): VideoPlayer {
    return VideoPlayer.wrap(
      SdkReturn.check(Raw.VideoPlayer(), 'VideoPlayer .emmylua/VideoPlayer.d.lua:64 #1', {
        kind: 'VideoPlayer',
        classes: ['VideoPlayer'],
      }),
    )
  }
}

/**
 * Noise color options rendering interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class NoiseColorOptions {
  declare private readonly __NoiseColorOptions: never
  /** @internal */
  public readonly native: NonNullable<Parameters<Raw.ProceduralGeometry['ApplyNoiseColor']>[0]> = {}
  /** Set NoiseColorOptions scale. */
  public setScale(value: number): this {
    this.native.scale = value
    return this
  }
  /** Set NoiseColorOptions scale vector. */
  public setScaleVector(value: Vector3): this {
    this.native.scale = value.native
    return this
  }
  /** Set NoiseColorOptions base. */
  public setBase(value: number): this {
    this.native.base = value
    return this
  }
  /** Set NoiseColorOptions range. */
  public setRange(value: number): this {
    this.native.range = value
    return this
  }
  /** Set NoiseColorOptions seed. */
  public setSeed(value: number): this {
    this.native.seed = value
    return this
  }
}

/**
 * Gradient color options rendering interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class GradientColorOptions {
  declare private readonly __GradientColorOptions: never
  /** @internal */
  public readonly native: NonNullable<Parameters<Raw.ProceduralGeometry['ApplyGradientColor']>[0]> =
    {}
  /** Set GradientColorOptions axis. */
  public setAxis(value: Vector3): this {
    this.native.axis = value.native
    return this
  }
  /** Set GradientColorOptions from. */
  public setFrom(value: number): this {
    this.native.from = value
    return this
  }
  /** Set GradientColorOptions to. */
  public setTo(value: number): this {
    this.native.to = value
    return this
  }
  /** Set GradientColorOptions color from. */
  public setColorFrom(value: Color): this {
    this.native.colorFrom = value.native
    return this
  }
  /** Set GradientColorOptions color to. */
  public setColorTo(value: Color): this {
    this.native.colorTo = value.native
    return this
  }
}

/**
 * Grime options rendering interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class GrimeOptions {
  declare private readonly __GrimeOptions: never
  /** @internal */
  public readonly native: NonNullable<Parameters<Raw.ProceduralGeometry['ApplyGrime']>[0]> = {}
  /** Set GrimeOptions strength. */
  public setStrength(value: number): this {
    this.native.strength = value
    return this
  }
  /** Set GrimeOptions seed. */
  public setSeed(value: number): this {
    this.native.seed = value
    return this
  }
  /** Set GrimeOptions large scale. */
  public setLargeScale(value: number): this {
    this.native.largeScale = value
    return this
  }
  /** Set GrimeOptions large amount. */
  public setLargeAmount(value: number): this {
    this.native.largeAmount = value
    return this
  }
  /** Set GrimeOptions small scale. */
  public setSmallScale(value: number): this {
    this.native.smallScale = value
    return this
  }
  /** Set GrimeOptions small amount. */
  public setSmallAmount(value: number): this {
    this.native.smallAmount = value
    return this
  }
  /** Set GrimeOptions up facing amount. */
  public setUpFacingAmount(value: number): this {
    this.native.upFacingAmount = value
    return this
  }
  /** Set GrimeOptions ground height. */
  public setGroundHeight(value: number): this {
    this.native.groundHeight = value
    return this
  }
  /** Set GrimeOptions ground darken. */
  public setGroundDarken(value: number): this {
    this.native.groundDarken = value
    return this
  }
  /** Set GrimeOptions ground tint. */
  public setGroundTint(value: Color): this {
    this.native.groundTint = value.native
    return this
  }
}

/**
 * Compute shader value rendering interface.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ComputeShaderValue {
  declare private readonly __ComputeShaderValue: never
  /** @internal */
  public readonly native:
    | number
    | boolean
    | Raw.Vector2
    | Raw.Vector3
    | Raw.Vector4
    | Raw.Color
    | Raw.IntVector2
    | Raw.IntVector3
    | Raw.Matrix3
    | Raw.Matrix4
    | Raw.VectorBuffer
    | Raw.Variant
  private constructor(
    value:
      | number
      | boolean
      | Raw.Vector2
      | Raw.Vector3
      | Raw.Vector4
      | Raw.Color
      | Raw.IntVector2
      | Raw.IntVector3
      | Raw.Matrix3
      | Raw.Matrix4
      | Raw.VectorBuffer
      | Raw.Variant,
  ) {
    this.native = value
  }
  /** 构造数值类型的值。 */
  public static number(value: number): ComputeShaderValue {
    return new ComputeShaderValue(value)
  }
  /** 用 boolean 值构造着色器参数。 */
  public static boolean(value: boolean): ComputeShaderValue {
    return new ComputeShaderValue(value)
  }
  /** 用 Vector2 值构造着色器参数。 */
  public static Vector2(value: Vector2): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  /** 用 Vector3 值构造着色器参数。 */
  public static Vector3(value: Vector3): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  /** 用 Vector4 值构造着色器参数。 */
  public static Vector4(value: Vector4): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  /** 用 Color 值构造着色器参数。 */
  public static Color(value: Color): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  /** 用 IntVector2 值构造着色器参数。 */
  public static IntVector2(value: IntVector2): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  /** 用 IntVector3 值构造着色器参数。 */
  public static IntVector3(value: IntVector3): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  /** 用 Matrix3 值构造着色器参数。 */
  public static Matrix3(value: Matrix3): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  /** 用 Matrix4 值构造着色器参数。 */
  public static Matrix4(value: Matrix4): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  /** 用 VectorBuffer 值构造着色器参数。 */
  public static VectorBuffer(value: VectorBuffer): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  /** 用 Variant 值构造着色器参数。 */
  public static Variant(value: Variant): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
}

declare const $multi: (<T extends unknown[]>(...values: T) => Raw.LuaMultiReturn<T>) & {
  readonly __tstlExtension: 'MultiFunction'
}
