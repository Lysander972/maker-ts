import * as ApiMath from './math.js';
import { Option } from 'static-oop-for-aot';
import { type BoundingBox, type Color, type IntRect, type IntVector2, type IntVector3, type Matrix3, type Matrix3x4, type Matrix4, type Quaternion, type RandomGenerator, type Rect, StringHash, type Vector2, type Vector3, type Vector4 } from './math.js';
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FileInstance {
    private constructor();
    get mode(): number;
    get open(): boolean;
    get packaged(): boolean;
    get name(): string;
    set name(value: string);
    get checksum(): number;
    get position(): number;
    get size(): number;
    get eof(): boolean;
    Open(fileName: string, ...options: [mode?: number]): boolean;
    Close(): void;
    Dispose(): void;
    Flush(): void;
    SetName(name: string): void;
    GetMode(): number;
    IsOpen(): boolean;
    IsPackaged(): boolean;
    Read(size: number): VectorBuffer;
    Seek(position: number): number;
    SeekRelative(delta: number): number;
    GetName(): string;
    GetChecksum(): number;
    GetPosition(): number;
    Tell(): number;
    GetSize(): number;
    IsEof(): boolean;
    ReadInt(): number;
    ReadInt64(): number;
    ReadShort(): number;
    ReadByte(): number;
    ReadUInt(): number;
    ReadUInt64(): number;
    ReadUShort(): number;
    ReadUByte(): number;
    ReadBool(): boolean;
    ReadFloat(): number;
    ReadDouble(): number;
    ReadIntRect(): IntRect;
    ReadIntVector2(): IntVector2;
    ReadIntVector3(): IntVector3;
    ReadRect(): Rect;
    ReadVector2(): Vector2;
    ReadVector3(): Vector3;
    ReadPackedVector3(maxAbsCoord: number): Vector3;
    ReadVector4(): Vector4;
    ReadQuaternion(): Quaternion;
    ReadPackedQuaternion(): Quaternion;
    ReadMatrix3(): Matrix3;
    ReadMatrix3x4(): Matrix3x4;
    ReadMatrix4(): Matrix4;
    ReadColor(): Color;
    ReadBoundingBox(): BoundingBox;
    ReadString(): string;
    ReadFileID(): string;
    ReadBuffer(): VectorBuffer;
    ReadVLE(): number;
    ReadNetID(): number;
    ReadLine(): string;
    Write(buffer: VectorBuffer): number;
    WriteInt(value: number): boolean;
    WriteInt64(value: number): boolean;
    WriteShort(value: number): boolean;
    WriteByte(value: number): boolean;
    WriteUInt(value: number): boolean;
    WriteUInt64(value: number): boolean;
    WriteUShort(value: number): boolean;
    WriteUByte(value: number): boolean;
    WriteBool(value: boolean): boolean;
    WriteFloat(value: number): boolean;
    WriteDouble(value: number): boolean;
    WriteIntRect(value: IntRect): boolean;
    WriteIntVector2(value: IntVector2): boolean;
    WriteIntVector3(value: IntVector3): boolean;
    WriteRect(value: Rect): boolean;
    WriteVector2(value: Vector2): boolean;
    WriteVector3(value: Vector3): boolean;
    WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean;
    WriteVector4(value: Vector4): boolean;
    WriteQuaternion(value: Quaternion): boolean;
    WritePackedQuaternion(value: Quaternion): boolean;
    WriteMatrix3(value: Matrix3): boolean;
    WriteMatrix3x4(value: Matrix3x4): boolean;
    WriteMatrix4(value: Matrix4): boolean;
    WriteColor(value: Color): boolean;
    WriteBoundingBox(value: BoundingBox): boolean;
    WriteString(value: string): boolean;
    WriteFileID(value: string): boolean;
    WriteBuffer(buffer: VectorBuffer): boolean;
    WriteVLE(value: number): boolean;
    WriteNetID(value: number): boolean;
    WriteLine(value: string): boolean;
    ReadResourceRef(): ResourceRef;
    ReadResourceRefList(): ResourceRefList;
    ReadVariantMap(): VariantMap;
    WriteResourceRef(value: ResourceRef): boolean;
    WriteResourceRefList(value: ResourceRefList): boolean;
    WriteVariantMap(value: VariantMap): boolean;
    static new(packageValue: PackageFile, fileName: string): File;
    static new(): File;
    ReadVariant(): Variant;
    OpenByPackageFile(packageValue: PackageFile, fileName: string): boolean;
    ReadStringHash(): StringHash;
    ReadVariantByType(typeValue: number): Variant;
    WriteStringHash(value: string): boolean;
    WriteVariant(value: Variant): boolean;
    WriteVariantData(value: Variant): boolean;
    ReadVariantVector(): ReadonlyArray<VariantInstance>;
    WriteVariantVector(value: ReadonlyArray<VariantInstance>): boolean;
    static open(fileName: string, ...options: [mode?: number]): File;
}
export type File = FileInstance;
export declare function File(fileName: string, ...options: [mode?: number]): File;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export interface ResInfo {
    readonly uuid: string;
    readonly fsPath: string;
    readonly size: number;
    readonly source: string;
    readonly ext: string;
    readonly alias: Option<string>;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ResourceCacheInstance {
    private constructor();
    get totalMemoryUse(): number;
    get autoReloadResources(): boolean;
    set autoReloadResources(value: boolean);
    get returnFailedResources(): boolean;
    set returnFailedResources(value: boolean);
    get searchPackagesFirst(): boolean;
    set searchPackagesFirst(value: boolean);
    get numBackgroundLoadResources(): number;
    get resourceDirs(): ReadonlyArray<string>;
    get finishBackgroundResourcesMs(): number;
    set finishBackgroundResourcesMs(value: number);
    GetResource<T extends keyof ResourceTypes>(type: T, name: string, ...options: [sendEventOnFailure?: boolean]): ResourceTypes[T];
    GetResInfo(uri: string): Option<ResInfo>;
    GetResourceAsync(typeName: string, uri: string, callback: (this: void, resource: Option<Resource>) => void): void;
    GetResRefsForUris(uris: ReadonlyArray<string>, ...options: [includeSelf?: boolean]): ReadonlyArray<string>;
    DownloadResource(uri: string, ...options: [onComplete?: (this: void, success: boolean, errorMessage: string) => void]): void;
    DownloadResources(uris: ReadonlyArray<string>, ...options: [
        onComplete?: (this: void, success: boolean, failedCount: number) => void,
        onProgress?: (this: void, completed: number, total: number, downloadedBytes: number, totalBytes: number) => void
    ]): number;
    ObserveDownloads(onProgress: (this: void, completedCount: number, totalCount: number, completedBytes: number) => void, ...options: [onComplete?: (this: void, completedBytes: number) => void]): number;
    AddResourceDir(pathName: string, ...options: [append?: boolean]): boolean;
    ReleaseAllResources(...options: [force?: boolean]): void;
    ReloadResource(resource: Resource): boolean;
    ReloadResourceWithDependencies(fileName: string): void;
    SetMemoryBudget(typeValue: string, budget: number): void;
    SetAutoReloadResources(enable: boolean): void;
    SetReturnFailedResources(enable: boolean): void;
    SetSearchPackagesFirst(value: boolean): void;
    SetFinishBackgroundResourcesMs(ms: number): void;
    GetFile(name: string): File;
    GetResourceAsyncEx(typeValue: string, name: string, ...options: [sendEventOnFailure?: boolean]): Resource;
    GetExistingResource(typeValue: string, name: string): Resource;
    BackgroundLoadResource(typeValue: string, name: string, ...options: [sendEventOnFailure?: boolean]): boolean;
    GetNumBackgroundLoadResources(): number;
    GetResourceDirs(): ReadonlyArray<string>;
    Exists(name: string): boolean;
    GetTotalMemoryUse(): number;
    GetResourceFileName(name: string): string;
    GetAutoReloadResources(): boolean;
    GetReturnFailedResources(): boolean;
    GetSearchPackagesFirst(): boolean;
    GetFinishBackgroundResourcesMs(): number;
    GetPreferredResourceDir(path: string): string;
    SanitateResourceName(name: string): string;
    SanitateResourceDirName(name: string): string;
    ReleaseResource(typeValue: string, name: string, ...options: [force?: boolean]): void;
    GetResRefs(uri: string, ...options: [includeSelf?: boolean]): ReadonlyArray<string>;
    GetResVirtualPath(uri: string): string;
    GetResUuid(uri: string): string;
    GetResUuidPath(uri: string): string;
    CancelDownload(uri: string): boolean;
    CancelDownloadGroup(groupId: number): void;
    GetDownloadState(uri: string): number;
    StopObservingDownloads(observerId: number): void;
    GetMemoryBudget(typeValue: string): number;
    GetMemoryUse(typeValue: string): number;
    SetMemoryBudgetByHash(typeValue: ApiMath.StringHash, budget: number): void;
}
export type ResourceCache = ResourceCacheInstance;
export declare const cache: ResourceCache;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ResourceInstance {
    private constructor();
    get name(): string;
    get memoryUse(): number;
    Load(fileName: string): boolean;
    Save(fileName: string): boolean;
    GetName(): string;
    GetMemoryUse(): number;
    LoadByDeserializer(source: Deserializer): boolean;
    SaveBySerializer(dest: Serializer): boolean;
    get nameHash(): StringHash;
    GetNameHash(): StringHash;
}
export type Resource = ResourceInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TextureInstance {
    private constructor();
    get format(): number;
    get compressed(): boolean;
    get levels(): number;
    get width(): number;
    get height(): number;
    get components(): number;
    get filterMode(): number;
    set filterMode(value: number);
    get anisotropy(): number;
    set anisotropy(value: number);
    get borderColor(): Color;
    set borderColor(value: Color);
    get sRGB(): boolean;
    set sRGB(value: boolean);
    get multiSample(): number;
    get autoResolve(): boolean;
    get resolveDirty(): boolean;
    get levelsDirty(): boolean;
    get backupTexture(): Texture;
    set backupTexture(value: Texture);
    get usage(): number;
    SetComputeWrite(enabled: boolean): void;
    IsComputeWrite(): boolean;
    SetNumLevels(levels: number): void;
    SetFilterMode(filter: number): void;
    SetAddressMode(coord: number, address: number): void;
    SetAnisotropy(level: number): void;
    SetBorderColor(color: Color): void;
    SetShadowCompare(enable: boolean): void;
    SetSRGB(enable: boolean): void;
    SetBackupTexture(texture: Texture): void;
    SetMipsToSkip(quality: number, toSkip: number): void;
    GetFormat(): number;
    IsCompressed(): boolean;
    GetLevels(): number;
    GetWidth(): number;
    GetHeight(): number;
    GetFilterMode(): number;
    GetAddressMode(coord: number): number;
    GetAnisotropy(): number;
    GetBorderColor(): Color;
    GetShadowCompare(): boolean;
    GetSRGB(): boolean;
    GetMultiSample(): number;
    GetAutoResolve(): boolean;
    IsResolveDirty(): boolean;
    GetLevelsDirty(): boolean;
    GetBackupTexture(): Texture;
    GetMipsToSkip(quality: number): number;
    GetLevelWidth(level: number): number;
    GetLevelHeight(level: number): number;
    GetUsage(): number;
    GetDataSize(width: number, height: number): number;
    GetRowDataSize(width: number): number;
    GetComponents(): number;
    GetDataAsync(level: number, callback: (this: void, success: boolean, image: ImageInstance) => void): void;
    GetDataAsyncCPU(level: number, callback: (this: void, success: boolean, image: CPUTextureInstance) => void): void;
}
export type Texture = TextureInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Texture2DInstance {
    private constructor();
    SetSize(width: number, height: number, format: number, ...options: [usage?: number, multiSample?: number, autoResolve?: boolean]): boolean;
    SetData(image: Image, ...options: [useAlpha?: boolean]): boolean;
    GetImageAsync(callback: (this: void, image: Option<Image>) => void): void;
    GetImage(): Option<Image>;
    static new(): Texture2D;
}
export type Texture2D = Texture2DInstance;
export declare function Texture2D(): Texture2D;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ImageInstance {
    private constructor();
    get width(): number;
    get height(): number;
    get depth(): number;
    get components(): number;
    get compressed(): boolean;
    get compressedFormat(): number;
    get numCompressedLevels(): number;
    get cubemap(): boolean;
    get array(): boolean;
    get sRGB(): boolean;
    SetSize(width: number, height: number, components: number): boolean;
    SetPixel(x: number, y: number, color: Color): void;
    SetPixelInt(x: number, y: number, uintColor: number): void;
    LoadColorLUT(fileName: string): boolean;
    FlipHorizontal(): boolean;
    FlipVertical(): boolean;
    Resize(width: number, height: number): boolean;
    Clear(color: Color): void;
    ClearInt(uintColor: number): void;
    SaveBMP(fileName: string): boolean;
    SavePNG(fileName: string): boolean;
    SaveTGA(fileName: string): boolean;
    SaveJPG(fileName: string, quality: number): boolean;
    SaveDDS(fileName: string): boolean;
    SaveWEBP(fileName: string, ...options: [compression?: number]): boolean;
    GetPixel(x: number, y: number): Color;
    GetPixelInt(x: number, y: number): number;
    GetPixelBilinear(x: number, y: number): Color;
    GetPixelTrilinear(x: number, y: number, z: number): Color;
    GetWidth(): number;
    GetHeight(): number;
    GetDepth(): number;
    GetComponents(): number;
    IsCompressed(): boolean;
    GetCompressedFormat(): number;
    GetNumCompressedLevels(): number;
    GetSubimage(rect: IntRect): Image;
    SetSubimage(image: Image, rect: IntRect): boolean;
    IsCubemap(): boolean;
    IsArray(): boolean;
    IsSRGB(): boolean;
    HasAlphaChannel(): boolean;
    static new(): Image;
    SetSizeByDimensions(width: number, height: number, depth: number, components: number): boolean;
    SetPixelByColor(x: number, y: number, z: number, color: Color): void;
    SetPixelInt3D(x: number, y: number, z: number, uintColor: number): void;
    LoadColorLUTByDeserializer(source: Deserializer): boolean;
    GetPixel3D(x: number, y: number, z: number): Color;
    GetPixelInt3D(x: number, y: number, z: number): number;
}
export type Image = ImageInstance;
export declare function Image(): Image;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioInstance {
    private constructor();
    get sampleSize(): number;
    get mixRate(): number;
    get interpolation(): boolean;
    get stereo(): boolean;
    get playing(): boolean;
    get initialized(): boolean;
    SetMode(bufferLengthMSec: number, mixRate: number, stereo: boolean, ...options: [interpolation?: boolean]): boolean;
    Play(): boolean;
    Stop(): void;
    SetMasterGain(typeValue: string, gain: number): void;
    PauseSoundType(typeValue: string): void;
    ResumeSoundType(typeValue: string): void;
    ResumeAll(): void;
    StopSound(sound: Sound): void;
    SetBusOutput(bus: string, target: string): boolean;
    GetBusOutput(bus: string): string;
    AddBusEffect(bus: string, effect: AudioEffect): boolean;
    RemoveBusEffect(bus: string, effect: AudioEffect): boolean;
    ClearBusEffects(bus: string): void;
    GetNumBusEffects(bus: string): number;
    GetBusEffect(bus: string, index: number): Option<AudioEffect>;
    SetBusSend(bus: string, target: string, gain: number): boolean;
    GetBusSend(bus: string, target: string): number;
    GetSampleSize(): number;
    GetMixRate(): number;
    GetInterpolation(): boolean;
    IsStereo(): boolean;
    IsPlaying(): boolean;
    IsInitialized(): boolean;
    HasMasterGain(typeValue: string): boolean;
    GetMasterGain(typeValue: string): number;
    IsSoundTypePaused(typeValue: string): boolean;
}
export type Audio = AudioInstance;
export declare const audio: Audio;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioEffectInstance {
    private constructor();
    get enabled(): boolean;
    set enabled(value: boolean);
    get attached(): boolean;
    SetEnabled(enable: boolean): void;
    IsEnabled(): boolean;
    IsAttached(): boolean;
}
export type AudioEffect = AudioEffectInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SoundInstance {
    private constructor();
    get length(): number;
    get dataSize(): number;
    get sampleSize(): number;
    get frequency(): number;
    get intFrequency(): number;
    get looped(): boolean;
    set looped(value: boolean);
    get sixteenBit(): boolean;
    get stereo(): boolean;
    get compressed(): boolean;
    LoadRaw(fileName: string): boolean;
    LoadWav(fileName: string): boolean;
    LoadOggVorbis(fileName: string): boolean;
    LoadMp3(fileName: string): boolean;
    SetSize(dataSize: number): void;
    SetFormat(frequency: number, sixteenBit: boolean, stereo: boolean): void;
    SetLooped(enable: boolean): void;
    SetLoop(repeatOffset: number, endOffset: number): void;
    FixInterpolation(): void;
    GetLength(): number;
    GetDataSize(): number;
    GetSampleSize(): number;
    GetFrequency(): number;
    GetIntFrequency(): number;
    IsLooped(): boolean;
    IsSixteenBit(): boolean;
    IsStereo(): boolean;
    IsCompressed(): boolean;
    static new(): Sound;
    LoadRawByDeserializer(source: Deserializer): boolean;
    LoadWavByDeserializer(source: Deserializer): boolean;
    LoadOggVorbisByDeserializer(source: Deserializer): boolean;
    LoadMp3ByDeserializer(source: Deserializer): boolean;
}
export type Sound = SoundInstance;
export declare function Sound(): Sound;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FileSystemInstance {
    private constructor();
    SetCurrentDir(pathName: string): boolean;
    CreateDir(pathName: string, ...options: [existOk?: boolean]): boolean;
    SetExecuteConsoleCommands(enable: boolean): void;
    SystemCommand(commandLine: string, ...options: [redirectStdOutToLog?: boolean]): number;
    SystemRun(fileName: string, argumentsValue: ReadonlyArray<string>): number;
    SystemCommandAsync(commandLine: string): number;
    SystemRunAsync(fileName: string, argumentsValue: ReadonlyArray<string>): number;
    SystemOpen(fileName: string, ...options: [mode?: string]): boolean;
    Copy(srcFileName: string, destFileName: string): boolean;
    Rename(srcFileName: string, destFileName: string, ...options: [allowFallback?: boolean]): boolean;
    Delete(fileName: string): boolean;
    SetLastModifiedTime(fileName: string, newTime: number): boolean;
    GetCurrentDir(): string;
    GetExecuteConsoleCommands(): boolean;
    HasRegisteredPaths(): boolean;
    CheckAccess(pathName: string): boolean;
    GetLastModifiedTime(fileName: string): number;
    FileExists(fileName: string): boolean;
    DirExists(pathName: string): boolean;
    ScanDir(pathName: string, filter: string, flags: number, recursive: boolean): ReadonlyArray<string>;
    GetProgramDir(): string;
    GetUserDocumentsDir(): string;
    GetAppPreferencesDir(org: string, app: string): string;
    GetTemporaryDir(): string;
    HasPersistentFS(): boolean;
}
export type FileSystem = FileSystemInstance;
export declare const fileSystem: FileSystem;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class MaterialInstance {
    private constructor();
    get vertexShaderDefines(): string;
    set vertexShaderDefines(value: string);
    get pixelShaderDefines(): string;
    set pixelShaderDefines(value: string);
    get cullMode(): number;
    set cullMode(value: number);
    get shadowCullMode(): number;
    set shadowCullMode(value: number);
    get fillMode(): number;
    set fillMode(value: number);
    get alphaToCoverage(): boolean;
    set alphaToCoverage(value: boolean);
    get lineAntiAlias(): boolean;
    set lineAntiAlias(value: boolean);
    get renderOrder(): number;
    set renderOrder(value: number);
    get occlusion(): boolean;
    set occlusion(value: boolean);
    get specular(): boolean;
    SetNumTechniques(num: number): void;
    SetSurfaceShader(resourceName: string): boolean;
    SetVertexShaderDefines(defines: string): void;
    SetPixelShaderDefines(defines: string): void;
    SetShaderParameterAnimationWrapMode(name: string, wrapMode: number): void;
    SetShaderParameterAnimationSpeed(name: string, speed: number): void;
    SetTexture(unit: number, texture: Texture): void;
    SetSurfaceTexture(sourceName: string, texture: Texture): boolean;
    SetUVTransform(offset: Vector2, rotation: number, repeat_: Vector2): void;
    SetUVTiling(tiling: Vector2): void;
    SetUVOffset(offset: Vector2): void;
    SetUVSpeed(speed: Vector2): void;
    SetTexRotation(rotate: number): void;
    GetUVTiling(): Vector2;
    GetUVOffset(): Vector2;
    GetUVSpeed(): Vector2;
    GetTexRotation(): number;
    SetCullMode(mode: number): void;
    SetShadowCullMode(mode: number): void;
    SetFillMode(mode: number): void;
    SetAlphaToCoverage(enable: boolean): void;
    SetLineAntiAlias(enable: boolean): void;
    SetRenderOrder(renderOrder: number): void;
    SetOcclusion(enable: boolean): void;
    RemoveShaderParameter(name: string): void;
    ClearShaderParameters(): void;
    ClearUnusedShaderParameters(): void;
    SaveJSON(dest: JSONValue): boolean;
    LoadJSON(source: JSONValue): boolean;
    ReleaseShaders(): void;
    Clone(...options: [cloneName?: string]): Material;
    SortTechniques(): void;
    MarkForAuxView(frameNumber: number): void;
    GetNumTechniques(): number;
    GetTexture(unit: number): Texture;
    GetSurfaceTexture(sourceName: string): Texture;
    GetVertexShaderDefines(): string;
    GetPixelShaderDefines(): string;
    GetShaderParameterAnimationWrapMode(name: string): number;
    GetShaderParameterAnimationSpeed(name: string): number;
    GetCullMode(): number;
    GetShadowCullMode(): number;
    GetFillMode(): number;
    GetAlphaToCoverage(): boolean;
    GetLineAntiAlias(): boolean;
    GetRenderOrder(): number;
    GetOcclusion(): boolean;
    GetSpecular(): boolean;
    get depthBias(): BiasParameters;
    SetTechnique(index: number, tech: Technique, ...options: [qualityLevel?: number, lodDistance?: number]): void;
    GetShaderParameter(name: string): Variant;
    SetShaderParameterAnimation(name: string, animation: ValueAnimation, ...options: [wrapMode?: number, speed?: number]): void;
    SetDepthBias(parameters: BiasParameters): void;
    GetTechnique(index: number): Technique;
    GetSurfaceShader(): SurfaceShader;
    GetPass(index: number, passName: string): Pass;
    GetShaderParameterAnimation(name: string): ValueAnimation;
    GetDepthBias(): BiasParameters;
    static new(): Material;
    SaveJSONByFileName(fileName: string): boolean;
    SetSurfaceShaderBySurfaceShader(shader: SurfaceShader): boolean;
    SetShaderParameter(name: string, value: Variant): void;
    SetUVTransformByRepeat_(offset: Vector2, rotation: number, repeat_: number): void;
}
export type Material = MaterialInstance;
export declare function Material(): Material;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ModelInstance {
    private constructor();
    get boundingBox(): BoundingBox;
    set boundingBox(value: BoundingBox);
    get numGeometries(): number;
    set numGeometries(value: number);
    get numMorphs(): number;
    Clone(...options: [cloneName?: string]): Model;
    SetBoundingBox(box: BoundingBox): void;
    SetNumGeometries(num: number): void;
    SetNumGeometryLodLevels(index: number, num: number): boolean;
    SetGeometryCenter(index: number, center: Vector3): boolean;
    GetBoundingBox(): BoundingBox;
    GetNumGeometries(): number;
    GetNumGeometryLodLevels(index: number): number;
    GetGeometryCenter(index: number): Vector3;
    GetNumMorphs(): number;
    GetMorphRangeStart(bufferIndex: number): number;
    GetMorphRangeCount(bufferIndex: number): number;
    get skeleton(): Skeleton;
    SetIndexBuffers(buffers: ReadonlyArray<IndexBuffer>): boolean;
    SetGeometry(index: number, lodLevel: number, geometry: Geometry): boolean;
    GetSkeleton(): Skeleton;
    GetGeometry(index: number, lodLevel: number): Geometry;
    static new(): Model;
    SetVertexBuffers(buffers: ReadonlyArray<VertexBuffer>, morphRangeStarts: ReadonlyArray<number>, morphRangeCounts: ReadonlyArray<number>): boolean;
}
export type Model = ModelInstance;
export declare function Model(): Model;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationInstance {
    private constructor();
    get animationName(): string;
    set animationName(value: string);
    get length(): number;
    set length(value: number);
    get numTracks(): number;
    get numTriggers(): number;
    SetAnimationName(name: string): void;
    SetLength(length: number): void;
    RemoveTrack(name: string): boolean;
    RemoveAllTracks(): void;
    RemoveTrigger(index: number): void;
    RemoveAllTriggers(): void;
    Clone(...options: [cloneName?: string]): Animation;
    GetAnimationName(): string;
    GetLength(): number;
    GetNumTracks(): number;
    GetNumTriggers(): number;
    CreateTrack(name: string): AnimationTrack;
    SetTrigger(index: number, trigger: AnimationTriggerPoint): void;
    GetTrigger(index: number): AnimationTriggerPoint;
    static new(): Animation;
    AddTrigger(trigger: AnimationTriggerPoint): void;
    GetTrack(name: string): AnimationTrack;
    AddTriggerByTime(time: number, timeIsNormalized: boolean, data: Variant): void;
    GetTrackByHash(nameHash: StringHash): AnimationTrack;
    GetTrackByIndex(index: number): AnimationTrack;
}
export type Animation = AnimationInstance;
export declare function Animation(): Animation;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TextureCubeInstance {
    private constructor();
    SetSize(size: number, format: number, ...options: [usage?: number, multiSample?: number]): boolean;
    SetData(face: number, image: Image, ...options: [useAlpha?: boolean]): boolean;
    GetImage(face: number): Image;
    static new(): TextureCube;
}
export type TextureCube = TextureCubeInstance;
export declare function TextureCube(): TextureCube;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class XMLFileInstance {
    private constructor();
    FromString(source: string): boolean;
    ToString(...options: [indentation?: string]): string;
    Patch(patchFile: XMLFile): void;
    Save(fileName: string, ...options: [indentation?: string]): boolean;
    CreateRoot(...options: [name?: string]): XMLElement;
    GetOrCreateRoot(...options: [name?: string]): XMLElement;
    GetRoot(...options: [name?: string]): XMLElement;
    static new(): XMLFile;
    PatchByXMLElement(patchElement: XMLElement): void;
}
export type XMLFile = XMLFileInstance;
export declare function XMLFile(): XMLFile;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class JSONFileInstance {
    private constructor();
    FromString(source: string): boolean;
    ToString(...options: [indendation?: string]): string;
    GetRoot(): JSONValue;
    Save(fileName: string, ...options: [indentation?: string]): boolean;
    static new(): JSONFile;
}
export type JSONFile = JSONFileInstance;
export declare function JSONFile(): JSONFile;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class JSONValueInstance {
    private constructor();
    get EMPTY(): JSONValue;
    get null(): boolean;
    get valueType(): number;
    get numberType(): number;
    get valueTypeName(): string;
    get numberTypeName(): string;
    SetBool(value: boolean): void;
    SetInt(value: number): void;
    SetUint(value: number): void;
    SetFloat(value: number): void;
    SetDouble(value: number): void;
    SetString(value: string): void;
    GetValueType(): number;
    GetNumberType(): number;
    GetValueTypeName(): string;
    GetNumberTypeName(): string;
    IsNull(): boolean;
    IsBool(): boolean;
    IsNumber(): boolean;
    IsString(): boolean;
    IsArray(): boolean;
    IsObject(): boolean;
    GetBool(): boolean;
    GetInt(): number;
    GetUInt(): number;
    GetFloat(): number;
    GetDouble(): number;
    GetString(): string;
    Push(value: JSONValue): void;
    Pop(): void;
    Insert(pos: number, value: JSONValue): void;
    Erase(pos: number, ...options: [length?: number]): void;
    Resize(newSize: number): void;
    Size(): number;
    Set(key: string, value: JSONValue): void;
    Get(key: string): JSONValue;
    Contains(key: string): boolean;
    Clear(): void;
    SetVariantMap(value: VariantMap): void;
    GetVariant(): Variant;
    GetVariantMap(): VariantMap;
    static new(...args: [value: boolean]): JSONValue;
    static new(...args: [value: string]): JSONValue;
    static new(...args: [value: number]): JSONValue;
    static new(...args: [value: JSONValue]): JSONValue;
    static new(...args: []): JSONValue;
    SetVariant(value: Variant): void;
    EraseByKey(key: string): boolean;
}
export type JSONValue = JSONValueInstance;
export declare function JSONValue(...args: [value: boolean]): JSONValue;
export declare function JSONValue(...args: [value: string]): JSONValue;
export declare function JSONValue(...args: [value: number]): JSONValue;
export declare function JSONValue(...args: [value: JSONValue]): JSONValue;
export declare function JSONValue(...args: []): JSONValue;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VectorBufferInstance {
    private constructor();
    get name(): string;
    get checksum(): number;
    get position(): number;
    get size(): number;
    get eof(): boolean;
    Clear(): void;
    Resize(size: number): void;
    Read(size: number): VectorBuffer;
    Seek(position: number): number;
    SeekRelative(delta: number): number;
    GetName(): string;
    GetChecksum(): number;
    GetPosition(): number;
    Tell(): number;
    GetSize(): number;
    IsEof(): boolean;
    ReadInt(): number;
    ReadInt64(): number;
    ReadShort(): number;
    ReadByte(): number;
    ReadUInt(): number;
    ReadUInt64(): number;
    ReadUShort(): number;
    ReadUByte(): number;
    ReadBool(): boolean;
    ReadFloat(): number;
    ReadDouble(): number;
    ReadIntRect(): IntRect;
    ReadIntVector2(): IntVector2;
    ReadIntVector3(): IntVector3;
    ReadRect(): Rect;
    ReadVector2(): Vector2;
    ReadVector3(): Vector3;
    ReadPackedVector3(maxAbsCoord: number): Vector3;
    ReadVector4(): Vector4;
    ReadQuaternion(): Quaternion;
    ReadPackedQuaternion(): Quaternion;
    ReadMatrix3(): Matrix3;
    ReadMatrix3x4(): Matrix3x4;
    ReadMatrix4(): Matrix4;
    ReadColor(): Color;
    ReadBoundingBox(): BoundingBox;
    ReadString(): string;
    ReadFileID(): string;
    ReadBuffer(): VectorBuffer;
    ReadVLE(): number;
    ReadNetID(): number;
    ReadLine(): string;
    Write(buffer: VectorBuffer): number;
    WriteInt(value: number): boolean;
    WriteInt64(value: number): boolean;
    WriteShort(value: number): boolean;
    WriteByte(value: number): boolean;
    WriteUInt(value: number): boolean;
    WriteUInt64(value: number): boolean;
    WriteUShort(value: number): boolean;
    WriteUByte(value: number): boolean;
    WriteBool(value: boolean): boolean;
    WriteFloat(value: number): boolean;
    WriteDouble(value: number): boolean;
    WriteIntRect(value: IntRect): boolean;
    WriteIntVector2(value: IntVector2): boolean;
    WriteIntVector3(value: IntVector3): boolean;
    WriteRect(value: Rect): boolean;
    WriteVector2(value: Vector2): boolean;
    WriteVector3(value: Vector3): boolean;
    WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean;
    WriteVector4(value: Vector4): boolean;
    WriteQuaternion(value: Quaternion): boolean;
    WritePackedQuaternion(value: Quaternion): boolean;
    WriteMatrix3(value: Matrix3): boolean;
    WriteMatrix3x4(value: Matrix3x4): boolean;
    WriteMatrix4(value: Matrix4): boolean;
    WriteColor(value: Color): boolean;
    WriteBoundingBox(value: BoundingBox): boolean;
    WriteString(value: string): boolean;
    WriteFileID(value: string): boolean;
    WriteBuffer(buffer: VectorBuffer): boolean;
    WriteVLE(value: number): boolean;
    WriteNetID(value: number): boolean;
    WriteLine(value: string): boolean;
    SetData(source: Deserializer, size: number): void;
    ReadResourceRef(): ResourceRef;
    ReadResourceRefList(): ResourceRefList;
    ReadVariantMap(): VariantMap;
    WriteResourceRef(value: ResourceRef): boolean;
    WriteResourceRefList(value: ResourceRefList): boolean;
    WriteVariantMap(value: VariantMap): boolean;
    static new(source: Deserializer, size: number): VectorBuffer;
    static new(): VectorBuffer;
    ReadVariant(): Variant;
    ReadStringHash(): StringHash;
    ReadVariantByType(typeValue: number): Variant;
    WriteStringHash(value: string): boolean;
    WriteVariant(value: Variant): boolean;
    WriteVariantData(value: Variant): boolean;
    ReadVariantVector(): ReadonlyArray<VariantInstance>;
    WriteVariantVector(value: ReadonlyArray<VariantInstance>): boolean;
}
export type VectorBuffer = VectorBufferInstance;
export declare function VectorBuffer(source: Deserializer, size: number): VectorBuffer;
export declare function VectorBuffer(): VectorBuffer;
export declare function GetAudio(): Audio;
export declare function CompressVectorBuffer(src: VectorBuffer): VectorBuffer;
export declare function DecompressVectorBuffer(src: VectorBuffer): VectorBuffer;
export declare function GetFileSystem(): FileSystem;
export declare function GetCache(): ResourceCache;
interface ResourceTypes {
    readonly Animation: Animation;
    readonly AnimationSet2D: AnimationSet2D;
    readonly BlendSpaceResource: BlendSpaceResource;
    readonly CPUTexture: CPUTexture;
    readonly CascadeParticleSystem: CascadeParticleSystem;
    readonly ColorLUT: ColorLUT;
    readonly Font: Font;
    readonly Image: Image;
    readonly JSONFile: JSONFile;
    readonly Material: Material;
    readonly Model: Model;
    readonly ObjectAnimation: ObjectAnimation;
    readonly ParticleEffect: ParticleEffect;
    readonly ParticleEffect2D: ParticleEffect2D;
    readonly PrefabResource: PrefabResource;
    readonly Resource: Resource;
    readonly ResourceWithMetadata: ResourceWithMetadata;
    readonly Sound: Sound;
    readonly Sprite2D: Sprite2D;
    readonly SpriteSheet2D: SpriteSheet2D;
    readonly SurfaceShader: SurfaceShader;
    readonly SvgResource: SvgResource;
    readonly Technique: Technique;
    readonly Texture: Texture;
    readonly Texture2D: Texture2D;
    readonly Texture2DArray: Texture2DArray;
    readonly Texture3D: Texture3D;
    readonly TextureCube: TextureCube;
    readonly TmxFile2D: TmxFile2D;
    readonly ValueAnimation: ValueAnimation;
    readonly VideoTexture: VideoTexture;
    readonly VoxelModel: VoxelModel;
    readonly XMLFile: XMLFile;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationSet2DInstance {
    private constructor();
    get numAnimations(): number;
    GetNumAnimations(): number;
    GetAnimation(index: number): string;
}
export type AnimationSet2D = AnimationSet2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BlendSpaceResourceInstance {
    private constructor();
    GetBlendSpace(): BlendSpaceBase;
}
export type BlendSpaceResource = BlendSpaceResourceInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CPUTextureInstance {
    private constructor();
    get format(): number;
    get width(): number;
    get height(): number;
    get numMips(): number;
    GetFormat(): number;
    GetWidth(): number;
    GetHeight(): number;
    GetNumMips(): number;
    SaveNPY(filePath: string, ...options: [level?: number]): boolean;
}
export type CPUTexture = CPUTextureInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CascadeParticleSystemResource {
    private constructor();
    GetNumEmitters(): number;
}
export type CascadeParticleSystem = CascadeParticleSystemResource;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ColorLUTInstance {
    private constructor();
    get texture3D(): Texture3D;
    get texture2DStrip(): Texture2D;
    get size(): number;
    get format(): number;
    get title(): string;
    GetTexture3D(): Texture3D;
    GetTexture2DStrip(): Texture2D;
    GetSize(): number;
    GetFormat(): number;
    GetTitle(): string;
    SampleCPU(input: Color): Color;
}
export type ColorLUT = ColorLUTInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FontInstance {
    private constructor();
    get absoluteGlyphOffset(): IntVector2;
    set absoluteGlyphOffset(value: IntVector2);
    get scaledGlyphOffset(): Vector2;
    set scaledGlyphOffset(value: Vector2);
    get fontType(): number;
    SetAbsoluteGlyphOffset(offset: IntVector2): void;
    SetScaledGlyphOffset(offset: Vector2): void;
    GetAbsoluteGlyphOffset(): IntVector2;
    GetScaledGlyphOffset(): Vector2;
    GetTotalGlyphOffset(pointSize: number): IntVector2;
    GetFontType(): number;
    IsSDFFont(): boolean;
}
export type Font = FontInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ObjectAnimationInstance {
    private constructor();
    AddAttributeAnimation(name: string, attributeAnimation: ValueAnimation, ...options: [wrapMode?: number, speed?: number]): void;
    RemoveAttributeAnimation(name: string): void;
    GetAttributeAnimation(name: string): ValueAnimation;
    GetAttributeAnimationWrapMode(name: string): number;
    GetAttributeAnimationSpeed(name: string): number;
    static new(): ObjectAnimation;
    RemoveAttributeAnimationByValueAnimation(attributeAnimation: ValueAnimation): void;
}
export type ObjectAnimation = ObjectAnimationInstance;
export declare function ObjectAnimation(): ObjectAnimation;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ParticleEffectInstance {
    private constructor();
    get material(): Material;
    set material(value: Material);
    get numParticles(): number;
    set numParticles(value: number);
    get updateInvisible(): boolean;
    set updateInvisible(value: boolean);
    get relative(): boolean;
    set relative(value: boolean);
    get scaled(): boolean;
    set scaled(value: boolean);
    get sorted(): boolean;
    set sorted(value: boolean);
    get fixedScreenSize(): boolean;
    set fixedScreenSize(value: boolean);
    get animationLodBias(): number;
    set animationLodBias(value: number);
    get emitterType(): number;
    set emitterType(value: number);
    get emitterSize(): Vector3;
    set emitterSize(value: Vector3);
    get minDirection(): Vector3;
    set minDirection(value: Vector3);
    get maxDirection(): Vector3;
    set maxDirection(value: Vector3);
    get constantForce(): Vector3;
    set constantForce(value: Vector3);
    get dampingForce(): number;
    set dampingForce(value: number);
    get activeTime(): number;
    set activeTime(value: number);
    get inactiveTime(): number;
    set inactiveTime(value: number);
    get minEmissionRate(): number;
    set minEmissionRate(value: number);
    get maxEmissionRate(): number;
    set maxEmissionRate(value: number);
    get minParticleSize(): Vector2;
    set minParticleSize(value: Vector2);
    get maxParticleSize(): Vector2;
    set maxParticleSize(value: Vector2);
    get minTimeToLive(): number;
    set minTimeToLive(value: number);
    get maxTimeToLive(): number;
    set maxTimeToLive(value: number);
    get minVelocity(): number;
    set minVelocity(value: number);
    get maxVelocity(): number;
    set maxVelocity(value: number);
    get minRotation(): number;
    set minRotation(value: number);
    get maxRotation(): number;
    set maxRotation(value: number);
    get minRotationSpeed(): number;
    set minRotationSpeed(value: number);
    get maxRotationSpeed(): number;
    set maxRotationSpeed(value: number);
    get sizeAdd(): number;
    set sizeAdd(value: number);
    get sizeMul(): number;
    set sizeMul(value: number);
    get numColorFrames(): number;
    set numColorFrames(value: number);
    get numTextureFrames(): number;
    set numTextureFrames(value: number);
    SetMaterial(material: Material): void;
    SetNumParticles(num: number): void;
    SetUpdateInvisible(enable: boolean): void;
    SetRelative(enable: boolean): void;
    SetScaled(enable: boolean): void;
    SetSorted(enable: boolean): void;
    SetFixedScreenSize(enable: boolean): void;
    SetAnimationLodBias(lodBias: number): void;
    SetEmitterType(typeValue: number): void;
    SetEmitterSize(size: Vector3): void;
    SetMinDirection(direction: Vector3): void;
    SetMaxDirection(direction: Vector3): void;
    SetConstantForce(force: Vector3): void;
    SetDampingForce(force: number): void;
    SetActiveTime(time: number): void;
    SetInactiveTime(time: number): void;
    SetMinEmissionRate(rate: number): void;
    SetMaxEmissionRate(rate: number): void;
    SetMinParticleSize(size: Vector2): void;
    SetMaxParticleSize(size: Vector2): void;
    SetMinTimeToLive(time: number): void;
    SetMaxTimeToLive(time: number): void;
    SetMinVelocity(velocity: number): void;
    SetMaxVelocity(velocity: number): void;
    SetMinRotation(rotation: number): void;
    SetMaxRotation(rotation: number): void;
    SetMinRotationSpeed(speed: number): void;
    SetMaxRotationSpeed(speed: number): void;
    SetSizeAdd(sizeAdd: number): void;
    SetSizeMul(sizeMul: number): void;
    AddColorTime(color: Color, time: number): void;
    AddColorFrame(colorFrame: ColorFrame): void;
    RemoveColorFrame(index: number): void;
    SetColorFrame(index: number, colorFrame: ColorFrame): void;
    SetNumColorFrames(numberValue: number): void;
    SortColorFrames(): void;
    AddTextureTime(uv: Rect, time: number): void;
    AddTextureFrame(textureFrame: TextureFrame): void;
    RemoveTextureFrame(index: number): void;
    SetTextureFrame(index: number, textureFrame: TextureFrame): void;
    SetNumTextureFrames(numberValue: number): void;
    SortTextureFrames(): void;
    Clone(...options: [cloneName?: string]): ParticleEffect;
    GetMaterial(): Material;
    GetNumParticles(): number;
    GetUpdateInvisible(): boolean;
    IsRelative(): boolean;
    IsScaled(): boolean;
    IsSorted(): boolean;
    IsFixedScreenSize(): boolean;
    GetAnimationLodBias(): number;
    GetEmitterType(): number;
    GetEmitterSize(): Vector3;
    GetMinDirection(): Vector3;
    GetMaxDirection(): Vector3;
    GetConstantForce(): Vector3;
    GetDampingForce(): number;
    GetActiveTime(): number;
    GetInactiveTime(): number;
    GetMinEmissionRate(): number;
    GetMaxEmissionRate(): number;
    GetMinParticleSize(): Vector2;
    GetMaxParticleSize(): Vector2;
    GetMinTimeToLive(): number;
    GetMaxTimeToLive(): number;
    GetMinVelocity(): number;
    GetMaxVelocity(): number;
    GetMinRotation(): number;
    GetMaxRotation(): number;
    GetMinRotationSpeed(): number;
    GetMaxRotationSpeed(): number;
    GetSizeAdd(): number;
    GetSizeMul(): number;
    GetNumColorFrames(): number;
    GetColorFrame(index: number): ColorFrame;
    GetNumTextureFrames(): number;
    GetTextureFrame(index: number): TextureFrame;
    static new(): ParticleEffect;
}
export type ParticleEffect = ParticleEffectInstance;
export declare function ParticleEffect(): ParticleEffect;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ParticleEffect2DInstance {
    private constructor();
    Clone(...options: [cloneName?: string]): ParticleEffect2D;
}
export type ParticleEffect2D = ParticleEffect2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PrefabResourceInstance {
    private constructor();
    GetRootElement(): XMLElement;
    GetXMLFile(): XMLFile;
}
export type PrefabResource = PrefabResourceInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ResourceWithMetadataInstance {
    private constructor();
    RemoveMetadata(name: string): void;
    RemoveAllMetadata(): void;
    GetMetadata(name: string): Variant;
    HasMetadata(): boolean;
    AddMetadata(name: string, value: Variant): void;
}
export type ResourceWithMetadata = ResourceWithMetadataInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Sprite2DInstance {
    private constructor();
    get texture(): Texture2D;
    set texture(value: Texture2D);
    get rectangle(): IntRect;
    set rectangle(value: IntRect);
    get hotSpot(): Vector2;
    set hotSpot(value: Vector2);
    get offset(): IntVector2;
    set offset(value: IntVector2);
    get textureEdgeOffset(): number;
    set textureEdgeOffset(value: number);
    get spriteSheet(): SpriteSheet2D;
    set spriteSheet(value: SpriteSheet2D);
    SetTexture(texture: Texture2D): void;
    SetRectangle(rectangle: IntRect): void;
    SetHotSpot(hotSpot: Vector2): void;
    SetOffset(offset: IntVector2): void;
    SetTextureEdgeOffset(offset: number): void;
    SetSpriteSheet(spriteSheet: SpriteSheet2D): void;
    GetTexture(): Texture2D;
    GetRectangle(): IntRect;
    GetHotSpot(): Vector2;
    GetOffset(): IntVector2;
    GetTextureEdgeOffset(): number;
    GetSpriteSheet(): SpriteSheet2D;
}
export type Sprite2D = Sprite2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SpriteSheet2DInstance {
    private constructor();
    get texture(): Texture2D;
    set texture(value: Texture2D);
    SetTexture(texture: Texture2D): void;
    GetTexture(): Texture2D;
    GetSprite(name: string): Sprite2D;
    DefineSprite(...args: [name: string, rectangle: IntRect]): void;
    DefineSprite(...args: [name: string, rectangle: IntRect, hotSpot: Vector2]): void;
}
export type SpriteSheet2D = SpriteSheet2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SurfaceShaderInstance {
    private constructor();
}
export type SurfaceShader = SurfaceShaderInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SvgResourceInstance {
    private constructor();
}
export type SvgResource = SvgResourceInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TechniqueInstance {
    private constructor();
    get supported(): boolean;
    get desktop(): boolean;
    get numPasses(): number;
    SetIsDesktop(enable: boolean): void;
    CreatePass(passName: string): Pass;
    RemovePass(passName: string): void;
    ReleaseShaders(): void;
    Clone(...options: [cloneName?: string]): Technique;
    HasPass(typeValue: string): boolean;
    GetPass(typeValue: string): Pass;
    GetSupportedPass(typeValue: string): Pass;
    IsSupported(): boolean;
    IsDesktop(): boolean;
    GetNumPasses(): number;
    GetPassTypes(): ReadonlyArray<string>;
    GetPasses(): ReadonlyArray<Pass>;
}
export type Technique = TechniqueInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Texture2DArrayInstance {
    private constructor();
    get layers(): number;
    set layers(value: number);
    SetLayers(layers: number): void;
    SetSize(layers: number, width: number, height: number, format: number, ...options: [usage?: number]): boolean;
    SetData(layer: number, image: Image, ...options: [useAlpha?: boolean]): boolean;
    GetLayers(): number;
    static new(): Texture2DArray;
}
export type Texture2DArray = Texture2DArrayInstance;
export declare function Texture2DArray(): Texture2DArray;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Texture3DInstance {
    private constructor();
    SetSize(width: number, height: number, depth: number, format: number, ...options: [usage?: number]): boolean;
    SetData(image: Image, ...options: [useAlpha?: boolean]): boolean;
    static new(): Texture3D;
}
export type Texture3D = Texture3DInstance;
export declare function Texture3D(): Texture3D;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TmxFile2DInstance {
    private constructor();
    get edgeOffset(): number;
    SetSpriteTextureEdgeOffset(offset: number): void;
    GetSpriteTextureEdgeOffset(): number;
}
export type TmxFile2D = TmxFile2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ValueAnimationInstance {
    private constructor();
    get interpolationMethod(): number;
    set interpolationMethod(value: number);
    get splineTension(): number;
    set splineTension(value: number);
    get valueType(): number;
    set valueType(value: number);
    SetInterpolationMethod(method: number): void;
    SetSplineTension(tension: number): void;
    SetValueType(valueType: number): void;
    GetInterpolationMethod(): number;
    GetSplineTension(): number;
    GetValueType(): number;
    static new(): ValueAnimation;
    SetKeyFrame(time: number, value: Variant): boolean;
    SetEventFrame(...args: [time: number, eventType: string]): void;
    SetEventFrame(...args: [time: number, eventType: string, eventData: VariantMap]): void;
}
export type ValueAnimation = ValueAnimationInstance;
export declare function ValueAnimation(): ValueAnimation;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VideoTextureInstance {
    private constructor();
    get videoWidth(): number;
    get videoHeight(): number;
    Initialize(width: number, height: number): boolean;
    NotifyUpdate(): void;
    GetVideoWidth(): number;
    GetVideoHeight(): number;
    static new(): VideoTexture;
}
export type VideoTexture = VideoTextureInstance;
export declare function VideoTexture(): VideoTexture;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelModelInstance {
    private constructor();
    get dimensions(): IntVector3;
    get voxelCount(): number;
    GetDimensions(): IntVector3;
    GetIndexAt(x: number, y: number, z: number): number;
    GetPaletteColor(index: number): Color;
    IsPaletteIndexUsed(index: number): boolean;
    GetVoxelCount(): number;
}
export type VoxelModel = VoxelModelInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationTrackInstance {
    private constructor();
    get name(): string;
    get channelMask(): number;
    get numKeyFrames(): number;
    RemoveKeyFrame(index: number): void;
    RemoveAllKeyFrames(): void;
    GetNumKeyFrames(): number;
    get nameHash(): StringHash;
}
export type AnimationTrack = AnimationTrackInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationTriggerPointInstance {
    private constructor();
    get time(): number;
    get data(): Variant;
    static new(): AnimationTriggerPoint;
}
export type AnimationTriggerPoint = AnimationTriggerPointInstance;
export declare function AnimationTriggerPoint(): AnimationTriggerPoint;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationControlInstance {
    private constructor();
    get name(): string;
    get speed(): number;
    get targetWeight(): number;
    get fadeTime(): number;
    get autoFadeTime(): number;
    get removeOnCompletion(): boolean;
    static new(): AnimationControl;
    get hash(): StringHash;
}
export type AnimationControl = AnimationControlInstance;
export declare function AnimationControl(): AnimationControl;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RootMotionDeltaInstance {
    private constructor();
    get translation(): Vector3;
    get rotation(): Quaternion;
    get positionWeights(): Vector3;
    get rotationWeight(): number;
    get channels(): number;
    get duration(): number;
    get sequence(): number;
    IsIdentity(): boolean;
}
export type RootMotionDelta = RootMotionDeltaInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationBlendWeightInstance {
    private constructor();
    get animationPath(): string;
    get weight(): number;
    get speed(): number;
    static new(): AnimationBlendWeight;
    static new(path: string, w: number, ...options: [s?: number]): AnimationBlendWeight;
}
export type AnimationBlendWeight = AnimationBlendWeightInstance;
export declare function AnimationBlendWeight(): AnimationBlendWeight;
export declare function AnimationBlendWeight(path: string, w: number, ...options: [s?: number]): AnimationBlendWeight;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BlendSpaceBaseInstance {
    private constructor();
    get blendSpaceName(): string;
    GetBlendSpaceName(): string;
    GetBlendSpaceType(): string;
}
export type BlendSpaceBase = BlendSpaceBaseInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BlendSpace1DInstance {
    private constructor();
    get parameterName(): string;
    GetParameterName(): string;
    AddPoint(value: number, animation: string, ...options: [speed?: number]): void;
    ClearPoints(): void;
}
export type BlendSpace1D = BlendSpace1DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BlendSpace2DInstance {
    private constructor();
    get parameterNameX(): string;
    get parameterNameY(): string;
    GetParameterNameX(): string;
    GetParameterNameY(): string;
    AddPoint(x: number, y: number, animation: string, ...options: [speed?: number]): void;
    ClearPoints(): void;
    BuildTriangulation(): void;
}
export type BlendSpace2D = BlendSpace2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioBufferInstance {
    private constructor();
    get sampleRate(): number;
    get frames(): number;
    get duration(): number;
    get released(): boolean;
    FromSound(sound: Sound, ...options: [channel?: number]): AudioBuffer;
    GetSampleRate(): number;
    GetFrames(): number;
    GetDuration(): number;
    IsReleased(): boolean;
    GetPeak(): number;
    Clone(): AudioBuffer;
    Resize(frames: number): AudioBuffer;
    GetSample(frame: number): number;
    SetSample(frame: number, value: number): void;
    Release(): void;
    Fill(value: number): AudioBuffer;
    Time(): AudioBuffer;
    Position(): AudioBuffer;
    Mix(source: AudioBuffer, ...options: [atSeconds?: number, gain?: number, wrap?: boolean]): AudioBuffer;
    Sin(): AudioBuffer;
    Exp(): AudioBuffer;
    Pow(exponent: number): AudioBuffer;
    Abs(): AudioBuffer;
    Tanh(): AudioBuffer;
    Fract(): AudioBuffer;
    Clamp(min: number, max: number): AudioBuffer;
    AddSteps(random: RandomGenerator, interval: number, min: number, max: number): AudioBuffer;
    Decay(tau: number, ...options: [attack?: number]): AudioBuffer;
    Fade(inSeconds: number, outSeconds: number): AudioBuffer;
    SoftClip(drive: number): AudioBuffer;
    Normalize(...options: [peak?: number]): AudioBuffer;
    LoopCrossfade(seconds: number, ...options: [equalPower?: boolean]): AudioBuffer;
    static new(sampleRate: number, seconds: number): AudioBuffer;
    static new(): AudioBuffer;
    ToSound(...args: []): Sound;
    ToSound(...args: [right: AudioBuffer]): Sound;
    ToSound(...args: [right: AudioBuffer, looped: boolean]): Sound;
    Add(...args: [value: number]): AudioBuffer;
    Add(...args: [value: AudioBuffer]): AudioBuffer;
    Multiply(...args: [value: number]): AudioBuffer;
    Multiply(...args: [value: AudioBuffer]): AudioBuffer;
    AddSin(phase: AudioBuffer, multiplier?: number, offset?: number, gain?: AudioLevel): AudioBuffer;
    AddNoise(random: ApiMath.RandomGeneratorInstance, gain?: AudioLevel): AudioBuffer;
    AddOscillator(wave: number, frequency: AudioLevel, phase?: number, gain?: AudioLevel): AudioBuffer;
    AddModes(modes: ReadonlyArray<ReadonlyArray<number>>, random?: ApiMath.RandomGeneratorInstance, attack?: number): AudioBuffer;
    AddGrains(random: ApiMath.RandomGeneratorInstance, count: number, options?: GrainOptions): AudioBuffer;
    Biquad(kind: number, frequency: AudioLevel, q?: AudioLevel, options?: FilterOptions): AudioBuffer;
    OnePole(frequency: AudioLevel, options?: PoleOptions): AudioBuffer;
}
export type AudioBuffer = AudioBufferInstance;
export declare function AudioBuffer(sampleRate: number, seconds: number): AudioBuffer;
export declare function AudioBuffer(): AudioBuffer;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioGainEffectInstance {
    private constructor();
    get gain(): number;
    set gain(value: number);
    SetGain(gain: number): void;
    GetGain(): number;
    static new(...options: [gain?: number]): AudioGainEffect;
}
export type AudioGainEffect = AudioGainEffectInstance;
export declare function AudioGainEffect(...options: [gain?: number]): AudioGainEffect;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioBiquadEffectInstance {
    private constructor();
    get type(): number;
    set type(value: number);
    get frequency(): number;
    set frequency(value: number);
    get q(): number;
    set q(value: number);
    SetType(typeValue: number): void;
    GetType(): number;
    SetFrequency(frequency: number): void;
    GetFrequency(): number;
    SetQ(q: number): void;
    GetQ(): number;
    static new(): AudioBiquadEffect;
}
export type AudioBiquadEffect = AudioBiquadEffectInstance;
export declare function AudioBiquadEffect(): AudioBiquadEffect;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioCompressorEffectInstance {
    private constructor();
    get threshold(): number;
    set threshold(value: number);
    get knee(): number;
    set knee(value: number);
    get ratio(): number;
    set ratio(value: number);
    get attack(): number;
    set attack(value: number);
    get release(): number;
    set release(value: number);
    SetThreshold(db: number): void;
    GetThreshold(): number;
    SetKnee(db: number): void;
    GetKnee(): number;
    SetRatio(ratio: number): void;
    GetRatio(): number;
    SetAttack(seconds: number): void;
    GetAttack(): number;
    SetRelease(seconds: number): void;
    GetRelease(): number;
    static new(): AudioCompressorEffect;
}
export type AudioCompressorEffect = AudioCompressorEffectInstance;
export declare function AudioCompressorEffect(): AudioCompressorEffect;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioSoftClipEffectInstance {
    private constructor();
    get threshold(): number;
    set threshold(value: number);
    SetThreshold(threshold: number): void;
    GetThreshold(): number;
    static new(...options: [threshold?: number]): AudioSoftClipEffect;
}
export type AudioSoftClipEffect = AudioSoftClipEffectInstance;
export declare function AudioSoftClipEffect(...options: [threshold?: number]): AudioSoftClipEffect;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioReverbEffectInstance {
    private constructor();
    get preDelay(): number;
    set preDelay(value: number);
    get decayTime(): number;
    set decayTime(value: number);
    get damping(): number;
    set damping(value: number);
    get roomSize(): number;
    set roomSize(value: number);
    get width(): number;
    set width(value: number);
    get lateGain(): number;
    set lateGain(value: number);
    SetPreDelay(seconds: number): void;
    GetPreDelay(): number;
    SetDecayTime(seconds: number): void;
    GetDecayTime(): number;
    SetDamping(damping: number): void;
    GetDamping(): number;
    SetRoomSize(size: number): void;
    GetRoomSize(): number;
    SetWidth(width: number): void;
    GetWidth(): number;
    SetLateGain(gain: number): void;
    GetLateGain(): number;
    ClearReflections(): void;
    static new(): AudioReverbEffect;
    SetReflections(reflections: ReadonlyArray<ReadonlyArray<number>>): void;
    GetReflections(): ReadonlyArray<ReadonlyArray<number>>;
}
export type AudioReverbEffect = AudioReverbEffectInstance;
export declare function AudioReverbEffect(): AudioReverbEffect;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BiasParametersInstance {
    private constructor();
    get constantBias(): number;
    get slopeScaledBias(): number;
    get normalOffset(): number;
    static new(): BiasParameters;
    static new(constantBias: number, slopeScaledBias: number, ...options: [normalOffset?: number]): BiasParameters;
}
export type BiasParameters = BiasParametersInstance;
export declare function BiasParameters(): BiasParameters;
export declare function BiasParameters(constantBias: number, slopeScaledBias: number, ...options: [normalOffset?: number]): BiasParameters;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CascadeParametersInstance {
    private constructor();
    get fadeStart(): number;
    get biasAutoAdjust(): number;
    static new(): CascadeParameters;
    static new(split1: number, split2: number, split3: number, split4: number, fadeStart: number, ...options: [biasAutoAdjust?: number]): CascadeParameters;
}
export type CascadeParameters = CascadeParametersInstance;
export declare function CascadeParameters(): CascadeParameters;
export declare function CascadeParameters(split1: number, split2: number, split3: number, split4: number, fadeStart: number, ...options: [biasAutoAdjust?: number]): CascadeParameters;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FocusParametersInstance {
    private constructor();
    get focus(): boolean;
    get nonUniform(): boolean;
    get autoSize(): boolean;
    get quantize(): number;
    get minView(): number;
    static new(focus: boolean, nonUniform: boolean, autoSize: boolean, quantize: number, minView: number): FocusParameters;
    static new(): FocusParameters;
}
export type FocusParameters = FocusParametersInstance;
export declare function FocusParameters(focus: boolean, nonUniform: boolean, autoSize: boolean, quantize: number, minView: number): FocusParameters;
export declare function FocusParameters(): FocusParameters;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FloatCurveKeyInstance {
    private constructor();
    get time(): number;
    get value(): number;
    get interpMode(): number;
    get tangentMode(): number;
    get arriveTangent(): number;
    get leaveTangent(): number;
    get tangentWeightMode(): number;
    get arriveTangentWeight(): number;
    get leaveTangentWeight(): number;
    static new(): FloatCurveKey;
    static new(time: number, value: number, ...options: [interpMode?: number]): FloatCurveKey;
}
export type FloatCurveKey = FloatCurveKeyInstance;
export declare function FloatCurveKey(): FloatCurveKey;
export declare function FloatCurveKey(time: number, value: number, ...options: [interpMode?: number]): FloatCurveKey;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FloatCurveInstance {
    private constructor();
    get numKeys(): number;
    get preInfinityExtrap(): number;
    set preInfinityExtrap(value: number);
    get postInfinityExtrap(): number;
    set postInfinityExtrap(value: number);
    get tension(): number;
    set tension(value: number);
    Eval(time: number, ...options: [defaultValue?: number]): number;
    AddKey(key: FloatCurveKey): number;
    SetKey(index: number, key: FloatCurveKey): boolean;
    GetKey(index: number): FloatCurveKey;
    RemoveKey(index: number): boolean;
    ClearKeys(): void;
    GetNumKeys(): number;
    SetPreInfinityExtrap(mode: number): void;
    GetPreInfinityExtrap(): number;
    SetPostInfinityExtrap(mode: number): void;
    GetPostInfinityExtrap(): number;
    SetTension(tension: number): void;
    GetTension(): number;
    static new(...args: [other: FloatCurve]): FloatCurve;
    static new(...args: []): FloatCurve;
}
export type FloatCurve = FloatCurveInstance;
export declare function FloatCurve(...args: [other: FloatCurve]): FloatCurve;
export declare function FloatCurve(...args: []): FloatCurve;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class GeometryInstance {
    private constructor();
    get numVertexBuffers(): number;
    set numVertexBuffers(value: number);
    get indexBuffer(): IndexBuffer;
    set indexBuffer(value: IndexBuffer);
    get primitiveType(): number;
    get indexStart(): number;
    get indexCount(): number;
    get vertexStart(): number;
    get vertexCount(): number;
    get lodDistance(): number;
    set lodDistance(value: number);
    get empty(): boolean;
    SetNumVertexBuffers(num: number): boolean;
    SetVertexBuffer(index: number, buffer: VertexBuffer): boolean;
    SetIndexBuffer(buffer: IndexBuffer): void;
    SetDrawRange(typeValue: number, indexStart: number, indexCount: number, ...options: [getUsedVertexRange?: boolean]): boolean;
    SetLodDistance(distance: number): void;
    GetNumVertexBuffers(): number;
    GetVertexBuffer(index: number): VertexBuffer;
    GetIndexBuffer(): IndexBuffer;
    GetPrimitiveType(): number;
    GetIndexStart(): number;
    GetIndexCount(): number;
    GetVertexStart(): number;
    GetVertexCount(): number;
    GetLodDistance(): number;
    IsEmpty(): boolean;
    static new(): Geometry;
    SetDrawRangeByVertexStart(typeValue: number, indexStart: number, indexCount: number, vertexStart: number, vertexCount: number, ...options: [checkIllegal?: boolean]): boolean;
}
export type Geometry = GeometryInstance;
export declare function Geometry(): Geometry;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VertexElementInstance {
    private constructor();
    get type(): number;
    get semantic(): number;
    get index(): number;
    get perInstance(): boolean;
    get offset(): number;
    static new(): VertexElement;
    static new(typeValue: number, semantic: number, ...options: [index?: number, perInstance?: boolean]): VertexElement;
}
export type VertexElement = VertexElementInstance;
export declare function VertexElement(): VertexElement;
export declare function VertexElement(typeValue: number, semantic: number, ...options: [index?: number, perInstance?: boolean]): VertexElement;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class IndexBufferInstance {
    private constructor();
    get shadowed(): boolean;
    set shadowed(value: boolean);
    get dynamic(): boolean;
    get indexCount(): number;
    get indexSize(): number;
    SetShadowed(enable: boolean): void;
    SetSize(indexCount: number, largeIndices: boolean, ...options: [dynamic?: boolean]): boolean;
    SetData(data: VectorBuffer): boolean;
    SetDataRange(data: VectorBuffer, start: number, count: number, ...options: [discard?: boolean]): boolean;
    GetData(): VectorBuffer;
    IsShadowed(): boolean;
    IsDynamic(): boolean;
    GetIndexCount(): number;
    GetIndexSize(): number;
    static new(): IndexBuffer;
}
export type IndexBuffer = IndexBufferInstance;
export declare function IndexBuffer(): IndexBuffer;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VertexBufferInstance {
    private constructor();
    get shadowed(): boolean;
    set shadowed(value: boolean);
    get dynamic(): boolean;
    get vertexCount(): number;
    get vertexSize(): number;
    get elementMask(): number;
    SetShadowed(enable: boolean): void;
    SetSize(vertexCount: number, elements: ReadonlyArray<VertexElement>, ...options: [dynamic?: boolean]): boolean;
    SetData(data: VectorBuffer): boolean;
    SetDataRange(data: VectorBuffer, start: number, count: number, ...options: [discard?: boolean]): boolean;
    GetData(): VectorBuffer;
    IsShadowed(): boolean;
    IsDynamic(): boolean;
    GetVertexCount(): number;
    GetVertexSize(): number;
    GetElements(): ReadonlyArray<VertexElement>;
    HasElement(semantic: number, ...options: [index?: number]): boolean;
    GetElementOffset(semantic: number, ...options: [index?: number]): number;
    GetElementMask(): number;
    static new(): VertexBuffer;
    SetSizeByDimensions(vertexCount: number, elementMask: number, ...options: [dynamic?: boolean]): boolean;
    HasElementByType(typeValue: number, semantic: number, ...options: [index?: number]): boolean;
    GetElementOffsetByType(typeValue: number, semantic: number, ...options: [index?: number]): number;
}
export type VertexBuffer = VertexBufferInstance;
export declare function VertexBuffer(): VertexBuffer;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsSettingsInstance {
    private constructor();
    get damping(): number;
    get stiffness(): number;
    get worldDampingLocation(): number;
    get worldDampingRotation(): number;
    get radius(): number;
    get limitAngle(): number;
    static new(): KawaiiPhysicsSettings;
}
export type KawaiiPhysicsSettings = KawaiiPhysicsSettingsInstance;
export declare function KawaiiPhysicsSettings(): KawaiiPhysicsSettings;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsRootBoneSettingInstance {
    private constructor();
    get rootBone(): string;
    get overrideExcludeBones(): ReadonlyArray<string>;
    get useOverrideExcludeBones(): boolean;
    static new(): KawaiiPhysicsRootBoneSetting;
}
export type KawaiiPhysicsRootBoneSetting = KawaiiPhysicsRootBoneSettingInstance;
export declare function KawaiiPhysicsRootBoneSetting(): KawaiiPhysicsRootBoneSetting;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsSphericalLimitInstance {
    private constructor();
    get radius(): number;
    get limitType(): number;
    static new(): KawaiiPhysicsSphericalLimit;
}
export type KawaiiPhysicsSphericalLimit = KawaiiPhysicsSphericalLimitInstance;
export declare function KawaiiPhysicsSphericalLimit(): KawaiiPhysicsSphericalLimit;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsCapsuleLimitInstance {
    private constructor();
    get radius(): number;
    get length(): number;
    static new(): KawaiiPhysicsCapsuleLimit;
}
export type KawaiiPhysicsCapsuleLimit = KawaiiPhysicsCapsuleLimitInstance;
export declare function KawaiiPhysicsCapsuleLimit(): KawaiiPhysicsCapsuleLimit;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsBoxLimitInstance {
    private constructor();
    get extent(): Vector3;
    static new(): KawaiiPhysicsBoxLimit;
}
export type KawaiiPhysicsBoxLimit = KawaiiPhysicsBoxLimitInstance;
export declare function KawaiiPhysicsBoxLimit(): KawaiiPhysicsBoxLimit;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsPlanarLimitInstance {
    private constructor();
    static new(): KawaiiPhysicsPlanarLimit;
}
export type KawaiiPhysicsPlanarLimit = KawaiiPhysicsPlanarLimitInstance;
export declare function KawaiiPhysicsPlanarLimit(): KawaiiPhysicsPlanarLimit;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsModifyBoneConstraintInstance {
    private constructor();
    get bone1(): string;
    get bone2(): string;
    get overrideCompliance(): boolean;
    get complianceType(): number;
    get excludeFromSubdivision(): boolean;
    static new(): KawaiiPhysicsModifyBoneConstraint;
}
export type KawaiiPhysicsModifyBoneConstraint = KawaiiPhysicsModifyBoneConstraintInstance;
export declare function KawaiiPhysicsModifyBoneConstraint(): KawaiiPhysicsModifyBoneConstraint;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsSyncTargetRootInstance {
    private constructor();
    get bone(): string;
    get includeChildBones(): boolean;
    get scaleCurveByBoneLengthRate(): FloatCurve;
    static new(): KawaiiPhysicsSyncTargetRoot;
}
export type KawaiiPhysicsSyncTargetRoot = KawaiiPhysicsSyncTargetRootInstance;
export declare function KawaiiPhysicsSyncTargetRoot(): KawaiiPhysicsSyncTargetRoot;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsSyncBoneInstance {
    private constructor();
    get bone(): string;
    get globalScale(): Vector3;
    get scaleCurveByDeltaDistance(): FloatCurve;
    get applyDirectionX(): number;
    get applyDirectionY(): number;
    get applyDirectionZ(): number;
    get enableDistanceAttenuation(): boolean;
    get attenuationInnerRadius(): number;
    get attenuationOuterRadius(): number;
    get maxAttenuationRate(): number;
    AddTargetRoot(value: KawaiiPhysicsSyncTargetRoot): void;
    ClearTargetRoots(): void;
    GetNumTargetRoots(): number;
    GetTargetRoot(index: number): KawaiiPhysicsSyncTargetRoot;
    SetTargetRoot(index: number, value: KawaiiPhysicsSyncTargetRoot): boolean;
    static new(): KawaiiPhysicsSyncBone;
}
export type KawaiiPhysicsSyncBone = KawaiiPhysicsSyncBoneInstance;
export declare function KawaiiPhysicsSyncBone(): KawaiiPhysicsSyncBone;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ColorFrameInstance {
    private constructor();
    get color(): Color;
    get time(): number;
    Interpolate(next: ColorFrame, time: number): Color;
    static new(...args: [color: Color]): ColorFrame;
    static new(...args: [color: Color, time: number]): ColorFrame;
    static new(...args: []): ColorFrame;
}
export type ColorFrame = ColorFrameInstance;
export declare function ColorFrame(...args: [color: Color]): ColorFrame;
export declare function ColorFrame(...args: [color: Color, time: number]): ColorFrame;
export declare function ColorFrame(...args: []): ColorFrame;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TextureFrameInstance {
    private constructor();
    get uv(): Rect;
    get time(): number;
    static new(): TextureFrame;
}
export type TextureFrame = TextureFrameInstance;
export declare function TextureFrame(): TextureFrame;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PassInstance {
    private constructor();
    get name(): string;
    get index(): number;
    get blendMode(): number;
    set blendMode(value: number);
    get cullMode(): number;
    set cullMode(value: number);
    get depthTestMode(): number;
    set depthTestMode(value: number);
    get lightingMode(): number;
    set lightingMode(value: number);
    get depthWrite(): boolean;
    set depthWrite(value: boolean);
    get alphaToCoverage(): boolean;
    set alphaToCoverage(value: boolean);
    get desktop(): boolean;
    get vertexShader(): string;
    set vertexShader(value: string);
    get pixelShader(): string;
    set pixelShader(value: string);
    get vertexShaderDefines(): string;
    set vertexShaderDefines(value: string);
    get pixelShaderDefines(): string;
    set pixelShaderDefines(value: string);
    get vertexShaderDefineExcludes(): string;
    set vertexShaderDefineExcludes(value: string);
    get pixelShaderDefineExcludes(): string;
    set pixelShaderDefineExcludes(value: string);
    SetBlendMode(mode: number): void;
    SetCullMode(mode: number): void;
    SetDepthTestMode(mode: number): void;
    SetLightingMode(mode: number): void;
    SetDepthWrite(enable: boolean): void;
    SetAlphaToCoverage(enable: boolean): void;
    SetIsDesktop(enable: boolean): void;
    SetVertexShader(name: string): void;
    SetPixelShader(name: string): void;
    SetVertexShaderDefines(defines: string): void;
    SetPixelShaderDefines(defines: string): void;
    SetVertexShaderDefineExcludes(excludes: string): void;
    SetPixelShaderDefineExcludes(excludes: string): void;
    ReleaseShaders(): void;
    GetName(): string;
    GetIndex(): number;
    GetCullMode(): number;
    GetBlendMode(): number;
    GetDepthTestMode(): number;
    GetLightingMode(): number;
    GetDepthWrite(): boolean;
    GetAlphaToCoverage(): boolean;
    IsDesktop(): boolean;
    GetVertexShader(): string;
    GetPixelShader(): string;
    GetVertexShaderDefines(): string;
    GetPixelShaderDefines(): string;
    GetVertexShaderDefineExcludes(): string;
    GetPixelShaderDefineExcludes(): string;
}
export type Pass = PassInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TileMapInfo2DInstance {
    private constructor();
    get orientation(): number;
    get width(): number;
    get height(): number;
    get tileWidth(): number;
    get tileHeight(): number;
    get mapWidth(): number;
    get mapHeight(): number;
    GetMapWidth(): number;
    GetMapHeight(): number;
}
export type TileMapInfo2D = TileMapInfo2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PropertySet2DInstance {
    private constructor();
    HasProperty(name: string): boolean;
    GetProperty(name: string): string;
}
export type PropertySet2D = PropertySet2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Tile2DInstance {
    private constructor();
    get gid(): number;
    get sprite(): Sprite2D;
    GetGid(): number;
    GetFlipX(): boolean;
    GetFlipY(): boolean;
    GetSwapXY(): boolean;
    GetSprite(): Sprite2D;
    HasProperty(name: string): boolean;
    GetProperty(name: string): string;
}
export type Tile2D = Tile2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TileMapObject2DInstance {
    private constructor();
    get objectType(): number;
    get name(): string;
    get type(): string;
    get position(): Vector2;
    get size(): Vector2;
    get numPoints(): number;
    get tileGid(): number;
    get tileSprite(): Sprite2D;
    GetObjectType(): number;
    GetName(): string;
    GetType(): string;
    GetPosition(): Vector2;
    GetSize(): Vector2;
    GetNumPoints(): number;
    GetPoint(index: number): Vector2;
    GetTileGid(): number;
    GetTileFlipX(): boolean;
    GetTileFlipY(): boolean;
    GetTileSwapXY(): boolean;
    GetTileSprite(): Sprite2D;
    HasProperty(name: string): boolean;
    GetProperty(name: string): string;
}
export type TileMapObject2D = TileMapObject2DInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ResourceRefInstance {
    private constructor();
    get name(): string;
    static new(...args: [typeValue: string, name: string]): ResourceRef;
    static new(...args: [rhs: ResourceRef]): ResourceRef;
    static new(...args: []): ResourceRef;
    static namedByHash(type: StringHash, name: string): ResourceRef;
    get type(): StringHash;
    static forType(type: string): ResourceRef;
}
export type ResourceRef = ResourceRefInstance;
export declare function ResourceRef(): ResourceRef;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ResourceRefListInstance {
    private constructor();
    static new(): ResourceRefList;
    get type(): StringHash;
    static forType(type: string): ResourceRefList;
}
export type ResourceRefList = ResourceRefListInstance;
export declare function ResourceRefList(): ResourceRefList;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantInstance {
    private constructor();
    get type(): number;
    get typeName(): string;
    get zero(): boolean;
    get empty(): boolean;
    _Setup(typeValue: string): void;
    Clear(): void;
    GetInt(): number;
    GetUInt(): number;
    GetInt64(): number;
    GetUInt64(): number;
    GetBool(): boolean;
    GetFloat(): number;
    GetDouble(): number;
    GetVector2(): Vector2;
    GetVector3(): Vector3;
    GetVector4(): Vector4;
    GetQuaternion(): Quaternion;
    GetColor(): Color;
    GetString(): string;
    GetRawBuffer(): ReadonlyArray<number>;
    GetBuffer(): VectorBuffer;
    GetResourceRef(): ResourceRef;
    GetResourceRefList(): ResourceRefList;
    GetVariantVector(): ReadonlyArray<Variant>;
    GetVariantMap(): Option<VariantMap>;
    GetStringVector(): ReadonlyArray<string>;
    GetRect(): Rect;
    GetIntRect(): IntRect;
    GetIntVector2(): IntVector2;
    GetIntVector3(): IntVector3;
    GetMatrix3(): Matrix3;
    GetMatrix3x4(): Matrix3x4;
    GetMatrix4(): Matrix4;
    GetType(): number;
    GetTypeName(): string;
    ToString(): string;
    IsZero(): boolean;
    IsEmpty(): boolean;
    static new(...args: [value: boolean]): Variant;
    static new(...args: [value: number]): Variant;
    static new(...args: [value: string]): Variant;
    static new(...args: [value: Vector2]): Variant;
    static new(...args: [value: Vector3]): Variant;
    static new(...args: [value: Vector4]): Variant;
    static new(...args: [value: Quaternion]): Variant;
    static new(...args: [value: Color]): Variant;
    static new(...args: [value: IntRect]): Variant;
    static new(...args: [value: IntVector2]): Variant;
    static new(...args: [value: IntVector3]): Variant;
    static new(...args: [typeValue: string, value: string]): Variant;
    static new(...args: [typeValue: number, value: string]): Variant;
    static new(...args: []): Variant;
    private static fromValue;
    Set(rhs: Variant): void;
    GetStringHash(): StringHash;
}
export type Variant = VariantInstance;
export declare function Variant(...args: [value: boolean]): Variant;
export declare function Variant(...args: [value: number]): Variant;
export declare function Variant(...args: [value: string]): Variant;
export declare function Variant(...args: [value: Vector2]): Variant;
export declare function Variant(...args: [value: Vector3]): Variant;
export declare function Variant(...args: [value: Vector4]): Variant;
export declare function Variant(...args: [value: Quaternion]): Variant;
export declare function Variant(...args: [value: Color]): Variant;
export declare function Variant(...args: [value: IntRect]): Variant;
export declare function Variant(...args: [value: IntVector2]): Variant;
export declare function Variant(...args: [value: IntVector3]): Variant;
export declare function Variant(...args: []): Variant;
export declare function Variant(...args: [type: string, value: string]): Variant;
export declare function Variant(...args: [type: number, value: string]): Variant;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantMapInstance {
    private constructor();
    _Setup(typeValue: string): void;
    GetInt(key: string): number;
    GetString(key: string): string;
    GetBool(key: string): boolean;
    GetFloat(key: string): number;
    GetVector2(key: string): Vector2;
    GetVector3(key: string): Vector3;
    GetQuaternion(key: string): Quaternion;
    GetColor(key: string): Color;
    GetStringHash(key: string): StringHash;
    GetBuffer(key: string): VectorBuffer;
    GetVariantVector(key: string): ReadonlyArray<Variant>;
    GetStringVector(key: string): ReadonlyArray<string>;
    GetVariantMap(key: string): Option<VariantMap>;
    GetIntRect(key: string): IntRect;
    GetIntVector2(key: string): IntVector2;
    GetIntVector3(key: string): IntVector3;
    GetMatrix3(key: string): Matrix3;
    GetMatrix3x4(key: string): Matrix3x4;
    GetMatrix4(key: string): Matrix4;
    static new(): VariantMap;
}
export type VariantMap = VariantMapInstance;
export declare function VariantMap(): VariantMap;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelGridInstance {
    private constructor();
    get dimensions(): IntVector3;
    get solidCount(): number;
    IsSolid(x: number, y: number, z: number): boolean;
    SetSolid(x: number, y: number, z: number, solid: boolean): void;
    GetVoxelMaterial(x: number, y: number, z: number): number;
    SetVoxelMaterial(x: number, y: number, z: number, material: number): void;
    PaintBox(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, material: number): void;
    FillBox(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, solid: boolean): void;
    Clear(): void;
    IsFaceExposed(x: number, y: number, z: number, face: number): boolean;
    GetDimensions(): IntVector3;
    GetSolidCount(): number;
}
export type VoxelGrid = VoxelGridInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelPaletteSlotStatsInstance {
    private constructor();
    get capacity(): number;
    get resident(): number;
    get pinned(): number;
    get peakPinned(): number;
    get overflows(): number;
    get evictions(): number;
    static new(): VoxelPaletteSlotStats;
}
export type VoxelPaletteSlotStats = VoxelPaletteSlotStatsInstance;
export declare function VoxelPaletteSlotStats(): VoxelPaletteSlotStats;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WaterSurfaceSampleInstance {
    private constructor();
    get status(): number;
    get queryPosition(): Vector3;
    get time(): number;
    get bodyID(): number;
    get position(): Vector3;
    get normal(): Vector3;
    get immersionDepth(): number;
    get velocity(): Vector3;
    get hasVelocity(): boolean;
    get density(): number;
    IsValid(): boolean;
    static new(): WaterSurfaceSample;
}
export type WaterSurfaceSample = WaterSurfaceSampleInstance;
export declare function WaterSurfaceSample(): WaterSurfaceSample;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WaterViewStateInstance {
    private constructor();
    IsSupported(): boolean;
    GetStatus(): number;
    IsValid(): boolean;
    IsUnderwater(): boolean;
    IsWaterlineActive(): boolean;
    GetImmersionDepth(): number;
    GetQueryPosition(): Vector3;
    GetQueryTime(): number;
    GetLatencyFrames(): number;
    GetLatencyMSec(): number;
    GetLastError(): string;
}
export type WaterViewState = WaterViewStateInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class XMLElementInstance {
    private constructor();
    get EMPTY(): XMLElement;
    get null(): boolean;
    get name(): string;
    get parent(): XMLElement;
    get value(): string;
    set value(value: string);
    get numAttributes(): number;
    get file(): XMLFile;
    AppendChild(element: XMLElement, asCopy: boolean): boolean;
    CreateChild(name: string): XMLElement;
    GetOrCreateChild(name: string): XMLElement;
    RemoveChild(element: XMLElement): boolean;
    RemoveChildren(...options: [name?: string]): boolean;
    RemoveAttribute(...options: [name?: string]): boolean;
    Remove(): boolean;
    SetValue(value: string): boolean;
    SetAttribute(name: string, value: string): boolean;
    SetBool(name: string, value: boolean): boolean;
    SetBoundingBox(value: BoundingBox): boolean;
    SetColor(name: string, value: Color): boolean;
    SetFloat(name: string, value: number): boolean;
    SetDouble(name: string, value: number): boolean;
    SetUInt(name: string, value: number): boolean;
    SetInt(name: string, value: number): boolean;
    SetUInt64(name: string, value: number): boolean;
    SetInt64(name: string, value: number): boolean;
    SetIntRect(name: string, value: IntRect): boolean;
    SetIntVector2(name: string, value: IntVector2): boolean;
    SetIntVector3(name: string, value: IntVector3): boolean;
    SetRect(name: string, value: Rect): boolean;
    SetQuaternion(name: string, value: Quaternion): boolean;
    SetString(name: string, value: string): boolean;
    SetResourceRef(value: ResourceRef): boolean;
    SetResourceRefList(value: ResourceRefList): boolean;
    SetVector2(name: string, value: Vector2): boolean;
    SetVector3(name: string, value: Vector3): boolean;
    SetVector4(name: string, value: Vector4): boolean;
    SetMatrix3(name: string, value: Matrix3): boolean;
    SetMatrix3x4(name: string, value: Matrix3x4): boolean;
    SetMatrix4(name: string, value: Matrix4): boolean;
    IsNull(): boolean;
    NotNull(): boolean;
    GetName(): string;
    HasChild(name: string): boolean;
    GetChild(...options: [name?: string]): XMLElement;
    GetNext(...options: [name?: string]): XMLElement;
    GetParent(): XMLElement;
    GetNumAttributes(): number;
    HasAttribute(name: string): boolean;
    GetValue(): string;
    GetAttribute(...options: [name?: string]): string;
    GetAttributeLower(name: string): string;
    GetAttributeUpper(name: string): string;
    GetAttributeNames(): ReadonlyArray<string>;
    GetBool(name: string): boolean;
    GetBoundingBox(): BoundingBox;
    GetColor(name: string): Color;
    GetFloat(name: string): number;
    GetDouble(name: string): number;
    GetUInt(name: string): number;
    GetInt(name: string): number;
    GetUInt64(name: string): number;
    GetInt64(name: string): number;
    GetIntRect(name: string): IntRect;
    GetIntVector2(name: string): IntVector2;
    GetIntVector3(name: string): IntVector3;
    GetRect(name: string): Rect;
    GetQuaternion(name: string): Quaternion;
    GetVariant(): Variant;
    GetVariantValue(typeValue: number): Variant;
    GetResourceRef(): ResourceRef;
    GetResourceRefList(): ResourceRefList;
    GetVariantMap(): VariantMap;
    GetVector2(name: string): Vector2;
    GetVector3(name: string): Vector3;
    GetVector4(name: string): Vector4;
    GetVector(name: string): Vector4;
    GetMatrix3(name: string): Matrix3;
    GetMatrix3x4(name: string): Matrix3x4;
    GetMatrix4(name: string): Matrix4;
    GetFile(): XMLFile;
    RemoveChildByName(name: string): boolean;
    SetVariant(value: Variant): boolean;
    SetVariantValue(value: Variant): boolean;
    SetVectorVariant(name: string, value: Variant): boolean;
    SetAttributeByName(value: string): boolean;
}
export type XMLElement = XMLElementInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ToonShadingParamsInstance {
    private constructor();
    get shadowHSV(): Vector3;
    get skinShadowTint(): Color;
    get mainLightMaxContribution(): Color;
    get mainLightMultiplier(): Color;
    get rimTint(): Color;
    get rimIntensity(): number;
    get depthEffectsSimpleOffset(): number;
    get rimDepthThreshold(): number;
    get rimDepthFadeRange(): number;
    get faceDepthEffectsSimpleOffsetMultiplier(): number;
    get depthShadowInfluence(): number;
    get depthShadowThreshold(): number;
    get depthShadowFadeRange(): number;
    static new(): ToonShadingParams;
}
export type ToonShadingParams = ToonShadingParamsInstance;
export declare function ToonShadingParams(): ToonShadingParams;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PackageFileInstance {
    private constructor();
    get name(): string;
    get numFiles(): number;
    get totalSize(): number;
    get totalDataSize(): number;
    get checksum(): number;
    get compressed(): boolean;
    Open(fileName: string, ...options: [mode?: number, startOffset?: number]): boolean;
    Exists(fileName: string): boolean;
    GetName(): string;
    GetNumFiles(): number;
    GetTotalSize(): number;
    GetTotalDataSize(): number;
    GetChecksum(): number;
    IsCompressed(): boolean;
    static new(...args: []): PackageFile;
    static new(...args: [fileName: string, mode?: number, startOffset?: number]): PackageFile;
    get nameHash(): StringHash;
    GetNameHash(): StringHash;
}
export type PackageFile = PackageFileInstance;
export declare function PackageFile(...args: []): PackageFile;
export declare function PackageFile(...args: [fileName: string, mode?: number, startOffset?: number]): PackageFile;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RenderTargetInfoInstance {
    private constructor();
    get name(): string;
    get tag(): string;
    get format(): number;
    get size(): Vector2;
    get sizeMode(): number;
    get multiSample(): number;
    get autoResolve(): boolean;
    get enabled(): boolean;
    get cubemap(): boolean;
    get filtered(): boolean;
    get sRGB(): boolean;
    get persistent(): boolean;
    get roundUpSize(): boolean;
    Load(element: XMLElement): void;
    static new(): RenderTargetInfo;
}
export type RenderTargetInfo = RenderTargetInfoInstance;
export declare function RenderTargetInfo(): RenderTargetInfo;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RenderPathCommandInstance {
    private constructor();
    get tag(): string;
    get type(): number;
    get role(): number;
    get temporalShadowContract(): number;
    get resolveDepth(): boolean;
    get sortMode(): number;
    get pass(): string;
    get metadata(): string;
    get vertexShaderName(): string;
    get pixelShaderName(): string;
    get vertexShaderDefines(): string;
    get pixelShaderDefines(): string;
    get clearFlags(): number;
    get clearColor(): Color;
    get clearDepth(): number;
    get clearStencil(): number;
    get blendMode(): number;
    get enabled(): boolean;
    get useFogColor(): boolean;
    get markToStencil(): boolean;
    get useLitBase(): boolean;
    get vertexLights(): boolean;
    get eventName(): string;
    Load(element: XMLElement): void;
    SetTextureName(unit: number, name: string): void;
    SetBuiltinTexture(unit: number, texture: number): void;
    SetInput(semantic: string, name: string, ...options: [typeValue?: number, optional?: boolean]): void;
    RemoveInput(semantic: string): void;
    SetConditionalShaderDefines(condition: string, vsDefines: string, psDefines: string): void;
    RemoveShaderParameter(name: string): void;
    SetNumOutputs(num: number): void;
    SetOutput(index: number, name: string, face: number): void;
    SetOutputName(index: number, name: string): void;
    SetOutputFace(index: number, face: number): void;
    SetDepthStencilName(name: string): void;
    GetTextureName(unit: number): string;
    GetBuiltinTexture(unit: number): number;
    GetShaderParameter(name: string): Variant;
    GetNumOutputs(): number;
    GetOutputName(index: number): string;
    GetOutputFace(index: number): number;
    GetDepthStencilName(): string;
    static new(): RenderPathCommand;
    SetShaderParameter(name: string, value: Variant): void;
}
export type RenderPathCommand = RenderPathCommandInstance;
export declare function RenderPathCommand(): RenderPathCommand;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RenderPathInstance {
    private constructor();
    Clone(): RenderPath;
    Load(file: XMLFile): boolean;
    Append(file: XMLFile): boolean;
    SetEnabled(tag: string, active: boolean): void;
    IsEnabled(tag: string): boolean;
    IsAdded(tag: string): boolean;
    ToggleEnabled(tag: string): void;
    SetRenderTarget(index: number, info: RenderTargetInfo): void;
    AddRenderTarget(info: RenderTargetInfo): void;
    RemoveRenderTarget(name: string): void;
    RemoveRenderTargets(tag: string): void;
    SetCommand(index: number, command: RenderPathCommand): void;
    AddCommand(command: RenderPathCommand): void;
    InsertCommand(index: number, command: RenderPathCommand): void;
    RemoveCommand(index: number): void;
    RemoveCommands(tag: string): void;
    GetNumRenderTargets(): number;
    GetNumCommands(): number;
    GetCommand(index: number): RenderPathCommand;
    GetShaderParameter(name: string): Variant;
    RemoveRenderTargetByIndex(index: number): void;
    SetShaderParameter(name: string, value: Variant): void;
}
export type RenderPath = RenderPathInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SerializerInstance {
    private constructor();
    Write(buffer: VectorBuffer): number;
    WriteInt(value: number): boolean;
    WriteInt64(value: number): boolean;
    WriteShort(value: number): boolean;
    WriteByte(value: number): boolean;
    WriteUInt(value: number): boolean;
    WriteUInt64(value: number): boolean;
    WriteUShort(value: number): boolean;
    WriteUByte(value: number): boolean;
    WriteBool(value: boolean): boolean;
    WriteFloat(value: number): boolean;
    WriteDouble(value: number): boolean;
    WriteIntRect(value: IntRect): boolean;
    WriteIntVector2(value: IntVector2): boolean;
    WriteIntVector3(value: IntVector3): boolean;
    WriteRect(value: Rect): boolean;
    WriteVector2(value: Vector2): boolean;
    WriteVector3(value: Vector3): boolean;
    WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean;
    WriteVector4(value: Vector4): boolean;
    WriteQuaternion(value: Quaternion): boolean;
    WritePackedQuaternion(value: Quaternion): boolean;
    WriteMatrix3(value: Matrix3): boolean;
    WriteMatrix3x4(value: Matrix3x4): boolean;
    WriteMatrix4(value: Matrix4): boolean;
    WriteColor(value: Color): boolean;
    WriteBoundingBox(value: BoundingBox): boolean;
    WriteString(value: string): boolean;
    WriteFileID(value: string): boolean;
    WriteBuffer(buffer: VectorBuffer): boolean;
    WriteResourceRef(value: ResourceRef): boolean;
    WriteResourceRefList(value: ResourceRefList): boolean;
    WriteVariantMap(value: VariantMap): boolean;
    WriteVLE(value: number): boolean;
    WriteNetID(value: number): boolean;
    WriteLine(value: string): boolean;
    WriteStringHash(value: string): boolean;
    WriteVariant(value: Variant): boolean;
    WriteVariantData(value: Variant): boolean;
    WriteVariantVector(value: ReadonlyArray<VariantInstance>): boolean;
}
export type Serializer = SerializerInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DeserializerInstance {
    private constructor();
    get name(): string;
    get checksum(): number;
    get position(): number;
    get size(): number;
    get eof(): boolean;
    Read(size: number): VectorBuffer;
    Seek(position: number): number;
    SeekRelative(delta: number): number;
    GetName(): string;
    GetChecksum(): number;
    GetPosition(): number;
    Tell(): number;
    GetSize(): number;
    IsEof(): boolean;
    ReadInt(): number;
    ReadInt64(): number;
    ReadShort(): number;
    ReadByte(): number;
    ReadUInt(): number;
    ReadUInt64(): number;
    ReadUShort(): number;
    ReadUByte(): number;
    ReadBool(): boolean;
    ReadFloat(): number;
    ReadDouble(): number;
    ReadIntRect(): IntRect;
    ReadIntVector2(): IntVector2;
    ReadIntVector3(): IntVector3;
    ReadRect(): Rect;
    ReadVector2(): Vector2;
    ReadVector3(): Vector3;
    ReadPackedVector3(maxAbsCoord: number): Vector3;
    ReadVector4(): Vector4;
    ReadQuaternion(): Quaternion;
    ReadPackedQuaternion(): Quaternion;
    ReadMatrix3(): Matrix3;
    ReadMatrix3x4(): Matrix3x4;
    ReadMatrix4(): Matrix4;
    ReadColor(): Color;
    ReadBoundingBox(): BoundingBox;
    ReadString(): string;
    ReadFileID(): string;
    ReadBuffer(): VectorBuffer;
    ReadResourceRef(): ResourceRef;
    ReadResourceRefList(): ResourceRefList;
    ReadVariant(): Variant;
    ReadVariantMap(): VariantMap;
    ReadVLE(): number;
    ReadNetID(): number;
    ReadLine(): string;
    ReadStringHash(): StringHash;
    ReadVariantByType(typeValue: number): Variant;
    ReadVariantVector(): ReadonlyArray<VariantInstance>;
}
export type Deserializer = DeserializerInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SvgElementInstance {
    private constructor();
    get valid(): boolean;
    get id(): string;
    get tagName(): string;
    get localName(): string;
    get parentElement(): SvgElement;
    get transformOrigin(): Vector2;
    set transformOrigin(value: Vector2);
    get translate(): Vector2;
    set translate(value: Vector2);
    get rotate(): number;
    set rotate(value: number);
    get scale(): Vector2;
    set scale(value: Vector2);
    get fill(): string;
    set fill(value: string);
    get stroke(): string;
    set stroke(value: string);
    get color(): Color;
    set color(value: Color);
    get stopColor(): string;
    set stopColor(value: string);
    get stopOpacity(): number;
    set stopOpacity(value: number);
    get opacity(): number;
    set opacity(value: number);
    get display(): string;
    set display(value: string);
    get visibility(): string;
    set visibility(value: string);
    get fillOpacity(): number;
    set fillOpacity(value: number);
    get strokeOpacity(): number;
    set strokeOpacity(value: number);
    get strokeMiterlimit(): number;
    set strokeMiterlimit(value: number);
    get clipPath(): string;
    set clipPath(value: string);
    get strokeWidth(): number;
    set strokeWidth(value: number);
    get strokeDashoffset(): number;
    set strokeDashoffset(value: number);
    get strokeDasharray(): ReadonlyArray<number>;
    set strokeDasharray(value: ReadonlyArray<number>);
    get cubicPathPoints(): ReadonlyArray<Vector2>;
    set cubicPathPoints(value: ReadonlyArray<Vector2>);
    IsValid(): boolean;
    GetId(): string;
    GetTagName(): string;
    GetLocalName(): string;
    GetParentElement(): SvgElement;
    GetElementById(id: string): SvgElement;
    SetTransformOrigin(x: number, y: number): boolean;
    GetTransformOrigin(): Vector2;
    SetTranslate(x: number, y: number): boolean;
    GetTranslate(): Vector2;
    SetRotate(degrees: number): boolean;
    GetRotate(): number;
    SetScale(x: number, y: number): boolean;
    GetScale(): Vector2;
    SetTransformOverride(a: number, b: number, c: number, d: number, e: number, f: number): boolean;
    ClearTransformOverride(): boolean;
    SetFill(color: Color): boolean;
    GetFill(): string;
    SetStroke(color: Color): boolean;
    GetStroke(): string;
    SetColor(color: Color): boolean;
    GetColor(): Color;
    SetStopColor(color: Color): boolean;
    GetStopColor(): string;
    SetStopOpacity(value: number): boolean;
    GetStopOpacity(): number;
    ClearFillOverride(): boolean;
    SetOpacity(opacity: number): boolean;
    GetOpacity(): number;
    SetDisplay(display: string): boolean;
    GetDisplay(): string;
    GetVisibility(): string;
    SetVisibility(visibility: string): boolean;
    SetFillOpacity(value: number): boolean;
    GetFillOpacity(): number;
    SetStrokeOpacity(value: number): boolean;
    GetStrokeOpacity(): number;
    SetStrokeMiterlimit(value: number): boolean;
    GetStrokeMiterlimit(): number;
    SetClipPath(value: string): boolean;
    GetClipPath(): string;
    SetStrokeWidth(value: string): boolean;
    GetStrokeWidth(): number;
    SetStrokeDashoffset(value: string): boolean;
    GetStrokeDashoffset(): number;
    SetStrokeDasharray(value: string): boolean;
    GetStrokeDasharray(): ReadonlyArray<number>;
    SetLine(x1: number, y1: number, x2: number, y2: number): boolean;
    GetCubicPathPoints(): ReadonlyArray<Vector2>;
    SetCubicPathPoints(points: ReadonlyArray<Vector2>): boolean;
    BindKeyframes(property: string, values: string, keyTimes: string, duration: number, loop: boolean, ...options: [transformType?: string]): boolean;
    SetScaleByVector2(scale: Vector2): boolean;
    get colorInterpolation(): 'sRGB' | 'linearRGB' | 'auto' | '';
    get pointerEvents(): 'none' | 'auto' | 'visiblePainted' | 'visibleFill' | 'visibleStroke' | 'visible' | 'painted' | 'fill' | 'stroke' | 'all' | '';
    get strokeLinecap(): 'butt' | 'round' | 'square' | '';
    get strokeLinejoin(): 'miter' | 'round' | 'bevel' | '';
    get fillRule(): 'nonzero' | 'evenodd' | '';
    get clipRule(): 'nonzero' | 'evenodd' | '';
    get paintOrder(): 'normal' | 'fill' | 'stroke' | 'markers' | 'fill stroke' | 'fill markers' | 'stroke fill' | 'stroke markers' | 'markers fill' | 'markers stroke' | 'fill stroke markers' | 'fill markers stroke' | 'stroke fill markers' | 'stroke markers fill' | 'markers fill stroke' | 'markers stroke fill' | '';
    get overflow(): 'visible' | 'hidden' | 'scroll' | 'auto' | '';
    SetTransformOriginVector(origin: Vector2): boolean;
    SetTranslateVector(translate: Vector2): boolean;
    SetFillText(value: string): boolean;
    SetStrokeText(value: string): boolean;
    SetColorText(value: string): boolean;
    SetStopColorText(value: string): boolean;
    SetColorInterpolation(value: 'sRGB' | 'linearRGB' | 'auto'): boolean;
    GetColorInterpolation(): 'sRGB' | 'linearRGB' | '';
    SetPointerEvents(value: 'none' | 'auto' | 'visiblePainted' | 'visibleFill' | 'visibleStroke' | 'visible' | 'painted' | 'fill' | 'stroke' | 'all'): boolean;
    GetPointerEvents(): 'none' | 'auto' | 'visiblePainted' | 'visibleFill' | 'visibleStroke' | 'visible' | 'painted' | 'fill' | 'stroke' | 'all' | '';
    SetStrokeLinecap(value: 'butt' | 'round' | 'square'): boolean;
    GetStrokeLinecap(): 'butt' | 'round' | 'square' | '';
    SetStrokeLinejoin(value: 'miter' | 'round' | 'bevel'): boolean;
    GetStrokeLinejoin(): 'miter' | 'round' | 'bevel' | '';
    SetFillRule(value: 'nonzero' | 'evenodd'): boolean;
    GetFillRule(): 'nonzero' | 'evenodd' | '';
    SetClipRule(value: 'nonzero' | 'evenodd'): boolean;
    GetClipRule(): 'nonzero' | 'evenodd' | '';
    SetPaintOrder(value: 'normal' | 'fill' | 'stroke' | 'markers' | 'fill stroke' | 'fill markers' | 'stroke fill' | 'stroke markers' | 'markers fill' | 'markers stroke' | 'fill stroke markers' | 'fill markers stroke' | 'stroke fill markers' | 'stroke markers fill' | 'markers fill stroke' | 'markers stroke fill'): boolean;
    GetPaintOrder(): 'fill stroke' | 'stroke fill' | '';
    SetStrokeDasharrayByValues(values: ReadonlyArray<number>): boolean;
    SetOverflow(value: 'visible' | 'hidden' | 'scroll' | 'auto'): boolean;
    GetOverflow(): 'visible' | 'hidden' | '';
    ClearStyleOverride(property: 'fill' | 'stroke' | 'color' | 'opacity' | 'fill-opacity' | 'stroke-opacity' | 'stroke-width' | 'stroke-miterlimit' | 'stroke-dasharray' | 'stroke-dashoffset' | 'paint-order' | 'stroke-linecap' | 'stroke-linejoin' | 'fill-rule' | 'clip-rule' | 'visibility' | 'display' | 'clip-path' | 'pointer-events' | 'stop-color' | 'stop-opacity' | 'overflow' | 'color-interpolation'): boolean;
    SetStrokeWidthNumber(value: number): boolean;
    SetStrokeDashoffsetNumber(value: number): boolean;
}
export type SvgElement = SvgElementInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SvgInstanceInstance {
    private constructor();
    get currentTime(): number;
    set currentTime(value: number);
    get playbackRate(): number;
    set playbackRate(value: number);
    get animationsPaused(): boolean;
    get loaded(): boolean;
    get error(): string;
    get width(): number;
    get height(): number;
    Load(path: string): boolean;
    Unload(): void;
    Update(dt: number): void;
    SetCurrentTime(seconds: number): boolean;
    UnpauseAnimations(): void;
    PauseAnimations(): void;
    SetPlaybackRate(speed: number): boolean;
    GetPlaybackRate(): number;
    GetCurrentTime(): number;
    AnimationsPaused(): boolean;
    IsLoaded(): boolean;
    GetError(): string;
    GetWidth(): number;
    GetHeight(): number;
    GetElementById(id: string): SvgElement;
    ElementFromPoint(x: number, y: number, ...options: [tolerance?: number]): SvgElement;
    ElementsFromPoint(x: number, y: number, ...options: [tolerance?: number]): ReadonlyArray<SvgElement>;
}
export type SvgInstance = SvgInstanceInstance;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BoneInstance {
    private constructor();
    get name(): string;
    get parentIndex(): number;
    get initialPosition(): Vector3;
    get initialRotation(): Quaternion;
    get initialScale(): Vector3;
    get offsetMatrix(): Matrix3x4;
    get animated(): boolean;
    get collisionMask(): number;
    get radius(): number;
    get boundingBox(): BoundingBox;
    GetFinalWorldTransform(): Matrix3x4;
    static new(): Bone;
    get nameHash(): StringHash;
}
export type Bone = BoneInstance;
export declare function Bone(): Bone;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SkeletonInstance {
    private constructor();
    get numBones(): number;
    get rootBone(): Bone;
    GetNumBones(): number;
    GetRootBone(): Bone;
    GetBone(name: string): Bone;
    GetBoneIndex(boneName: string): number;
    GetBoneParent(bone: Bone): Bone;
    static new(): Skeleton;
    GetBoneByIndex(index: number): Bone;
    GetBoneIndexByBone(bone: Bone): number;
    FromBones(bones: ReadonlyArray<BoneDefinition>): Skeleton;
}
export type Skeleton = SkeletonInstance;
export declare function Skeleton(): Skeleton;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SplineInstance {
    private constructor();
    get interpolationMode(): number;
    GetPoint(f: number): Variant;
    GetKnot(index: number): Variant;
    RemoveKnot(): void;
    Clear(): void;
    static new(...args: [mode: number]): Spline;
    static new(...args: [rhs: Spline]): Spline;
    static new(...args: []): Spline;
    SetKnot(knot: Variant, param1: number): void;
    AddKnot(knot: Variant): void;
    AddKnotByIndex(knot: Variant, index: number): void;
    RemoveKnotByIndex(index: number): void;
}
export type Spline = SplineInstance;
export declare function Spline(...args: [mode: number]): Spline;
export declare function Spline(...args: [rhs: Spline]): Spline;
export declare function Spline(...args: []): Spline;
export declare function SetGlobalVar(key: string, value: Variant): void;
export declare function GetGlobalVar(key: string): Variant;
export declare function GetGlobalVars(): VariantMap;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioLevel {
    private constructor();
    static constant(value: number): AudioLevel;
    static samples(value: AudioBuffer): AudioLevel;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class GrainOptions {
    setFrom(value: number): this;
    setTo(value: number): this;
    setFall(value: number): this;
    setMinLength(value: number): this;
    setMaxLength(value: number): this;
    setMinGain(value: number): this;
    setMaxGain(value: number): this;
    setGainCurve(value: number): this;
    setGainDecay(value: number): this;
    setDecay(value: number): this;
    setWrap(value: boolean): this;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FilterOptions {
    setInterval(value: number): this;
    setPasses(value: number): this;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PoleOptions {
    setInterval(value: number): this;
    setInitial(value: number): this;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function OpenPackageFile(container: PackageFile, fileName: string): File;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function EmptyFile(): File;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function ResourceRefForType(type: string): ResourceRef;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function ResourceRefListForType(type: string): ResourceRefList;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function NamedResourceRef(type: string, name: string): ResourceRef;
export declare function NamedResourceRefByHash(type: StringHash, name: string): ResourceRef;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function CopyResourceRef(other: ResourceRef): ResourceRef;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BoneDefinition {
    constructor(name: string);
    parent(name: string): this;
    position(value: Vector3): this;
    rotation(value: Quaternion): this;
    scale(value: Vector3): this;
}
export {};
