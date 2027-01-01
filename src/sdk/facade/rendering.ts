import * as ApiResources from './resources.js'
import * as ApiMath from './math.js'

import { Option } from 'static-oop-for-aot'
import * as Raw from 'maker/internal'
import { checkSdkReturn } from './checkSdkReturn.js'
import {
  MaterialInstance,
  RenderPathInstance,
  TechniqueInstance,
  Texture2DInstance,
  TextureInstance,
  VectorBufferInstance,
  VideoTextureInstance,
  WaterViewStateInstance,
  type Material,
  type RenderPath,
  type Technique,
  type Texture,
  type Texture2D,
  type VectorBuffer,
  type VideoTexture,
  type WaterViewState,
  type XMLFile,
  type Model,
  type Skeleton,
  ModelInstance,
  type SurfaceShader,
} from './resources.js'
import {
  CameraInstance,
  SceneInstance,
  ZoneInstance,
  type Camera,
  type CustomGeometry,
  type Scene,
  type Zone,
} from './scene.js'
import {
  BoundingBoxInstance,
  IntRectInstance,
  IntVector2Instance,
  IntVector3Instance,
  RayInstance,
  Vector2Instance,
  Vector3Instance,
  Vector4Instance,
  type BoundingBox,
  type Color,
  type IntRect,
  type IntVector2,
  type IntVector3,
  type Matrix3x4,
  type Quaternion,
  type Ray,
  type Vector2,
  type Vector3,
  type Vector4,
} from './math.js'

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RendererInstance {
  /** @internal */
  public readonly native: Raw.Renderer
  private constructor(value: Raw.Renderer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Renderer): RendererInstance {
    return new RendererInstance(value)
  }
  public get numViewports(): number {
    return this.native.numViewports
  }
  public set numViewports(value: number) {
    this.native.numViewports = value
  }
  public get defaultRenderPath(): RenderPath {
    return RenderPathInstance.wrap(this.native.defaultRenderPath)
  }
  public set defaultRenderPath(value: RenderPath) {
    this.native.defaultRenderPath = value.native
  }
  public get defaultTechnique(): Technique {
    return TechniqueInstance.wrap(this.native.defaultTechnique)
  }
  public set defaultTechnique(value: Technique) {
    this.native.defaultTechnique = value.native
  }
  public get hdrRendering(): boolean {
    return this.native.hdrRendering
  }
  public get specularLighting(): boolean {
    return this.native.specularLighting
  }
  public set specularLighting(value: boolean) {
    this.native.specularLighting = value
  }
  public get drawShadows(): boolean {
    return this.native.drawShadows
  }
  public set drawShadows(value: boolean) {
    this.native.drawShadows = value
  }
  public get textureAnisotropy(): number {
    return this.native.textureAnisotropy
  }
  public set textureAnisotropy(value: number) {
    this.native.textureAnisotropy = value
  }
  public get textureFilterMode(): number {
    return this.native.textureFilterMode
  }
  public set textureFilterMode(value: number) {
    this.native.textureFilterMode = value
  }
  public get textureQuality(): number {
    return this.native.textureQuality
  }
  public set textureQuality(value: number) {
    this.native.textureQuality = value
  }
  public get materialQuality(): number {
    return this.native.materialQuality
  }
  public set materialQuality(value: number) {
    this.native.materialQuality = value
  }
  public get shadowMapSize(): number {
    return this.native.shadowMapSize
  }
  public set shadowMapSize(value: number) {
    this.native.shadowMapSize = value
  }
  public get shadowQuality(): number {
    return this.native.shadowQuality
  }
  public set shadowQuality(value: number) {
    this.native.shadowQuality = value
  }
  public get shadowPCFSamples(): number {
    return this.native.shadowPCFSamples
  }
  public set shadowPCFSamples(value: number) {
    this.native.shadowPCFSamples = value
  }
  public get shadowSoftness(): number {
    return this.native.shadowSoftness
  }
  public set shadowSoftness(value: number) {
    this.native.shadowSoftness = value
  }
  public get vsmMultiSample(): number {
    return this.native.vsmMultiSample
  }
  public get reuseShadowMaps(): boolean {
    return this.native.reuseShadowMaps
  }
  public set reuseShadowMaps(value: boolean) {
    this.native.reuseShadowMaps = value
  }
  public get temporalShadows(): boolean {
    return this.native.temporalShadows
  }
  public set temporalShadows(value: boolean) {
    this.native.temporalShadows = value
  }
  public get temporalShadowMaxAtlases(): number {
    return this.native.temporalShadowMaxAtlases
  }
  public set temporalShadowMaxAtlases(value: number) {
    this.native.temporalShadowMaxAtlases = value
  }
  public get temporalShadowMaxBytes(): number {
    return this.native.temporalShadowMaxBytes
  }
  public set temporalShadowMaxBytes(value: number) {
    this.native.temporalShadowMaxBytes = value
  }
  public get temporalShadowFarUpdates(): number {
    return this.native.temporalShadowFarUpdates
  }
  public set temporalShadowFarUpdates(value: number) {
    this.native.temporalShadowFarUpdates = value
  }
  public get maxShadowMaps(): number {
    return this.native.maxShadowMaps
  }
  public set maxShadowMaps(value: number) {
    this.native.maxShadowMaps = value
  }
  public get dynamicInstancing(): boolean {
    return this.native.dynamicInstancing
  }
  public set dynamicInstancing(value: boolean) {
    this.native.dynamicInstancing = value
  }
  public get numExtraInstancingBufferElements(): number {
    return this.native.numExtraInstancingBufferElements
  }
  public set numExtraInstancingBufferElements(value: number) {
    this.native.numExtraInstancingBufferElements = value
  }
  public get minInstances(): number {
    return this.native.minInstances
  }
  public set minInstances(value: number) {
    this.native.minInstances = value
  }
  public get maxSortedInstances(): number {
    return this.native.maxSortedInstances
  }
  public set maxSortedInstances(value: number) {
    this.native.maxSortedInstances = value
  }
  public get maxOccluderTriangles(): number {
    return this.native.maxOccluderTriangles
  }
  public set maxOccluderTriangles(value: number) {
    this.native.maxOccluderTriangles = value
  }
  public get occlusionBufferSize(): number {
    return this.native.occlusionBufferSize
  }
  public set occlusionBufferSize(value: number) {
    this.native.occlusionBufferSize = value
  }
  public get occluderSizeThreshold(): number {
    return this.native.occluderSizeThreshold
  }
  public set occluderSizeThreshold(value: number) {
    this.native.occluderSizeThreshold = value
  }
  public get threadedOcclusion(): boolean {
    return this.native.threadedOcclusion
  }
  public set threadedOcclusion(value: boolean) {
    this.native.threadedOcclusion = value
  }
  public get mobileShadowBiasMul(): number {
    return this.native.mobileShadowBiasMul
  }
  public set mobileShadowBiasMul(value: number) {
    this.native.mobileShadowBiasMul = value
  }
  public get mobileShadowBiasAdd(): number {
    return this.native.mobileShadowBiasAdd
  }
  public set mobileShadowBiasAdd(value: number) {
    this.native.mobileShadowBiasAdd = value
  }
  public get mobileNormalOffsetMul(): number {
    return this.native.mobileNormalOffsetMul
  }
  public set mobileNormalOffsetMul(value: number) {
    this.native.mobileNormalOffsetMul = value
  }
  public get numViews(): number {
    return this.native.numViews
  }
  public get numPrimitives(): number {
    return this.native.numPrimitives
  }
  public get numBatches(): number {
    return this.native.numBatches
  }
  public get defaultZone(): Zone {
    return ZoneInstance.wrap(this.native.defaultZone)
  }
  public get defaultMaterial(): Material {
    return MaterialInstance.wrap(this.native.defaultMaterial)
  }
  public get defaultLightRamp(): Texture2D {
    return Texture2DInstance.wrap(this.native.defaultLightRamp)
  }
  public get defaultLightSpot(): Texture2D {
    return Texture2DInstance.wrap(this.native.defaultLightSpot)
  }
  public DumpSkyAtmosphereLuts(scene: Scene, pathPrefix: string): boolean {
    return checkSdkReturn(
      this.native.DumpSkyAtmosphereLuts(scene.native, pathPrefix),
      'Renderer:DumpSkyAtmosphereLuts .emmylua/Renderer.d.lua:51 #1',
      { kind: 'boolean' },
    )
  }
  public SetNumViewports(num: number): void {
    const [result] = this.native.SetNumViewports(num)
    checkSdkReturn(result, 'Renderer:SetNumViewports .emmylua/Renderer.d.lua:55 #1', {
      kind: 'nil',
    })
  }
  public SetViewport(index: number, viewport: Viewport): void {
    const [result] = this.native.SetViewport(index, viewport.native)
    checkSdkReturn(result, 'Renderer:SetViewport .emmylua/Renderer.d.lua:60 #1', { kind: 'nil' })
  }
  public SetDefaultRenderPath(renderPath: RenderPath): void {
    const [result] = this.native.SetDefaultRenderPath(renderPath.native)
    checkSdkReturn(result, 'Renderer:SetDefaultRenderPath .emmylua/Renderer.d.lua:64 #1', {
      kind: 'nil',
    })
  }
  public SetDefaultTechnique(technique: Technique): void {
    const [result] = this.native.SetDefaultTechnique(technique.native)
    checkSdkReturn(result, 'Renderer:SetDefaultTechnique .emmylua/Renderer.d.lua:72 #1', {
      kind: 'nil',
    })
  }
  public SetHDRRendering(enable: boolean): void {
    const [result] = this.native.SetHDRRendering(enable)
    checkSdkReturn(result, 'Renderer:SetHDRRendering .emmylua/Renderer.d.lua:76 #1', {
      kind: 'nil',
    })
  }
  public SetMaxRenderShortSide(pixels: number): void {
    const [result] = this.native.SetMaxRenderShortSide(pixels)
    checkSdkReturn(result, 'Renderer:SetMaxRenderShortSide .emmylua/Renderer.d.lua:83 #1', {
      kind: 'nil',
    })
  }
  public GetMaxRenderShortSide(): number {
    return checkSdkReturn(
      this.native.GetMaxRenderShortSide(),
      'Renderer:GetMaxRenderShortSide .emmylua/Renderer.d.lua:87 #1',
      { kind: 'integer' },
    )
  }
  public SetSpecularLighting(enable: boolean): void {
    const [result] = this.native.SetSpecularLighting(enable)
    checkSdkReturn(result, 'Renderer:SetSpecularLighting .emmylua/Renderer.d.lua:91 #1', {
      kind: 'nil',
    })
  }
  public SetTextureAnisotropy(level: number): void {
    const [result] = this.native.SetTextureAnisotropy(level)
    checkSdkReturn(result, 'Renderer:SetTextureAnisotropy .emmylua/Renderer.d.lua:95 #1', {
      kind: 'nil',
    })
  }
  public SetTextureFilterMode(mode: number): void {
    const [result] = this.native.SetTextureFilterMode(mode)
    checkSdkReturn(result, 'Renderer:SetTextureFilterMode .emmylua/Renderer.d.lua:99 #1', {
      kind: 'nil',
    })
  }
  public SetTextureQuality(quality: number): void {
    const [result] = this.native.SetTextureQuality(quality)
    checkSdkReturn(result, 'Renderer:SetTextureQuality .emmylua/Renderer.d.lua:103 #1', {
      kind: 'nil',
    })
  }
  public SetMaterialQuality(quality: number): void {
    const [result] = this.native.SetMaterialQuality(quality)
    checkSdkReturn(result, 'Renderer:SetMaterialQuality .emmylua/Renderer.d.lua:107 #1', {
      kind: 'nil',
    })
  }
  public SetDrawShadows(enable: boolean): void {
    const [result] = this.native.SetDrawShadows(enable)
    checkSdkReturn(result, 'Renderer:SetDrawShadows .emmylua/Renderer.d.lua:111 #1', {
      kind: 'nil',
    })
  }
  public SetClusterLocalShadowsEnabled(enable: boolean): void {
    const [result] = this.native.SetClusterLocalShadowsEnabled(enable)
    checkSdkReturn(
      result,
      'Renderer:SetClusterLocalShadowsEnabled .emmylua/Renderer.d.lua:118 #1',
      { kind: 'nil' },
    )
  }
  public SetClusterLocalShadowCacheEnabled(enable: boolean): void {
    const [result] = this.native.SetClusterLocalShadowCacheEnabled(enable)
    checkSdkReturn(
      result,
      'Renderer:SetClusterLocalShadowCacheEnabled .emmylua/Renderer.d.lua:124 #1',
      { kind: 'nil' },
    )
  }
  public SetClusterLocalShadowMaxLights(maxLights: number): void {
    const [result] = this.native.SetClusterLocalShadowMaxLights(maxLights)
    checkSdkReturn(
      result,
      'Renderer:SetClusterLocalShadowMaxLights .emmylua/Renderer.d.lua:131 #1',
      { kind: 'nil' },
    )
  }
  public SetClusterLocalShadowMaxFaces(maxFaces: number): void {
    const [result] = this.native.SetClusterLocalShadowMaxFaces(maxFaces)
    checkSdkReturn(
      result,
      'Renderer:SetClusterLocalShadowMaxFaces .emmylua/Renderer.d.lua:138 #1',
      { kind: 'nil' },
    )
  }
  public SetShadowMapSize(size: number): void {
    const [result] = this.native.SetShadowMapSize(size)
    checkSdkReturn(result, 'Renderer:SetShadowMapSize .emmylua/Renderer.d.lua:142 #1', {
      kind: 'nil',
    })
  }
  public SetShadowQuality(quality: number): void {
    const [result] = this.native.SetShadowQuality(quality)
    checkSdkReturn(result, 'Renderer:SetShadowQuality .emmylua/Renderer.d.lua:146 #1', {
      kind: 'nil',
    })
  }
  public SetShadowPCFSamples(samples: number): void {
    const [result] = this.native.SetShadowPCFSamples(samples)
    checkSdkReturn(result, 'Renderer:SetShadowPCFSamples .emmylua/Renderer.d.lua:150 #1', {
      kind: 'nil',
    })
  }
  public SetShadowCascadeLayout(layout: number): void {
    const [result] = this.native.SetShadowCascadeLayout(layout)
    checkSdkReturn(result, 'Renderer:SetShadowCascadeLayout .emmylua/Renderer.d.lua:158 #1', {
      kind: 'nil',
    })
  }
  public GetShadowCascadeLayout(): number {
    return checkSdkReturn(
      this.native.GetShadowCascadeLayout(),
      'Renderer:GetShadowCascadeLayout .emmylua/Renderer.d.lua:162 #1',
      { kind: 'integer' },
    )
  }
  public GetMaxShadowCascades(): number {
    return checkSdkReturn(
      this.native.GetMaxShadowCascades(),
      'Renderer:GetMaxShadowCascades .emmylua/Renderer.d.lua:166 #1',
      { kind: 'integer' },
    )
  }
  public SetShadowSoftness(shadowSoftness: number): void {
    const [result] = this.native.SetShadowSoftness(shadowSoftness)
    checkSdkReturn(result, 'Renderer:SetShadowSoftness .emmylua/Renderer.d.lua:170 #1', {
      kind: 'nil',
    })
  }
  public SetVSMShadowParameters(minVariance: number, lightBleedingReduction: number): void {
    const [result] = this.native.SetVSMShadowParameters(minVariance, lightBleedingReduction)
    checkSdkReturn(result, 'Renderer:SetVSMShadowParameters .emmylua/Renderer.d.lua:175 #1', {
      kind: 'nil',
    })
  }
  public SetVSMMultiSample(multiSample: number): void {
    const [result] = this.native.SetVSMMultiSample(multiSample)
    checkSdkReturn(result, 'Renderer:SetVSMMultiSample .emmylua/Renderer.d.lua:179 #1', {
      kind: 'nil',
    })
  }
  public SetReuseShadowMaps(enable: boolean): void {
    const [result] = this.native.SetReuseShadowMaps(enable)
    checkSdkReturn(result, 'Renderer:SetReuseShadowMaps .emmylua/Renderer.d.lua:183 #1', {
      kind: 'nil',
    })
  }
  public SetTemporalShadows(enable: boolean): void {
    const [result] = this.native.SetTemporalShadows(enable)
    checkSdkReturn(result, 'Renderer:SetTemporalShadows .emmylua/Renderer.d.lua:188 #1', {
      kind: 'nil',
    })
  }
  public GetTemporalShadows(): boolean {
    return checkSdkReturn(
      this.native.GetTemporalShadows(),
      'Renderer:GetTemporalShadows .emmylua/Renderer.d.lua:192 #1',
      { kind: 'boolean' },
    )
  }
  public SetTemporalShadowMaxAtlases(count: number): void {
    const [result] = this.native.SetTemporalShadowMaxAtlases(count)
    checkSdkReturn(result, 'Renderer:SetTemporalShadowMaxAtlases .emmylua/Renderer.d.lua:197 #1', {
      kind: 'nil',
    })
  }
  public GetTemporalShadowMaxAtlases(): number {
    return checkSdkReturn(
      this.native.GetTemporalShadowMaxAtlases(),
      'Renderer:GetTemporalShadowMaxAtlases .emmylua/Renderer.d.lua:201 #1',
      { kind: 'integer' },
    )
  }
  public SetTemporalShadowMaxBytes(bytes: number): void {
    const [result] = this.native.SetTemporalShadowMaxBytes(bytes)
    checkSdkReturn(result, 'Renderer:SetTemporalShadowMaxBytes .emmylua/Renderer.d.lua:206 #1', {
      kind: 'nil',
    })
  }
  public GetTemporalShadowMaxBytes(): number {
    return checkSdkReturn(
      this.native.GetTemporalShadowMaxBytes(),
      'Renderer:GetTemporalShadowMaxBytes .emmylua/Renderer.d.lua:210 #1',
      { kind: 'integer' },
    )
  }
  public GetNumTemporalShadowAtlases(): number {
    return checkSdkReturn(
      this.native.GetNumTemporalShadowAtlases(),
      'Renderer:GetNumTemporalShadowAtlases .emmylua/Renderer.d.lua:214 #1',
      { kind: 'integer' },
    )
  }
  public GetTemporalShadowMemoryUse(): number {
    return checkSdkReturn(
      this.native.GetTemporalShadowMemoryUse(),
      'Renderer:GetTemporalShadowMemoryUse .emmylua/Renderer.d.lua:218 #1',
      { kind: 'integer' },
    )
  }
  public GetTemporalShadowStatistics(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.GetTemporalShadowStatistics(),
        'Renderer:GetTemporalShadowStatistics .emmylua/Renderer.d.lua:222 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  public GetTemporalShadowDirtyStatistics(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.GetTemporalShadowDirtyStatistics(),
        'Renderer:GetTemporalShadowDirtyStatistics .emmylua/Renderer.d.lua:226 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  public SetTemporalShadowFarUpdates(count: number): void {
    const [result] = this.native.SetTemporalShadowFarUpdates(count)
    checkSdkReturn(result, 'Renderer:SetTemporalShadowFarUpdates .emmylua/Renderer.d.lua:231 #1', {
      kind: 'nil',
    })
  }
  public GetTemporalShadowFarUpdates(): number {
    return checkSdkReturn(
      this.native.GetTemporalShadowFarUpdates(),
      'Renderer:GetTemporalShadowFarUpdates .emmylua/Renderer.d.lua:235 #1',
      { kind: 'integer' },
    )
  }
  public SetTemporalShadowForcedUpdateMask(mask: number): void {
    const [result] = this.native.SetTemporalShadowForcedUpdateMask(mask)
    checkSdkReturn(
      result,
      'Renderer:SetTemporalShadowForcedUpdateMask .emmylua/Renderer.d.lua:242 #1',
      { kind: 'nil' },
    )
  }
  public GetTemporalShadowForcedUpdateMask(): number {
    return checkSdkReturn(
      this.native.GetTemporalShadowForcedUpdateMask(),
      'Renderer:GetTemporalShadowForcedUpdateMask .emmylua/Renderer.d.lua:246 #1',
      { kind: 'integer' },
    )
  }
  public SetTemporalShadowStaticCache(enable: boolean): void {
    const [result] = this.native.SetTemporalShadowStaticCache(enable)
    checkSdkReturn(result, 'Renderer:SetTemporalShadowStaticCache .emmylua/Renderer.d.lua:254 #1', {
      kind: 'nil',
    })
  }
  public GetTemporalShadowStaticCache(): boolean {
    return checkSdkReturn(
      this.native.GetTemporalShadowStaticCache(),
      'Renderer:GetTemporalShadowStaticCache .emmylua/Renderer.d.lua:258 #1',
      { kind: 'boolean' },
    )
  }
  public GetTemporalShadowStaticCacheStatistics(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.GetTemporalShadowStaticCacheStatistics(),
        'Renderer:GetTemporalShadowStaticCacheStatistics .emmylua/Renderer.d.lua:263 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  public GetTemporalShadowStaticScrollStatistics(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.GetTemporalShadowStaticScrollStatistics(),
        'Renderer:GetTemporalShadowStaticScrollStatistics .emmylua/Renderer.d.lua:268 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  public GetTemporalShadowStaticRepairStatistics(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.GetTemporalShadowStaticRepairStatistics(),
        'Renderer:GetTemporalShadowStaticRepairStatistics .emmylua/Renderer.d.lua:273 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  public GetTemporalShadowHardReasonStatistics(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.GetTemporalShadowHardReasonStatistics(),
        'Renderer:GetTemporalShadowHardReasonStatistics .emmylua/Renderer.d.lua:278 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  public SetTemporalShadowFilter(enable: boolean): void {
    const [result] = this.native.SetTemporalShadowFilter(enable)
    checkSdkReturn(result, 'Renderer:SetTemporalShadowFilter .emmylua/Renderer.d.lua:284 #1', {
      kind: 'nil',
    })
  }
  public GetTemporalShadowFilter(): boolean {
    return checkSdkReturn(
      this.native.GetTemporalShadowFilter(),
      'Renderer:GetTemporalShadowFilter .emmylua/Renderer.d.lua:288 #1',
      { kind: 'boolean' },
    )
  }
  public SetTemporalShadowHistoryBytes(bytes: number): void {
    const [result] = this.native.SetTemporalShadowHistoryBytes(bytes)
    checkSdkReturn(
      result,
      'Renderer:SetTemporalShadowHistoryBytes .emmylua/Renderer.d.lua:294 #1',
      { kind: 'nil' },
    )
  }
  public GetTemporalShadowHistoryBytes(): number {
    return checkSdkReturn(
      this.native.GetTemporalShadowHistoryBytes(),
      'Renderer:GetTemporalShadowHistoryBytes .emmylua/Renderer.d.lua:298 #1',
      { kind: 'integer' },
    )
  }
  public GetTemporalShadowFilterStatistics(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(
        this.native.GetTemporalShadowFilterStatistics(),
        'Renderer:GetTemporalShadowFilterStatistics .emmylua/Renderer.d.lua:302 #1',
        { kind: 'Vector4', classes: ['Vector4'] },
      ),
    )
  }
  public SetMaxShadowMaps(shadowMaps: number): void {
    const [result] = this.native.SetMaxShadowMaps(shadowMaps)
    checkSdkReturn(result, 'Renderer:SetMaxShadowMaps .emmylua/Renderer.d.lua:306 #1', {
      kind: 'nil',
    })
  }
  public SetDynamicInstancing(enable: boolean): void {
    const [result] = this.native.SetDynamicInstancing(enable)
    checkSdkReturn(result, 'Renderer:SetDynamicInstancing .emmylua/Renderer.d.lua:310 #1', {
      kind: 'nil',
    })
  }
  public SetNumExtraInstancingBufferElements(elements: number): void {
    const [result] = this.native.SetNumExtraInstancingBufferElements(elements)
    checkSdkReturn(
      result,
      'Renderer:SetNumExtraInstancingBufferElements .emmylua/Renderer.d.lua:314 #1',
      { kind: 'nil' },
    )
  }
  public SetMinInstances(instances: number): void {
    const [result] = this.native.SetMinInstances(instances)
    checkSdkReturn(result, 'Renderer:SetMinInstances .emmylua/Renderer.d.lua:318 #1', {
      kind: 'nil',
    })
  }
  public SetMaxSortedInstances(instances: number): void {
    const [result] = this.native.SetMaxSortedInstances(instances)
    checkSdkReturn(result, 'Renderer:SetMaxSortedInstances .emmylua/Renderer.d.lua:322 #1', {
      kind: 'nil',
    })
  }
  public SetMaxOccluderTriangles(triangles: number): void {
    const [result] = this.native.SetMaxOccluderTriangles(triangles)
    checkSdkReturn(result, 'Renderer:SetMaxOccluderTriangles .emmylua/Renderer.d.lua:326 #1', {
      kind: 'nil',
    })
  }
  public SetOcclusionBufferSize(size: number): void {
    const [result] = this.native.SetOcclusionBufferSize(size)
    checkSdkReturn(result, 'Renderer:SetOcclusionBufferSize .emmylua/Renderer.d.lua:330 #1', {
      kind: 'nil',
    })
  }
  public SetOccluderSizeThreshold(screenSize: number): void {
    const [result] = this.native.SetOccluderSizeThreshold(screenSize)
    checkSdkReturn(result, 'Renderer:SetOccluderSizeThreshold .emmylua/Renderer.d.lua:334 #1', {
      kind: 'nil',
    })
  }
  public SetThreadedOcclusion(enable: boolean): void {
    const [result] = this.native.SetThreadedOcclusion(enable)
    checkSdkReturn(result, 'Renderer:SetThreadedOcclusion .emmylua/Renderer.d.lua:338 #1', {
      kind: 'nil',
    })
  }
  public SetMobileShadowBiasMul(mul: number): void {
    const [result] = this.native.SetMobileShadowBiasMul(mul)
    checkSdkReturn(result, 'Renderer:SetMobileShadowBiasMul .emmylua/Renderer.d.lua:342 #1', {
      kind: 'nil',
    })
  }
  public SetMobileShadowBiasAdd(add: number): void {
    const [result] = this.native.SetMobileShadowBiasAdd(add)
    checkSdkReturn(result, 'Renderer:SetMobileShadowBiasAdd .emmylua/Renderer.d.lua:346 #1', {
      kind: 'nil',
    })
  }
  public SetMobileNormalOffsetMul(mul: number): void {
    const [result] = this.native.SetMobileNormalOffsetMul(mul)
    checkSdkReturn(result, 'Renderer:SetMobileNormalOffsetMul .emmylua/Renderer.d.lua:350 #1', {
      kind: 'nil',
    })
  }
  public SetVolumetricFogFroxelEnabled(enable: boolean): void {
    const [result] = this.native.SetVolumetricFogFroxelEnabled(enable)
    checkSdkReturn(
      result,
      'Renderer:SetVolumetricFogFroxelEnabled .emmylua/Renderer.d.lua:354 #1',
      { kind: 'nil' },
    )
  }
  public SetWaterMediumHalfResolution(enable: boolean): void {
    const [result] = this.native.SetWaterMediumHalfResolution(enable)
    checkSdkReturn(result, 'Renderer:SetWaterMediumHalfResolution .emmylua/Renderer.d.lua:358 #1', {
      kind: 'nil',
    })
  }
  public SetVolumetricFogConservativeDepthEnabled(enable: boolean): void {
    const [result] = this.native.SetVolumetricFogConservativeDepthEnabled(enable)
    checkSdkReturn(
      result,
      'Renderer:SetVolumetricFogConservativeDepthEnabled .emmylua/Renderer.d.lua:362 #1',
      { kind: 'nil' },
    )
  }
  public SetVolumetricFogDebugMode(mode: number): void {
    const [result] = this.native.SetVolumetricFogDebugMode(mode)
    checkSdkReturn(result, 'Renderer:SetVolumetricFogDebugMode .emmylua/Renderer.d.lua:366 #1', {
      kind: 'nil',
    })
  }
  public SetVolumetricFogGridPixelSize(pixels: number): void {
    const [result] = this.native.SetVolumetricFogGridPixelSize(pixels)
    checkSdkReturn(
      result,
      'Renderer:SetVolumetricFogGridPixelSize .emmylua/Renderer.d.lua:370 #1',
      { kind: 'nil' },
    )
  }
  public SetVolumetricFogGridSizeZ(slices: number): void {
    const [result] = this.native.SetVolumetricFogGridSizeZ(slices)
    checkSdkReturn(result, 'Renderer:SetVolumetricFogGridSizeZ .emmylua/Renderer.d.lua:374 #1', {
      kind: 'nil',
    })
  }
  public SetVolumetricFogQuality(quality: number): void {
    const [result] = this.native.SetVolumetricFogQuality(quality)
    checkSdkReturn(result, 'Renderer:SetVolumetricFogQuality .emmylua/Renderer.d.lua:378 #1', {
      kind: 'nil',
    })
  }
  public SetVolumetricFogHistoryWeight(weight: number): void {
    const [result] = this.native.SetVolumetricFogHistoryWeight(weight)
    checkSdkReturn(
      result,
      'Renderer:SetVolumetricFogHistoryWeight .emmylua/Renderer.d.lua:382 #1',
      { kind: 'nil' },
    )
  }
  public SetVolumetricFogLightSoftFading(value: number): void {
    const [result] = this.native.SetVolumetricFogLightSoftFading(value)
    checkSdkReturn(
      result,
      'Renderer:SetVolumetricFogLightSoftFading .emmylua/Renderer.d.lua:386 #1',
      { kind: 'nil' },
    )
  }
  public ReloadShaders(): void {
    const [result] = this.native.ReloadShaders()
    checkSdkReturn(result, 'Renderer:ReloadShaders .emmylua/Renderer.d.lua:389 #1', { kind: 'nil' })
  }
  public GetNumViewports(): number {
    return checkSdkReturn(
      this.native.GetNumViewports(),
      'Renderer:GetNumViewports .emmylua/Renderer.d.lua:392 #1',
      { kind: 'integer' },
    )
  }
  public GetViewport(index: number): Viewport {
    return ViewportInstance.wrap(
      checkSdkReturn(
        this.native.GetViewport(index),
        'Renderer:GetViewport .emmylua/Renderer.d.lua:396 #1',
        { kind: 'Viewport', classes: ['Viewport'] },
      ),
    )
  }
  public GetViewportForScene(scene: Scene, index: number): Viewport {
    return ViewportInstance.wrap(
      checkSdkReturn(
        this.native.GetViewportForScene(scene.native, index),
        'Renderer:GetViewportForScene .emmylua/Renderer.d.lua:401 #1',
        { kind: 'Viewport', classes: ['Viewport'] },
      ),
    )
  }
  public GetDefaultRenderPath(): RenderPath {
    return RenderPathInstance.wrap(
      checkSdkReturn(
        this.native.GetDefaultRenderPath(),
        'Renderer:GetDefaultRenderPath .emmylua/Renderer.d.lua:404 #1',
        { kind: 'RenderPath', classes: ['RenderPath'] },
      ),
    )
  }
  public GetDefaultTechnique(): Technique {
    return TechniqueInstance.wrap(
      checkSdkReturn(
        this.native.GetDefaultTechnique(),
        'Renderer:GetDefaultTechnique .emmylua/Renderer.d.lua:407 #1',
        { kind: 'Technique', classes: ['Technique'] },
      ),
    )
  }
  public GetHDRRendering(): boolean {
    return checkSdkReturn(
      this.native.GetHDRRendering(),
      'Renderer:GetHDRRendering .emmylua/Renderer.d.lua:410 #1',
      { kind: 'boolean' },
    )
  }
  public GetSpecularLighting(): boolean {
    return checkSdkReturn(
      this.native.GetSpecularLighting(),
      'Renderer:GetSpecularLighting .emmylua/Renderer.d.lua:413 #1',
      { kind: 'boolean' },
    )
  }
  public GetDrawShadows(): boolean {
    return checkSdkReturn(
      this.native.GetDrawShadows(),
      'Renderer:GetDrawShadows .emmylua/Renderer.d.lua:416 #1',
      { kind: 'boolean' },
    )
  }
  public GetClusterLocalShadowsEnabled(): boolean {
    return checkSdkReturn(
      this.native.GetClusterLocalShadowsEnabled(),
      'Renderer:GetClusterLocalShadowsEnabled .emmylua/Renderer.d.lua:420 #1',
      { kind: 'boolean' },
    )
  }
  public GetClusterLocalShadowCacheEnabled(): boolean {
    return checkSdkReturn(
      this.native.GetClusterLocalShadowCacheEnabled(),
      'Renderer:GetClusterLocalShadowCacheEnabled .emmylua/Renderer.d.lua:424 #1',
      { kind: 'boolean' },
    )
  }
  public GetClusterLocalShadowMaxLights(): number {
    return checkSdkReturn(
      this.native.GetClusterLocalShadowMaxLights(),
      'Renderer:GetClusterLocalShadowMaxLights .emmylua/Renderer.d.lua:428 #1',
      { kind: 'integer' },
    )
  }
  public GetClusterLocalShadowMaxFaces(): number {
    return checkSdkReturn(
      this.native.GetClusterLocalShadowMaxFaces(),
      'Renderer:GetClusterLocalShadowMaxFaces .emmylua/Renderer.d.lua:432 #1',
      { kind: 'integer' },
    )
  }
  public GetTextureAnisotropy(): number {
    return checkSdkReturn(
      this.native.GetTextureAnisotropy(),
      'Renderer:GetTextureAnisotropy .emmylua/Renderer.d.lua:435 #1',
      { kind: 'integer' },
    )
  }
  public GetTextureFilterMode(): number {
    return checkSdkReturn(
      this.native.GetTextureFilterMode(),
      'Renderer:GetTextureFilterMode .emmylua/Renderer.d.lua:438 #1',
      { kind: 'integer' },
    )
  }
  public GetTextureQuality(): number {
    return checkSdkReturn(
      this.native.GetTextureQuality(),
      'Renderer:GetTextureQuality .emmylua/Renderer.d.lua:441 #1',
      { kind: 'integer' },
    )
  }
  public GetMaterialQuality(): number {
    return checkSdkReturn(
      this.native.GetMaterialQuality(),
      'Renderer:GetMaterialQuality .emmylua/Renderer.d.lua:444 #1',
      { kind: 'integer' },
    )
  }
  public GetShadowMapSize(): number {
    return checkSdkReturn(
      this.native.GetShadowMapSize(),
      'Renderer:GetShadowMapSize .emmylua/Renderer.d.lua:447 #1',
      { kind: 'integer' },
    )
  }
  public GetShadowQuality(): number {
    return checkSdkReturn(
      this.native.GetShadowQuality(),
      'Renderer:GetShadowQuality .emmylua/Renderer.d.lua:450 #1',
      { kind: 'integer' },
    )
  }
  public GetShadowPCFSamples(): number {
    return checkSdkReturn(
      this.native.GetShadowPCFSamples(),
      'Renderer:GetShadowPCFSamples .emmylua/Renderer.d.lua:453 #1',
      { kind: 'integer' },
    )
  }
  public GetVolumetricFogFroxelEnabled(): boolean {
    return checkSdkReturn(
      this.native.GetVolumetricFogFroxelEnabled(),
      'Renderer:GetVolumetricFogFroxelEnabled .emmylua/Renderer.d.lua:456 #1',
      { kind: 'boolean' },
    )
  }
  public GetWaterMediumHalfResolution(): boolean {
    return checkSdkReturn(
      this.native.GetWaterMediumHalfResolution(),
      'Renderer:GetWaterMediumHalfResolution .emmylua/Renderer.d.lua:459 #1',
      { kind: 'boolean' },
    )
  }
  public GetVolumetricFogConservativeDepthEnabled(): boolean {
    return checkSdkReturn(
      this.native.GetVolumetricFogConservativeDepthEnabled(),
      'Renderer:GetVolumetricFogConservativeDepthEnabled .emmylua/Renderer.d.lua:462 #1',
      { kind: 'boolean' },
    )
  }
  public GetVolumetricFogDebugMode(): number {
    return checkSdkReturn(
      this.native.GetVolumetricFogDebugMode(),
      'Renderer:GetVolumetricFogDebugMode .emmylua/Renderer.d.lua:465 #1',
      { kind: 'integer' },
    )
  }
  public GetVolumetricFogGridPixelSize(): number {
    return checkSdkReturn(
      this.native.GetVolumetricFogGridPixelSize(),
      'Renderer:GetVolumetricFogGridPixelSize .emmylua/Renderer.d.lua:468 #1',
      { kind: 'integer' },
    )
  }
  public GetVolumetricFogGridSizeZ(): number {
    return checkSdkReturn(
      this.native.GetVolumetricFogGridSizeZ(),
      'Renderer:GetVolumetricFogGridSizeZ .emmylua/Renderer.d.lua:471 #1',
      { kind: 'integer' },
    )
  }
  public GetVolumetricFogQuality(): number {
    return checkSdkReturn(
      this.native.GetVolumetricFogQuality(),
      'Renderer:GetVolumetricFogQuality .emmylua/Renderer.d.lua:474 #1',
      { kind: 'integer' },
    )
  }
  public GetVolumetricFogHistoryWeight(): number {
    return checkSdkReturn(
      this.native.GetVolumetricFogHistoryWeight(),
      'Renderer:GetVolumetricFogHistoryWeight .emmylua/Renderer.d.lua:477 #1',
      { kind: 'number' },
    )
  }
  public GetVolumetricFogLightSoftFading(): number {
    return checkSdkReturn(
      this.native.GetVolumetricFogLightSoftFading(),
      'Renderer:GetVolumetricFogLightSoftFading .emmylua/Renderer.d.lua:480 #1',
      { kind: 'number' },
    )
  }
  public GetShadowSoftness(): number {
    return checkSdkReturn(
      this.native.GetShadowSoftness(),
      'Renderer:GetShadowSoftness .emmylua/Renderer.d.lua:483 #1',
      { kind: 'number' },
    )
  }
  public GetVSMShadowParameters(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(
        this.native.GetVSMShadowParameters(),
        'Renderer:GetVSMShadowParameters .emmylua/Renderer.d.lua:486 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  public GetVSMMultiSample(): number {
    return checkSdkReturn(
      this.native.GetVSMMultiSample(),
      'Renderer:GetVSMMultiSample .emmylua/Renderer.d.lua:489 #1',
      { kind: 'integer' },
    )
  }
  public GetReuseShadowMaps(): boolean {
    return checkSdkReturn(
      this.native.GetReuseShadowMaps(),
      'Renderer:GetReuseShadowMaps .emmylua/Renderer.d.lua:492 #1',
      { kind: 'boolean' },
    )
  }
  public GetMaxShadowMaps(): number {
    return checkSdkReturn(
      this.native.GetMaxShadowMaps(),
      'Renderer:GetMaxShadowMaps .emmylua/Renderer.d.lua:495 #1',
      { kind: 'integer' },
    )
  }
  public GetDynamicInstancing(): boolean {
    return checkSdkReturn(
      this.native.GetDynamicInstancing(),
      'Renderer:GetDynamicInstancing .emmylua/Renderer.d.lua:498 #1',
      { kind: 'boolean' },
    )
  }
  public GetNumExtraInstancingBufferElements(): number {
    return checkSdkReturn(
      this.native.GetNumExtraInstancingBufferElements(),
      'Renderer:GetNumExtraInstancingBufferElements .emmylua/Renderer.d.lua:501 #1',
      { kind: 'integer' },
    )
  }
  public GetMinInstances(): number {
    return checkSdkReturn(
      this.native.GetMinInstances(),
      'Renderer:GetMinInstances .emmylua/Renderer.d.lua:504 #1',
      { kind: 'integer' },
    )
  }
  public GetMaxSortedInstances(): number {
    return checkSdkReturn(
      this.native.GetMaxSortedInstances(),
      'Renderer:GetMaxSortedInstances .emmylua/Renderer.d.lua:507 #1',
      { kind: 'integer' },
    )
  }
  public GetMaxOccluderTriangles(): number {
    return checkSdkReturn(
      this.native.GetMaxOccluderTriangles(),
      'Renderer:GetMaxOccluderTriangles .emmylua/Renderer.d.lua:510 #1',
      { kind: 'integer' },
    )
  }
  public GetOcclusionBufferSize(): number {
    return checkSdkReturn(
      this.native.GetOcclusionBufferSize(),
      'Renderer:GetOcclusionBufferSize .emmylua/Renderer.d.lua:513 #1',
      { kind: 'integer' },
    )
  }
  public GetOccluderSizeThreshold(): number {
    return checkSdkReturn(
      this.native.GetOccluderSizeThreshold(),
      'Renderer:GetOccluderSizeThreshold .emmylua/Renderer.d.lua:516 #1',
      { kind: 'number' },
    )
  }
  public GetThreadedOcclusion(): boolean {
    return checkSdkReturn(
      this.native.GetThreadedOcclusion(),
      'Renderer:GetThreadedOcclusion .emmylua/Renderer.d.lua:519 #1',
      { kind: 'boolean' },
    )
  }
  public GetMobileShadowBiasMul(): number {
    return checkSdkReturn(
      this.native.GetMobileShadowBiasMul(),
      'Renderer:GetMobileShadowBiasMul .emmylua/Renderer.d.lua:522 #1',
      { kind: 'number' },
    )
  }
  public GetMobileShadowBiasAdd(): number {
    return checkSdkReturn(
      this.native.GetMobileShadowBiasAdd(),
      'Renderer:GetMobileShadowBiasAdd .emmylua/Renderer.d.lua:525 #1',
      { kind: 'number' },
    )
  }
  public GetMobileNormalOffsetMul(): number {
    return checkSdkReturn(
      this.native.GetMobileNormalOffsetMul(),
      'Renderer:GetMobileNormalOffsetMul .emmylua/Renderer.d.lua:528 #1',
      { kind: 'number' },
    )
  }
  public GetNumViews(): number {
    return checkSdkReturn(
      this.native.GetNumViews(),
      'Renderer:GetNumViews .emmylua/Renderer.d.lua:531 #1',
      { kind: 'integer' },
    )
  }
  public GetNumPrimitives(): number {
    return checkSdkReturn(
      this.native.GetNumPrimitives(),
      'Renderer:GetNumPrimitives .emmylua/Renderer.d.lua:534 #1',
      { kind: 'integer' },
    )
  }
  public GetNumBatches(): number {
    return checkSdkReturn(
      this.native.GetNumBatches(),
      'Renderer:GetNumBatches .emmylua/Renderer.d.lua:537 #1',
      { kind: 'integer' },
    )
  }
  public GetNumGeometries(...options: [allViews?: boolean]): number {
    return checkSdkReturn(
      this.native.GetNumGeometries(...options),
      'Renderer:GetNumGeometries .emmylua/Renderer.d.lua:541 #1',
      { kind: 'integer' },
    )
  }
  public GetNumLights(...options: [allViews?: boolean]): number {
    return checkSdkReturn(
      this.native.GetNumLights(...options),
      'Renderer:GetNumLights .emmylua/Renderer.d.lua:545 #1',
      { kind: 'integer' },
    )
  }
  public GetNumShadowMaps(...options: [allViews?: boolean]): number {
    return checkSdkReturn(
      this.native.GetNumShadowMaps(...options),
      'Renderer:GetNumShadowMaps .emmylua/Renderer.d.lua:549 #1',
      { kind: 'integer' },
    )
  }
  public GetNumOccluders(...options: [allViews?: boolean]): number {
    return checkSdkReturn(
      this.native.GetNumOccluders(...options),
      'Renderer:GetNumOccluders .emmylua/Renderer.d.lua:553 #1',
      { kind: 'integer' },
    )
  }
  public GetDefaultZone(): Zone {
    return ZoneInstance.wrap(
      checkSdkReturn(
        this.native.GetDefaultZone(),
        'Renderer:GetDefaultZone .emmylua/Renderer.d.lua:556 #1',
        { kind: 'Zone', classes: ['Zone'] },
      ),
    )
  }
  public GetDefaultMaterial(): Material {
    return MaterialInstance.wrap(
      checkSdkReturn(
        this.native.GetDefaultMaterial(),
        'Renderer:GetDefaultMaterial .emmylua/Renderer.d.lua:559 #1',
        { kind: 'Material', classes: ['Material'] },
      ),
    )
  }
  public GetDefaultLightRamp(): Texture2D {
    return Texture2DInstance.wrap(
      checkSdkReturn(
        this.native.GetDefaultLightRamp(),
        'Renderer:GetDefaultLightRamp .emmylua/Renderer.d.lua:562 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  public GetDefaultLightSpot(): Texture2D {
    return Texture2DInstance.wrap(
      checkSdkReturn(
        this.native.GetDefaultLightSpot(),
        'Renderer:GetDefaultLightSpot .emmylua/Renderer.d.lua:565 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  public DrawDebugGeometry(depthTest: boolean): void {
    const [result] = this.native.DrawDebugGeometry(depthTest)
    checkSdkReturn(result, 'Renderer:DrawDebugGeometry .emmylua/Renderer.d.lua:569 #1', {
      kind: 'nil',
    })
  }
  public SetDefaultRenderPathByXMLFile(file: XMLFile): void {
    const [result] = this.native.SetDefaultRenderPath(file.native)
    checkSdkReturn(result, 'Renderer:SetDefaultRenderPath .emmylua/Renderer.d.lua:68 #1', {
      kind: 'nil',
    })
  }
}
export type Renderer = RendererInstance
export const renderer: Renderer = RendererInstance.wrap(Raw.renderer)

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ViewportInstance {
  /** @internal */
  public readonly native: Raw.Viewport
  private constructor(value: Raw.Viewport) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Viewport): ViewportInstance {
    return new ViewportInstance(value)
  }
  public get scene(): Scene {
    return SceneInstance.wrap(this.native.scene)
  }
  public set scene(value: Scene) {
    this.native.scene = value.native
  }
  public get camera(): Camera {
    return CameraInstance.wrap(this.native.camera)
  }
  public set camera(value: Camera) {
    this.native.camera = value.native
  }
  public get cullCamera(): Camera {
    return CameraInstance.wrap(this.native.cullCamera)
  }
  public set cullCamera(value: Camera) {
    this.native.cullCamera = value.native
  }
  public get rect(): IntRect {
    return IntRectInstance.wrap(this.native.rect)
  }
  public set rect(value: IntRect) {
    this.native.rect = value.native
  }
  public get renderPath(): RenderPath {
    return RenderPathInstance.wrap(this.native.renderPath)
  }
  public set renderPath(value: RenderPath) {
    this.native.renderPath = value.native
  }
  public get drawDebug(): boolean {
    return this.native.drawDebug
  }
  public set drawDebug(value: boolean) {
    this.native.drawDebug = value
  }
  public SetScene(scene: Scene): void {
    const [result] = this.native.SetScene(scene.native)
    checkSdkReturn(result, 'Viewport:SetScene .emmylua/Viewport.d.lua:25 #1', { kind: 'nil' })
  }
  public SetCamera(camera: Camera): void {
    const [result] = this.native.SetCamera(camera.native)
    checkSdkReturn(result, 'Viewport:SetCamera .emmylua/Viewport.d.lua:29 #1', { kind: 'nil' })
  }
  public SetCullCamera(camera: Camera): void {
    const [result] = this.native.SetCullCamera(camera.native)
    checkSdkReturn(result, 'Viewport:SetCullCamera .emmylua/Viewport.d.lua:33 #1', { kind: 'nil' })
  }
  public SetRect(rect: IntRect): void {
    const [result] = this.native.SetRect(rect.native)
    checkSdkReturn(result, 'Viewport:SetRect .emmylua/Viewport.d.lua:37 #1', { kind: 'nil' })
  }
  public SetRenderPath(path: RenderPath): void {
    const [result] = this.native.SetRenderPath(path.native)
    checkSdkReturn(result, 'Viewport:SetRenderPath .emmylua/Viewport.d.lua:41 #1', { kind: 'nil' })
  }
  public SetDrawDebug(enable: boolean): void {
    const [result] = this.native.SetDrawDebug(enable)
    checkSdkReturn(result, 'Viewport:SetDrawDebug .emmylua/Viewport.d.lua:49 #1', { kind: 'nil' })
  }
  public SetViewClusterEnabled(enable: boolean): void {
    const [result] = this.native.SetViewClusterEnabled(enable)
    checkSdkReturn(result, 'Viewport:SetViewClusterEnabled .emmylua/Viewport.d.lua:53 #1', {
      kind: 'nil',
    })
  }
  public IsViewClusterEnabled(): boolean {
    return checkSdkReturn(
      this.native.IsViewClusterEnabled(),
      'Viewport:IsViewClusterEnabled .emmylua/Viewport.d.lua:56 #1',
      { kind: 'boolean' },
    )
  }
  public ResetView(): void {
    const [result] = this.native.ResetView()
    checkSdkReturn(result, 'Viewport:ResetView .emmylua/Viewport.d.lua:60 #1', {
      kind: 'nil',
    })
  }
  public GetScene(): Scene {
    return SceneInstance.wrap(
      checkSdkReturn(this.native.GetScene(), 'Viewport:GetScene .emmylua/Viewport.d.lua:63 #1', {
        kind: 'Scene',
        classes: ['Scene'],
      }),
    )
  }
  public GetCamera(): Camera {
    return CameraInstance.wrap(
      checkSdkReturn(this.native.GetCamera(), 'Viewport:GetCamera .emmylua/Viewport.d.lua:66 #1', {
        kind: 'Camera',
        classes: ['Camera'],
      }),
    )
  }
  public GetWaterState(): WaterViewState {
    return WaterViewStateInstance.wrap(
      checkSdkReturn(
        this.native.GetWaterState(),
        'Viewport:GetWaterState .emmylua/Viewport.d.lua:70 #1',
        { kind: 'WaterViewState', classes: ['WaterViewState'] },
      ),
    )
  }
  public GetCullCamera(): Camera {
    return CameraInstance.wrap(
      checkSdkReturn(
        this.native.GetCullCamera(),
        'Viewport:GetCullCamera .emmylua/Viewport.d.lua:73 #1',
        { kind: 'Camera', classes: ['Camera'] },
      ),
    )
  }
  public GetRect(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(this.native.GetRect(), 'Viewport:GetRect .emmylua/Viewport.d.lua:76 #1', {
        kind: 'IntRect',
        classes: ['IntRect'],
      }),
    )
  }
  public GetRenderPath(): RenderPath {
    return RenderPathInstance.wrap(
      checkSdkReturn(
        this.native.GetRenderPath(),
        'Viewport:GetRenderPath .emmylua/Viewport.d.lua:79 #1',
        { kind: 'RenderPath', classes: ['RenderPath'] },
      ),
    )
  }
  public GetDrawDebug(): boolean {
    return checkSdkReturn(
      this.native.GetDrawDebug(),
      'Viewport:GetDrawDebug .emmylua/Viewport.d.lua:82 #1',
      { kind: 'boolean' },
    )
  }
  public GetScreenRay(x: number, y: number): Ray {
    return RayInstance.wrap(
      checkSdkReturn(
        this.native.GetScreenRay(x, y),
        'Viewport:GetScreenRay .emmylua/Viewport.d.lua:87 #1',
        { kind: 'Ray', classes: ['Ray'] },
      ),
    )
  }
  public WorldToScreenPoint(worldPos: Vector3): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.WorldToScreenPoint(worldPos.native),
        'Viewport:WorldToScreenPoint .emmylua/Viewport.d.lua:91 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public ScreenToWorldPoint(x: number, y: number, depth: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ScreenToWorldPoint(x, y, depth),
        'Viewport:ScreenToWorldPoint .emmylua/Viewport.d.lua:97 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public static new(): Viewport {
    return ViewportInstance.wrap(
      checkSdkReturn(Raw.Viewport.new(), 'Viewport.new .emmylua/Viewport.d.lua:21 #1', {
        kind: 'Viewport',
        classes: ['Viewport'],
      }),
    )
  }
  public SetRenderPathByXMLFile(file: XMLFile): void {
    const [result] = this.native.SetRenderPath(file.native)
    checkSdkReturn(result, 'Viewport:SetRenderPath .emmylua/Viewport.d.lua:45 #1', { kind: 'nil' })
  }
  public CaptureRenderTarget(
    targetName: string,
    callback: (this: void, success: boolean, image: ApiResources.ImageInstance) => void,
  ): void {
    const [result] = this.native.CaptureRenderTarget(targetName, (ok, image) => {
      callback(ok, ApiResources.ImageInstance.wrap(image))
      return undefined
    })
    checkSdkReturn(result, 'Viewport:CaptureRenderTarget .emmylua/Viewport.d.lua:102 #1', {
      kind: 'nil',
    })
  }

  public CaptureRenderTargetCPU(
    targetName: string,
    callback: (this: void, success: boolean, image: ApiResources.CPUTextureInstance) => void,
  ): void {
    const [result] = this.native.CaptureRenderTargetCPU(targetName, (ok, image) => {
      callback(ok, ApiResources.CPUTextureInstance.wrap(image))
      return undefined
    })
    checkSdkReturn(result, 'Viewport:CaptureRenderTargetCPU .emmylua/Viewport.d.lua:107 #1', {
      kind: 'nil',
    })
  }
  public static fromCamera(scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport {
    return ViewportInstance.wrap(
      checkSdkReturn(
        Raw.Viewport.new(scene.native, camera.native, renderPath?.native),
        'Viewport.new .emmylua/Viewport.d.lua:17 #1',
        { kind: 'Viewport', classes: ['Viewport'] },
      ),
    )
  }
  public static fromRect(
    scene: Scene,
    camera: Camera,
    rect: IntRect,
    renderPath?: RenderPath,
  ): Viewport {
    return ViewportInstance.wrap(
      checkSdkReturn(
        Raw.Viewport.new(scene.native, camera.native, rect.native, renderPath?.native),
        'Viewport.new .emmylua/Viewport.d.lua:19 #1',
        { kind: 'Viewport', classes: ['Viewport'] },
      ),
    )
  }
}
export type Viewport = ViewportInstance
export function Viewport(...args: []): Viewport
export function Viewport(...args: [scene: Scene, camera: Camera]): Viewport
export function Viewport(...args: [scene: Scene, camera: Camera, rect: IntRect]): Viewport
export function Viewport(
  ...args: [] | [scene: Scene, camera: Camera] | [scene: Scene, camera: Camera, rect: IntRect]
): Viewport {
  switch (args.length) {
    case 0:
      return ViewportInstance.wrap(
        checkSdkReturn(Raw.Viewport(), 'Viewport .emmylua/Viewport.d.lua:8 #1', {
          kind: 'Viewport',
          classes: ['Viewport'],
        }),
      )
    case 2:
      return ViewportInstance.wrap(
        checkSdkReturn(
          Raw.Viewport(args[0].native, args[1].native),
          'Viewport .emmylua/Viewport.d.lua:6 #1',
          { kind: 'Viewport', classes: ['Viewport'] },
        ),
      )
    case 3:
      return ViewportInstance.wrap(
        checkSdkReturn(
          Raw.Viewport(args[0].native, args[1].native, args[2].native),
          'Viewport .emmylua/Viewport.d.lua:7 #1',
          { kind: 'Viewport', classes: ['Viewport'] },
        ),
      )
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RenderSurfaceInstance {
  /** @internal */
  public readonly native: Raw.RenderSurface
  private constructor(value: Raw.RenderSurface) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.RenderSurface): RenderSurfaceInstance {
    return new RenderSurfaceInstance(value)
  }
  public get parentTexture(): Texture {
    return TextureInstance.wrap(this.native.parentTexture)
  }
  public get width(): number {
    return this.native.width
  }
  public get height(): number {
    return this.native.height
  }
  public get usage(): number {
    return this.native.usage
  }
  public get numViewports(): number {
    return this.native.numViewports
  }
  public set numViewports(value: number) {
    this.native.numViewports = value
  }
  public get updateMode(): number {
    return this.native.updateMode
  }
  public set updateMode(value: number) {
    this.native.updateMode = value
  }
  public get linkedRenderTarget(): RenderSurface {
    return RenderSurfaceInstance.wrap(this.native.linkedRenderTarget)
  }
  public set linkedRenderTarget(value: RenderSurface) {
    this.native.linkedRenderTarget = value.native
  }
  public get linkedDepthStencil(): RenderSurface {
    return RenderSurfaceInstance.wrap(this.native.linkedDepthStencil)
  }
  public set linkedDepthStencil(value: RenderSurface) {
    this.native.linkedDepthStencil = value.native
  }
  public get resolveDirty(): boolean {
    return this.native.resolveDirty
  }
  public SetNumViewports(num: number): void {
    const [result] = this.native.SetNumViewports(num)
    checkSdkReturn(result, 'RenderSurface:SetNumViewports .emmylua/RenderSurface.d.lua:25 #1', {
      kind: 'nil',
    })
  }
  public SetViewport(index: number, viewport: Viewport): void {
    const [result] = this.native.SetViewport(index, viewport.native)
    checkSdkReturn(result, 'RenderSurface:SetViewport .emmylua/RenderSurface.d.lua:30 #1', {
      kind: 'nil',
    })
  }
  public SetUpdateMode(mode: number): void {
    const [result] = this.native.SetUpdateMode(mode)
    checkSdkReturn(result, 'RenderSurface:SetUpdateMode .emmylua/RenderSurface.d.lua:34 #1', {
      kind: 'nil',
    })
  }
  public SetLinkedRenderTarget(renderTarget: RenderSurface): void {
    const [result] = this.native.SetLinkedRenderTarget(renderTarget.native)
    checkSdkReturn(
      result,
      'RenderSurface:SetLinkedRenderTarget .emmylua/RenderSurface.d.lua:38 #1',
      { kind: 'nil' },
    )
  }
  public SetLinkedDepthStencil(depthStencil: RenderSurface): void {
    const [result] = this.native.SetLinkedDepthStencil(depthStencil.native)
    checkSdkReturn(
      result,
      'RenderSurface:SetLinkedDepthStencil .emmylua/RenderSurface.d.lua:42 #1',
      { kind: 'nil' },
    )
  }
  public QueueUpdate(): void {
    const [result] = this.native.QueueUpdate()
    checkSdkReturn(result, 'RenderSurface:QueueUpdate .emmylua/RenderSurface.d.lua:45 #1', {
      kind: 'nil',
    })
  }
  public Release(): void {
    const [result] = this.native.Release()
    checkSdkReturn(result, 'RenderSurface:Release .emmylua/RenderSurface.d.lua:48 #1', {
      kind: 'nil',
    })
  }
  public GetParentTexture(): Texture {
    return TextureInstance.wrap(
      checkSdkReturn(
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
  public GetWidth(): number {
    return checkSdkReturn(
      this.native.GetWidth(),
      'RenderSurface:GetWidth .emmylua/RenderSurface.d.lua:54 #1',
      { kind: 'integer' },
    )
  }
  public GetHeight(): number {
    return checkSdkReturn(
      this.native.GetHeight(),
      'RenderSurface:GetHeight .emmylua/RenderSurface.d.lua:57 #1',
      { kind: 'integer' },
    )
  }
  public GetUsage(): number {
    return checkSdkReturn(
      this.native.GetUsage(),
      'RenderSurface:GetUsage .emmylua/RenderSurface.d.lua:60 #1',
      { kind: 'integer' },
    )
  }
  public GetNumViewports(): number {
    return checkSdkReturn(
      this.native.GetNumViewports(),
      'RenderSurface:GetNumViewports .emmylua/RenderSurface.d.lua:63 #1',
      { kind: 'integer' },
    )
  }
  public GetViewport(index: number): Viewport {
    return ViewportInstance.wrap(
      checkSdkReturn(
        this.native.GetViewport(index),
        'RenderSurface:GetViewport .emmylua/RenderSurface.d.lua:67 #1',
        { kind: 'Viewport', classes: ['Viewport'] },
      ),
    )
  }
  public GetUpdateMode(): number {
    return checkSdkReturn(
      this.native.GetUpdateMode(),
      'RenderSurface:GetUpdateMode .emmylua/RenderSurface.d.lua:70 #1',
      { kind: 'integer' },
    )
  }
  public GetLinkedRenderTarget(): RenderSurface {
    return RenderSurfaceInstance.wrap(
      checkSdkReturn(
        this.native.GetLinkedRenderTarget(),
        'RenderSurface:GetLinkedRenderTarget .emmylua/RenderSurface.d.lua:73 #1',
        { kind: 'RenderSurface', classes: ['RenderSurface'] },
      ),
    )
  }
  public GetLinkedDepthStencil(): RenderSurface {
    return RenderSurfaceInstance.wrap(
      checkSdkReturn(
        this.native.GetLinkedDepthStencil(),
        'RenderSurface:GetLinkedDepthStencil .emmylua/RenderSurface.d.lua:76 #1',
        { kind: 'RenderSurface', classes: ['RenderSurface'] },
      ),
    )
  }
  public IsResolveDirty(): boolean {
    return checkSdkReturn(
      this.native.IsResolveDirty(),
      'RenderSurface:IsResolveDirty .emmylua/RenderSurface.d.lua:79 #1',
      { kind: 'boolean' },
    )
  }
  public static new(...args: [parentTexture: Texture]): RenderSurface
  public static new(...args: []): RenderSurface
  public static new(...args: [parentTexture: Texture] | []): RenderSurface {
    switch (args.length) {
      case 0: {
        return RenderSurfaceInstance.wrap(
          checkSdkReturn(
            Raw.RenderSurface.new(),
            'RenderSurface.new .emmylua/RenderSurface.d.lua:21 #1',
            { kind: 'RenderSurface', classes: ['RenderSurface'] },
          ),
        )
      }
      case 1: {
        const [v0] = args
        return RenderSurfaceInstance.wrap(
          checkSdkReturn(
            Raw.RenderSurface.new(v0.native),
            'RenderSurface.new .emmylua/RenderSurface.d.lua:19 #1',
            { kind: 'RenderSurface', classes: ['RenderSurface'] },
          ),
        )
      }
    }
  }
}
export type RenderSurface = RenderSurfaceInstance

export function RenderSurface(...args: [parentTexture: Texture]): RenderSurface
export function RenderSurface(...args: []): RenderSurface
export function RenderSurface(...values: [parentTexture: Texture] | []): RenderSurface {
  switch (values.length) {
    case 0: {
      return RenderSurfaceInstance.wrap(
        checkSdkReturn(Raw.RenderSurface(), 'RenderSurface .emmylua/RenderSurface.d.lua:7 #1', {
          kind: 'RenderSurface',
          classes: ['RenderSurface'],
        }),
      )
    }
    case 1: {
      const [arg0] = values
      return RenderSurfaceInstance.wrap(
        checkSdkReturn(
          Raw.RenderSurface(arg0.native),
          'RenderSurface .emmylua/RenderSurface.d.lua:6 #1',
          { kind: 'RenderSurface', classes: ['RenderSurface'] },
        ),
      )
    }
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ProceduralGeometryInstance {
  /** @internal */
  public readonly native: Raw.ProceduralGeometry
  private constructor(value: Raw.ProceduralGeometry) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ProceduralGeometry): ProceduralGeometryInstance {
    return new ProceduralGeometryInstance(value)
  }
  public SetConvertHandedness(enable: boolean): void {
    const [result] = this.native.SetConvertHandedness(enable)
    checkSdkReturn(
      result,
      'ProceduralGeometry:SetConvertHandedness .emmylua/ProceduralGeometry.d.lua:9 #1',
      { kind: 'nil' },
    )
  }
  public SetDynamic(enable: boolean): void {
    const [result] = this.native.SetDynamic(enable)
    checkSdkReturn(
      result,
      'ProceduralGeometry:SetDynamic .emmylua/ProceduralGeometry.d.lua:13 #1',
      { kind: 'nil' },
    )
  }
  public SetShadowed(enable: boolean): void {
    const [result] = this.native.SetShadowed(enable)
    checkSdkReturn(
      result,
      'ProceduralGeometry:SetShadowed .emmylua/ProceduralGeometry.d.lua:17 #1',
      { kind: 'nil' },
    )
  }
  public SetGenerateTangents(enable: boolean): void {
    const [result] = this.native.SetGenerateTangents(enable)
    checkSdkReturn(
      result,
      'ProceduralGeometry:SetGenerateTangents .emmylua/ProceduralGeometry.d.lua:21 #1',
      { kind: 'nil' },
    )
  }
  public ApplyMatrix4(matrix: Matrix3x4): ProceduralGeometry {
    return ProceduralGeometryInstance.wrap(
      checkSdkReturn(
        this.native.ApplyMatrix4(matrix.native),
        'ProceduralGeometry:ApplyMatrix4 .emmylua/ProceduralGeometry.d.lua:27 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  public ApplyQuaternion(rotation: Quaternion): ProceduralGeometry {
    return ProceduralGeometryInstance.wrap(
      checkSdkReturn(
        this.native.ApplyQuaternion(rotation.native),
        'ProceduralGeometry:ApplyQuaternion .emmylua/ProceduralGeometry.d.lua:32 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  public Translate(x: number, y: number, z: number): ProceduralGeometry {
    return ProceduralGeometryInstance.wrap(
      checkSdkReturn(
        this.native.Translate(x, y, z),
        'ProceduralGeometry:Translate .emmylua/ProceduralGeometry.d.lua:39 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  public Scale(x: number, y: number, z: number): ProceduralGeometry {
    return ProceduralGeometryInstance.wrap(
      checkSdkReturn(
        this.native.Scale(x, y, z),
        'ProceduralGeometry:Scale .emmylua/ProceduralGeometry.d.lua:46 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  public ComputeVertexNormals(...options: [weldPositions?: boolean]): ProceduralGeometry {
    return ProceduralGeometryInstance.wrap(
      checkSdkReturn(
        this.native.ComputeVertexNormals(...options),
        'ProceduralGeometry:ComputeVertexNormals .emmylua/ProceduralGeometry.d.lua:53 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  public ScaleUVToMeters(...options: [meters?: number]): ProceduralGeometry {
    return ProceduralGeometryInstance.wrap(
      checkSdkReturn(
        this.native.ScaleUVToMeters(...options),
        'ProceduralGeometry:ScaleUVToMeters .emmylua/ProceduralGeometry.d.lua:62 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  public Clone(): ProceduralGeometry {
    return ProceduralGeometryInstance.wrap(
      checkSdkReturn(
        this.native.Clone(),
        'ProceduralGeometry:Clone .emmylua/ProceduralGeometry.d.lua:74 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  public SetVertexColor(color: Color): ProceduralGeometry {
    return ProceduralGeometryInstance.wrap(
      checkSdkReturn(
        this.native.SetVertexColor(color.native),
        'ProceduralGeometry:SetVertexColor .emmylua/ProceduralGeometry.d.lua:79 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  public MultiplyVertexColor(color: Color): ProceduralGeometry {
    return ProceduralGeometryInstance.wrap(
      checkSdkReturn(
        this.native.MultiplyVertexColor(color.native),
        'ProceduralGeometry:MultiplyVertexColor .emmylua/ProceduralGeometry.d.lua:84 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  public SetBone(boneIndex: number): ProceduralGeometry {
    return ProceduralGeometryInstance.wrap(
      checkSdkReturn(
        this.native.SetBone(boneIndex),
        'ProceduralGeometry:SetBone .emmylua/ProceduralGeometry.d.lua:91 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
  public FillCustomGeometry(geometry: CustomGeometry): boolean {
    return checkSdkReturn(
      this.native.FillCustomGeometry(geometry.native),
      'ProceduralGeometry:FillCustomGeometry .emmylua/ProceduralGeometry.d.lua:138 #1',
      { kind: 'boolean' },
    )
  }
  public GetVertexCount(): number {
    return checkSdkReturn(
      this.native.GetVertexCount(),
      'ProceduralGeometry:GetVertexCount .emmylua/ProceduralGeometry.d.lua:141 #1',
      { kind: 'integer' },
    )
  }
  public GetIndexCount(): number {
    return checkSdkReturn(
      this.native.GetIndexCount(),
      'ProceduralGeometry:GetIndexCount .emmylua/ProceduralGeometry.d.lua:144 #1',
      { kind: 'integer' },
    )
  }
  public GetGroupCount(): number {
    return checkSdkReturn(
      this.native.GetGroupCount(),
      'ProceduralGeometry:GetGroupCount .emmylua/ProceduralGeometry.d.lua:147 #1',
      { kind: 'integer' },
    )
  }
  public GetBoundingBox(): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.GetBoundingBox(),
        'ProceduralGeometry:GetBoundingBox .emmylua/ProceduralGeometry.d.lua:151 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  public IsBaked(): boolean {
    return checkSdkReturn(
      this.native.IsBaked(),
      'ProceduralGeometry:IsBaked .emmylua/ProceduralGeometry.d.lua:155 #1',
      { kind: 'boolean' },
    )
  }
  public TransformUV(...args: [scale: Vector2]): ProceduralGeometry
  public TransformUV(...args: [scale: Vector2, offset: Vector2]): ProceduralGeometry
  public TransformUV(scale: Vector2, ...options: [] | [offset: Vector2]): ProceduralGeometry {
    switch (options.length) {
      case 0: {
        return ProceduralGeometryInstance.wrap(
          checkSdkReturn(
            this.native.TransformUV(scale.native),
            'ProceduralGeometry:TransformUV .emmylua/ProceduralGeometry.d.lua:70 #1',
            { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
          ),
        )
      }
      case 1: {
        const [offset] = options
        return ProceduralGeometryInstance.wrap(
          checkSdkReturn(
            this.native.TransformUV(scale.native, offset.native),
            'ProceduralGeometry:TransformUV .emmylua/ProceduralGeometry.d.lua:70 #1',
            { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
          ),
        )
      }
    }
  }

  public ToModel(...args: []): Model
  public ToModel(...args: [skeleton: Skeleton]): Model
  public ToModel(...options: [] | [skeleton: Skeleton]): Model {
    switch (options.length) {
      case 0: {
        return ModelInstance.wrap(
          checkSdkReturn(
            this.native.ToModel(),
            'ProceduralGeometry:ToModel .emmylua/ProceduralGeometry.d.lua:134 #1',
            { kind: 'Model', classes: ['Model'] },
          ),
        )
      }
      case 1: {
        const [skeleton] = options
        return ModelInstance.wrap(
          checkSdkReturn(
            this.native.ToModel(skeleton.native),
            'ProceduralGeometry:ToModel .emmylua/ProceduralGeometry.d.lua:134 #1',
            { kind: 'Model', classes: ['Model'] },
          ),
        )
      }
    }
  }
  public ApplyNoiseColor(options?: NoiseColorOptions): ProceduralGeometry {
    return ProceduralGeometryInstance.wrap(
      checkSdkReturn(
        this.native.ApplyNoiseColor(options?.native),
        'ProceduralGeometry:ApplyNoiseColor .emmylua/ProceduralGeometry.d.lua:99 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }

  public ApplyGradientColor(options?: GradientColorOptions): ProceduralGeometry {
    return ProceduralGeometryInstance.wrap(
      checkSdkReturn(
        this.native.ApplyGradientColor(options?.native),
        'ProceduralGeometry:ApplyGradientColor .emmylua/ProceduralGeometry.d.lua:107 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }

  public ApplyGrime(options?: GrimeOptions): ProceduralGeometry {
    return ProceduralGeometryInstance.wrap(
      checkSdkReturn(
        this.native.ApplyGrime(options?.native),
        'ProceduralGeometry:ApplyGrime .emmylua/ProceduralGeometry.d.lua:118 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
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
    return ProceduralGeometryInstance.wrap(
      checkSdkReturn(
        this.native.Deform(deform),
        'ProceduralGeometry:Deform .emmylua/ProceduralGeometry.d.lua:126 #1',
        { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
      ),
    )
  }
}
export type ProceduralGeometry = ProceduralGeometryInstance

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ComputeBufferInstance {
  /** @internal */
  public readonly native: Raw.ComputeBuffer
  private constructor(value: Raw.ComputeBuffer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ComputeBuffer): ComputeBufferInstance {
    return new ComputeBufferInstance(value)
  }
  public SetSize(elementType: string, count: number): boolean {
    return checkSdkReturn(
      this.native.SetSize(elementType, count),
      'ComputeBuffer:SetSize .emmylua/ComputeDispatch.d.lua:35 #1',
      { kind: 'boolean' },
    )
  }
  public Release(): void {
    const [result] = this.native.Release()
    checkSdkReturn(result, 'ComputeBuffer:Release .emmylua/ComputeDispatch.d.lua:46 #1', {
      kind: 'nil',
    })
  }
  public GetElementType(): string {
    return checkSdkReturn(
      this.native.GetElementType(),
      'ComputeBuffer:GetElementType .emmylua/ComputeDispatch.d.lua:50 #1',
      { kind: 'string' },
    )
  }
  public GetCount(): number {
    return checkSdkReturn(
      this.native.GetCount(),
      'ComputeBuffer:GetCount .emmylua/ComputeDispatch.d.lua:54 #1',
      { kind: 'integer' },
    )
  }
  public GetStride(): number {
    return checkSdkReturn(
      this.native.GetStride(),
      'ComputeBuffer:GetStride .emmylua/ComputeDispatch.d.lua:58 #1',
      { kind: 'integer' },
    )
  }
  public RequestReadback(): ComputeReadback {
    return ComputeReadbackInstance.wrap(
      checkSdkReturn(
        this.native.RequestReadback(),
        'ComputeBuffer:RequestReadback .emmylua/ComputeDispatch.d.lua:63 #1',
        { kind: 'ComputeReadback', classes: ['ComputeReadback'] },
      ),
    )
  }
  public GetLastError(): string {
    return checkSdkReturn(
      this.native.GetLastError(),
      'ComputeBuffer:GetLastError .emmylua/ComputeDispatch.d.lua:67 #1',
      { kind: 'string' },
    )
  }
  public static new(): ComputeBuffer {
    return ComputeBufferInstance.wrap(
      checkSdkReturn(
        Raw.ComputeBuffer.new(),
        'ComputeBuffer.new .emmylua/ComputeDispatch.d.lua:29 #1',
        { kind: 'ComputeBuffer', classes: ['ComputeBuffer'] },
      ),
    )
  }
  public SetSizeByVectorBuffer(elementType: string, count: number, data: VectorBuffer): boolean {
    return checkSdkReturn(
      this.native.SetSize(elementType, count, data.native),
      'ComputeBuffer:SetSize .emmylua/ComputeDispatch.d.lua:42 #1',
      { kind: 'boolean' },
    )
  }
}
export type ComputeBuffer = ComputeBufferInstance
export function ComputeBuffer(): ComputeBuffer {
  return ComputeBufferInstance.wrap(
    checkSdkReturn(Raw.ComputeBuffer(), 'ComputeBuffer .emmylua/ComputeDispatch.d.lua:26 #1', {
      kind: 'ComputeBuffer',
      classes: ['ComputeBuffer'],
    }),
  )
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ComputeDispatchInstance {
  /** @internal */
  public readonly native: Raw.ComputeDispatch
  private constructor(value: Raw.ComputeDispatch) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ComputeDispatch): ComputeDispatchInstance {
    return new ComputeDispatchInstance(value)
  }
  public SetShader(resourceName: string): boolean {
    return checkSdkReturn(
      this.native.SetShader(resourceName),
      'ComputeDispatch:SetShader .emmylua/ComputeDispatch.d.lua:80 #1',
      { kind: 'boolean' },
    )
  }
  public SetTexture(name: string, texture: Texture): boolean {
    return checkSdkReturn(
      this.native.SetTexture(name, texture.native),
      'ComputeDispatch:SetTexture .emmylua/ComputeDispatch.d.lua:97 #1',
      { kind: 'boolean' },
    )
  }
  public SetImage(name: string, texture: Texture, ...options: [mip?: number]): boolean {
    return checkSdkReturn(
      this.native.SetImage(name, texture.native, ...options),
      'ComputeDispatch:SetImage .emmylua/ComputeDispatch.d.lua:104 #1',
      { kind: 'boolean' },
    )
  }
  public SetBuffer(name: string, buffer: ComputeBuffer): boolean {
    return checkSdkReturn(
      this.native.SetBuffer(name, buffer.native),
      'ComputeDispatch:SetBuffer .emmylua/ComputeDispatch.d.lua:110 #1',
      { kind: 'boolean' },
    )
  }
  public CreateImage2D(name: string, width: number, height: number): Texture2D {
    return Texture2DInstance.wrap(
      checkSdkReturn(
        this.native.CreateImage2D(name, width, height),
        'ComputeDispatch:CreateImage2D .emmylua/ComputeDispatch.d.lua:118 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  public CreateBuffer(name: string, count: number): ComputeBuffer {
    return ComputeBufferInstance.wrap(
      checkSdkReturn(
        this.native.CreateBuffer(name, count),
        'ComputeDispatch:CreateBuffer .emmylua/ComputeDispatch.d.lua:125 #1',
        { kind: 'ComputeBuffer', classes: ['ComputeBuffer'] },
      ),
    )
  }
  public GetWorkgroupSize(): IntVector3 {
    return IntVector3Instance.wrap(
      checkSdkReturn(
        this.native.GetWorkgroupSize(),
        'ComputeDispatch:GetWorkgroupSize .emmylua/ComputeDispatch.d.lua:137 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  public DispatchThreads(x: number, ...options: [y?: number, z?: number]): boolean {
    return checkSdkReturn(
      this.native.DispatchThreads(x, ...options),
      'ComputeDispatch:DispatchThreads .emmylua/ComputeDispatch.d.lua:144 #1',
      { kind: 'boolean' },
    )
  }
  public DispatchGroups(x: number, ...options: [y?: number, z?: number]): boolean {
    return checkSdkReturn(
      this.native.DispatchGroups(x, ...options),
      'ComputeDispatch:DispatchGroups .emmylua/ComputeDispatch.d.lua:151 #1',
      { kind: 'boolean' },
    )
  }
  public GetLastError(): string {
    return checkSdkReturn(
      this.native.GetLastError(),
      'ComputeDispatch:GetLastError .emmylua/ComputeDispatch.d.lua:155 #1',
      { kind: 'string' },
    )
  }
  public static new(): ComputeDispatch {
    return ComputeDispatchInstance.wrap(
      checkSdkReturn(
        Raw.ComputeDispatch.new(),
        'ComputeDispatch.new .emmylua/ComputeDispatch.d.lua:75 #1',
        { kind: 'ComputeDispatch', classes: ['ComputeDispatch'] },
      ),
    )
  }
  public SetShaderBySurfaceShader(shader: SurfaceShader): boolean {
    return checkSdkReturn(
      this.native.SetShader(shader.native),
      'ComputeDispatch:SetShader .emmylua/ComputeDispatch.d.lua:85 #1',
      { kind: 'boolean' },
    )
  }

  public CreateBufferByVectorBuffer(
    name: string,
    count: number,
    data: VectorBuffer,
  ): ComputeBuffer {
    return ComputeBufferInstance.wrap(
      checkSdkReturn(
        this.native.CreateBuffer(name, count, data.native),
        'ComputeDispatch:CreateBuffer .emmylua/ComputeDispatch.d.lua:133 #1',
        { kind: 'ComputeBuffer', classes: ['ComputeBuffer'] },
      ),
    )
  }
  public SetShaderParameter(name: string, value: ComputeShaderValue): boolean {
    return checkSdkReturn(
      this.native.SetShaderParameter(name, value.native),
      'ComputeDispatch:SetShaderParameter .emmylua/ComputeDispatch.d.lua:91 #1',
      { kind: 'boolean' },
    )
  }
}
export type ComputeDispatch = ComputeDispatchInstance
export function ComputeDispatch(): ComputeDispatch {
  return ComputeDispatchInstance.wrap(
    checkSdkReturn(Raw.ComputeDispatch(), 'ComputeDispatch .emmylua/ComputeDispatch.d.lua:72 #1', {
      kind: 'ComputeDispatch',
      classes: ['ComputeDispatch'],
    }),
  )
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ComputeReadbackInstance {
  /** @internal */
  public readonly native: Raw.ComputeReadback
  private constructor(value: Raw.ComputeReadback) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ComputeReadback): ComputeReadbackInstance {
    return new ComputeReadbackInstance(value)
  }
  public IsReady(): boolean {
    return checkSdkReturn(
      this.native.IsReady(),
      'ComputeReadback:IsReady .emmylua/ComputeDispatch.d.lua:9 #1',
      { kind: 'boolean' },
    )
  }
  public HasError(): boolean {
    return checkSdkReturn(
      this.native.HasError(),
      'ComputeReadback:HasError .emmylua/ComputeDispatch.d.lua:13 #1',
      { kind: 'boolean' },
    )
  }
  public GetError(): string {
    return checkSdkReturn(
      this.native.GetError(),
      'ComputeReadback:GetError .emmylua/ComputeDispatch.d.lua:17 #1',
      { kind: 'string' },
    )
  }
  public GetData(): VectorBuffer {
    return VectorBufferInstance.wrap(
      checkSdkReturn(
        this.native.GetData(),
        'ComputeReadback:GetData .emmylua/ComputeDispatch.d.lua:21 #1',
        { kind: 'VectorBuffer', classes: ['VectorBuffer'] },
      ),
    )
  }
}
export type ComputeReadback = ComputeReadbackInstance

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class EnvironmentBakeCacheInstance {
  /** @internal */
  public readonly native: Raw.EnvironmentBakeCache
  private constructor(value: Raw.EnvironmentBakeCache) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.EnvironmentBakeCache): EnvironmentBakeCacheInstance {
    return new EnvironmentBakeCacheInstance(value)
  }
  public get gpuBakeEnabled(): boolean {
    return this.native.gpuBakeEnabled
  }
  public SetGPUBakeEnabled(enabled: boolean): void {
    const [result] = this.native.SetGPUBakeEnabled(enabled)
    checkSdkReturn(
      result,
      'EnvironmentBakeCache:SetGPUBakeEnabled .emmylua/EnvironmentBakeCache.d.lua:11 #1',
      { kind: 'nil' },
    )
  }
  public GetGPUBakeEnabled(): boolean {
    return checkSdkReturn(
      this.native.GetGPUBakeEnabled(),
      'EnvironmentBakeCache:GetGPUBakeEnabled .emmylua/EnvironmentBakeCache.d.lua:14 #1',
      { kind: 'boolean' },
    )
  }
  public ClearCache(): void {
    const [result] = this.native.ClearCache()
    checkSdkReturn(
      result,
      'EnvironmentBakeCache:ClearCache .emmylua/EnvironmentBakeCache.d.lua:18 #1',
      { kind: 'nil' },
    )
  }
  public InvalidateSource(sourceTexture: Texture): void {
    const [result] = this.native.InvalidateSource(sourceTexture.native)
    checkSdkReturn(
      result,
      'EnvironmentBakeCache:InvalidateSource .emmylua/EnvironmentBakeCache.d.lua:24 #1',
      { kind: 'nil' },
    )
  }
  public RequestBake(sourceTexture: Texture): boolean {
    return checkSdkReturn(
      this.native.RequestBake(sourceTexture.native),
      'EnvironmentBakeCache:RequestBake .emmylua/EnvironmentBakeCache.d.lua:30 #1',
      { kind: 'boolean' },
    )
  }
}
export type EnvironmentBakeCache = EnvironmentBakeCacheInstance
export const environmentBakeCache: EnvironmentBakeCache = EnvironmentBakeCacheInstance.wrap(
  Raw.environmentBakeCache,
)

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SpineInstanceInstance {
  /** @internal */
  public readonly native: Raw.SpineInstance
  private constructor(value: Raw.SpineInstance) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SpineInstance): SpineInstanceInstance {
    return new SpineInstanceInstance(value)
  }
  public Load(skeletonPath: string): boolean {
    return checkSdkReturn(
      this.native.Load(skeletonPath),
      'SpineInstance:Load .emmylua/Spine.d.lua:133 #1',
      { kind: 'boolean' },
    )
  }
  public Unload(): void {
    const [result] = this.native.Unload()
    checkSdkReturn(result, 'SpineInstance:Unload .emmylua/Spine.d.lua:136 #1', {
      kind: 'nil',
    })
  }
  public Update(dt: number): void {
    const [result] = this.native.Update(dt)
    checkSdkReturn(result, 'SpineInstance:Update .emmylua/Spine.d.lua:140 #1', {
      kind: 'nil',
    })
  }
  public UpdateWorldTransform(): void {
    const [result] = this.native.UpdateWorldTransform()
    checkSdkReturn(result, 'SpineInstance:UpdateWorldTransform .emmylua/Spine.d.lua:143 #1', {
      kind: 'nil',
    })
  }
  public SetAnimation(trackIndex: number, name: string, loop: boolean): boolean {
    return checkSdkReturn(
      this.native.SetAnimation(trackIndex, name, loop),
      'SpineInstance:SetAnimation .emmylua/Spine.d.lua:149 #1',
      { kind: 'boolean' },
    )
  }
  public AddAnimation(trackIndex: number, name: string, loop: boolean, delay: number): boolean {
    return checkSdkReturn(
      this.native.AddAnimation(trackIndex, name, loop, delay),
      'SpineInstance:AddAnimation .emmylua/Spine.d.lua:156 #1',
      { kind: 'boolean' },
    )
  }
  public SetEmptyAnimation(trackIndex: number, mixDuration: number): void {
    const [result] = this.native.SetEmptyAnimation(trackIndex, mixDuration)
    checkSdkReturn(result, 'SpineInstance:SetEmptyAnimation .emmylua/Spine.d.lua:161 #1', {
      kind: 'nil',
    })
  }
  public AddEmptyAnimation(trackIndex: number, mixDuration: number, delay: number): void {
    const [result] = this.native.AddEmptyAnimation(trackIndex, mixDuration, delay)
    checkSdkReturn(result, 'SpineInstance:AddEmptyAnimation .emmylua/Spine.d.lua:167 #1', {
      kind: 'nil',
    })
  }
  public ClearTrack(trackIndex: number): void {
    const [result] = this.native.ClearTrack(trackIndex)
    checkSdkReturn(result, 'SpineInstance:ClearTrack .emmylua/Spine.d.lua:171 #1', { kind: 'nil' })
  }
  public ClearTracks(): void {
    const [result] = this.native.ClearTracks()
    checkSdkReturn(result, 'SpineInstance:ClearTracks .emmylua/Spine.d.lua:174 #1', { kind: 'nil' })
  }
  public SetDefaultMix(duration: number): void {
    const [result] = this.native.SetDefaultMix(duration)
    checkSdkReturn(result, 'SpineInstance:SetDefaultMix .emmylua/Spine.d.lua:178 #1', {
      kind: 'nil',
    })
  }
  public SetSpeed(speed: number): void {
    const [result] = this.native.SetSpeed(speed)
    checkSdkReturn(result, 'SpineInstance:SetSpeed .emmylua/Spine.d.lua:182 #1', { kind: 'nil' })
  }
  public GetSpeed(): number {
    return checkSdkReturn(
      this.native.GetSpeed(),
      'SpineInstance:GetSpeed .emmylua/Spine.d.lua:185 #1',
      { kind: 'number' },
    )
  }
  public SetTimeScale(timeScale: number): void {
    const [result] = this.native.SetTimeScale(timeScale)
    checkSdkReturn(result, 'SpineInstance:SetTimeScale .emmylua/Spine.d.lua:189 #1', {
      kind: 'nil',
    })
  }
  public GetTimeScale(): number {
    return checkSdkReturn(
      this.native.GetTimeScale(),
      'SpineInstance:GetTimeScale .emmylua/Spine.d.lua:192 #1',
      { kind: 'number' },
    )
  }
  public SetFlipX(flip: boolean): void {
    const [result] = this.native.SetFlipX(flip)
    checkSdkReturn(result, 'SpineInstance:SetFlipX .emmylua/Spine.d.lua:196 #1', { kind: 'nil' })
  }
  public SetFlipY(flip: boolean): void {
    const [result] = this.native.SetFlipY(flip)
    checkSdkReturn(result, 'SpineInstance:SetFlipY .emmylua/Spine.d.lua:200 #1', { kind: 'nil' })
  }
  public SetSkin(skinName: string): void {
    const [result] = this.native.SetSkin(skinName)
    checkSdkReturn(result, 'SpineInstance:SetSkin .emmylua/Spine.d.lua:204 #1', { kind: 'nil' })
  }
  public SetToSetupPose(): void {
    const [result] = this.native.SetToSetupPose()
    checkSdkReturn(result, 'SpineInstance:SetToSetupPose .emmylua/Spine.d.lua:207 #1', {
      kind: 'nil',
    })
  }
  public SetBonesToSetupPose(): void {
    const [result] = this.native.SetBonesToSetupPose()
    checkSdkReturn(result, 'SpineInstance:SetBonesToSetupPose .emmylua/Spine.d.lua:210 #1', {
      kind: 'nil',
    })
  }
  public SetSlotsToSetupPose(): void {
    const [result] = this.native.SetSlotsToSetupPose()
    checkSdkReturn(result, 'SpineInstance:SetSlotsToSetupPose .emmylua/Spine.d.lua:213 #1', {
      kind: 'nil',
    })
  }
  public SetPosition(x: number, y: number): void {
    const [result] = this.native.SetPosition(x, y)
    checkSdkReturn(result, 'SpineInstance:SetPosition .emmylua/Spine.d.lua:218 #1', { kind: 'nil' })
  }
  public SetScale(scaleX: number, scaleY: number): void {
    const [result] = this.native.SetScale(scaleX, scaleY)
    checkSdkReturn(result, 'SpineInstance:SetScale .emmylua/Spine.d.lua:223 #1', { kind: 'nil' })
  }
  public FindBone(name: string): SpineBone {
    return SpineBoneInstance.wrap(
      checkSdkReturn(
        this.native.FindBone(name),
        'SpineInstance:FindBone .emmylua/Spine.d.lua:227 #1',
        { kind: 'SpineBone', classes: ['SpineBone'] },
      ),
    )
  }
  public FindSlot(name: string): SpineSlot {
    return SpineSlotInstance.wrap(
      checkSdkReturn(
        this.native.FindSlot(name),
        'SpineInstance:FindSlot .emmylua/Spine.d.lua:231 #1',
        { kind: 'SpineSlot', classes: ['SpineSlot'] },
      ),
    )
  }
  public SetColor(r: number, g: number, b: number, ...options: [a?: number]): void {
    const [result] = this.native.SetColor(r, g, b, ...options)
    checkSdkReturn(result, 'SpineInstance:SetColor .emmylua/Spine.d.lua:239 #1', { kind: 'nil' })
  }
  public GetColor(): void {
    const [result] = this.native.GetColor()
    checkSdkReturn(result, 'SpineInstance:GetColor .emmylua/Spine.d.lua:243 #1', {
      kind: 'nil',
    })
  }
  public GetDataWidth(): number {
    return checkSdkReturn(
      this.native.GetDataWidth(),
      'SpineInstance:GetDataWidth .emmylua/Spine.d.lua:246 #1',
      { kind: 'number' },
    )
  }
  public GetDataHeight(): number {
    return checkSdkReturn(
      this.native.GetDataHeight(),
      'SpineInstance:GetDataHeight .emmylua/Spine.d.lua:249 #1',
      { kind: 'number' },
    )
  }
  public GetDataX(): number {
    return checkSdkReturn(
      this.native.GetDataX(),
      'SpineInstance:GetDataX .emmylua/Spine.d.lua:252 #1',
      { kind: 'number' },
    )
  }
  public GetDataY(): number {
    return checkSdkReturn(
      this.native.GetDataY(),
      'SpineInstance:GetDataY .emmylua/Spine.d.lua:255 #1',
      { kind: 'number' },
    )
  }
  public IsLoaded(): boolean {
    return checkSdkReturn(
      this.native.IsLoaded(),
      'SpineInstance:IsLoaded .emmylua/Spine.d.lua:258 #1',
      { kind: 'boolean' },
    )
  }
  public IsAnimationComplete(trackIndex: number): boolean {
    return checkSdkReturn(
      this.native.IsAnimationComplete(trackIndex),
      'SpineInstance:IsAnimationComplete .emmylua/Spine.d.lua:262 #1',
      { kind: 'boolean' },
    )
  }
  public GetTrackTime(trackIndex: number): number {
    return checkSdkReturn(
      this.native.GetTrackTime(trackIndex),
      'SpineInstance:GetTrackTime .emmylua/Spine.d.lua:266 #1',
      { kind: 'number' },
    )
  }
  public GetAnimationDuration(trackIndex: number): number {
    return checkSdkReturn(
      this.native.GetAnimationDuration(trackIndex),
      'SpineInstance:GetAnimationDuration .emmylua/Spine.d.lua:270 #1',
      { kind: 'number' },
    )
  }
  public GetTrackAlpha(trackIndex: number): number {
    return checkSdkReturn(
      this.native.GetTrackAlpha(trackIndex),
      'SpineInstance:GetTrackAlpha .emmylua/Spine.d.lua:274 #1',
      { kind: 'number' },
    )
  }
  public SetTrackAlpha(trackIndex: number, alpha: number): void {
    const [result] = this.native.SetTrackAlpha(trackIndex, alpha)
    checkSdkReturn(result, 'SpineInstance:SetTrackAlpha .emmylua/Spine.d.lua:279 #1', {
      kind: 'nil',
    })
  }
  public SetPremultipliedAlpha(pma: boolean): void {
    const [result] = this.native.SetPremultipliedAlpha(pma)
    checkSdkReturn(result, 'SpineInstance:SetPremultipliedAlpha .emmylua/Spine.d.lua:283 #1', {
      kind: 'nil',
    })
  }
  public IsPremultipliedAlpha(): boolean {
    return checkSdkReturn(
      this.native.IsPremultipliedAlpha(),
      'SpineInstance:IsPremultipliedAlpha .emmylua/Spine.d.lua:286 #1',
      { kind: 'boolean' },
    )
  }
  public GetAnimationNames(): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetAnimationNames(),
      'SpineInstance:GetAnimationNames .emmylua/Spine.d.lua:289 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  public GetSkinNames(): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetSkinNames(),
      'SpineInstance:GetSkinNames .emmylua/Spine.d.lua:292 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  public GetBoneNames(): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetBoneNames(),
      'SpineInstance:GetBoneNames .emmylua/Spine.d.lua:295 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  public GetSlotNames(): ReadonlyArray<string> {
    return checkSdkReturn(
      this.native.GetSlotNames(),
      'SpineInstance:GetSlotNames .emmylua/Spine.d.lua:298 #1',
      { kind: 'array', element: { kind: 'string' } },
    )
  }
  public SetAttachment(slotName: string, attachmentName: string): void {
    const [result] = this.native.SetAttachment(slotName, attachmentName)
    checkSdkReturn(result, 'SpineInstance:SetAttachment .emmylua/Spine.d.lua:303 #1', {
      kind: 'nil',
    })
  }
  public SetMix(fromAnim: string, toAnim: string, duration: number): void {
    const [result] = this.native.SetMix(fromAnim, toAnim, duration)
    checkSdkReturn(result, 'SpineInstance:SetMix .emmylua/Spine.d.lua:309 #1', { kind: 'nil' })
  }
}
export type SpineInstance = SpineInstanceInstance

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SpineBoneInstance {
  /** @internal */
  public readonly native: Raw.SpineBone
  private constructor(value: Raw.SpineBone) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SpineBone): SpineBoneInstance {
    return new SpineBoneInstance(value)
  }
  public IsValid(): boolean {
    return checkSdkReturn(this.native.IsValid(), 'SpineBone:IsValid .emmylua/Spine.d.lua:8 #1', {
      kind: 'boolean',
    })
  }
  public GetName(): string {
    return checkSdkReturn(this.native.GetName(), 'SpineBone:GetName .emmylua/Spine.d.lua:11 #1', {
      kind: 'string',
    })
  }
  public GetX(): number {
    return checkSdkReturn(this.native.GetX(), 'SpineBone:GetX .emmylua/Spine.d.lua:14 #1', {
      kind: 'number',
    })
  }
  public GetY(): number {
    return checkSdkReturn(this.native.GetY(), 'SpineBone:GetY .emmylua/Spine.d.lua:17 #1', {
      kind: 'number',
    })
  }
  public SetX(x: number): void {
    const [result] = this.native.SetX(x)
    checkSdkReturn(result, 'SpineBone:SetX .emmylua/Spine.d.lua:21 #1', {
      kind: 'nil',
    })
  }
  public SetY(y: number): void {
    const [result] = this.native.SetY(y)
    checkSdkReturn(result, 'SpineBone:SetY .emmylua/Spine.d.lua:25 #1', {
      kind: 'nil',
    })
  }
  public GetRotation(): number {
    return checkSdkReturn(
      this.native.GetRotation(),
      'SpineBone:GetRotation .emmylua/Spine.d.lua:28 #1',
      { kind: 'number' },
    )
  }
  public SetRotation(degrees: number): void {
    const [result] = this.native.SetRotation(degrees)
    checkSdkReturn(result, 'SpineBone:SetRotation .emmylua/Spine.d.lua:32 #1', { kind: 'nil' })
  }
  public GetScaleX(): number {
    return checkSdkReturn(
      this.native.GetScaleX(),
      'SpineBone:GetScaleX .emmylua/Spine.d.lua:35 #1',
      { kind: 'number' },
    )
  }
  public GetScaleY(): number {
    return checkSdkReturn(
      this.native.GetScaleY(),
      'SpineBone:GetScaleY .emmylua/Spine.d.lua:38 #1',
      { kind: 'number' },
    )
  }
  public SetScaleX(sx: number): void {
    const [result] = this.native.SetScaleX(sx)
    checkSdkReturn(result, 'SpineBone:SetScaleX .emmylua/Spine.d.lua:42 #1', {
      kind: 'nil',
    })
  }
  public SetScaleY(sy: number): void {
    const [result] = this.native.SetScaleY(sy)
    checkSdkReturn(result, 'SpineBone:SetScaleY .emmylua/Spine.d.lua:46 #1', {
      kind: 'nil',
    })
  }
  public GetWorldX(): number {
    return checkSdkReturn(
      this.native.GetWorldX(),
      'SpineBone:GetWorldX .emmylua/Spine.d.lua:49 #1',
      { kind: 'number' },
    )
  }
  public GetWorldY(): number {
    return checkSdkReturn(
      this.native.GetWorldY(),
      'SpineBone:GetWorldY .emmylua/Spine.d.lua:52 #1',
      { kind: 'number' },
    )
  }
  public GetWorldRotation(): number {
    return checkSdkReturn(
      this.native.GetWorldRotation(),
      'SpineBone:GetWorldRotation .emmylua/Spine.d.lua:55 #1',
      { kind: 'number' },
    )
  }
  public GetWorldScaleX(): number {
    return checkSdkReturn(
      this.native.GetWorldScaleX(),
      'SpineBone:GetWorldScaleX .emmylua/Spine.d.lua:58 #1',
      { kind: 'number' },
    )
  }
  public GetWorldScaleY(): number {
    return checkSdkReturn(
      this.native.GetWorldScaleY(),
      'SpineBone:GetWorldScaleY .emmylua/Spine.d.lua:61 #1',
      { kind: 'number' },
    )
  }
  public SetAppliedValid(valid: boolean): void {
    const [result] = this.native.SetAppliedValid(valid)
    checkSdkReturn(result, 'SpineBone:SetAppliedValid .emmylua/Spine.d.lua:65 #1', { kind: 'nil' })
  }
  public IsActive(): boolean {
    return checkSdkReturn(this.native.IsActive(), 'SpineBone:IsActive .emmylua/Spine.d.lua:68 #1', {
      kind: 'boolean',
    })
  }
  public GetParent(): SpineBone {
    return SpineBoneInstance.wrap(
      checkSdkReturn(this.native.GetParent(), 'SpineBone:GetParent .emmylua/Spine.d.lua:71 #1', {
        kind: 'SpineBone',
        classes: ['SpineBone'],
      }),
    )
  }
  public WorldToLocal(worldX: number, worldY: number): void {
    const [result] = this.native.WorldToLocal(worldX, worldY)
    checkSdkReturn(result, 'SpineBone:WorldToLocal .emmylua/Spine.d.lua:77 #1', { kind: 'nil' })
  }
  public LocalToWorld(localX: number, localY: number): void {
    const [result] = this.native.LocalToWorld(localX, localY)
    checkSdkReturn(result, 'SpineBone:LocalToWorld .emmylua/Spine.d.lua:83 #1', { kind: 'nil' })
  }
}
export type SpineBone = SpineBoneInstance

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SpineSlotInstance {
  /** @internal */
  public readonly native: Raw.SpineSlot
  private constructor(value: Raw.SpineSlot) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.SpineSlot): SpineSlotInstance {
    return new SpineSlotInstance(value)
  }
  public IsValid(): boolean {
    return checkSdkReturn(this.native.IsValid(), 'SpineSlot:IsValid .emmylua/Spine.d.lua:90 #1', {
      kind: 'boolean',
    })
  }
  public GetName(): string {
    return checkSdkReturn(this.native.GetName(), 'SpineSlot:GetName .emmylua/Spine.d.lua:93 #1', {
      kind: 'string',
    })
  }
  public GetBone(): SpineBone {
    return SpineBoneInstance.wrap(
      checkSdkReturn(this.native.GetBone(), 'SpineSlot:GetBone .emmylua/Spine.d.lua:96 #1', {
        kind: 'SpineBone',
        classes: ['SpineBone'],
      }),
    )
  }
  public HasDarkColor(): boolean {
    return checkSdkReturn(
      this.native.HasDarkColor(),
      'SpineSlot:HasDarkColor .emmylua/Spine.d.lua:99 #1',
      { kind: 'boolean' },
    )
  }
  public GetColor(): void {
    const [result] = this.native.GetColor()
    checkSdkReturn(result, 'SpineSlot:GetColor .emmylua/Spine.d.lua:103 #1', {
      kind: 'nil',
    })
  }
  public SetColor(r: number, g: number, b: number, a: number): void {
    const [result] = this.native.SetColor(r, g, b, a)
    checkSdkReturn(result, 'SpineSlot:SetColor .emmylua/Spine.d.lua:111 #1', { kind: 'nil' })
  }
  public GetDarkColor(): void {
    const [result] = this.native.GetDarkColor()
    checkSdkReturn(result, 'SpineSlot:GetDarkColor .emmylua/Spine.d.lua:115 #1', { kind: 'nil' })
  }
  public SetDarkColor(r: number, g: number, b: number): void {
    const [result] = this.native.SetDarkColor(r, g, b)
    checkSdkReturn(result, 'SpineSlot:SetDarkColor .emmylua/Spine.d.lua:122 #1', { kind: 'nil' })
  }
  public SetToSetupPose(): void {
    const [result] = this.native.SetToSetupPose()
    checkSdkReturn(result, 'SpineSlot:SetToSetupPose .emmylua/Spine.d.lua:125 #1', { kind: 'nil' })
  }
}
export type SpineSlot = SpineSlotInstance

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class VideoPlayerInstance {
  /** @internal */
  public readonly native: Raw.VideoPlayer
  private constructor(value: Raw.VideoPlayer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.VideoPlayer): VideoPlayerInstance {
    return new VideoPlayerInstance(value)
  }
  public get asyncLoading(): boolean {
    return this.native.asyncLoading
  }
  public get volume(): number {
    return this.native.volume
  }
  public set volume(value: number) {
    this.native.volume = value
  }
  public get playbackRate(): number {
    return this.native.playbackRate
  }
  public set playbackRate(value: number) {
    this.native.playbackRate = value
  }
  public get muted(): boolean {
    return this.native.muted
  }
  public set muted(value: boolean) {
    this.native.muted = value
  }
  public get looping(): boolean {
    return this.native.looping
  }
  public get currentTime(): number {
    return this.native.currentTime
  }
  public get duration(): number {
    return this.native.duration
  }
  public get state(): number {
    return this.native.state
  }
  public get playing(): boolean {
    return this.native.playing
  }
  public get ready(): boolean {
    return this.native.ready
  }
  public get texture(): VideoTexture {
    return VideoTextureInstance.wrap(this.native.texture)
  }
  public get videoWidth(): number {
    return this.native.videoWidth
  }
  public get videoHeight(): number {
    return this.native.videoHeight
  }
  public Load(source: string, ...options: [width?: number, height?: number]): boolean {
    return checkSdkReturn(
      this.native.Load(source, ...options),
      'VideoPlayer:Load .emmylua/VideoPlayer.d.lua:86 #1',
      { kind: 'boolean' },
    )
  }
  public Play(): void {
    const [result] = this.native.Play()
    checkSdkReturn(result, 'VideoPlayer:Play .emmylua/VideoPlayer.d.lua:89 #1', {
      kind: 'nil',
    })
  }
  public Pause(): void {
    const [result] = this.native.Pause()
    checkSdkReturn(result, 'VideoPlayer:Pause .emmylua/VideoPlayer.d.lua:92 #1', {
      kind: 'nil',
    })
  }
  public Stop(): void {
    const [result] = this.native.Stop()
    checkSdkReturn(result, 'VideoPlayer:Stop .emmylua/VideoPlayer.d.lua:95 #1', {
      kind: 'nil',
    })
  }
  public Seek(time: number): void {
    const [result] = this.native.Seek(time)
    checkSdkReturn(result, 'VideoPlayer:Seek .emmylua/VideoPlayer.d.lua:99 #1', {
      kind: 'nil',
    })
  }
  public SetVolume(volume: number): void {
    const [result] = this.native.SetVolume(volume)
    checkSdkReturn(result, 'VideoPlayer:SetVolume .emmylua/VideoPlayer.d.lua:103 #1', {
      kind: 'nil',
    })
  }
  public SetMuted(muted: boolean): void {
    const [result] = this.native.SetMuted(muted)
    checkSdkReturn(result, 'VideoPlayer:SetMuted .emmylua/VideoPlayer.d.lua:107 #1', {
      kind: 'nil',
    })
  }
  public SetLoop(loop: boolean): void {
    const [result] = this.native.SetLoop(loop)
    checkSdkReturn(result, 'VideoPlayer:SetLoop .emmylua/VideoPlayer.d.lua:111 #1', { kind: 'nil' })
  }
  public SetPlaybackRate(rate: number): void {
    const [result] = this.native.SetPlaybackRate(rate)
    checkSdkReturn(result, 'VideoPlayer:SetPlaybackRate .emmylua/VideoPlayer.d.lua:115 #1', {
      kind: 'nil',
    })
  }
  public GetVolume(): number {
    return checkSdkReturn(
      this.native.GetVolume(),
      'VideoPlayer:GetVolume .emmylua/VideoPlayer.d.lua:118 #1',
      { kind: 'number' },
    )
  }
  public IsMuted(): boolean {
    return checkSdkReturn(
      this.native.IsMuted(),
      'VideoPlayer:IsMuted .emmylua/VideoPlayer.d.lua:121 #1',
      { kind: 'boolean' },
    )
  }
  public IsLooping(): boolean {
    return checkSdkReturn(
      this.native.IsLooping(),
      'VideoPlayer:IsLooping .emmylua/VideoPlayer.d.lua:124 #1',
      { kind: 'boolean' },
    )
  }
  public GetPlaybackRate(): number {
    return checkSdkReturn(
      this.native.GetPlaybackRate(),
      'VideoPlayer:GetPlaybackRate .emmylua/VideoPlayer.d.lua:127 #1',
      { kind: 'number' },
    )
  }
  public GetCurrentTime(): number {
    return checkSdkReturn(
      this.native.GetCurrentTime(),
      'VideoPlayer:GetCurrentTime .emmylua/VideoPlayer.d.lua:130 #1',
      { kind: 'number' },
    )
  }
  public GetDuration(): number {
    return checkSdkReturn(
      this.native.GetDuration(),
      'VideoPlayer:GetDuration .emmylua/VideoPlayer.d.lua:133 #1',
      { kind: 'number' },
    )
  }
  public GetState(): number {
    return checkSdkReturn(
      this.native.GetState(),
      'VideoPlayer:GetState .emmylua/VideoPlayer.d.lua:136 #1',
      { kind: 'integer' },
    )
  }
  public IsPlaying(): boolean {
    return checkSdkReturn(
      this.native.IsPlaying(),
      'VideoPlayer:IsPlaying .emmylua/VideoPlayer.d.lua:139 #1',
      { kind: 'boolean' },
    )
  }
  public IsReady(): boolean {
    return checkSdkReturn(
      this.native.IsReady(),
      'VideoPlayer:IsReady .emmylua/VideoPlayer.d.lua:142 #1',
      { kind: 'boolean' },
    )
  }
  public GetTexture(): VideoTexture {
    return VideoTextureInstance.wrap(
      checkSdkReturn(
        this.native.GetTexture(),
        'VideoPlayer:GetTexture .emmylua/VideoPlayer.d.lua:145 #1',
        { kind: 'VideoTexture', classes: ['VideoTexture'] },
      ),
    )
  }
  public GetVideoWidth(): number {
    return checkSdkReturn(
      this.native.GetVideoWidth(),
      'VideoPlayer:GetVideoWidth .emmylua/VideoPlayer.d.lua:148 #1',
      { kind: 'integer' },
    )
  }
  public GetVideoHeight(): number {
    return checkSdkReturn(
      this.native.GetVideoHeight(),
      'VideoPlayer:GetVideoHeight .emmylua/VideoPlayer.d.lua:151 #1',
      { kind: 'integer' },
    )
  }
  public Update(): void {
    const [result] = this.native.Update()
    checkSdkReturn(result, 'VideoPlayer:Update .emmylua/VideoPlayer.d.lua:154 #1', {
      kind: 'nil',
    })
  }
  public IsAsyncLoading(): boolean {
    return checkSdkReturn(
      this.native.IsAsyncLoading(),
      'VideoPlayer:IsAsyncLoading .emmylua/VideoPlayer.d.lua:166 #1',
      { kind: 'boolean' },
    )
  }
  public static new(): VideoPlayer {
    return VideoPlayerInstance.wrap(
      checkSdkReturn(Raw.VideoPlayer.new(), 'VideoPlayer.new .emmylua/VideoPlayer.d.lua:80 #1', {
        kind: 'VideoPlayer',
        classes: ['VideoPlayer'],
      }),
    )
  }
  public AsyncLoad(
    source: string,
    ...options: [width?: number, height?: number, callback?: (this: void, result: number) => void]
  ): boolean {
    return checkSdkReturn(
      this.native.AsyncLoad(source, ...options),
      'VideoPlayer:AsyncLoad .emmylua/VideoPlayer.d.lua:163 #1',
      { kind: 'boolean' },
    )
  }
}
export type VideoPlayer = VideoPlayerInstance
export function VideoPlayer(): VideoPlayer {
  return VideoPlayerInstance.wrap(
    checkSdkReturn(Raw.VideoPlayer(), 'VideoPlayer .emmylua/VideoPlayer.d.lua:64 #1', {
      kind: 'VideoPlayer',
      classes: ['VideoPlayer'],
    }),
  )
}
export function GetEnvironmentBakeCache(): EnvironmentBakeCache {
  return EnvironmentBakeCacheInstance.wrap(
    checkSdkReturn(
      Raw.GetEnvironmentBakeCache(),
      'GetEnvironmentBakeCache .emmylua/EnvironmentBakeCache.d.lua:35 #1',
      { kind: 'EnvironmentBakeCache', classes: ['EnvironmentBakeCache'] },
    ),
  )
}
export function PlaneGeometry(
  ...options: [width?: number, height?: number, widthSegments?: number, heightSegments?: number]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.PlaneGeometry(...options),
      'PlaneGeometry .emmylua/ProceduralGeometry.d.lua:164 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function BoxGeometry(
  ...options: [
    width?: number,
    height?: number,
    depth?: number,
    widthSegments?: number,
    heightSegments?: number,
    depthSegments?: number,
  ]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.BoxGeometry(...options),
      'BoxGeometry .emmylua/ProceduralGeometry.d.lua:173 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function SphereGeometry(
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
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.SphereGeometry(...options),
      'SphereGeometry .emmylua/ProceduralGeometry.d.lua:183 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function CylinderGeometry(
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
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.CylinderGeometry(...options),
      'CylinderGeometry .emmylua/ProceduralGeometry.d.lua:194 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function ConeGeometry(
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
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.ConeGeometry(...options),
      'ConeGeometry .emmylua/ProceduralGeometry.d.lua:204 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function CircleGeometry(
  ...options: [radius?: number, segments?: number, thetaStart?: number, thetaLength?: number]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.CircleGeometry(...options),
      'CircleGeometry .emmylua/ProceduralGeometry.d.lua:211 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function RingGeometry(
  ...options: [
    innerRadius?: number,
    outerRadius?: number,
    thetaSegments?: number,
    phiSegments?: number,
    thetaStart?: number,
    thetaLength?: number,
  ]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.RingGeometry(...options),
      'RingGeometry .emmylua/ProceduralGeometry.d.lua:220 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function TorusGeometry(
  ...options: [
    radius?: number,
    tube?: number,
    radialSegments?: number,
    tubularSegments?: number,
    arc?: number,
  ]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.TorusGeometry(...options),
      'TorusGeometry .emmylua/ProceduralGeometry.d.lua:228 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function TetrahedronGeometry(
  ...options: [radius?: number, detail?: number]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.TetrahedronGeometry(...options),
      'TetrahedronGeometry .emmylua/ProceduralGeometry.d.lua:233 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function OctahedronGeometry(
  ...options: [radius?: number, detail?: number]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.OctahedronGeometry(...options),
      'OctahedronGeometry .emmylua/ProceduralGeometry.d.lua:238 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function IcosahedronGeometry(
  ...options: [radius?: number, detail?: number]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.IcosahedronGeometry(...options),
      'IcosahedronGeometry .emmylua/ProceduralGeometry.d.lua:243 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function DodecahedronGeometry(
  ...options: [radius?: number, detail?: number]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.DodecahedronGeometry(...options),
      'DodecahedronGeometry .emmylua/ProceduralGeometry.d.lua:248 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function PolyhedronGeometry(
  vertices: ReadonlyArray<number>,
  indices: ReadonlyArray<number>,
  ...options: [radius?: number, detail?: number]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.PolyhedronGeometry(vertices, indices, ...options),
      'PolyhedronGeometry .emmylua/ProceduralGeometry.d.lua:255 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function WireframeGeometry(geometry: ProceduralGeometry): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.WireframeGeometry(geometry.native),
      'WireframeGeometry .emmylua/ProceduralGeometry.d.lua:265 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function EdgesGeometry(
  geometry: ProceduralGeometry,
  ...options: [thresholdAngle?: number]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.EdgesGeometry(geometry.native, ...options),
      'EdgesGeometry .emmylua/ProceduralGeometry.d.lua:270 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function BoxLineGeometry(
  ...options: [
    width?: number,
    height?: number,
    depth?: number,
    widthSegments?: number,
    heightSegments?: number,
    depthSegments?: number,
  ]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.BoxLineGeometry(...options),
      'BoxLineGeometry .emmylua/ProceduralGeometry.d.lua:279 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function TorusKnotGeometry(
  ...options: [
    radius?: number,
    tube?: number,
    tubularSegments?: number,
    radialSegments?: number,
    p?: number,
    q?: number,
  ]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.TorusKnotGeometry(...options),
      'TorusKnotGeometry .emmylua/ProceduralGeometry.d.lua:288 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function LatheGeometry(
  points: ReadonlyArray<Vector2>,
  ...options: [segments?: number, phiStart?: number, phiLength?: number]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.LatheGeometry(
        points.map((v) => v.native),
        ...options,
      ),
      'LatheGeometry .emmylua/ProceduralGeometry.d.lua:295 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function TubeGeometry(
  points: ReadonlyArray<Vector3>,
  ...options: [tubularSegments?: number, radius?: number, radialSegments?: number, closed?: boolean]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.TubeGeometry(
        points.map((v) => v.native),
        ...options,
      ),
      'TubeGeometry .emmylua/ProceduralGeometry.d.lua:303 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function CapsuleGeometry(
  ...options: [
    radius?: number,
    height?: number,
    capSegments?: number,
    radialSegments?: number,
    heightSegments?: number,
  ]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.CapsuleGeometry(...options),
      'CapsuleGeometry .emmylua/ProceduralGeometry.d.lua:311 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function RoundedBoxGeometry(
  ...options: [width?: number, height?: number, depth?: number, segments?: number, radius?: number]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.RoundedBoxGeometry(...options),
      'RoundedBoxGeometry .emmylua/ProceduralGeometry.d.lua:319 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function ConvexGeometry(points: ReadonlyArray<Vector3>): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.ConvexGeometry(points.map((v) => v.native)),
      'ConvexGeometry .emmylua/ProceduralGeometry.d.lua:323 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function ShapeGeometry(contour: ReadonlyArray<Vector2>): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.ShapeGeometry(contour.map((v) => v.native)),
      'ShapeGeometry .emmylua/ProceduralGeometry.d.lua:332 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function ExtrudeGeometry(
  contour: ReadonlyArray<Vector2>,
  ...options: [depth?: number]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.ExtrudeGeometry(
        contour.map((v) => v.native),
        ...options,
      ),
      'ExtrudeGeometry .emmylua/ProceduralGeometry.d.lua:337 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function DecalGeometry(
  mesh: ProceduralGeometry,
  position: Vector3,
  orientation: Quaternion,
  size: Vector3,
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.DecalGeometry(mesh.native, position.native, orientation.native, size.native),
      'DecalGeometry .emmylua/ProceduralGeometry.d.lua:344 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function TeapotGeometry(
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
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.TeapotGeometry(...options),
      'TeapotGeometry .emmylua/ProceduralGeometry.d.lua:354 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function ChamferBoxGeometry(
  ...options: [width?: number, height?: number, depth?: number, chamfer?: number]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.ChamferBoxGeometry(...options),
      'ChamferBoxGeometry .emmylua/ProceduralGeometry.d.lua:365 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function MergeVertices(
  geometry: ProceduralGeometry,
  ...options: [tolerance?: number]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.MergeVertices(geometry.native, ...options),
      'MergeVertices .emmylua/ProceduralGeometry.d.lua:381 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function ToCreasedNormals(
  geometry: ProceduralGeometry,
  ...options: [creaseAngle?: number]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.ToCreasedNormals(geometry.native, ...options),
      'ToCreasedNormals .emmylua/ProceduralGeometry.d.lua:388 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}
export function GetRenderer(): Renderer {
  return RendererInstance.wrap(
    checkSdkReturn(Raw.GetRenderer(), 'GetRenderer .emmylua/Renderer.d.lua:574 #1', {
      kind: 'Renderer',
      classes: ['Renderer'],
    }),
  )
}

export function ParametricGeometry(
  functionName: string,
  ...options: [slices?: number, stacks?: number]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.ParametricGeometry(functionName, ...options),
      'ParametricGeometry .emmylua/ProceduralGeometry.d.lua:261 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}

export function LoftGeometry(
  sections: ReadonlyArray<ReadonlyArray<Vector3>>,
  ...options: [closedSections?: boolean]
): ProceduralGeometry {
  return ProceduralGeometryInstance.wrap(
    checkSdkReturn(
      Raw.LoftGeometry(
        sections.map((section) => section.map((point) => point.native)),
        ...options,
      ),
      'LoftGeometry .emmylua/ProceduralGeometry.d.lua:328 #1',
      { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
    ),
  )
}

export function MergeGeometries(
  geometries: ReadonlyArray<ProceduralGeometry>,
  ...options: [useGroups?: boolean]
): Option<ProceduralGeometry> {
  return Option.fromUndefined(
    checkSdkReturn(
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
  ).map((item) => ProceduralGeometryInstance.wrap(item))
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class NoiseColorOptions {
  /** @internal */
  public readonly native: NonNullable<Parameters<Raw.ProceduralGeometry['ApplyNoiseColor']>[0]> = {}
  public setScale(value: number): this {
    this.native.scale = value
    return this
  }
  public setScaleVector(value: ApiMath.Vector3Instance): this {
    this.native.scale = value.native
    return this
  }
  public setBase(value: number): this {
    this.native.base = value
    return this
  }
  public setRange(value: number): this {
    this.native.range = value
    return this
  }
  public setSeed(value: number): this {
    this.native.seed = value
    return this
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class GradientColorOptions {
  /** @internal */
  public readonly native: NonNullable<Parameters<Raw.ProceduralGeometry['ApplyGradientColor']>[0]> =
    {}
  public setAxis(value: ApiMath.Vector3Instance): this {
    this.native.axis = value.native
    return this
  }
  public setFrom(value: number): this {
    this.native.from = value
    return this
  }
  public setTo(value: number): this {
    this.native.to = value
    return this
  }
  public setColorFrom(value: ApiMath.ColorInstance): this {
    this.native.colorFrom = value.native
    return this
  }
  public setColorTo(value: ApiMath.ColorInstance): this {
    this.native.colorTo = value.native
    return this
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class GrimeOptions {
  /** @internal */
  public readonly native: NonNullable<Parameters<Raw.ProceduralGeometry['ApplyGrime']>[0]> = {}
  public setStrength(value: number): this {
    this.native.strength = value
    return this
  }
  public setSeed(value: number): this {
    this.native.seed = value
    return this
  }
  public setLargeScale(value: number): this {
    this.native.largeScale = value
    return this
  }
  public setLargeAmount(value: number): this {
    this.native.largeAmount = value
    return this
  }
  public setSmallScale(value: number): this {
    this.native.smallScale = value
    return this
  }
  public setSmallAmount(value: number): this {
    this.native.smallAmount = value
    return this
  }
  public setUpFacingAmount(value: number): this {
    this.native.upFacingAmount = value
    return this
  }
  public setGroundHeight(value: number): this {
    this.native.groundHeight = value
    return this
  }
  public setGroundDarken(value: number): this {
    this.native.groundDarken = value
    return this
  }
  public setGroundTint(value: ApiMath.ColorInstance): this {
    this.native.groundTint = value.native
    return this
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ComputeShaderValue {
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
  public static number(value: number): ComputeShaderValue {
    return new ComputeShaderValue(value)
  }
  public static boolean(value: boolean): ComputeShaderValue {
    return new ComputeShaderValue(value)
  }
  public static Vector2(value: ApiMath.Vector2Instance): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  public static Vector3(value: ApiMath.Vector3Instance): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  public static Vector4(value: ApiMath.Vector4Instance): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  public static Color(value: ApiMath.ColorInstance): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  public static IntVector2(value: ApiMath.IntVector2Instance): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  public static IntVector3(value: ApiMath.IntVector3Instance): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  public static Matrix3(value: ApiMath.Matrix3Instance): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  public static Matrix4(value: ApiMath.Matrix4Instance): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  public static VectorBuffer(value: ApiResources.VectorBufferInstance): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
  public static Variant(value: ApiResources.VariantInstance): ComputeShaderValue {
    return new ComputeShaderValue(value.native)
  }
}

declare const $multi: (<T extends unknown[]>(...values: T) => Raw.LuaMultiReturn<T>) & {
  readonly __tstlExtension: 'MultiFunction'
}
