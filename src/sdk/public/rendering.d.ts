import * as ApiResources from './resources.js';
import * as ApiMath from './math.js';
import { Option } from 'static-oop-for-aot';
import { type Material, type RenderPath, type Technique, type Texture, type Texture2D, type VectorBuffer, type VideoTexture, type WaterViewState, type XMLFile, type Model, type Skeleton, type SurfaceShader } from './resources.js';
import { type Camera, type CustomGeometry, type Scene, type Zone } from './scene.js';
import { type BoundingBox, type Color, type IntRect, type IntVector2, type IntVector3, type Matrix3x4, type Quaternion, type Ray, type Vector2, type Vector3, type Vector4 } from './math.js';
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RendererInstance {
    private constructor();
    get numViewports(): number;
    set numViewports(value: number);
    get defaultRenderPath(): RenderPath;
    set defaultRenderPath(value: RenderPath);
    get defaultTechnique(): Technique;
    set defaultTechnique(value: Technique);
    get hdrRendering(): boolean;
    get specularLighting(): boolean;
    set specularLighting(value: boolean);
    get drawShadows(): boolean;
    set drawShadows(value: boolean);
    get textureAnisotropy(): number;
    set textureAnisotropy(value: number);
    get textureFilterMode(): number;
    set textureFilterMode(value: number);
    get textureQuality(): number;
    set textureQuality(value: number);
    get materialQuality(): number;
    set materialQuality(value: number);
    get shadowMapSize(): number;
    set shadowMapSize(value: number);
    get shadowQuality(): number;
    set shadowQuality(value: number);
    get shadowPCFSamples(): number;
    set shadowPCFSamples(value: number);
    get shadowSoftness(): number;
    set shadowSoftness(value: number);
    get vsmMultiSample(): number;
    get reuseShadowMaps(): boolean;
    set reuseShadowMaps(value: boolean);
    get temporalShadows(): boolean;
    set temporalShadows(value: boolean);
    get temporalShadowMaxAtlases(): number;
    set temporalShadowMaxAtlases(value: number);
    get temporalShadowMaxBytes(): number;
    set temporalShadowMaxBytes(value: number);
    get temporalShadowFarUpdates(): number;
    set temporalShadowFarUpdates(value: number);
    get maxShadowMaps(): number;
    set maxShadowMaps(value: number);
    get dynamicInstancing(): boolean;
    set dynamicInstancing(value: boolean);
    get numExtraInstancingBufferElements(): number;
    set numExtraInstancingBufferElements(value: number);
    get minInstances(): number;
    set minInstances(value: number);
    get maxSortedInstances(): number;
    set maxSortedInstances(value: number);
    get maxOccluderTriangles(): number;
    set maxOccluderTriangles(value: number);
    get occlusionBufferSize(): number;
    set occlusionBufferSize(value: number);
    get occluderSizeThreshold(): number;
    set occluderSizeThreshold(value: number);
    get threadedOcclusion(): boolean;
    set threadedOcclusion(value: boolean);
    get mobileShadowBiasMul(): number;
    set mobileShadowBiasMul(value: number);
    get mobileShadowBiasAdd(): number;
    set mobileShadowBiasAdd(value: number);
    get mobileNormalOffsetMul(): number;
    set mobileNormalOffsetMul(value: number);
    get numViews(): number;
    get numPrimitives(): number;
    get numBatches(): number;
    get defaultZone(): Zone;
    get defaultMaterial(): Material;
    get defaultLightRamp(): Texture2D;
    get defaultLightSpot(): Texture2D;
    DumpSkyAtmosphereLuts(scene: Scene, pathPrefix: string): boolean;
    SetNumViewports(num: number): void;
    SetViewport(index: number, viewport: Viewport): void;
    SetDefaultRenderPath(renderPath: RenderPath): void;
    SetDefaultTechnique(technique: Technique): void;
    SetHDRRendering(enable: boolean): void;
    SetMaxRenderShortSide(pixels: number): void;
    GetMaxRenderShortSide(): number;
    SetSpecularLighting(enable: boolean): void;
    SetTextureAnisotropy(level: number): void;
    SetTextureFilterMode(mode: number): void;
    SetTextureQuality(quality: number): void;
    SetMaterialQuality(quality: number): void;
    SetDrawShadows(enable: boolean): void;
    SetClusterLocalShadowsEnabled(enable: boolean): void;
    SetClusterLocalShadowCacheEnabled(enable: boolean): void;
    SetClusterLocalShadowMaxLights(maxLights: number): void;
    SetClusterLocalShadowMaxFaces(maxFaces: number): void;
    SetShadowMapSize(size: number): void;
    SetShadowQuality(quality: number): void;
    SetShadowPCFSamples(samples: number): void;
    SetShadowCascadeLayout(layout: number): void;
    GetShadowCascadeLayout(): number;
    GetMaxShadowCascades(): number;
    SetShadowSoftness(shadowSoftness: number): void;
    SetVSMShadowParameters(minVariance: number, lightBleedingReduction: number): void;
    SetVSMMultiSample(multiSample: number): void;
    SetReuseShadowMaps(enable: boolean): void;
    SetTemporalShadows(enable: boolean): void;
    GetTemporalShadows(): boolean;
    SetTemporalShadowMaxAtlases(count: number): void;
    GetTemporalShadowMaxAtlases(): number;
    SetTemporalShadowMaxBytes(bytes: number): void;
    GetTemporalShadowMaxBytes(): number;
    GetNumTemporalShadowAtlases(): number;
    GetTemporalShadowMemoryUse(): number;
    GetTemporalShadowStatistics(): Vector4;
    GetTemporalShadowDirtyStatistics(): Vector4;
    SetTemporalShadowFarUpdates(count: number): void;
    GetTemporalShadowFarUpdates(): number;
    SetTemporalShadowForcedUpdateMask(mask: number): void;
    GetTemporalShadowForcedUpdateMask(): number;
    SetTemporalShadowStaticCache(enable: boolean): void;
    GetTemporalShadowStaticCache(): boolean;
    GetTemporalShadowStaticCacheStatistics(): Vector4;
    GetTemporalShadowStaticScrollStatistics(): Vector4;
    GetTemporalShadowStaticRepairStatistics(): Vector4;
    GetTemporalShadowHardReasonStatistics(): Vector4;
    SetTemporalShadowFilter(enable: boolean): void;
    GetTemporalShadowFilter(): boolean;
    SetTemporalShadowHistoryBytes(bytes: number): void;
    GetTemporalShadowHistoryBytes(): number;
    GetTemporalShadowFilterStatistics(): Vector4;
    SetMaxShadowMaps(shadowMaps: number): void;
    SetDynamicInstancing(enable: boolean): void;
    SetNumExtraInstancingBufferElements(elements: number): void;
    SetMinInstances(instances: number): void;
    SetMaxSortedInstances(instances: number): void;
    SetMaxOccluderTriangles(triangles: number): void;
    SetOcclusionBufferSize(size: number): void;
    SetOccluderSizeThreshold(screenSize: number): void;
    SetThreadedOcclusion(enable: boolean): void;
    SetMobileShadowBiasMul(mul: number): void;
    SetMobileShadowBiasAdd(add: number): void;
    SetMobileNormalOffsetMul(mul: number): void;
    SetVolumetricFogFroxelEnabled(enable: boolean): void;
    SetWaterMediumHalfResolution(enable: boolean): void;
    SetVolumetricFogConservativeDepthEnabled(enable: boolean): void;
    SetVolumetricFogDebugMode(mode: number): void;
    SetVolumetricFogGridPixelSize(pixels: number): void;
    SetVolumetricFogGridSizeZ(slices: number): void;
    SetVolumetricFogQuality(quality: number): void;
    SetVolumetricFogHistoryWeight(weight: number): void;
    SetVolumetricFogLightSoftFading(value: number): void;
    ReloadShaders(): void;
    GetNumViewports(): number;
    GetViewport(index: number): Viewport;
    GetViewportForScene(scene: Scene, index: number): Viewport;
    GetDefaultRenderPath(): RenderPath;
    GetDefaultTechnique(): Technique;
    GetHDRRendering(): boolean;
    GetSpecularLighting(): boolean;
    GetDrawShadows(): boolean;
    GetClusterLocalShadowsEnabled(): boolean;
    GetClusterLocalShadowCacheEnabled(): boolean;
    GetClusterLocalShadowMaxLights(): number;
    GetClusterLocalShadowMaxFaces(): number;
    GetTextureAnisotropy(): number;
    GetTextureFilterMode(): number;
    GetTextureQuality(): number;
    GetMaterialQuality(): number;
    GetShadowMapSize(): number;
    GetShadowQuality(): number;
    GetShadowPCFSamples(): number;
    GetVolumetricFogFroxelEnabled(): boolean;
    GetWaterMediumHalfResolution(): boolean;
    GetVolumetricFogConservativeDepthEnabled(): boolean;
    GetVolumetricFogDebugMode(): number;
    GetVolumetricFogGridPixelSize(): number;
    GetVolumetricFogGridSizeZ(): number;
    GetVolumetricFogQuality(): number;
    GetVolumetricFogHistoryWeight(): number;
    GetVolumetricFogLightSoftFading(): number;
    GetShadowSoftness(): number;
    GetVSMShadowParameters(): Vector2;
    GetVSMMultiSample(): number;
    GetReuseShadowMaps(): boolean;
    GetMaxShadowMaps(): number;
    GetDynamicInstancing(): boolean;
    GetNumExtraInstancingBufferElements(): number;
    GetMinInstances(): number;
    GetMaxSortedInstances(): number;
    GetMaxOccluderTriangles(): number;
    GetOcclusionBufferSize(): number;
    GetOccluderSizeThreshold(): number;
    GetThreadedOcclusion(): boolean;
    GetMobileShadowBiasMul(): number;
    GetMobileShadowBiasAdd(): number;
    GetMobileNormalOffsetMul(): number;
    GetNumViews(): number;
    GetNumPrimitives(): number;
    GetNumBatches(): number;
    GetNumGeometries(...options: [allViews?: boolean]): number;
    GetNumLights(...options: [allViews?: boolean]): number;
    GetNumShadowMaps(...options: [allViews?: boolean]): number;
    GetNumOccluders(...options: [allViews?: boolean]): number;
    GetDefaultZone(): Zone;
    GetDefaultMaterial(): Material;
    GetDefaultLightRamp(): Texture2D;
    GetDefaultLightSpot(): Texture2D;
    DrawDebugGeometry(depthTest: boolean): void;
    SetDefaultRenderPathByXMLFile(file: XMLFile): void;
}
export type Renderer = RendererInstance;
export declare const renderer: Renderer;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ViewportInstance {
    private constructor();
    get scene(): Scene;
    set scene(value: Scene);
    get camera(): Camera;
    set camera(value: Camera);
    get cullCamera(): Camera;
    set cullCamera(value: Camera);
    get rect(): IntRect;
    set rect(value: IntRect);
    get renderPath(): RenderPath;
    set renderPath(value: RenderPath);
    get drawDebug(): boolean;
    set drawDebug(value: boolean);
    SetScene(scene: Scene): void;
    SetCamera(camera: Camera): void;
    SetCullCamera(camera: Camera): void;
    SetRect(rect: IntRect): void;
    SetRenderPath(path: RenderPath): void;
    SetDrawDebug(enable: boolean): void;
    SetViewClusterEnabled(enable: boolean): void;
    IsViewClusterEnabled(): boolean;
    ResetView(): void;
    GetScene(): Scene;
    GetCamera(): Camera;
    GetWaterState(): WaterViewState;
    GetCullCamera(): Camera;
    GetRect(): IntRect;
    GetRenderPath(): RenderPath;
    GetDrawDebug(): boolean;
    GetScreenRay(x: number, y: number): Ray;
    WorldToScreenPoint(worldPos: Vector3): IntVector2;
    ScreenToWorldPoint(x: number, y: number, depth: number): Vector3;
    static new(): Viewport;
    SetRenderPathByXMLFile(file: XMLFile): void;
    CaptureRenderTarget(targetName: string, callback: (this: void, success: boolean, image: ApiResources.ImageInstance) => void): void;
    CaptureRenderTargetCPU(targetName: string, callback: (this: void, success: boolean, image: ApiResources.CPUTextureInstance) => void): void;
    static fromCamera(scene: Scene, camera: Camera, renderPath?: RenderPath): Viewport;
    static fromRect(scene: Scene, camera: Camera, rect: IntRect, renderPath?: RenderPath): Viewport;
}
export type Viewport = ViewportInstance;
export declare function Viewport(...args: []): Viewport;
export declare function Viewport(...args: [scene: Scene, camera: Camera]): Viewport;
export declare function Viewport(...args: [scene: Scene, camera: Camera, rect: IntRect]): Viewport;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RenderSurfaceInstance {
    private constructor();
    get parentTexture(): Texture;
    get width(): number;
    get height(): number;
    get usage(): number;
    get numViewports(): number;
    set numViewports(value: number);
    get updateMode(): number;
    set updateMode(value: number);
    get linkedRenderTarget(): RenderSurface;
    set linkedRenderTarget(value: RenderSurface);
    get linkedDepthStencil(): RenderSurface;
    set linkedDepthStencil(value: RenderSurface);
    get resolveDirty(): boolean;
    SetNumViewports(num: number): void;
    SetViewport(index: number, viewport: Viewport): void;
    SetUpdateMode(mode: number): void;
    SetLinkedRenderTarget(renderTarget: RenderSurface): void;
    SetLinkedDepthStencil(depthStencil: RenderSurface): void;
    QueueUpdate(): void;
    Release(): void;
    GetParentTexture(): Texture;
    GetWidth(): number;
    GetHeight(): number;
    GetUsage(): number;
    GetNumViewports(): number;
    GetViewport(index: number): Viewport;
    GetUpdateMode(): number;
    GetLinkedRenderTarget(): RenderSurface;
    GetLinkedDepthStencil(): RenderSurface;
    IsResolveDirty(): boolean;
    static new(...args: [parentTexture: Texture]): RenderSurface;
    static new(...args: []): RenderSurface;
}
export type RenderSurface = RenderSurfaceInstance;
export declare function RenderSurface(...args: [parentTexture: Texture]): RenderSurface;
export declare function RenderSurface(...args: []): RenderSurface;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ProceduralGeometryInstance {
    private constructor();
    SetConvertHandedness(enable: boolean): void;
    SetDynamic(enable: boolean): void;
    SetShadowed(enable: boolean): void;
    SetGenerateTangents(enable: boolean): void;
    ApplyMatrix4(matrix: Matrix3x4): ProceduralGeometry;
    ApplyQuaternion(rotation: Quaternion): ProceduralGeometry;
    Translate(x: number, y: number, z: number): ProceduralGeometry;
    Scale(x: number, y: number, z: number): ProceduralGeometry;
    ComputeVertexNormals(...options: [weldPositions?: boolean]): ProceduralGeometry;
    ScaleUVToMeters(...options: [meters?: number]): ProceduralGeometry;
    Clone(): ProceduralGeometry;
    SetVertexColor(color: Color): ProceduralGeometry;
    MultiplyVertexColor(color: Color): ProceduralGeometry;
    SetBone(boneIndex: number): ProceduralGeometry;
    FillCustomGeometry(geometry: CustomGeometry): boolean;
    GetVertexCount(): number;
    GetIndexCount(): number;
    GetGroupCount(): number;
    GetBoundingBox(): BoundingBox;
    IsBaked(): boolean;
    TransformUV(...args: [scale: Vector2]): ProceduralGeometry;
    TransformUV(...args: [scale: Vector2, offset: Vector2]): ProceduralGeometry;
    ToModel(...args: []): Model;
    ToModel(...args: [skeleton: Skeleton]): Model;
    ApplyNoiseColor(options?: NoiseColorOptions): ProceduralGeometry;
    ApplyGradientColor(options?: GradientColorOptions): ProceduralGeometry;
    ApplyGrime(options?: GrimeOptions): ProceduralGeometry;
    Deform(transform: (this: void, x: number, y: number, z: number) => Vector3): ProceduralGeometry;
}
export type ProceduralGeometry = ProceduralGeometryInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ComputeBufferInstance {
    private constructor();
    SetSize(elementType: string, count: number): boolean;
    Release(): void;
    GetElementType(): string;
    GetCount(): number;
    GetStride(): number;
    RequestReadback(): ComputeReadback;
    GetLastError(): string;
    static new(): ComputeBuffer;
    SetSizeByVectorBuffer(elementType: string, count: number, data: VectorBuffer): boolean;
}
export type ComputeBuffer = ComputeBufferInstance;
export declare function ComputeBuffer(): ComputeBuffer;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ComputeDispatchInstance {
    private constructor();
    SetShader(resourceName: string): boolean;
    SetTexture(name: string, texture: Texture): boolean;
    SetImage(name: string, texture: Texture, ...options: [mip?: number]): boolean;
    SetBuffer(name: string, buffer: ComputeBuffer): boolean;
    CreateImage2D(name: string, width: number, height: number): Texture2D;
    CreateBuffer(name: string, count: number): ComputeBuffer;
    GetWorkgroupSize(): IntVector3;
    DispatchThreads(x: number, ...options: [y?: number, z?: number]): boolean;
    DispatchGroups(x: number, ...options: [y?: number, z?: number]): boolean;
    GetLastError(): string;
    static new(): ComputeDispatch;
    SetShaderBySurfaceShader(shader: SurfaceShader): boolean;
    CreateBufferByVectorBuffer(name: string, count: number, data: VectorBuffer): ComputeBuffer;
    SetShaderParameter(name: string, value: ComputeShaderValue): boolean;
}
export type ComputeDispatch = ComputeDispatchInstance;
export declare function ComputeDispatch(): ComputeDispatch;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ComputeReadbackInstance {
    private constructor();
    IsReady(): boolean;
    HasError(): boolean;
    GetError(): string;
    GetData(): VectorBuffer;
}
export type ComputeReadback = ComputeReadbackInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class EnvironmentBakeCacheInstance {
    private constructor();
    get gpuBakeEnabled(): boolean;
    SetGPUBakeEnabled(enabled: boolean): void;
    GetGPUBakeEnabled(): boolean;
    ClearCache(): void;
    InvalidateSource(sourceTexture: Texture): void;
    RequestBake(sourceTexture: Texture): boolean;
}
export type EnvironmentBakeCache = EnvironmentBakeCacheInstance;
export declare const environmentBakeCache: EnvironmentBakeCache;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SpineInstanceInstance {
    private constructor();
    Load(skeletonPath: string): boolean;
    Unload(): void;
    Update(dt: number): void;
    UpdateWorldTransform(): void;
    SetAnimation(trackIndex: number, name: string, loop: boolean): boolean;
    AddAnimation(trackIndex: number, name: string, loop: boolean, delay: number): boolean;
    SetEmptyAnimation(trackIndex: number, mixDuration: number): void;
    AddEmptyAnimation(trackIndex: number, mixDuration: number, delay: number): void;
    ClearTrack(trackIndex: number): void;
    ClearTracks(): void;
    SetDefaultMix(duration: number): void;
    SetSpeed(speed: number): void;
    GetSpeed(): number;
    SetTimeScale(timeScale: number): void;
    GetTimeScale(): number;
    SetFlipX(flip: boolean): void;
    SetFlipY(flip: boolean): void;
    SetSkin(skinName: string): void;
    SetToSetupPose(): void;
    SetBonesToSetupPose(): void;
    SetSlotsToSetupPose(): void;
    SetPosition(x: number, y: number): void;
    SetScale(scaleX: number, scaleY: number): void;
    FindBone(name: string): SpineBone;
    FindSlot(name: string): SpineSlot;
    SetColor(r: number, g: number, b: number, ...options: [a?: number]): void;
    GetColor(): void;
    GetDataWidth(): number;
    GetDataHeight(): number;
    GetDataX(): number;
    GetDataY(): number;
    IsLoaded(): boolean;
    IsAnimationComplete(trackIndex: number): boolean;
    GetTrackTime(trackIndex: number): number;
    GetAnimationDuration(trackIndex: number): number;
    GetTrackAlpha(trackIndex: number): number;
    SetTrackAlpha(trackIndex: number, alpha: number): void;
    SetPremultipliedAlpha(pma: boolean): void;
    IsPremultipliedAlpha(): boolean;
    GetAnimationNames(): ReadonlyArray<string>;
    GetSkinNames(): ReadonlyArray<string>;
    GetBoneNames(): ReadonlyArray<string>;
    GetSlotNames(): ReadonlyArray<string>;
    SetAttachment(slotName: string, attachmentName: string): void;
    SetMix(fromAnim: string, toAnim: string, duration: number): void;
}
export type SpineInstance = SpineInstanceInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SpineBoneInstance {
    private constructor();
    IsValid(): boolean;
    GetName(): string;
    GetX(): number;
    GetY(): number;
    SetX(x: number): void;
    SetY(y: number): void;
    GetRotation(): number;
    SetRotation(degrees: number): void;
    GetScaleX(): number;
    GetScaleY(): number;
    SetScaleX(sx: number): void;
    SetScaleY(sy: number): void;
    GetWorldX(): number;
    GetWorldY(): number;
    GetWorldRotation(): number;
    GetWorldScaleX(): number;
    GetWorldScaleY(): number;
    SetAppliedValid(valid: boolean): void;
    IsActive(): boolean;
    GetParent(): SpineBone;
    WorldToLocal(worldX: number, worldY: number): void;
    LocalToWorld(localX: number, localY: number): void;
}
export type SpineBone = SpineBoneInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SpineSlotInstance {
    private constructor();
    IsValid(): boolean;
    GetName(): string;
    GetBone(): SpineBone;
    HasDarkColor(): boolean;
    GetColor(): void;
    SetColor(r: number, g: number, b: number, a: number): void;
    GetDarkColor(): void;
    SetDarkColor(r: number, g: number, b: number): void;
    SetToSetupPose(): void;
}
export type SpineSlot = SpineSlotInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VideoPlayerInstance {
    private constructor();
    get asyncLoading(): boolean;
    get volume(): number;
    set volume(value: number);
    get playbackRate(): number;
    set playbackRate(value: number);
    get muted(): boolean;
    set muted(value: boolean);
    get looping(): boolean;
    get currentTime(): number;
    get duration(): number;
    get state(): number;
    get playing(): boolean;
    get ready(): boolean;
    get texture(): VideoTexture;
    get videoWidth(): number;
    get videoHeight(): number;
    Load(source: string, ...options: [width?: number, height?: number]): boolean;
    Play(): void;
    Pause(): void;
    Stop(): void;
    Seek(time: number): void;
    SetVolume(volume: number): void;
    SetMuted(muted: boolean): void;
    SetLoop(loop: boolean): void;
    SetPlaybackRate(rate: number): void;
    GetVolume(): number;
    IsMuted(): boolean;
    IsLooping(): boolean;
    GetPlaybackRate(): number;
    GetCurrentTime(): number;
    GetDuration(): number;
    GetState(): number;
    IsPlaying(): boolean;
    IsReady(): boolean;
    GetTexture(): VideoTexture;
    GetVideoWidth(): number;
    GetVideoHeight(): number;
    Update(): void;
    IsAsyncLoading(): boolean;
    static new(): VideoPlayer;
    AsyncLoad(source: string, ...options: [width?: number, height?: number, callback?: (this: void, result: number) => void]): boolean;
}
export type VideoPlayer = VideoPlayerInstance;
export declare function VideoPlayer(): VideoPlayer;
export declare function GetEnvironmentBakeCache(): EnvironmentBakeCache;
export declare function PlaneGeometry(...options: [width?: number, height?: number, widthSegments?: number, heightSegments?: number]): ProceduralGeometry;
export declare function BoxGeometry(...options: [
    width?: number,
    height?: number,
    depth?: number,
    widthSegments?: number,
    heightSegments?: number,
    depthSegments?: number
]): ProceduralGeometry;
export declare function SphereGeometry(...options: [
    radius?: number,
    widthSegments?: number,
    heightSegments?: number,
    phiStart?: number,
    phiLength?: number,
    thetaStart?: number,
    thetaLength?: number
]): ProceduralGeometry;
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
export declare function ConeGeometry(...options: [
    radius?: number,
    height?: number,
    radialSegments?: number,
    heightSegments?: number,
    openEnded?: boolean,
    thetaStart?: number,
    thetaLength?: number
]): ProceduralGeometry;
export declare function CircleGeometry(...options: [radius?: number, segments?: number, thetaStart?: number, thetaLength?: number]): ProceduralGeometry;
export declare function RingGeometry(...options: [
    innerRadius?: number,
    outerRadius?: number,
    thetaSegments?: number,
    phiSegments?: number,
    thetaStart?: number,
    thetaLength?: number
]): ProceduralGeometry;
export declare function TorusGeometry(...options: [
    radius?: number,
    tube?: number,
    radialSegments?: number,
    tubularSegments?: number,
    arc?: number
]): ProceduralGeometry;
export declare function TetrahedronGeometry(...options: [radius?: number, detail?: number]): ProceduralGeometry;
export declare function OctahedronGeometry(...options: [radius?: number, detail?: number]): ProceduralGeometry;
export declare function IcosahedronGeometry(...options: [radius?: number, detail?: number]): ProceduralGeometry;
export declare function DodecahedronGeometry(...options: [radius?: number, detail?: number]): ProceduralGeometry;
export declare function PolyhedronGeometry(vertices: ReadonlyArray<number>, indices: ReadonlyArray<number>, ...options: [radius?: number, detail?: number]): ProceduralGeometry;
export declare function WireframeGeometry(geometry: ProceduralGeometry): ProceduralGeometry;
export declare function EdgesGeometry(geometry: ProceduralGeometry, ...options: [thresholdAngle?: number]): ProceduralGeometry;
export declare function BoxLineGeometry(...options: [
    width?: number,
    height?: number,
    depth?: number,
    widthSegments?: number,
    heightSegments?: number,
    depthSegments?: number
]): ProceduralGeometry;
export declare function TorusKnotGeometry(...options: [
    radius?: number,
    tube?: number,
    tubularSegments?: number,
    radialSegments?: number,
    p?: number,
    q?: number
]): ProceduralGeometry;
export declare function LatheGeometry(points: ReadonlyArray<Vector2>, ...options: [segments?: number, phiStart?: number, phiLength?: number]): ProceduralGeometry;
export declare function TubeGeometry(points: ReadonlyArray<Vector3>, ...options: [tubularSegments?: number, radius?: number, radialSegments?: number, closed?: boolean]): ProceduralGeometry;
export declare function CapsuleGeometry(...options: [
    radius?: number,
    height?: number,
    capSegments?: number,
    radialSegments?: number,
    heightSegments?: number
]): ProceduralGeometry;
export declare function RoundedBoxGeometry(...options: [width?: number, height?: number, depth?: number, segments?: number, radius?: number]): ProceduralGeometry;
export declare function ConvexGeometry(points: ReadonlyArray<Vector3>): ProceduralGeometry;
export declare function ShapeGeometry(contour: ReadonlyArray<Vector2>): ProceduralGeometry;
export declare function ExtrudeGeometry(contour: ReadonlyArray<Vector2>, ...options: [depth?: number]): ProceduralGeometry;
export declare function DecalGeometry(mesh: ProceduralGeometry, position: Vector3, orientation: Quaternion, size: Vector3): ProceduralGeometry;
export declare function TeapotGeometry(...options: [
    size?: number,
    segments?: number,
    bottom?: boolean,
    lid?: boolean,
    body?: boolean,
    fitLid?: boolean,
    blinn?: boolean
]): ProceduralGeometry;
export declare function ChamferBoxGeometry(...options: [width?: number, height?: number, depth?: number, chamfer?: number]): ProceduralGeometry;
export declare function MergeVertices(geometry: ProceduralGeometry, ...options: [tolerance?: number]): ProceduralGeometry;
export declare function ToCreasedNormals(geometry: ProceduralGeometry, ...options: [creaseAngle?: number]): ProceduralGeometry;
export declare function GetRenderer(): Renderer;
export declare function ParametricGeometry(functionName: string, ...options: [slices?: number, stacks?: number]): ProceduralGeometry;
export declare function LoftGeometry(sections: ReadonlyArray<ReadonlyArray<Vector3>>, ...options: [closedSections?: boolean]): ProceduralGeometry;
export declare function MergeGeometries(geometries: ReadonlyArray<ProceduralGeometry>, ...options: [useGroups?: boolean]): Option<ProceduralGeometry>;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class NoiseColorOptions {
    setScale(value: number): this;
    setScaleVector(value: ApiMath.Vector3Instance): this;
    setBase(value: number): this;
    setRange(value: number): this;
    setSeed(value: number): this;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class GradientColorOptions {
    setAxis(value: ApiMath.Vector3Instance): this;
    setFrom(value: number): this;
    setTo(value: number): this;
    setColorFrom(value: ApiMath.ColorInstance): this;
    setColorTo(value: ApiMath.ColorInstance): this;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class GrimeOptions {
    setStrength(value: number): this;
    setSeed(value: number): this;
    setLargeScale(value: number): this;
    setLargeAmount(value: number): this;
    setSmallScale(value: number): this;
    setSmallAmount(value: number): this;
    setUpFacingAmount(value: number): this;
    setGroundHeight(value: number): this;
    setGroundDarken(value: number): this;
    setGroundTint(value: ApiMath.ColorInstance): this;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ComputeShaderValue {
    private constructor();
    static number(value: number): ComputeShaderValue;
    static boolean(value: boolean): ComputeShaderValue;
    static Vector2(value: ApiMath.Vector2Instance): ComputeShaderValue;
    static Vector3(value: ApiMath.Vector3Instance): ComputeShaderValue;
    static Vector4(value: ApiMath.Vector4Instance): ComputeShaderValue;
    static Color(value: ApiMath.ColorInstance): ComputeShaderValue;
    static IntVector2(value: ApiMath.IntVector2Instance): ComputeShaderValue;
    static IntVector3(value: ApiMath.IntVector3Instance): ComputeShaderValue;
    static Matrix3(value: ApiMath.Matrix3Instance): ComputeShaderValue;
    static Matrix4(value: ApiMath.Matrix4Instance): ComputeShaderValue;
    static VectorBuffer(value: ApiResources.VectorBufferInstance): ComputeShaderValue;
    static Variant(value: ApiResources.VariantInstance): ComputeShaderValue;
}
