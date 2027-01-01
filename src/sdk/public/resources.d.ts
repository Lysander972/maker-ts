import * as ApiMath from './math.js';
import { Option } from 'static-oop-for-aot';
import { type BoundingBox, type Color, type IntRect, type IntVector2, type IntVector3, type Matrix3, type Matrix3x4, type Matrix4, type Quaternion, type RandomGenerator, type Rect, StringHash, type Vector2, type Vector3, type Vector4 } from './math.js';
/**
 * 读写文件并管理当前字节位置。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FileInstance {
    private constructor();
    /** The File mode. */
    get mode(): number;
    /** 是否已打开。 */
    get open(): boolean;
    /** 是否来自资源包。 */
    get packaged(): boolean;
    /** 对象名称。 */
    get name(): string;
    /** 设置对象名称。 */
    set name(value: string);
    /** The File checksum. */
    get checksum(): number;
    /** 文件读写指针相对文件开头的字节偏移量。 */
    get position(): number;
    /** 尺寸或大小。 */
    get size(): number;
    /** 是否已到达数据末尾。 */
    get eof(): boolean;
    /** 按指定模式打开文件或数据源。 */
    Open(fileName: string, ...options: [mode?: number]): boolean;
    /** 关闭当前打开的资源。 */
    Close(): void;
    /**
     * 关闭文件句柄并释放 Lua 端引用 (相当于 Close() + 清空 userdata 一步到位)。
     * Dispose 后此 File 对象在 Lua 端不可再访问。
     */
    Dispose(): void;
    /** 将缓冲区中待写入的数据送至目标。 */
    Flush(): void;
    /** 更改当前对象的名称。 */
    SetName(name: string): void;
    /** Return File mode. */
    GetMode(): number;
    /** 判断文件或连接是否已经打开。 */
    IsOpen(): boolean;
    /** 判断是否来自资源包。 */
    IsPackaged(): boolean;
    /** 从当前位置读取指定字节数的数据。 */
    Read(size: number): VectorBuffer;
    /** 把读写或播放位置移动到指定位置。 */
    Seek(position: number): number;
    /** 相对当前字节位置移动读写指针。 */
    SeekRelative(delta: number): number;
    /** 返回当前对象的名称。 */
    GetName(): string;
    /** Return File checksum. */
    GetChecksum(): number;
    /** 返回文件读写指针的字节偏移量。 */
    GetPosition(): number;
    /** 返回当前的字节偏移量。 */
    Tell(): number;
    /** 返回文件长度，单位为字节。 */
    GetSize(): number;
    /** Check whether File is eof. */
    IsEof(): boolean;
    /** Read int from File. */
    ReadInt(): number;
    /** Read int64 from File. */
    ReadInt64(): number;
    /** Read short from File. */
    ReadShort(): number;
    /** Read byte from File. */
    ReadByte(): number;
    /** Read U int from File. */
    ReadUInt(): number;
    /** Read U int64 from File. */
    ReadUInt64(): number;
    /** Read U short from File. */
    ReadUShort(): number;
    /** Read U byte from File. */
    ReadUByte(): number;
    /** Read bool from File. */
    ReadBool(): boolean;
    /** Read float from File. */
    ReadFloat(): number;
    /** Read double from File. */
    ReadDouble(): number;
    /** Read integer rect from File. */
    ReadIntRect(): IntRect;
    /** Read integer vector2 from File. */
    ReadIntVector2(): IntVector2;
    /** Read integer vector3 from File. */
    ReadIntVector3(): IntVector3;
    /** Read rect from File. */
    ReadRect(): Rect;
    /** Read vector2 from File. */
    ReadVector2(): Vector2;
    /** Read vector3 from File. */
    ReadVector3(): Vector3;
    /** Read packed vector3 from File. */
    ReadPackedVector3(maxAbsCoord: number): Vector3;
    /** Read vector4 from File. */
    ReadVector4(): Vector4;
    /** Read quaternion from File. */
    ReadQuaternion(): Quaternion;
    /** Read packed quaternion from File. */
    ReadPackedQuaternion(): Quaternion;
    /** Read matrix3 from File. */
    ReadMatrix3(): Matrix3;
    /** Read matrix3x4 from File. */
    ReadMatrix3x4(): Matrix3x4;
    /** Read matrix4 from File. */
    ReadMatrix4(): Matrix4;
    /** Read color from File. */
    ReadColor(): Color;
    /** Read bounding box from File. */
    ReadBoundingBox(): BoundingBox;
    /** Read string from File. */
    ReadString(): string;
    /** Read file ID from File. */
    ReadFileID(): string;
    /** Read buffer from File. */
    ReadBuffer(): VectorBuffer;
    /** Read VLE from File. */
    ReadVLE(): number;
    /** Read net ID from File. */
    ReadNetID(): number;
    /** Read line from File. */
    ReadLine(): string;
    /** 将给定缓冲区的内容写入输出流。 */
    Write(buffer: VectorBuffer): number;
    /** Write int to File. */
    WriteInt(value: number): boolean;
    /** Write int64 to File. */
    WriteInt64(value: number): boolean;
    /** Write short to File. */
    WriteShort(value: number): boolean;
    /** Write byte to File. */
    WriteByte(value: number): boolean;
    /** Write U int to File. */
    WriteUInt(value: number): boolean;
    /** Write U int64 to File. */
    WriteUInt64(value: number): boolean;
    /**
     * Write U short to File.
     * @param value - unsigned short
     */
    WriteUShort(value: number): boolean;
    /**
     * Write U byte to File.
     * @param value - unsigned char
     */
    WriteUByte(value: number): boolean;
    /** Write bool to File. */
    WriteBool(value: boolean): boolean;
    /** Write float to File. */
    WriteFloat(value: number): boolean;
    /** Write double to File. */
    WriteDouble(value: number): boolean;
    /** Write integer rect to File. */
    WriteIntRect(value: IntRect): boolean;
    /** Write integer vector2 to File. */
    WriteIntVector2(value: IntVector2): boolean;
    /** Write integer vector3 to File. */
    WriteIntVector3(value: IntVector3): boolean;
    /** Write rect to File. */
    WriteRect(value: Rect): boolean;
    /** Write vector2 to File. */
    WriteVector2(value: Vector2): boolean;
    /** Write vector3 to File. */
    WriteVector3(value: Vector3): boolean;
    /** Write packed vector3 to File. */
    WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean;
    /** Write vector4 to File. */
    WriteVector4(value: Vector4): boolean;
    /** Write quaternion to File. */
    WriteQuaternion(value: Quaternion): boolean;
    /** Write packed quaternion to File. */
    WritePackedQuaternion(value: Quaternion): boolean;
    /** Write matrix3 to File. */
    WriteMatrix3(value: Matrix3): boolean;
    /** Write matrix3x4 to File. */
    WriteMatrix3x4(value: Matrix3x4): boolean;
    /** Write matrix4 to File. */
    WriteMatrix4(value: Matrix4): boolean;
    /** Write color to File. */
    WriteColor(value: Color): boolean;
    /** Write bounding box to File. */
    WriteBoundingBox(value: BoundingBox): boolean;
    /** Write string to File. */
    WriteString(value: string): boolean;
    /** Write file ID to File. */
    WriteFileID(value: string): boolean;
    /** Write buffer to File. */
    WriteBuffer(buffer: VectorBuffer): boolean;
    /** Write VLE to File. */
    WriteVLE(value: number): boolean;
    /** Write net ID to File. */
    WriteNetID(value: number): boolean;
    /** Write line to File. */
    WriteLine(value: string): boolean;
    /** Read resource ref from File. */
    ReadResourceRef(): ResourceRef;
    /** Read resource ref list from File. */
    ReadResourceRefList(): ResourceRefList;
    /** Read variant map from File. */
    ReadVariantMap(): VariantMap;
    /** Write resource ref to File. */
    WriteResourceRef(value: ResourceRef): boolean;
    /** Write resource ref list to File. */
    WriteResourceRefList(value: ResourceRefList): boolean;
    /** Write variant map to File. */
    WriteVariantMap(value: VariantMap): boolean;
    /** 用 packageValue、fileName 创建 File。 */
    static new(packageValue: PackageFile, fileName: string): File;
    /** 创建使用默认参数的 File。 */
    static new(): File;
    /** Read variant from File. */
    ReadVariant(): Variant;
    /** Open File by package file. */
    OpenByPackageFile(packageValue: PackageFile, fileName: string): boolean;
    /** Read string hash from File. */
    ReadStringHash(): StringHash;
    /** Read variant by type from File. */
    ReadVariantByType(typeValue: number): Variant;
    /** Write string hash to File. */
    WriteStringHash(value: string): boolean;
    /** Write variant to File. */
    WriteVariant(value: Variant): boolean;
    /** Write variant data to File. */
    WriteVariantData(value: Variant): boolean;
    /** Read variant vector from File. */
    ReadVariantVector(): ReadonlyArray<VariantInstance>;
    /** Write variant vector to File. */
    WriteVariantVector(value: ReadonlyArray<VariantInstance>): boolean;
    /** 按指定模式打开文件或数据源。 */
    static open(fileName: string, ...options: [mode?: number]): File;
}
/** 读写文件并管理当前字节位置。 */
export type File = FileInstance;
/** 用 fileName、mode 创建 File。 */
export declare function File(fileName: string, ...options: [mode?: number]): File;
/**
 * Resource metadata returned by GetResInfo
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export interface ResInfo {
    /** The ResInfo uuid. */
    readonly uuid: string;
    /** The ResInfo fs path. */
    readonly fsPath: string;
    /** 尺寸或大小。 */
    readonly size: number;
    /** The ResInfo source. */
    readonly source: string;
    /** The ResInfo ext. */
    readonly ext: string;
    /** The ResInfo alias. */
    readonly alias: Option<string>;
}
/**
 * 按资源类型和名称加载、缓存和释放资源。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ResourceCacheInstance {
    private constructor();
    /** The ResourceCache total memory use. */
    get totalMemoryUse(): number;
    /** 是否自动重新加载已修改资源。 */
    get autoReloadResources(): boolean;
    /** Enable or disable auto reload resources for ResourceCache. */
    set autoReloadResources(value: boolean);
    /** 是否返回加载失败的资源。 */
    get returnFailedResources(): boolean;
    /** Enable or disable return failed resources for ResourceCache. */
    set returnFailedResources(value: boolean);
    /** 是否优先在资源包中查找。 */
    get searchPackagesFirst(): boolean;
    /** Enable or disable search packages first for ResourceCache. */
    set searchPackagesFirst(value: boolean);
    /** The ResourceCache number of background load resources. */
    get numBackgroundLoadResources(): number;
    /** The ResourceCache resource dirs. */
    get resourceDirs(): ReadonlyArray<string>;
    /** The ResourceCache finish background resources milliseconds. */
    get finishBackgroundResourcesMs(): number;
    /** Set the ResourceCache finish background resources milliseconds. */
    set finishBackgroundResourcesMs(value: number);
    /** 按资源类型和名称从缓存取用资源，返回类型由 type 决定。 */
    GetResource<T extends keyof ResourceTypes>(type: T, name: string, ...options: [sendEventOnFailure?: boolean]): ResourceTypes[T];
    /**
     * Get resource metadata
     * @param uri - Resource URI
     * @returns info Resource info table, or Option.None() if not found
     */
    GetResInfo(uri: string): Option<ResInfo>;
    /**
     * 异步加载资源，加载失败时回调收到空 Option。
     * @param typeName - Resource type name (e.g. "JSONFile", "XMLFile", "BinaryFile")
     * @param uri - Resource URI (uuid://, alias://, fs_path)
     * @param callback - Completion callback
     */
    GetResourceAsync(typeName: string, uri: string, callback: (this: void, resource: Option<Resource>) => void): void;
    /** Return ResourceCache res refs for uris. */
    GetResRefsForUris(uris: ReadonlyArray<string>, ...options: [includeSelf?: boolean]): ReadonlyArray<string>;
    /**
     * Download a single resource
     * @param uri - Resource URI (uuid://, alias://, fs_path)
     * @param options - onComplete — Completion callback
     */
    DownloadResource(uri: string, ...options: [onComplete?: (this: void, success: boolean, errorMessage: string) => void]): void;
    /**
     * Download multiple resources
     * @param uris - Array of resource URIs
     * @param options - onComplete — Completion callback；onProgress — Progress callback
     * @returns groupId Download group ID
     */
    DownloadResources(uris: ReadonlyArray<string>, ...options: [
        onComplete?: (this: void, success: boolean, failedCount: number) => void,
        onProgress?: (this: void, completed: number, total: number, downloadedBytes: number, totalBytes: number) => void
    ]): number;
    /**
     * Start observing background download activity.
     * Monitors activeCount changes and accumulates downloaded bytes.
     * With onComplete: auto-ends when activeCount reaches 0.
     * Without onComplete: persists until StopObservingDownloads is called.
     * @param onProgress - Progress callback
     * @param options - onComplete — Called when activeCount reaches 0 (enables auto-end)
     * @returns observerId Use with StopObservingDownloads to cancel
     */
    ObserveDownloads(onProgress: (this: void, completedCount: number, totalCount: number, completedBytes: number) => void, ...options: [onComplete?: (this: void, completedBytes: number) => void]): number;
    /** Add ResourceCache resource dir. */
    AddResourceDir(pathName: string, ...options: [append?: boolean]): boolean;
    /** Release ResourceCache all resources. */
    ReleaseAllResources(...options: [force?: boolean]): void;
    /** Reload ResourceCache resource. */
    ReloadResource(resource: Resource): boolean;
    /** Reload ResourceCache resource with dependencies. */
    ReloadResourceWithDependencies(fileName: string): void;
    /** Set ResourceCache memory budget. */
    SetMemoryBudget(typeValue: string, budget: number): void;
    /** Set ResourceCache auto reload resources. */
    SetAutoReloadResources(enable: boolean): void;
    /** Set ResourceCache return failed resources. */
    SetReturnFailedResources(enable: boolean): void;
    /** Set ResourceCache search packages first. */
    SetSearchPackagesFirst(value: boolean): void;
    /** Set ResourceCache finish background resources milliseconds. */
    SetFinishBackgroundResourcesMs(ms: number): void;
    /** Return ResourceCache file. */
    GetFile(name: string): File;
    /** Return ResourceCache resource async ex. */
    GetResourceAsyncEx(typeValue: string, name: string, ...options: [sendEventOnFailure?: boolean]): Resource;
    /** Return ResourceCache existing resource. */
    GetExistingResource(typeValue: string, name: string): Resource;
    /** 在后台请求加载指定类型和名称的资源。 */
    BackgroundLoadResource(typeValue: string, name: string, ...options: [sendEventOnFailure?: boolean]): boolean;
    /** Return ResourceCache number of background load resources. */
    GetNumBackgroundLoadResources(): number;
    /** Return ResourceCache resource dirs. */
    GetResourceDirs(): ReadonlyArray<string>;
    /** 检查给定名称的条目是否存在。 */
    Exists(name: string): boolean;
    /** Return ResourceCache total memory use. */
    GetTotalMemoryUse(): number;
    /** Return ResourceCache resource file name. */
    GetResourceFileName(name: string): string;
    /** Return ResourceCache auto reload resources. */
    GetAutoReloadResources(): boolean;
    /** Return ResourceCache return failed resources. */
    GetReturnFailedResources(): boolean;
    /** Return ResourceCache search packages first. */
    GetSearchPackagesFirst(): boolean;
    /** Return ResourceCache finish background resources milliseconds. */
    GetFinishBackgroundResourcesMs(): number;
    /** Return ResourceCache preferred resource dir. */
    GetPreferredResourceDir(path: string): string;
    /** Sanitate resource name on ResourceCache using name. */
    SanitateResourceName(name: string): string;
    /** Sanitate resource dir name on ResourceCache using name. */
    SanitateResourceDirName(name: string): string;
    /** Release ResourceCache resource. */
    ReleaseResource(typeValue: string, name: string, ...options: [force?: boolean]): void;
    /**
     * Get recursive refs for a resource URI or array of URIs (merged, deduplicated)
     * @param uri - Resource URI (uuid://, alias://, fs_path)
     * @param options - includeSelf — Include the input URI(s) themselves (default false)
     * @returns refs Array of uuid:// refs
     */
    GetResRefs(uri: string, ...options: [includeSelf?: boolean]): ReadonlyArray<string>;
    /**
     * Get fs_path (virtual path) for a resource URI
     * @param uri - Resource URI
     * @returns fsPath
     */
    GetResVirtualPath(uri: string): string;
    /**
     * Get raw UUID for a resource
     * @param uri - Resource URI (fs_path, alias://, uuid://)
     * @returns uuid Raw UUID string (e.g. "B_J0gVyL...")
     */
    GetResUuid(uri: string): string;
    /**
     * Get uuid:// path for a resource
     * @param uri - Resource URI (fs_path, alias://, uuid://)
     * @returns uuidPath Full UUID path (e.g. "uuid://B_J0gVyL...")
     */
    GetResUuidPath(uri: string): string;
    /**
     * Cancel a resource download
     * @param uri - Resource URI
     * @returns cancelled
     */
    CancelDownload(uri: string): boolean;
    /**
     * Cancel a download group (returned by DownloadResources)
     * @param groupId - Group ID from DownloadResources
     */
    CancelDownloadGroup(groupId: number): void;
    /**
     * Get download state of a resource
     * @param uri - Resource URI
     * @returns state
     */
    GetDownloadState(uri: string): number;
    /**
     * Stop observing downloads early (before activeCount reaches 0).
     * @param observerId - ID returned by ObserveDownloads
     */
    StopObservingDownloads(observerId: number): void;
    /** Return ResourceCache memory budget. */
    GetMemoryBudget(typeValue: string): number;
    /** Return ResourceCache memory use. */
    GetMemoryUse(typeValue: string): number;
    /** Set ResourceCache memory budget by hash. */
    SetMemoryBudgetByHash(typeValue: ApiMath.StringHash, budget: number): void;
}
/** 按资源类型和名称加载、缓存和释放资源。 */
export type ResourceCache = ResourceCacheInstance;
/** 全局资源缓存，按资源类型和名称加载或取回资源。 */
export declare const cache: ResourceCache;
/**
 * 可由资源缓存按名称查找的引擎资源。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ResourceInstance {
    private constructor();
    /** 对象名称。 */
    get name(): string;
    /** The Resource memory use. */
    get memoryUse(): number;
    /** 从指定数据源加载对象内容。 */
    Load(fileName: string): boolean;
    /** 保存Resource 的数据。 */
    Save(fileName: string): boolean;
    /** 返回当前对象的名称。 */
    GetName(): string;
    /** Return Resource memory use. */
    GetMemoryUse(): number;
    /** Load Resource by deserializer. */
    LoadByDeserializer(source: Deserializer): boolean;
    /** Save Resource by serializer. */
    SaveBySerializer(dest: Serializer): boolean;
    /** 名称的哈希值。 */
    get nameHash(): StringHash;
    /** Return Resource name hash. */
    GetNameHash(): StringHash;
}
/** 可由资源缓存按名称查找的引擎资源。 */
export type Resource = ResourceInstance;
/**
 * Texture，继承自 ResourceWithMetadata。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TextureInstance {
    private constructor();
    /** The Texture format. */
    get format(): number;
    /** 是否使用了压缩格式。 */
    get compressed(): boolean;
    /** The Texture levels. */
    get levels(): number;
    /** 宽度。 */
    get width(): number;
    /** 高度。 */
    get height(): number;
    /** The Texture components. */
    get components(): number;
    /** The Texture filter mode. */
    get filterMode(): number;
    /** Set the Texture filter mode. */
    set filterMode(value: number);
    /** The Texture anisotropy. */
    get anisotropy(): number;
    /** Set the Texture anisotropy. */
    set anisotropy(value: number);
    /** The Texture border color. */
    get borderColor(): Color;
    /** Set the Texture border color. */
    set borderColor(value: Color);
    /** 是否使用 sRGB 色彩空间。 */
    get sRGB(): boolean;
    /** Enable or disable s RGB for Texture. */
    set sRGB(value: boolean);
    /** The Texture multi sample. */
    get multiSample(): number;
    /** Whether auto resolve is enabled for Texture. */
    get autoResolve(): boolean;
    /** 是否需要重新解析渲染结果。 */
    get resolveDirty(): boolean;
    /** Whether levels dirty is enabled for Texture. */
    get levelsDirty(): boolean;
    /** The Texture backup texture. */
    get backupTexture(): Texture;
    /** Set the Texture backup texture. */
    set backupTexture(value: Texture);
    /** The Texture usage. */
    get usage(): number;
    /** Enable storage-image writes before allocating the texture. */
    SetComputeWrite(enabled: boolean): void;
    /** Return the requested allocation flag; set it before SetSize to enable storage-image writes. */
    IsComputeWrite(): boolean;
    /** Set Texture number of levels. */
    SetNumLevels(levels: number): void;
    /** Set Texture filter mode. */
    SetFilterMode(filter: number): void;
    /** Set Texture address mode. */
    SetAddressMode(coord: number, address: number): void;
    /** Set Texture anisotropy. */
    SetAnisotropy(level: number): void;
    /** Set Texture border color. */
    SetBorderColor(color: Color): void;
    /** Enable depth comparison sampling for a shadow texture. */
    SetShadowCompare(enable: boolean): void;
    /** Set Texture SRGB. */
    SetSRGB(enable: boolean): void;
    /** Set Texture backup texture. */
    SetBackupTexture(texture: Texture): void;
    /** Set Texture mips to skip. */
    SetMipsToSkip(quality: number, toSkip: number): void;
    /** Return Texture format. */
    GetFormat(): number;
    /** 判断是否使用了压缩格式。 */
    IsCompressed(): boolean;
    /** Return Texture levels. */
    GetLevels(): number;
    /** 返回水平方向的尺寸。 */
    GetWidth(): number;
    /** 返回垂直方向的尺寸。 */
    GetHeight(): number;
    /** Return Texture filter mode. */
    GetFilterMode(): number;
    /** Return Texture address mode. */
    GetAddressMode(coord: number): number;
    /** Return Texture anisotropy. */
    GetAnisotropy(): number;
    /** Return Texture border color. */
    GetBorderColor(): Color;
    /** Return whether depth comparison sampling is enabled. */
    GetShadowCompare(): boolean;
    /** Return Texture SRGB. */
    GetSRGB(): boolean;
    /** Return Texture multi sample. */
    GetMultiSample(): number;
    /** Return Texture auto resolve. */
    GetAutoResolve(): boolean;
    /** 判断是否需要重新解析渲染结果。 */
    IsResolveDirty(): boolean;
    /** Return Texture levels dirty. */
    GetLevelsDirty(): boolean;
    /** Return Texture backup texture. */
    GetBackupTexture(): Texture;
    /** Return Texture mips to skip. */
    GetMipsToSkip(quality: number): number;
    /** Return Texture level width. */
    GetLevelWidth(level: number): number;
    /** Return Texture level height. */
    GetLevelHeight(level: number): number;
    /** Return Texture usage. */
    GetUsage(): number;
    /** Return Texture data size. */
    GetDataSize(width: number, height: number): number;
    /** Return Texture row data size. */
    GetRowDataSize(width: number): number;
    /** Return Texture components. */
    GetComponents(): number;
    /**
     * Read a mip asynchronously as an RGBA8 Image. Texture types without asynchronous readback (only Texture2D has it)
     * log an error and call back with failure.
     * @param level - Mip level, starting at zero
     * @param callback - RGBA8 pixels, valid only during callback and raises an error if used afterwards; None on failure
     */
    GetDataAsync(level: number, callback: (this: void, success: boolean, image: ImageInstance) => void): void;
    /**
     * Read a mip asynchronously in the GPU storage format, without conversion. The storage format is BGRA8 when the GPU
     * does not support this texture's format; compare texture.format with self.format when the original format is required.
     * Texture types without asynchronous readback (only Texture2D has it) log an error and call back with failure.
     * @param level - Mip level, starting at zero
     * @param callback - Storage-format pixels, valid only during callback and raises an error if used afterwards; None on failure
     */
    GetDataAsyncCPU(level: number, callback: (this: void, success: boolean, image: CPUTextureInstance) => void): void;
}
/** 以 TextureInstance 访问 Texture 的属性和实例方法。 */
export type Texture = TextureInstance;
/**
 * 可从图像加载或用作渲染目标的二维纹理。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Texture2DInstance {
    private constructor();
    /** Set Texture2D size. */
    SetSize(width: number, height: number, format: number, ...options: [usage?: number, multiSample?: number, autoResolve?: boolean]): boolean;
    /** Set Texture2D data. */
    SetData(image: Image, ...options: [useAlpha?: boolean]): boolean;
    /**
     * Asynchronous counterpart of GetImage(): the callback receives the Image GetImage() would return.
     * Works on every renderer, including WebGPU where GetImage() is unavailable.
     * The image arrives from a later frame; a request the renderer rejects outright calls back with Option.None() before returning.
     * @param callback - Image owned by the caller like GetImage(); may be kept or disposed. None on readback failure.
     */
    GetImageAsync(callback: (this: void, image: Option<Image>) => void): void;
    /**
     * Read mip zero synchronously.
     * Renderers without synchronous texture readback (such as WebGPU) log an Error and return Option.None() immediately without blocking.
     * On those renderers, use GetImageAsync(callback) and process the image in the callback.
     * @returns Image owned by the caller; Option.None() on readback failure.
     */
    GetImage(): Option<Image>;
    /** 创建使用默认参数的 Texture2D。 */
    static new(): Texture2D;
}
/** 可从图像加载或用作渲染目标的二维纹理。 */
export type Texture2D = Texture2DInstance;
/** 创建使用默认参数的 Texture2D。 */
export declare function Texture2D(): Texture2D;
/**
 * Image，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ImageInstance {
    private constructor();
    /** 宽度。 */
    get width(): number;
    /** 高度。 */
    get height(): number;
    /** The Image depth. */
    get depth(): number;
    /** The Image components. */
    get components(): number;
    /** 是否使用了压缩格式。 */
    get compressed(): boolean;
    /** The Image compressed format. */
    get compressedFormat(): number;
    /** The Image number of compressed levels. */
    get numCompressedLevels(): number;
    /** 是否为立方体贴图。 */
    get cubemap(): boolean;
    /** 是否为数组。 */
    get array(): boolean;
    /** 是否使用 sRGB 色彩空间。 */
    get sRGB(): boolean;
    /** Set Image size. */
    SetSize(width: number, height: number, components: number): boolean;
    /** Set Image pixel. */
    SetPixel(x: number, y: number, color: Color): void;
    /** Set Image pixel int. */
    SetPixelInt(x: number, y: number, uintColor: number): void;
    /** Load Image color LUT. */
    LoadColorLUT(fileName: string): boolean;
    /** Flip horizontal on Image. */
    FlipHorizontal(): boolean;
    /** Flip vertical on Image. */
    FlipVertical(): boolean;
    /** 调整当前对象的尺寸。 */
    Resize(width: number, height: number): boolean;
    /** 清空当前内容。 */
    Clear(color: Color): void;
    /** Clear Image int. */
    ClearInt(uintColor: number): void;
    /** Save Image BMP. */
    SaveBMP(fileName: string): boolean;
    /** Save Image PNG. */
    SavePNG(fileName: string): boolean;
    /** Save Image TGA. */
    SaveTGA(fileName: string): boolean;
    /** Save Image JPG. */
    SaveJPG(fileName: string, quality: number): boolean;
    /** Save Image DDS. */
    SaveDDS(fileName: string): boolean;
    /** Save Image WEBP. */
    SaveWEBP(fileName: string, ...options: [compression?: number]): boolean;
    /** Return Image pixel. */
    GetPixel(x: number, y: number): Color;
    /** Return Image pixel int. */
    GetPixelInt(x: number, y: number): number;
    /** Return Image pixel bilinear. */
    GetPixelBilinear(x: number, y: number): Color;
    /** Return Image pixel trilinear. */
    GetPixelTrilinear(x: number, y: number, z: number): Color;
    /** 返回水平方向的尺寸。 */
    GetWidth(): number;
    /** 返回垂直方向的尺寸。 */
    GetHeight(): number;
    /** Return Image depth. */
    GetDepth(): number;
    /** Return Image components. */
    GetComponents(): number;
    /** 判断是否使用了压缩格式。 */
    IsCompressed(): boolean;
    /** Return Image compressed format. */
    GetCompressedFormat(): number;
    /** Return Image number of compressed levels. */
    GetNumCompressedLevels(): number;
    /** Return Image subimage. */
    GetSubimage(rect: IntRect): Image;
    /** Set Image subimage. */
    SetSubimage(image: Image, rect: IntRect): boolean;
    /** 判断是否为立方体贴图。 */
    IsCubemap(): boolean;
    /** 判断是否为数组。 */
    IsArray(): boolean;
    /** 判断是否使用 sRGB 色彩空间。 */
    IsSRGB(): boolean;
    /** Check for alpha channel on Image. */
    HasAlphaChannel(): boolean;
    /** 创建使用默认参数的 Image。 */
    static new(): Image;
    /** Set Image size by dimensions. */
    SetSizeByDimensions(width: number, height: number, depth: number, components: number): boolean;
    /** Set Image pixel by color. */
    SetPixelByColor(x: number, y: number, z: number, color: Color): void;
    /** Set Image pixel int3D. */
    SetPixelInt3D(x: number, y: number, z: number, uintColor: number): void;
    /** Load Image color LUT by deserializer. */
    LoadColorLUTByDeserializer(source: Deserializer): boolean;
    /** Return Image pixel3D. */
    GetPixel3D(x: number, y: number, z: number): Color;
    /** Return Image pixel int3D. */
    GetPixelInt3D(x: number, y: number, z: number): number;
}
/** 以 ImageInstance 访问 Image 的属性和实例方法。 */
export type Image = ImageInstance;
/** 创建使用默认参数的 Image。 */
export declare function Image(): Image;
/**
 * 控制音频输出、混音总线和监听器。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioInstance {
    private constructor();
    /** Bytes per mixed output frame. */
    get sampleSize(): number;
    /** Actual output mix rate in Hz. */
    get mixRate(): number;
    /** Whether source sample interpolation is enabled. */
    get interpolation(): boolean;
    /** Whether the output device is stereo. */
    get stereo(): boolean;
    /** Whether the output device is currently mixing. */
    get playing(): boolean;
    /** Whether an output device is initialized. */
    get initialized(): boolean;
    /**
     * Initialize the output device and start playback.
     * @param bufferLengthMSec - Requested output buffer length in milliseconds; values below 20 are clamped.
     * @param mixRate - Requested mix rate in Hz; the backend clamps it to its supported range.
     * @param stereo - Whether to request stereo output.
     * @param options - interpolation — Whether sound samples use interpolation during mixing.
     * @returns true when the device was initialized and playback started.
     */
    SetMode(bufferLengthMSec: number, mixRate: number, stereo: boolean, ...options: [interpolation?: boolean]): boolean;
    /**
     * Start mixing to an initialized output device. Calling this repeatedly is harmless.
     * @returns false when SetMode has not initialized an output device.
     */
    Play(): boolean;
    /** Stop mixing without releasing the initialized output device. */
    Stop(): void;
    /**
     * Set the linear master gain for a sound type. Values are clamped to [0, 1].
     * Use SOUND_MASTER, SOUND_EFFECT, SOUND_AMBIENT, SOUND_VOICE, or SOUND_MUSIC.
     */
    SetMasterGain(typeValue: string, gain: number): void;
    /** Pause all sound sources whose sound type matches type. This does not stop the output device. */
    PauseSoundType(typeValue: string): void;
    /** Resume sound sources whose sound type matches type. */
    ResumeSoundType(typeValue: string): void;
    /** Clear all sound-type pauses. This does not unlock a browser AudioContext or start a stopped device. */
    ResumeAll(): void;
    /** Stop every registered source currently playing the specified sound resource. */
    StopSound(sound: Sound): void;
    /**
     * Set the bus a mixer bus outputs to. A bus is a sound type (SoundSource:SetSoundType, custom names allowed);
     * every bus outputs to "Master" by default and "Master" outputs to the device. An empty target means no direct
     * output, so the bus only feeds its sends. Returns false (and logs an error) for "Master" as the bus and for routes
     * that form a cycle. Applies from the next mixing fragment.
     */
    SetBusOutput(bus: string, target: string): boolean;
    /** Return the bus a mixer bus outputs to; empty for none and for "Master". */
    GetBusOutput(bus: string): string;
    /**
     * Append an effect to the chain of a mixer bus ("Master" included). The chain runs in order on the sum of the
     * bus's sources and of the buses routed into it. Returns false if the effect is already on a bus.
     */
    AddBusEffect(bus: string, effect: AudioEffect): boolean;
    /** Remove an effect from the chain of a mixer bus. Returns false if it is not on that bus. */
    RemoveBusEffect(bus: string, effect: AudioEffect): boolean;
    /** Remove all effects from the chain of a mixer bus. */
    ClearBusEffects(bus: string): void;
    /** Return the number of effects on a mixer bus. */
    GetNumBusEffects(bus: string): number;
    /** Return an effect of a mixer bus by index (from 0) as its own class, or Option.None(). */
    GetBusEffect(bus: string, index: number): Option<AudioEffect>;
    /**
     * Send a mixer bus, after its effects, to another bus with a gain of 0 or more (0 removes the send), in addition
     * to its output; for example to feed a reverb bus. Changing the gain of an existing send is cheap enough for every
     * frame and ramps over 128 frames. Returns false for "Master" as the bus and for routes that form a cycle.
     */
    SetBusSend(bus: string, target: string, gain: number): boolean;
    /** Return the gain of a send between mixer buses, 0 if none. */
    GetBusSend(bus: string, target: string): number;
    /** Return bytes per mixed output frame (typically 2 for mono or 4 for stereo 16-bit output). */
    GetSampleSize(): number;
    /** Return the actual output mix rate selected by the backend, in Hz. */
    GetMixRate(): number;
    /** Return whether sample interpolation is enabled for source mixing. */
    GetInterpolation(): boolean;
    /** Return whether the initialized output device has two channels. */
    IsStereo(): boolean;
    /** Return whether the output device is currently mixing. This is not a browser AudioContext state query. */
    IsPlaying(): boolean;
    /** Return whether an output device is initialized. An initialized device may still be stopped or suspended by the host. */
    IsInitialized(): boolean;
    /** Return whether an explicit master gain entry exists for the sound type. */
    HasMasterGain(typeValue: string): boolean;
    /** Return the explicit gain for a sound type. Unknown types return 1; source mixing separately applies SOUND_MASTER. */
    GetMasterGain(typeValue: string): number;
    /** Return whether the sound type is currently paused. */
    IsSoundTypePaused(typeValue: string): boolean;
}
/** 控制音频输出、混音总线和监听器。 */
export type Audio = AudioInstance;
/** 控制音频输出、混音总线和监听器。 */
export declare const audio: Audio;
/**
 * Audio effect，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioEffectInstance {
    private constructor();
    /** Whether the effect processes its bus. */
    get enabled(): boolean;
    /** Set enabled for AudioEffect. Whether the effect processes its bus. */
    set enabled(value: boolean);
    /** Whether the effect is on a bus. */
    get attached(): boolean;
    /**
     * Set whether the effect processes its bus. A disabled effect passes the signal through unchanged; enabling it
     * again starts from a cleared state.
     */
    SetEnabled(enable: boolean): void;
    /** Return whether the effect processes its bus. */
    IsEnabled(): boolean;
    /** Return whether the effect is on a bus. */
    IsAttached(): boolean;
}
/** 以 AudioEffectInstance 访问 AudioEffect 的属性和实例方法。 */
export type AudioEffect = AudioEffectInstance;
/**
 * Sound，继承自 ResourceWithMetadata。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SoundInstance {
    private constructor();
    /** Length in seconds. */
    get length(): number;
    /** Raw data size in bytes. */
    get dataSize(): number;
    /** Bytes per interleaved sample frame. */
    get sampleSize(): number;
    /** Default sample rate in Hz as a float. */
    get frequency(): number;
    /** Default sample rate in Hz as an integer. */
    get intFrequency(): number;
    /** Whether playback loops. */
    get looped(): boolean;
    /** Set looped for Sound. Whether playback loops. */
    set looped(value: boolean);
    /** Whether samples use 16-bit encoding. */
    get sixteenBit(): boolean;
    /** Whether samples have two interleaved channels. */
    get stereo(): boolean;
    /** Whether the resource is compressed. */
    get compressed(): boolean;
    /** Load raw bytes from a file path using the Sound object's current format; call SetFormat explicitly. */
    LoadRaw(fileName: string): boolean;
    /** Load WAV data from a file path. */
    LoadWav(fileName: string): boolean;
    /** Load Ogg Vorbis data from a file path. */
    LoadOggVorbis(fileName: string): boolean;
    /** Load MP3 data from a file path. */
    LoadMp3(fileName: string): boolean;
    /** Allocate uncompressed sound data. This resets the sound to one-shot raw data. */
    SetSize(dataSize: number): void;
    /**
     * Set uncompressed sound data format.
     * @param frequency - Sample rate in Hz
     * @param sixteenBit - Whether samples use 16-bit encoding
     * @param stereo - Whether samples have two channels
     */
    SetFormat(frequency: number, sixteenBit: boolean, stereo: boolean): void;
    /** Enable or disable looping. Enabling uses the entire sound as the loop range. */
    SetLooped(enable: boolean): void;
    /**
     * Set the loop range for uncompressed data. Offsets are bytes and are aligned to sample boundaries.
     * For compressed data, the range is not used; the decoded stream is either looped or not.
     */
    SetLoop(repeatOffset: number, endOffset: number): void;
    /** Rebuild interpolation safety samples after modifying raw data or loop boundaries. */
    FixInterpolation(): void;
    /** Return the sound length in seconds. */
    GetLength(): number;
    /** Return the raw data size in bytes. */
    GetDataSize(): number;
    /** Return bytes per interleaved sample frame (1 or 2 bytes per channel sample, multiplied by channel count). */
    GetSampleSize(): number;
    /**
     * Return the sound resource's default sample rate without changing it.
     * @returns sample rate in Hz
     */
    GetFrequency(): number;
    /**
     * Return the sound resource's default sample rate as an integer without changing it.
     * @returns sample rate in Hz
     */
    GetIntFrequency(): number;
    /** Return whether playback loops. */
    IsLooped(): boolean;
    /** Return whether samples use 16-bit encoding. */
    IsSixteenBit(): boolean;
    /** Return whether samples have two interleaved channels. */
    IsStereo(): boolean;
    /** Return whether the resource is compressed and decoded through a streaming decoder. */
    IsCompressed(): boolean;
    /** 创建使用默认参数的 Sound。 */
    static new(): Sound;
    /** Load raw bytes. Raw data keeps the Sound object's current format; call SetFormat explicitly because raw bytes do not carry format metadata. */
    LoadRawByDeserializer(source: Deserializer): boolean;
    /** Load an uncompressed WAV resource and read its format from the file header. */
    LoadWavByDeserializer(source: Deserializer): boolean;
    /** Load Ogg Vorbis data. Decoding is performed while the sound is played. */
    LoadOggVorbisByDeserializer(source: Deserializer): boolean;
    /** Load MP3 data. Decoding is performed while the sound is played. */
    LoadMp3ByDeserializer(source: Deserializer): boolean;
}
/** 以 SoundInstance 访问 Sound 的属性和实例方法。 */
export type Sound = SoundInstance;
/** 创建使用默认参数的 Sound。 */
export declare function Sound(): Sound;
/**
 * 查询目录、文件及路径，执行文件系统操作。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FileSystemInstance {
    private constructor();
    /** Set FileSystem current dir. */
    SetCurrentDir(pathName: string): boolean;
    /** Create a directory and any missing parents. If existOk is false, an existing target is an error. */
    CreateDir(pathName: string, ...options: [existOk?: boolean]): boolean;
    /** Set FileSystem execute console commands. */
    SetExecuteConsoleCommands(enable: boolean): void;
    /** 执行系统命令并返回执行结果。 */
    SystemCommand(commandLine: string, ...options: [redirectStdOutToLog?: boolean]): number;
    /** System run on FileSystem using fileName, argumentsValue. */
    SystemRun(fileName: string, argumentsValue: ReadonlyArray<string>): number;
    /** System command async on FileSystem using commandLine. */
    SystemCommandAsync(commandLine: string): number;
    /** System run async on FileSystem using fileName, argumentsValue. */
    SystemRunAsync(fileName: string, argumentsValue: ReadonlyArray<string>): number;
    /** 用系统关联的应用打开指定路径。 */
    SystemOpen(fileName: string, ...options: [mode?: string]): boolean;
    /** 将源文件复制到指定位置。 */
    Copy(srcFileName: string, destFileName: string): boolean;
    /** Rename a file or directory. Windows Shell fallback may merge directories and is not atomic. */
    Rename(srcFileName: string, destFileName: string, ...options: [allowFallback?: boolean]): boolean;
    /** 删除FileSystem 的数据。 */
    Delete(fileName: string): boolean;
    /** Set FileSystem last modified time. */
    SetLastModifiedTime(fileName: string, newTime: number): boolean;
    /** Return FileSystem current dir. */
    GetCurrentDir(): string;
    /** Return FileSystem execute console commands. */
    GetExecuteConsoleCommands(): boolean;
    /** Check for registered paths on FileSystem. */
    HasRegisteredPaths(): boolean;
    /** Check FileSystem access. */
    CheckAccess(pathName: string): boolean;
    /** Return FileSystem last modified time. */
    GetLastModifiedTime(fileName: string): number;
    /** 检查给定路径是否指向已有文件。 */
    FileExists(fileName: string): boolean;
    /** 检查给定目录是否存在。 */
    DirExists(pathName: string): boolean;
    /** 按文件筛选条件扫描指定目录。 */
    ScanDir(pathName: string, filter: string, flags: number, recursive: boolean): ReadonlyArray<string>;
    /** Return FileSystem program dir. */
    GetProgramDir(): string;
    /** Return FileSystem user documents dir. */
    GetUserDocumentsDir(): string;
    /** Return FileSystem app preferences dir. */
    GetAppPreferencesDir(org: string, app: string): string;
    /** Return FileSystem temporary dir. */
    GetTemporaryDir(): string;
    /** Check for persistent FS on FileSystem. */
    HasPersistentFS(): boolean;
}
/** 查询目录、文件及路径，执行文件系统操作。 */
export type FileSystem = FileSystemInstance;
/** 查询目录、文件及路径，执行文件系统操作。 */
export declare const fileSystem: FileSystem;
/**
 * 定义网格使用的渲染技术、纹理和着色器参数。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class MaterialInstance {
    private constructor();
    /** The Material vertex shader defines. */
    get vertexShaderDefines(): string;
    /** Set the Material vertex shader defines. */
    set vertexShaderDefines(value: string);
    /** The Material pixel shader defines. */
    get pixelShaderDefines(): string;
    /** Set the Material pixel shader defines. */
    set pixelShaderDefines(value: string);
    /** The Material cull mode. */
    get cullMode(): number;
    /** Set the Material cull mode. */
    set cullMode(value: number);
    /** The Material shadow cull mode. */
    get shadowCullMode(): number;
    /** Set the Material shadow cull mode. */
    set shadowCullMode(value: number);
    /** The Material fill mode. */
    get fillMode(): number;
    /** Set the Material fill mode. */
    set fillMode(value: number);
    /** 是否使用透明度控制采样覆盖率。 */
    get alphaToCoverage(): boolean;
    /** Enable or disable alpha to coverage for Material. */
    set alphaToCoverage(value: boolean);
    /** Whether line anti alias is enabled for Material. */
    get lineAntiAlias(): boolean;
    /** Enable or disable line anti alias for Material. */
    set lineAntiAlias(value: boolean);
    /** unsigned char */
    get renderOrder(): number;
    /** Set render order for Material. unsigned char */
    set renderOrder(value: number);
    /** Whether occlusion is enabled for Material. */
    get occlusion(): boolean;
    /** Enable or disable occlusion for Material. */
    set occlusion(value: boolean);
    /** 是否计算镜面反射。 */
    get specular(): boolean;
    /** Set Material number of techniques. */
    SetNumTechniques(num: number): void;
    /** Set Material surface shader. */
    SetSurfaceShader(resourceName: string): boolean;
    /** Set Material vertex shader defines. */
    SetVertexShaderDefines(defines: string): void;
    /** Set Material pixel shader defines. */
    SetPixelShaderDefines(defines: string): void;
    /** Set Material shader parameter animation wrap mode. */
    SetShaderParameterAnimationWrapMode(name: string, wrapMode: number): void;
    /** Set Material shader parameter animation speed. */
    SetShaderParameterAnimationSpeed(name: string, speed: number): void;
    /** 绑定绘制所用的纹理资源。 */
    SetTexture(unit: number, texture: Texture): void;
    /** Set Material surface texture. */
    SetSurfaceTexture(sourceName: string, texture: Texture): boolean;
    /** Set Material UV transform. */
    SetUVTransform(offset: Vector2, rotation: number, repeat_: Vector2): void;
    /** Set Material UV tiling. */
    SetUVTiling(tiling: Vector2): void;
    /** Set Material UV offset. */
    SetUVOffset(offset: Vector2): void;
    /** Set Material UV speed. */
    SetUVSpeed(speed: Vector2): void;
    /** Set Material tex rotation. */
    SetTexRotation(rotate: number): void;
    /** Return Material UV tiling. */
    GetUVTiling(): Vector2;
    /** Return Material UV offset. */
    GetUVOffset(): Vector2;
    /** Return Material UV speed. */
    GetUVSpeed(): Vector2;
    /** Return Material tex rotation. */
    GetTexRotation(): number;
    /** Set Material cull mode. */
    SetCullMode(mode: number): void;
    /** Set Material shadow cull mode. */
    SetShadowCullMode(mode: number): void;
    /** Set Material fill mode. */
    SetFillMode(mode: number): void;
    /** Set Material alpha to coverage. */
    SetAlphaToCoverage(enable: boolean): void;
    /** Set Material line anti alias. */
    SetLineAntiAlias(enable: boolean): void;
    /**
     * Set Material render order.
     * @param renderOrder - unsigned char
     */
    SetRenderOrder(renderOrder: number): void;
    /** Set Material occlusion. */
    SetOcclusion(enable: boolean): void;
    /** Remove Material shader parameter. */
    RemoveShaderParameter(name: string): void;
    /** Clear Material shader parameters. */
    ClearShaderParameters(): void;
    /** Clear Material unused shader parameters. */
    ClearUnusedShaderParameters(): void;
    /** 将当前状态以 JSON 格式写入目标。 */
    SaveJSON(dest: JSONValue): boolean;
    /** 从 JSON 数据恢复当前状态。 */
    LoadJSON(source: JSONValue): boolean;
    /** Release Material shaders. */
    ReleaseShaders(): void;
    /** 创建当前对象的副本。 */
    Clone(...options: [cloneName?: string]): Material;
    /** Sort Material techniques. */
    SortTechniques(): void;
    /** Mark Material for aux view. */
    MarkForAuxView(frameNumber: number): void;
    /** Return Material number of techniques. */
    GetNumTechniques(): number;
    /** 读取绑定的纹理资源。 */
    GetTexture(unit: number): Texture;
    /** Return Material surface texture. */
    GetSurfaceTexture(sourceName: string): Texture;
    /** Return Material vertex shader defines. */
    GetVertexShaderDefines(): string;
    /** Return Material pixel shader defines. */
    GetPixelShaderDefines(): string;
    /** Return Material shader parameter animation wrap mode. */
    GetShaderParameterAnimationWrapMode(name: string): number;
    /** Return Material shader parameter animation speed. */
    GetShaderParameterAnimationSpeed(name: string): number;
    /** Return Material cull mode. */
    GetCullMode(): number;
    /** Return Material shadow cull mode. */
    GetShadowCullMode(): number;
    /** Return Material fill mode. */
    GetFillMode(): number;
    /** Return Material alpha to coverage. */
    GetAlphaToCoverage(): boolean;
    /** Return Material line anti alias. */
    GetLineAntiAlias(): boolean;
    /** Return Material render order. */
    GetRenderOrder(): number;
    /** Return Material occlusion. */
    GetOcclusion(): boolean;
    /** Return Material specular. */
    GetSpecular(): boolean;
    /** The Material depth bias. */
    get depthBias(): BiasParameters;
    /** Set Material technique. */
    SetTechnique(index: number, tech: Technique, ...options: [qualityLevel?: number, lodDistance?: number]): void;
    /** Return Material shader parameter. */
    GetShaderParameter(name: string): Variant;
    /** Set Material shader parameter animation. */
    SetShaderParameterAnimation(name: string, animation: ValueAnimation, ...options: [wrapMode?: number, speed?: number]): void;
    /** Set Material depth bias. */
    SetDepthBias(parameters: BiasParameters): void;
    /** Return Material technique. */
    GetTechnique(index: number): Technique;
    /** Return Material surface shader. */
    GetSurfaceShader(): SurfaceShader;
    /** Return Material pass. */
    GetPass(index: number, passName: string): Pass;
    /** Return Material shader parameter animation. */
    GetShaderParameterAnimation(name: string): ValueAnimation;
    /** Return Material depth bias. */
    GetDepthBias(): BiasParameters;
    /** 创建使用默认参数的 Material。 */
    static new(): Material;
    /** Save Material JSON by file name. */
    SaveJSONByFileName(fileName: string): boolean;
    /** Set Material surface shader by surface shader. */
    SetSurfaceShaderBySurfaceShader(shader: SurfaceShader): boolean;
    /** Set Material shader parameter. */
    SetShaderParameter(name: string, value: Variant): void;
    /** Set Material UV transform by repeat. */
    SetUVTransformByRepeat_(offset: Vector2, rotation: number, repeat_: number): void;
}
/** 定义网格使用的渲染技术、纹理和着色器参数。 */
export type Material = MaterialInstance;
/** 创建使用默认参数的 Material。 */
export declare function Material(): Material;
/**
 * Model，继承自 ResourceWithMetadata。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ModelInstance {
    private constructor();
    /** The Model bounding box. */
    get boundingBox(): BoundingBox;
    /** Set the Model bounding box. */
    set boundingBox(value: BoundingBox);
    /** The Model number of geometries. */
    get numGeometries(): number;
    /** Set the Model number of geometries. */
    set numGeometries(value: number);
    /** The Model number of morphs. */
    get numMorphs(): number;
    /** 创建当前对象的副本。 */
    Clone(...options: [cloneName?: string]): Model;
    /** Set Model bounding box. */
    SetBoundingBox(box: BoundingBox): void;
    /** Set Model number of geometries. */
    SetNumGeometries(num: number): void;
    /** Set Model number of geometry lod levels. */
    SetNumGeometryLodLevels(index: number, num: number): boolean;
    /** Set Model geometry center. */
    SetGeometryCenter(index: number, center: Vector3): boolean;
    /** Return Model bounding box. */
    GetBoundingBox(): BoundingBox;
    /** Return Model number of geometries. */
    GetNumGeometries(): number;
    /** Return Model number of geometry lod levels. */
    GetNumGeometryLodLevels(index: number): number;
    /** Return Model geometry center. */
    GetGeometryCenter(index: number): Vector3;
    /** Return Model number of morphs. */
    GetNumMorphs(): number;
    /** Return Model morph range start. */
    GetMorphRangeStart(bufferIndex: number): number;
    /** Return Model morph range count. */
    GetMorphRangeCount(bufferIndex: number): number;
    /** The Model skeleton. */
    get skeleton(): Skeleton;
    /** Set Model index buffers. */
    SetIndexBuffers(buffers: ReadonlyArray<IndexBuffer>): boolean;
    /** Set Model geometry. */
    SetGeometry(index: number, lodLevel: number, geometry: Geometry): boolean;
    /** Return Model skeleton. */
    GetSkeleton(): Skeleton;
    /** Return Model geometry. */
    GetGeometry(index: number, lodLevel: number): Geometry;
    /** 创建使用默认参数的 Model。 */
    static new(): Model;
    /**
     * Set vertex buffers with morph range data
     * @param buffers - Array of vertex buffers
     * @param morphRangeStarts - Starting indices for morph ranges
     * @param morphRangeCounts - Counts for morph ranges
     * @returns True if successful
     */
    SetVertexBuffers(buffers: ReadonlyArray<VertexBuffer>, morphRangeStarts: ReadonlyArray<number>, morphRangeCounts: ReadonlyArray<number>): boolean;
}
/** 以 ModelInstance 访问 Model 的属性和实例方法。 */
export type Model = ModelInstance;
/** 创建使用默认参数的 Model。 */
export declare function Model(): Model;
/**
 * Animation，继承自 ResourceWithMetadata。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationInstance {
    private constructor();
    /** The Animation animation name. */
    get animationName(): string;
    /** Set the Animation animation name. */
    set animationName(value: string);
    /** 长度。 */
    get length(): number;
    /** 设置长度。 */
    set length(value: number);
    /** The Animation number of tracks. */
    get numTracks(): number;
    /** The Animation number of triggers. */
    get numTriggers(): number;
    /** Set Animation animation name. */
    SetAnimationName(name: string): void;
    /** Set Animation length. */
    SetLength(length: number): void;
    /** Remove Animation track. */
    RemoveTrack(name: string): boolean;
    /** Remove Animation all tracks. */
    RemoveAllTracks(): void;
    /** Remove Animation trigger. */
    RemoveTrigger(index: number): void;
    /** Remove Animation all triggers. */
    RemoveAllTriggers(): void;
    /** 创建当前对象的副本。 */
    Clone(...options: [cloneName?: string]): Animation;
    /** Return Animation animation name. */
    GetAnimationName(): string;
    /** Return Animation length. */
    GetLength(): number;
    /** Return Animation number of tracks. */
    GetNumTracks(): number;
    /** Return Animation number of triggers. */
    GetNumTriggers(): number;
    /** Create Animation track. */
    CreateTrack(name: string): AnimationTrack;
    /** Set Animation trigger. */
    SetTrigger(index: number, trigger: AnimationTriggerPoint): void;
    /** Return Animation trigger. */
    GetTrigger(index: number): AnimationTriggerPoint;
    /** 创建使用默认参数的 Animation。 */
    static new(): Animation;
    /** Add Animation trigger. */
    AddTrigger(trigger: AnimationTriggerPoint): void;
    /** Return Animation track. */
    GetTrack(name: string): AnimationTrack;
    /** Add Animation trigger by time. */
    AddTriggerByTime(time: number, timeIsNormalized: boolean, data: Variant): void;
    /** Return Animation track by hash. */
    GetTrackByHash(nameHash: StringHash): AnimationTrack;
    /** Return Animation track by index. */
    GetTrackByIndex(index: number): AnimationTrack;
}
/** 以 AnimationInstance 访问 Animation 的属性和实例方法。 */
export type Animation = AnimationInstance;
/** 创建使用默认参数的 Animation。 */
export declare function Animation(): Animation;
/**
 * Texture cube，继承自 Texture。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TextureCubeInstance {
    private constructor();
    /** Set TextureCube size. */
    SetSize(size: number, format: number, ...options: [usage?: number, multiSample?: number]): boolean;
    /** Set TextureCube data. */
    SetData(face: number, image: Image, ...options: [useAlpha?: boolean]): boolean;
    /** Return TextureCube image. */
    GetImage(face: number): Image;
    /** 创建使用默认参数的 TextureCube。 */
    static new(): TextureCube;
}
/** 以 TextureCubeInstance 访问 TextureCube 的属性和实例方法。 */
export type TextureCube = TextureCubeInstance;
/** 创建使用默认参数的 TextureCube。 */
export declare function TextureCube(): TextureCube;
/**
 * XML file，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class XMLFileInstance {
    private constructor();
    /** Initialize from string. */
    FromString(source: string): boolean;
    /** 返回当前值的字符串表示。 */
    ToString(...options: [indentation?: string]): string;
    /** Patch on XMLFile using patchFile. */
    Patch(patchFile: XMLFile): void;
    /** 保存XMLFile 的数据。 */
    Save(fileName: string, ...options: [indentation?: string]): boolean;
    /** Create XMLFile root. */
    CreateRoot(...options: [name?: string]): XMLElement;
    /** Return XMLFile or create root. */
    GetOrCreateRoot(...options: [name?: string]): XMLElement;
    /** 获取层级的根对象。 */
    GetRoot(...options: [name?: string]): XMLElement;
    /** 创建使用默认参数的 XMLFile。 */
    static new(): XMLFile;
    /** Patch by XML element on XMLFile using patchElement. */
    PatchByXMLElement(patchElement: XMLElement): void;
}
/** 以 XMLFileInstance 访问 XMLFile 的属性和实例方法。 */
export type XMLFile = XMLFileInstance;
/** 创建使用默认参数的 XMLFile。 */
export declare function XMLFile(): XMLFile;
/**
 * JSON file，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class JSONFileInstance {
    private constructor();
    /** Initialize from string. */
    FromString(source: string): boolean;
    /** 返回当前值的字符串表示。 */
    ToString(...options: [indendation?: string]): string;
    /** 获取层级的根对象。 */
    GetRoot(): JSONValue;
    /** 保存JSONFile 的数据。 */
    Save(fileName: string, ...options: [indentation?: string]): boolean;
    /** 创建使用默认参数的 JSONFile。 */
    static new(): JSONFile;
}
/** 以 JSONFileInstance 访问 JSONFile 的属性和实例方法。 */
export type JSONFile = JSONFileInstance;
/** 创建使用默认参数的 JSONFile。 */
export declare function JSONFile(): JSONFile;
/**
 * 存储单个 JSON 值，按实际类型读取标量、对象或数组。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class JSONValueInstance {
    private constructor();
    /** The JSONValue EMPTY. */
    get EMPTY(): JSONValue;
    /** 是否表示空值。 */
    get null(): boolean;
    /** The JSONValue value type. */
    get valueType(): number;
    /** The JSONValue number type. */
    get numberType(): number;
    /** The JSONValue value type name. */
    get valueTypeName(): string;
    /** The JSONValue number type name. */
    get numberTypeName(): string;
    /** Set JSONValue bool. */
    SetBool(value: boolean): void;
    /** Set JSONValue int. */
    SetInt(value: number): void;
    /** Set JSONValue uint. */
    SetUint(value: number): void;
    /** Set JSONValue float. */
    SetFloat(value: number): void;
    /** Set JSONValue double. */
    SetDouble(value: number): void;
    /** Set JSONValue string. */
    SetString(value: string): void;
    /** Return JSONValue value type. */
    GetValueType(): number;
    /** Return JSONValue number type. */
    GetNumberType(): number;
    /** Return JSONValue value type name. */
    GetValueTypeName(): string;
    /** Return JSONValue number type name. */
    GetNumberTypeName(): string;
    /** 判断是否表示空值。 */
    IsNull(): boolean;
    /** Check whether JSONValue is bool. */
    IsBool(): boolean;
    /** Check whether JSONValue is number. */
    IsNumber(): boolean;
    /** Check whether JSONValue is string. */
    IsString(): boolean;
    /** 判断是否为数组。 */
    IsArray(): boolean;
    /** Check whether JSONValue is object. */
    IsObject(): boolean;
    /** Return JSONValue bool. */
    GetBool(): boolean;
    /** Return JSONValue int. */
    GetInt(): number;
    /** Return JSONValue U int. */
    GetUInt(): number;
    /** Return JSONValue float. */
    GetFloat(): number;
    /** Return JSONValue double. */
    GetDouble(): number;
    /** Return JSONValue string. */
    GetString(): string;
    /** Push on JSONValue using value. */
    Push(value: JSONValue): void;
    /** Pop on JSONValue. */
    Pop(): void;
    /** Insert on JSONValue using pos, value. */
    Insert(pos: number, value: JSONValue): void;
    /** Erase on JSONValue using pos, length. */
    Erase(pos: number, ...options: [length?: number]): void;
    /** 调整当前对象的尺寸。 */
    Resize(newSize: number): void;
    /** Size on JSONValue. */
    Size(): number;
    /** 设置JSONValue 的指定键值。 */
    Set(key: string, value: JSONValue): void;
    /** 读取JSONValue 的指定键值。 */
    Get(key: string): JSONValue;
    /** Contains on JSONValue using key. */
    Contains(key: string): boolean;
    /** 清空当前内容。 */
    Clear(): void;
    /** Set JSONValue variant map. */
    SetVariantMap(value: VariantMap): void;
    /** Return JSONValue variant. */
    GetVariant(): Variant;
    /** Return JSONValue variant map. */
    GetVariantMap(): VariantMap;
    /** 用 value 创建 JSONValue。 */
    static new(...args: [value: boolean]): JSONValue;
    /** 用 value 创建 JSONValue。 */
    static new(...args: [value: string]): JSONValue;
    /** 用 value 创建 JSONValue。 */
    static new(...args: [value: number]): JSONValue;
    /** 从已有的 JSONValue 创建副本。 */
    static new(...args: [value: JSONValue]): JSONValue;
    /** 创建使用默认参数的 JSONValue。 */
    static new(...args: []): JSONValue;
    /** Set JSONValue variant. */
    SetVariant(value: Variant): void;
    /** Erase by key on JSONValue using key. */
    EraseByKey(key: string): boolean;
}
/** 存储单个 JSON 值，按实际类型读取标量、对象或数组。 */
export type JSONValue = JSONValueInstance;
/** 用 value 创建 JSONValue。 */
export declare function JSONValue(...args: [value: boolean]): JSONValue;
/** 用 value 创建 JSONValue。 */
export declare function JSONValue(...args: [value: string]): JSONValue;
/** 用 value 创建 JSONValue。 */
export declare function JSONValue(...args: [value: number]): JSONValue;
/** 从已有的 JSONValue 创建副本。 */
export declare function JSONValue(...args: [value: JSONValue]): JSONValue;
/** 创建使用默认参数的 JSONValue。 */
export declare function JSONValue(...args: []): JSONValue;
/**
 * 可按字节位置读写的内存缓冲区。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VectorBufferInstance {
    private constructor();
    /** 对象名称。 */
    get name(): string;
    /** The VectorBuffer checksum. */
    get checksum(): number;
    /** 当前缓冲区读写位置，以字节为单位。 */
    get position(): number;
    /** 尺寸或大小。 */
    get size(): number;
    /** 是否已到达数据末尾。 */
    get eof(): boolean;
    /** 清空当前内容。 */
    Clear(): void;
    /** 调整当前对象的尺寸。 */
    Resize(size: number): void;
    /** 从当前位置读取指定字节数的数据。 */
    Read(size: number): VectorBuffer;
    /** 把读写或播放位置移动到指定位置。 */
    Seek(position: number): number;
    /** 相对当前字节位置移动读写指针。 */
    SeekRelative(delta: number): number;
    /** 返回当前对象的名称。 */
    GetName(): string;
    /** Return VectorBuffer checksum. */
    GetChecksum(): number;
    /** 返回当前对象的位置。 */
    GetPosition(): number;
    /** 返回当前的字节偏移量。 */
    Tell(): number;
    /** 返回当前大小。 */
    GetSize(): number;
    /** Check whether VectorBuffer is eof. */
    IsEof(): boolean;
    /** Read int from VectorBuffer. */
    ReadInt(): number;
    /** Read int64 from VectorBuffer. */
    ReadInt64(): number;
    /** Read short from VectorBuffer. */
    ReadShort(): number;
    /** Read byte from VectorBuffer. */
    ReadByte(): number;
    /** Read U int from VectorBuffer. */
    ReadUInt(): number;
    /** Read U int64 from VectorBuffer. */
    ReadUInt64(): number;
    /** Read U short from VectorBuffer. */
    ReadUShort(): number;
    /** Read U byte from VectorBuffer. */
    ReadUByte(): number;
    /** Read bool from VectorBuffer. */
    ReadBool(): boolean;
    /** Read float from VectorBuffer. */
    ReadFloat(): number;
    /** Read double from VectorBuffer. */
    ReadDouble(): number;
    /** Read integer rect from VectorBuffer. */
    ReadIntRect(): IntRect;
    /** Read integer vector2 from VectorBuffer. */
    ReadIntVector2(): IntVector2;
    /** Read integer vector3 from VectorBuffer. */
    ReadIntVector3(): IntVector3;
    /** Read rect from VectorBuffer. */
    ReadRect(): Rect;
    /** Read vector2 from VectorBuffer. */
    ReadVector2(): Vector2;
    /** Read vector3 from VectorBuffer. */
    ReadVector3(): Vector3;
    /** Read packed vector3 from VectorBuffer. */
    ReadPackedVector3(maxAbsCoord: number): Vector3;
    /** Read vector4 from VectorBuffer. */
    ReadVector4(): Vector4;
    /** Read quaternion from VectorBuffer. */
    ReadQuaternion(): Quaternion;
    /** Read packed quaternion from VectorBuffer. */
    ReadPackedQuaternion(): Quaternion;
    /** Read matrix3 from VectorBuffer. */
    ReadMatrix3(): Matrix3;
    /** Read matrix3x4 from VectorBuffer. */
    ReadMatrix3x4(): Matrix3x4;
    /** Read matrix4 from VectorBuffer. */
    ReadMatrix4(): Matrix4;
    /** Read color from VectorBuffer. */
    ReadColor(): Color;
    /** Read bounding box from VectorBuffer. */
    ReadBoundingBox(): BoundingBox;
    /** Read string from VectorBuffer. */
    ReadString(): string;
    /** Read file ID from VectorBuffer. */
    ReadFileID(): string;
    /** Read buffer from VectorBuffer. */
    ReadBuffer(): VectorBuffer;
    /** Read VLE from VectorBuffer. */
    ReadVLE(): number;
    /** Read net ID from VectorBuffer. */
    ReadNetID(): number;
    /** Read line from VectorBuffer. */
    ReadLine(): string;
    /** 将给定缓冲区的内容写入输出流。 */
    Write(buffer: VectorBuffer): number;
    /** Write int to VectorBuffer. */
    WriteInt(value: number): boolean;
    /** Write int64 to VectorBuffer. */
    WriteInt64(value: number): boolean;
    /** Write short to VectorBuffer. */
    WriteShort(value: number): boolean;
    /** Write byte to VectorBuffer. */
    WriteByte(value: number): boolean;
    /** Write U int to VectorBuffer. */
    WriteUInt(value: number): boolean;
    /** Write U int64 to VectorBuffer. */
    WriteUInt64(value: number): boolean;
    /**
     * Write U short to VectorBuffer.
     * @param value - unsigned short
     */
    WriteUShort(value: number): boolean;
    /**
     * Write U byte to VectorBuffer.
     * @param value - unsigned char
     */
    WriteUByte(value: number): boolean;
    /** Write bool to VectorBuffer. */
    WriteBool(value: boolean): boolean;
    /** Write float to VectorBuffer. */
    WriteFloat(value: number): boolean;
    /** Write double to VectorBuffer. */
    WriteDouble(value: number): boolean;
    /** Write integer rect to VectorBuffer. */
    WriteIntRect(value: IntRect): boolean;
    /** Write integer vector2 to VectorBuffer. */
    WriteIntVector2(value: IntVector2): boolean;
    /** Write integer vector3 to VectorBuffer. */
    WriteIntVector3(value: IntVector3): boolean;
    /** Write rect to VectorBuffer. */
    WriteRect(value: Rect): boolean;
    /** Write vector2 to VectorBuffer. */
    WriteVector2(value: Vector2): boolean;
    /** Write vector3 to VectorBuffer. */
    WriteVector3(value: Vector3): boolean;
    /** Write packed vector3 to VectorBuffer. */
    WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean;
    /** Write vector4 to VectorBuffer. */
    WriteVector4(value: Vector4): boolean;
    /** Write quaternion to VectorBuffer. */
    WriteQuaternion(value: Quaternion): boolean;
    /** Write packed quaternion to VectorBuffer. */
    WritePackedQuaternion(value: Quaternion): boolean;
    /** Write matrix3 to VectorBuffer. */
    WriteMatrix3(value: Matrix3): boolean;
    /** Write matrix3x4 to VectorBuffer. */
    WriteMatrix3x4(value: Matrix3x4): boolean;
    /** Write matrix4 to VectorBuffer. */
    WriteMatrix4(value: Matrix4): boolean;
    /** Write color to VectorBuffer. */
    WriteColor(value: Color): boolean;
    /** Write bounding box to VectorBuffer. */
    WriteBoundingBox(value: BoundingBox): boolean;
    /** Write string to VectorBuffer. */
    WriteString(value: string): boolean;
    /** Write file ID to VectorBuffer. */
    WriteFileID(value: string): boolean;
    /** Write buffer to VectorBuffer. */
    WriteBuffer(buffer: VectorBuffer): boolean;
    /** Write VLE to VectorBuffer. */
    WriteVLE(value: number): boolean;
    /** Write net ID to VectorBuffer. */
    WriteNetID(value: number): boolean;
    /** Write line to VectorBuffer. */
    WriteLine(value: string): boolean;
    /** Set VectorBuffer data. */
    SetData(source: Deserializer, size: number): void;
    /** Read resource ref from VectorBuffer. */
    ReadResourceRef(): ResourceRef;
    /** Read resource ref list from VectorBuffer. */
    ReadResourceRefList(): ResourceRefList;
    /** Read variant map from VectorBuffer. */
    ReadVariantMap(): VariantMap;
    /** Write resource ref to VectorBuffer. */
    WriteResourceRef(value: ResourceRef): boolean;
    /** Write resource ref list to VectorBuffer. */
    WriteResourceRefList(value: ResourceRefList): boolean;
    /** Write variant map to VectorBuffer. */
    WriteVariantMap(value: VariantMap): boolean;
    /** 用 source、size 创建 VectorBuffer。 */
    static new(source: Deserializer, size: number): VectorBuffer;
    /** 创建使用默认参数的 VectorBuffer。 */
    static new(): VectorBuffer;
    /** Read variant from VectorBuffer. */
    ReadVariant(): Variant;
    /** Read string hash from VectorBuffer. */
    ReadStringHash(): StringHash;
    /** Read variant by type from VectorBuffer. */
    ReadVariantByType(typeValue: number): Variant;
    /** Write string hash to VectorBuffer. */
    WriteStringHash(value: string): boolean;
    /** Write variant to VectorBuffer. */
    WriteVariant(value: Variant): boolean;
    /** Write variant data to VectorBuffer. */
    WriteVariantData(value: Variant): boolean;
    /** Read variant vector from VectorBuffer. */
    ReadVariantVector(): ReadonlyArray<VariantInstance>;
    /** Write variant vector to VectorBuffer. */
    WriteVariantVector(value: ReadonlyArray<VariantInstance>): boolean;
}
/** 可按字节位置读写的内存缓冲区。 */
export type VectorBuffer = VectorBufferInstance;
/** 用 source、size 创建 VectorBuffer。 */
export declare function VectorBuffer(source: Deserializer, size: number): VectorBuffer;
/** 创建使用默认参数的 VectorBuffer。 */
export declare function VectorBuffer(): VectorBuffer;
/** Return audio. */
export declare function GetAudio(): Audio;
/** Compress vector buffer using src. */
export declare function CompressVectorBuffer(src: VectorBuffer): VectorBuffer;
/** Decompress vector buffer using src. */
export declare function DecompressVectorBuffer(src: VectorBuffer): VectorBuffer;
/** Return file system. */
export declare function GetFileSystem(): FileSystem;
/** Return cache. */
export declare function GetCache(): ResourceCache;
/** 资源类型名与缓存返回类型的对应表。 */
interface ResourceTypes {
    /** 以类型名 Animation 查询时返回的资源类型。 */
    readonly Animation: Animation;
    /** 以类型名 AnimationSet2D 查询时返回的资源类型。 */
    readonly AnimationSet2D: AnimationSet2D;
    /** 以类型名 BlendSpaceResource 查询时返回的资源类型。 */
    readonly BlendSpaceResource: BlendSpaceResource;
    /** 以类型名 CPUTexture 查询时返回的资源类型。 */
    readonly CPUTexture: CPUTexture;
    /** 以类型名 CascadeParticleSystem 查询时返回的资源类型。 */
    readonly CascadeParticleSystem: CascadeParticleSystem;
    /** 以类型名 ColorLUT 查询时返回的资源类型。 */
    readonly ColorLUT: ColorLUT;
    /** 以类型名 Font 查询时返回的资源类型。 */
    readonly Font: Font;
    /** 以类型名 Image 查询时返回的资源类型。 */
    readonly Image: Image;
    /** 以类型名 JSONFile 查询时返回的资源类型。 */
    readonly JSONFile: JSONFile;
    /** 以类型名 Material 查询时返回的资源类型。 */
    readonly Material: Material;
    /** 以类型名 Model 查询时返回的资源类型。 */
    readonly Model: Model;
    /** 以类型名 ObjectAnimation 查询时返回的资源类型。 */
    readonly ObjectAnimation: ObjectAnimation;
    /** 以类型名 ParticleEffect 查询时返回的资源类型。 */
    readonly ParticleEffect: ParticleEffect;
    /** 以类型名 ParticleEffect2D 查询时返回的资源类型。 */
    readonly ParticleEffect2D: ParticleEffect2D;
    /** 以类型名 PrefabResource 查询时返回的资源类型。 */
    readonly PrefabResource: PrefabResource;
    /** 以类型名 Resource 查询时返回的资源类型。 */
    readonly Resource: Resource;
    /** 以类型名 ResourceWithMetadata 查询时返回的资源类型。 */
    readonly ResourceWithMetadata: ResourceWithMetadata;
    /** 以类型名 Sound 查询时返回的资源类型。 */
    readonly Sound: Sound;
    /** 以类型名 Sprite2D 查询时返回的资源类型。 */
    readonly Sprite2D: Sprite2D;
    /** 以类型名 SpriteSheet2D 查询时返回的资源类型。 */
    readonly SpriteSheet2D: SpriteSheet2D;
    /** 以类型名 SurfaceShader 查询时返回的资源类型。 */
    readonly SurfaceShader: SurfaceShader;
    /** 以类型名 SvgResource 查询时返回的资源类型。 */
    readonly SvgResource: SvgResource;
    /** 以类型名 Technique 查询时返回的资源类型。 */
    readonly Technique: Technique;
    /** 以类型名 Texture 查询时返回的资源类型。 */
    readonly Texture: Texture;
    /** 以类型名 Texture2D 查询时返回的资源类型。 */
    readonly Texture2D: Texture2D;
    /** 以类型名 Texture2DArray 查询时返回的资源类型。 */
    readonly Texture2DArray: Texture2DArray;
    /** 以类型名 Texture3D 查询时返回的资源类型。 */
    readonly Texture3D: Texture3D;
    /** 以类型名 TextureCube 查询时返回的资源类型。 */
    readonly TextureCube: TextureCube;
    /** 以类型名 TmxFile2D 查询时返回的资源类型。 */
    readonly TmxFile2D: TmxFile2D;
    /** 以类型名 ValueAnimation 查询时返回的资源类型。 */
    readonly ValueAnimation: ValueAnimation;
    /** 以类型名 VideoTexture 查询时返回的资源类型。 */
    readonly VideoTexture: VideoTexture;
    /** 以类型名 VoxelModel 查询时返回的资源类型。 */
    readonly VoxelModel: VoxelModel;
    /** 以类型名 XMLFile 查询时返回的资源类型。 */
    readonly XMLFile: XMLFile;
}
/**
 * Animation set2D，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationSet2DInstance {
    private constructor();
    /** The AnimationSet2D number of animations. */
    get numAnimations(): number;
    /** Return AnimationSet2D number of animations. */
    GetNumAnimations(): number;
    /** Return AnimationSet2D animation. */
    GetAnimation(index: number): string;
}
/** 以 AnimationSet2DInstance 访问 AnimationSet2D 的属性和实例方法。 */
export type AnimationSet2D = AnimationSet2DInstance;
/**
 * Blend space resource，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BlendSpaceResourceInstance {
    private constructor();
    /** Return BlendSpaceResource blend space. */
    GetBlendSpace(): BlendSpaceBase;
}
/** 以 BlendSpaceResourceInstance 访问 BlendSpaceResource 的属性和实例方法。 */
export type BlendSpaceResource = BlendSpaceResourceInstance;
/**
 * CPU texture，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CPUTextureInstance {
    private constructor();
    /** The CPUTexture format. */
    get format(): number;
    /** 宽度。 */
    get width(): number;
    /** 高度。 */
    get height(): number;
    /** The CPUTexture number of mips. */
    get numMips(): number;
    /**
     * Return the format of the stored pixels. After a readback this is the GPU storage format, which is BGRA8
     * when the GPU does not support the texture's format.
     */
    GetFormat(): number;
    /** Return the pixel width of mip zero. */
    GetWidth(): number;
    /** Return the pixel height of mip zero. */
    GetHeight(): number;
    /** Return the number of stored mip levels. */
    GetNumMips(): number;
    /**
     * Save R32F/RGBA16F/RGBA32F bits as NPY (height, width, channels), without conversion or row flipping.
     * Return false for unsupported layout, format, mip or file write failure. Call during the readback callback.
     */
    SaveNPY(filePath: string, ...options: [level?: number]): boolean;
}
/** 以 CPUTextureInstance 访问 CPUTexture 的属性和实例方法。 */
export type CPUTexture = CPUTextureInstance;
/**
 * Cascade particle system resource，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CascadeParticleSystemResource {
    private constructor();
    /** Return CascadeParticleSystemResource number of emitters. */
    GetNumEmitters(): number;
}
/** 以 CascadeParticleSystemResource 访问 CascadeParticleSystem 的属性和实例方法。 */
export type CascadeParticleSystem = CascadeParticleSystemResource;
/**
 * Color LUT，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ColorLUTInstance {
    private constructor();
    /** The ColorLUT texture3D. */
    get texture3D(): Texture3D;
    /** The ColorLUT texture2D strip. */
    get texture2DStrip(): Texture2D;
    /** 尺寸或大小。 */
    get size(): number;
    /** The ColorLUT format. */
    get format(): number;
    /** The ColorLUT title. */
    get title(): string;
    /** Return ColorLUT texture3D. */
    GetTexture3D(): Texture3D;
    /** Return ColorLUT texture2D strip. */
    GetTexture2DStrip(): Texture2D;
    /** 返回当前大小。 */
    GetSize(): number;
    /** Return ColorLUT format. */
    GetFormat(): number;
    /** Return ColorLUT title. */
    GetTitle(): string;
    /** Sample ColorLUT CPU. */
    SampleCPU(input: Color): Color;
}
/** 以 ColorLUTInstance 访问 ColorLUT 的属性和实例方法。 */
export type ColorLUT = ColorLUTInstance;
/**
 * Font，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FontInstance {
    private constructor();
    /** The Font absolute glyph offset. */
    get absoluteGlyphOffset(): IntVector2;
    /** Set the Font absolute glyph offset. */
    set absoluteGlyphOffset(value: IntVector2);
    /** The Font scaled glyph offset. */
    get scaledGlyphOffset(): Vector2;
    /** Set the Font scaled glyph offset. */
    set scaledGlyphOffset(value: Vector2);
    /** The Font font type. */
    get fontType(): number;
    /** Set Font absolute glyph offset. */
    SetAbsoluteGlyphOffset(offset: IntVector2): void;
    /** Set Font scaled glyph offset. */
    SetScaledGlyphOffset(offset: Vector2): void;
    /** Return Font absolute glyph offset. */
    GetAbsoluteGlyphOffset(): IntVector2;
    /** Return Font scaled glyph offset. */
    GetScaledGlyphOffset(): Vector2;
    /** Return Font total glyph offset. */
    GetTotalGlyphOffset(pointSize: number): IntVector2;
    /** Return Font font type. */
    GetFontType(): number;
    /** Check whether Font is SDF font. */
    IsSDFFont(): boolean;
}
/** 以 FontInstance 访问 Font 的属性和实例方法。 */
export type Font = FontInstance;
/**
 * Object animation，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ObjectAnimationInstance {
    private constructor();
    /** Add ObjectAnimation attribute animation. */
    AddAttributeAnimation(name: string, attributeAnimation: ValueAnimation, ...options: [wrapMode?: number, speed?: number]): void;
    /** Remove ObjectAnimation attribute animation. */
    RemoveAttributeAnimation(name: string): void;
    /** Return ObjectAnimation attribute animation. */
    GetAttributeAnimation(name: string): ValueAnimation;
    /** Return ObjectAnimation attribute animation wrap mode. */
    GetAttributeAnimationWrapMode(name: string): number;
    /** Return ObjectAnimation attribute animation speed. */
    GetAttributeAnimationSpeed(name: string): number;
    /** 创建使用默认参数的 ObjectAnimation。 */
    static new(): ObjectAnimation;
    /** Remove ObjectAnimation attribute animation by value animation. */
    RemoveAttributeAnimationByValueAnimation(attributeAnimation: ValueAnimation): void;
}
/** 以 ObjectAnimationInstance 访问 ObjectAnimation 的属性和实例方法。 */
export type ObjectAnimation = ObjectAnimationInstance;
/** 创建使用默认参数的 ObjectAnimation。 */
export declare function ObjectAnimation(): ObjectAnimation;
/**
 * Particle effect，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ParticleEffectInstance {
    private constructor();
    /** The ParticleEffect material. */
    get material(): Material;
    /** Set the ParticleEffect material. */
    set material(value: Material);
    /** The ParticleEffect number of particles. */
    get numParticles(): number;
    /** Set the ParticleEffect number of particles. */
    set numParticles(value: number);
    /** 是否在不可见时继续更新。 */
    get updateInvisible(): boolean;
    /** Enable or disable update invisible for ParticleEffect. */
    set updateInvisible(value: boolean);
    /** 是否使用相对坐标。 */
    get relative(): boolean;
    /** Enable or disable relative for ParticleEffect. */
    set relative(value: boolean);
    /** 是否应用缩放。 */
    get scaled(): boolean;
    /** Enable or disable scaled for ParticleEffect. */
    set scaled(value: boolean);
    /** 是否经过排序。 */
    get sorted(): boolean;
    /** Enable or disable sorted for ParticleEffect. */
    set sorted(value: boolean);
    /** 是否保持固定屏幕尺寸。 */
    get fixedScreenSize(): boolean;
    /** Enable or disable fixed screen size for ParticleEffect. */
    set fixedScreenSize(value: boolean);
    /** The ParticleEffect animation lod bias. */
    get animationLodBias(): number;
    /** Set the ParticleEffect animation lod bias. */
    set animationLodBias(value: number);
    /** The ParticleEffect emitter type. */
    get emitterType(): number;
    /** Set the ParticleEffect emitter type. */
    set emitterType(value: number);
    /** The ParticleEffect emitter size. */
    get emitterSize(): Vector3;
    /** Set the ParticleEffect emitter size. */
    set emitterSize(value: Vector3);
    /** The ParticleEffect minimum direction. */
    get minDirection(): Vector3;
    /** Set the ParticleEffect minimum direction. */
    set minDirection(value: Vector3);
    /** The ParticleEffect maximum direction. */
    get maxDirection(): Vector3;
    /** Set the ParticleEffect maximum direction. */
    set maxDirection(value: Vector3);
    /** The ParticleEffect constant force. */
    get constantForce(): Vector3;
    /** Set the ParticleEffect constant force. */
    set constantForce(value: Vector3);
    /** The ParticleEffect damping force. */
    get dampingForce(): number;
    /** Set the ParticleEffect damping force. */
    set dampingForce(value: number);
    /** The ParticleEffect active time. */
    get activeTime(): number;
    /** Set the ParticleEffect active time. */
    set activeTime(value: number);
    /** The ParticleEffect inactive time. */
    get inactiveTime(): number;
    /** Set the ParticleEffect inactive time. */
    set inactiveTime(value: number);
    /** The ParticleEffect minimum emission rate. */
    get minEmissionRate(): number;
    /** Set the ParticleEffect minimum emission rate. */
    set minEmissionRate(value: number);
    /** The ParticleEffect maximum emission rate. */
    get maxEmissionRate(): number;
    /** Set the ParticleEffect maximum emission rate. */
    set maxEmissionRate(value: number);
    /** The ParticleEffect minimum particle size. */
    get minParticleSize(): Vector2;
    /** Set the ParticleEffect minimum particle size. */
    set minParticleSize(value: Vector2);
    /** The ParticleEffect maximum particle size. */
    get maxParticleSize(): Vector2;
    /** Set the ParticleEffect maximum particle size. */
    set maxParticleSize(value: Vector2);
    /** The ParticleEffect minimum time to live. */
    get minTimeToLive(): number;
    /** Set the ParticleEffect minimum time to live. */
    set minTimeToLive(value: number);
    /** The ParticleEffect maximum time to live. */
    get maxTimeToLive(): number;
    /** Set the ParticleEffect maximum time to live. */
    set maxTimeToLive(value: number);
    /** The ParticleEffect minimum velocity. */
    get minVelocity(): number;
    /** Set the ParticleEffect minimum velocity. */
    set minVelocity(value: number);
    /** The ParticleEffect maximum velocity. */
    get maxVelocity(): number;
    /** Set the ParticleEffect maximum velocity. */
    set maxVelocity(value: number);
    /** The ParticleEffect minimum rotation. */
    get minRotation(): number;
    /** Set the ParticleEffect minimum rotation. */
    set minRotation(value: number);
    /** The ParticleEffect maximum rotation. */
    get maxRotation(): number;
    /** Set the ParticleEffect maximum rotation. */
    set maxRotation(value: number);
    /** The ParticleEffect minimum rotation speed. */
    get minRotationSpeed(): number;
    /** Set the ParticleEffect minimum rotation speed. */
    set minRotationSpeed(value: number);
    /** The ParticleEffect maximum rotation speed. */
    get maxRotationSpeed(): number;
    /** Set the ParticleEffect maximum rotation speed. */
    set maxRotationSpeed(value: number);
    /** The ParticleEffect size add. */
    get sizeAdd(): number;
    /** Set the ParticleEffect size add. */
    set sizeAdd(value: number);
    /** The ParticleEffect size mul. */
    get sizeMul(): number;
    /** Set the ParticleEffect size mul. */
    set sizeMul(value: number);
    /** The ParticleEffect number of color frames. */
    get numColorFrames(): number;
    /** Set the ParticleEffect number of color frames. */
    set numColorFrames(value: number);
    /** The ParticleEffect number of texture frames. */
    get numTextureFrames(): number;
    /** Set the ParticleEffect number of texture frames. */
    set numTextureFrames(value: number);
    /** 指定绘制时使用的材质。 */
    SetMaterial(material: Material): void;
    /** Set ParticleEffect number of particles. */
    SetNumParticles(num: number): void;
    /** Set ParticleEffect update invisible. */
    SetUpdateInvisible(enable: boolean): void;
    /** Set ParticleEffect relative. */
    SetRelative(enable: boolean): void;
    /** Set ParticleEffect scaled. */
    SetScaled(enable: boolean): void;
    /** Set ParticleEffect sorted. */
    SetSorted(enable: boolean): void;
    /** Set ParticleEffect fixed screen size. */
    SetFixedScreenSize(enable: boolean): void;
    /** Set ParticleEffect animation lod bias. */
    SetAnimationLodBias(lodBias: number): void;
    /** Set ParticleEffect emitter type. */
    SetEmitterType(typeValue: number): void;
    /** Set ParticleEffect emitter size. */
    SetEmitterSize(size: Vector3): void;
    /** Set ParticleEffect minimum direction. */
    SetMinDirection(direction: Vector3): void;
    /** Set ParticleEffect maximum direction. */
    SetMaxDirection(direction: Vector3): void;
    /** Set ParticleEffect constant force. */
    SetConstantForce(force: Vector3): void;
    /** Set ParticleEffect damping force. */
    SetDampingForce(force: number): void;
    /** Set ParticleEffect active time. */
    SetActiveTime(time: number): void;
    /** Set ParticleEffect inactive time. */
    SetInactiveTime(time: number): void;
    /** Set ParticleEffect minimum emission rate. */
    SetMinEmissionRate(rate: number): void;
    /** Set ParticleEffect maximum emission rate. */
    SetMaxEmissionRate(rate: number): void;
    /** Set ParticleEffect minimum particle size. */
    SetMinParticleSize(size: Vector2): void;
    /** Set ParticleEffect maximum particle size. */
    SetMaxParticleSize(size: Vector2): void;
    /** Set ParticleEffect minimum time to live. */
    SetMinTimeToLive(time: number): void;
    /** Set ParticleEffect maximum time to live. */
    SetMaxTimeToLive(time: number): void;
    /** Set ParticleEffect minimum velocity. */
    SetMinVelocity(velocity: number): void;
    /** Set ParticleEffect maximum velocity. */
    SetMaxVelocity(velocity: number): void;
    /** Set ParticleEffect minimum rotation. */
    SetMinRotation(rotation: number): void;
    /** Set ParticleEffect maximum rotation. */
    SetMaxRotation(rotation: number): void;
    /** Set ParticleEffect minimum rotation speed. */
    SetMinRotationSpeed(speed: number): void;
    /** Set ParticleEffect maximum rotation speed. */
    SetMaxRotationSpeed(speed: number): void;
    /** Set ParticleEffect size add. */
    SetSizeAdd(sizeAdd: number): void;
    /** Set ParticleEffect size mul. */
    SetSizeMul(sizeMul: number): void;
    /** Add ParticleEffect color time. */
    AddColorTime(color: Color, time: number): void;
    /** Add ParticleEffect color frame. */
    AddColorFrame(colorFrame: ColorFrame): void;
    /** Remove ParticleEffect color frame. */
    RemoveColorFrame(index: number): void;
    /** Set ParticleEffect color frame. */
    SetColorFrame(index: number, colorFrame: ColorFrame): void;
    /** Set ParticleEffect number of color frames. */
    SetNumColorFrames(numberValue: number): void;
    /** Sort ParticleEffect color frames. */
    SortColorFrames(): void;
    /** Add ParticleEffect texture time. */
    AddTextureTime(uv: Rect, time: number): void;
    /** Add ParticleEffect texture frame. */
    AddTextureFrame(textureFrame: TextureFrame): void;
    /** Remove ParticleEffect texture frame. */
    RemoveTextureFrame(index: number): void;
    /** Set ParticleEffect texture frame. */
    SetTextureFrame(index: number, textureFrame: TextureFrame): void;
    /** Set ParticleEffect number of texture frames. */
    SetNumTextureFrames(numberValue: number): void;
    /** Sort ParticleEffect texture frames. */
    SortTextureFrames(): void;
    /** 创建当前对象的副本。 */
    Clone(...options: [cloneName?: string]): ParticleEffect;
    /** 返回指定的渲染材质。 */
    GetMaterial(): Material;
    /** Return ParticleEffect number of particles. */
    GetNumParticles(): number;
    /** Return ParticleEffect update invisible. */
    GetUpdateInvisible(): boolean;
    /** 判断是否使用相对坐标。 */
    IsRelative(): boolean;
    /** 判断是否应用缩放。 */
    IsScaled(): boolean;
    /** 判断是否经过排序。 */
    IsSorted(): boolean;
    /** 判断是否保持固定屏幕尺寸。 */
    IsFixedScreenSize(): boolean;
    /** Return ParticleEffect animation lod bias. */
    GetAnimationLodBias(): number;
    /** Return ParticleEffect emitter type. */
    GetEmitterType(): number;
    /** Return ParticleEffect emitter size. */
    GetEmitterSize(): Vector3;
    /** Return ParticleEffect minimum direction. */
    GetMinDirection(): Vector3;
    /** Return ParticleEffect maximum direction. */
    GetMaxDirection(): Vector3;
    /** Return ParticleEffect constant force. */
    GetConstantForce(): Vector3;
    /** Return ParticleEffect damping force. */
    GetDampingForce(): number;
    /** Return ParticleEffect active time. */
    GetActiveTime(): number;
    /** Return ParticleEffect inactive time. */
    GetInactiveTime(): number;
    /** Return ParticleEffect minimum emission rate. */
    GetMinEmissionRate(): number;
    /** Return ParticleEffect maximum emission rate. */
    GetMaxEmissionRate(): number;
    /** Return ParticleEffect minimum particle size. */
    GetMinParticleSize(): Vector2;
    /** Return ParticleEffect maximum particle size. */
    GetMaxParticleSize(): Vector2;
    /** Return ParticleEffect minimum time to live. */
    GetMinTimeToLive(): number;
    /** Return ParticleEffect maximum time to live. */
    GetMaxTimeToLive(): number;
    /** Return ParticleEffect minimum velocity. */
    GetMinVelocity(): number;
    /** Return ParticleEffect maximum velocity. */
    GetMaxVelocity(): number;
    /** Return ParticleEffect minimum rotation. */
    GetMinRotation(): number;
    /** Return ParticleEffect maximum rotation. */
    GetMaxRotation(): number;
    /** Return ParticleEffect minimum rotation speed. */
    GetMinRotationSpeed(): number;
    /** Return ParticleEffect maximum rotation speed. */
    GetMaxRotationSpeed(): number;
    /** Return ParticleEffect size add. */
    GetSizeAdd(): number;
    /** Return ParticleEffect size mul. */
    GetSizeMul(): number;
    /** Return ParticleEffect number of color frames. */
    GetNumColorFrames(): number;
    /** Return ParticleEffect color frame. */
    GetColorFrame(index: number): ColorFrame;
    /** Return ParticleEffect number of texture frames. */
    GetNumTextureFrames(): number;
    /** Return ParticleEffect texture frame. */
    GetTextureFrame(index: number): TextureFrame;
    /** 创建使用默认参数的 ParticleEffect。 */
    static new(): ParticleEffect;
}
/** 以 ParticleEffectInstance 访问 ParticleEffect 的属性和实例方法。 */
export type ParticleEffect = ParticleEffectInstance;
/** 创建使用默认参数的 ParticleEffect。 */
export declare function ParticleEffect(): ParticleEffect;
/**
 * Particle effect2D，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ParticleEffect2DInstance {
    private constructor();
    /** 创建当前对象的副本。 */
    Clone(...options: [cloneName?: string]): ParticleEffect2D;
}
/** 以 ParticleEffect2DInstance 访问 ParticleEffect2D 的属性和实例方法。 */
export type ParticleEffect2D = ParticleEffect2DInstance;
/**
 * Prefab resource，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PrefabResourceInstance {
    private constructor();
    /** Return the prefab's root node element. */
    GetRootElement(): XMLElement;
    /** Return the XML resource that owns the prefab definition. */
    GetXMLFile(): XMLFile;
}
/** 以 PrefabResourceInstance 访问 PrefabResource 的属性和实例方法。 */
export type PrefabResource = PrefabResourceInstance;
/**
 * Resource with metadata，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ResourceWithMetadataInstance {
    private constructor();
    /** Remove ResourceWithMetadata metadata. */
    RemoveMetadata(name: string): void;
    /** Remove ResourceWithMetadata all metadata. */
    RemoveAllMetadata(): void;
    /** Return ResourceWithMetadata metadata. */
    GetMetadata(name: string): Variant;
    /** Check for metadata on ResourceWithMetadata. */
    HasMetadata(): boolean;
    /** Add ResourceWithMetadata metadata. */
    AddMetadata(name: string, value: Variant): void;
}
/** 以 ResourceWithMetadataInstance 访问 ResourceWithMetadata 的属性和实例方法。 */
export type ResourceWithMetadata = ResourceWithMetadataInstance;
/**
 * Sprite2D，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Sprite2DInstance {
    private constructor();
    /** The Sprite2D texture. */
    get texture(): Texture2D;
    /** Set the Sprite2D texture. */
    set texture(value: Texture2D);
    /** The Sprite2D rectangle. */
    get rectangle(): IntRect;
    /** Set the Sprite2D rectangle. */
    set rectangle(value: IntRect);
    /** The Sprite2D hot spot. */
    get hotSpot(): Vector2;
    /** Set the Sprite2D hot spot. */
    set hotSpot(value: Vector2);
    /** The Sprite2D offset. */
    get offset(): IntVector2;
    /** Set the Sprite2D offset. */
    set offset(value: IntVector2);
    /** The Sprite2D texture edge offset. */
    get textureEdgeOffset(): number;
    /** Set the Sprite2D texture edge offset. */
    set textureEdgeOffset(value: number);
    /** The Sprite2D sprite sheet. */
    get spriteSheet(): SpriteSheet2D;
    /** Set the Sprite2D sprite sheet. */
    set spriteSheet(value: SpriteSheet2D);
    /** 绑定绘制所用的纹理资源。 */
    SetTexture(texture: Texture2D): void;
    /** Set Sprite2D rectangle. */
    SetRectangle(rectangle: IntRect): void;
    /** Set Sprite2D hot spot. */
    SetHotSpot(hotSpot: Vector2): void;
    /** Set Sprite2D offset. */
    SetOffset(offset: IntVector2): void;
    /** Set Sprite2D texture edge offset. */
    SetTextureEdgeOffset(offset: number): void;
    /** Set Sprite2D sprite sheet. */
    SetSpriteSheet(spriteSheet: SpriteSheet2D): void;
    /** 读取绑定的纹理资源。 */
    GetTexture(): Texture2D;
    /** Return Sprite2D rectangle. */
    GetRectangle(): IntRect;
    /** Return Sprite2D hot spot. */
    GetHotSpot(): Vector2;
    /** Return Sprite2D offset. */
    GetOffset(): IntVector2;
    /** Return Sprite2D texture edge offset. */
    GetTextureEdgeOffset(): number;
    /** Return Sprite2D sprite sheet. */
    GetSpriteSheet(): SpriteSheet2D;
}
/** 以 Sprite2DInstance 访问 Sprite2D 的属性和实例方法。 */
export type Sprite2D = Sprite2DInstance;
/**
 * Sprite sheet2D，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SpriteSheet2DInstance {
    private constructor();
    /** The SpriteSheet2D texture. */
    get texture(): Texture2D;
    /** Set the SpriteSheet2D texture. */
    set texture(value: Texture2D);
    /** 绑定绘制所用的纹理资源。 */
    SetTexture(texture: Texture2D): void;
    /** 读取绑定的纹理资源。 */
    GetTexture(): Texture2D;
    /** Return SpriteSheet2D sprite. */
    GetSprite(name: string): Sprite2D;
    /** Define SpriteSheet2D sprite. */
    DefineSprite(...args: [name: string, rectangle: IntRect]): void;
    /** Define SpriteSheet2D sprite. */
    DefineSprite(...args: [name: string, rectangle: IntRect, hotSpot: Vector2]): void;
}
/** 以 SpriteSheet2DInstance 访问 SpriteSheet2D 的属性和实例方法。 */
export type SpriteSheet2D = SpriteSheet2DInstance;
/**
 * Surface shader，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SurfaceShaderInstance {
    private constructor();
}
/** 以 SurfaceShaderInstance 访问 SurfaceShader 的属性和实例方法。 */
export type SurfaceShader = SurfaceShaderInstance;
/**
 * Svg resource，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SvgResourceInstance {
    private constructor();
}
/** 以 SvgResourceInstance 访问 SvgResource 的属性和实例方法。 */
export type SvgResource = SvgResourceInstance;
/**
 * Technique，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TechniqueInstance {
    private constructor();
    /** 是否受当前运行时支持。 */
    get supported(): boolean;
    /** 是否使用桌面模式。 */
    get desktop(): boolean;
    /** The Technique number of passes. */
    get numPasses(): number;
    /** Set Technique is desktop. */
    SetIsDesktop(enable: boolean): void;
    /** Create Technique pass. */
    CreatePass(passName: string): Pass;
    /** Remove Technique pass. */
    RemovePass(passName: string): void;
    /** Release Technique shaders. */
    ReleaseShaders(): void;
    /** 创建当前对象的副本。 */
    Clone(...options: [cloneName?: string]): Technique;
    /** Check for pass on Technique. */
    HasPass(typeValue: string): boolean;
    /** Return Technique pass. */
    GetPass(typeValue: string): Pass;
    /** Return Technique supported pass. */
    GetSupportedPass(typeValue: string): Pass;
    /** 判断是否受当前运行时支持。 */
    IsSupported(): boolean;
    /** 判断是否使用桌面模式。 */
    IsDesktop(): boolean;
    /** Return Technique number of passes. */
    GetNumPasses(): number;
    /** Return a snapshot of the current pass names. */
    GetPassTypes(): ReadonlyArray<string>;
    /** Return a snapshot of current passes; Lua retains each Pass until its handle is collected. */
    GetPasses(): ReadonlyArray<Pass>;
}
/** 以 TechniqueInstance 访问 Technique 的属性和实例方法。 */
export type Technique = TechniqueInstance;
/**
 * Texture2D array，继承自 Texture。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Texture2DArrayInstance {
    private constructor();
    /** The Texture2DArray layers. */
    get layers(): number;
    /** Set the Texture2DArray layers. */
    set layers(value: number);
    /** Set Texture2DArray layers. */
    SetLayers(layers: number): void;
    /**
     * Set layers, size in pixels, format and usage. Zero layers preserves the existing count.
     * Replaces old resources and surfaces. Depth-stencil arrays have one mip and a surface per layer.
     * Return false for invalid dimensions or unsupported device configurations.
     */
    SetSize(layers: number, width: number, height: number, format: number, ...options: [usage?: number]): boolean;
    /** Set Texture2DArray data. */
    SetData(layer: number, image: Image, ...options: [useAlpha?: boolean]): boolean;
    /** Return Texture2DArray layers. */
    GetLayers(): number;
    /** 创建使用默认参数的 Texture2DArray。 */
    static new(): Texture2DArray;
}
/** 以 Texture2DArrayInstance 访问 Texture2DArray 的属性和实例方法。 */
export type Texture2DArray = Texture2DArrayInstance;
/** 创建使用默认参数的 Texture2DArray。 */
export declare function Texture2DArray(): Texture2DArray;
/**
 * Texture3D，继承自 Texture。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Texture3DInstance {
    private constructor();
    /** Set Texture3D size. */
    SetSize(width: number, height: number, depth: number, format: number, ...options: [usage?: number]): boolean;
    /** Set Texture3D data. */
    SetData(image: Image, ...options: [useAlpha?: boolean]): boolean;
    /** 创建使用默认参数的 Texture3D。 */
    static new(): Texture3D;
}
/** 以 Texture3DInstance 访问 Texture3D 的属性和实例方法。 */
export type Texture3D = Texture3DInstance;
/** 创建使用默认参数的 Texture3D。 */
export declare function Texture3D(): Texture3D;
/**
 * Tmx file2D，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TmxFile2DInstance {
    private constructor();
    /** The TmxFile2D edge offset. */
    get edgeOffset(): number;
    /** Set TmxFile2D sprite texture edge offset. */
    SetSpriteTextureEdgeOffset(offset: number): void;
    /** Return TmxFile2D sprite texture edge offset. */
    GetSpriteTextureEdgeOffset(): number;
}
/** 以 TmxFile2DInstance 访问 TmxFile2D 的属性和实例方法。 */
export type TmxFile2D = TmxFile2DInstance;
/**
 * Value animation，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ValueAnimationInstance {
    private constructor();
    /** The ValueAnimation interpolation method. */
    get interpolationMethod(): number;
    /** Set the ValueAnimation interpolation method. */
    set interpolationMethod(value: number);
    /** The ValueAnimation spline tension. */
    get splineTension(): number;
    /** Set the ValueAnimation spline tension. */
    set splineTension(value: number);
    /** The ValueAnimation value type. */
    get valueType(): number;
    /** Set the ValueAnimation value type. */
    set valueType(value: number);
    /** Set ValueAnimation interpolation method. */
    SetInterpolationMethod(method: number): void;
    /** Set ValueAnimation spline tension. */
    SetSplineTension(tension: number): void;
    /** Set ValueAnimation value type. */
    SetValueType(valueType: number): void;
    /** Return ValueAnimation interpolation method. */
    GetInterpolationMethod(): number;
    /** Return ValueAnimation spline tension. */
    GetSplineTension(): number;
    /** Return ValueAnimation value type. */
    GetValueType(): number;
    /** 创建使用默认参数的 ValueAnimation。 */
    static new(): ValueAnimation;
    /** Set ValueAnimation key frame. */
    SetKeyFrame(time: number, value: Variant): boolean;
    /** Set ValueAnimation event frame. */
    SetEventFrame(...args: [time: number, eventType: string]): void;
    /** Set ValueAnimation event frame. */
    SetEventFrame(...args: [time: number, eventType: string, eventData: VariantMap]): void;
}
/** 以 ValueAnimationInstance 访问 ValueAnimation 的属性和实例方法。 */
export type ValueAnimation = ValueAnimationInstance;
/** 创建使用默认参数的 ValueAnimation。 */
export declare function ValueAnimation(): ValueAnimation;
/**
 * Video texture，继承自 Texture2D。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VideoTextureInstance {
    private constructor();
    /** The VideoTexture video width. */
    get videoWidth(): number;
    /** The VideoTexture video height. */
    get videoHeight(): number;
    /** Initialize on VideoTexture using width, height. */
    Initialize(width: number, height: number): boolean;
    /** Notify update on VideoTexture. */
    NotifyUpdate(): void;
    /** Return VideoTexture video width. */
    GetVideoWidth(): number;
    /** Return VideoTexture video height. */
    GetVideoHeight(): number;
    /** 创建使用默认参数的 VideoTexture。 */
    static new(): VideoTexture;
}
/** 以 VideoTextureInstance 访问 VideoTexture 的属性和实例方法。 */
export type VideoTexture = VideoTextureInstance;
/** 创建使用默认参数的 VideoTexture。 */
export declare function VideoTexture(): VideoTexture;
/**
 * Voxel model，继承自 Resource。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelModelInstance {
    private constructor();
    /** The VoxelModel dimensions. */
    get dimensions(): IntVector3;
    /** The VoxelModel voxel count. */
    get voxelCount(): number;
    /** Return VoxelModel dimensions. */
    GetDimensions(): IntVector3;
    /** Return VoxelModel index at. */
    GetIndexAt(x: number, y: number, z: number): number;
    /** Return VoxelModel palette color. */
    GetPaletteColor(index: number): Color;
    /** Check whether VoxelModel is palette index used. */
    IsPaletteIndexUsed(index: number): boolean;
    /** Return VoxelModel voxel count. */
    GetVoxelCount(): number;
}
/** 以 VoxelModelInstance 访问 VoxelModel 的属性和实例方法。 */
export type VoxelModel = VoxelModelInstance;
/**
 * 按时间排列的位置、旋转和缩放关键帧。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationTrackInstance {
    private constructor();
    /** 对象名称。 */
    get name(): string;
    /** unsigned char */
    get channelMask(): number;
    /** The AnimationTrack number of key frames. */
    get numKeyFrames(): number;
    /** Remove AnimationTrack key frame. */
    RemoveKeyFrame(index: number): void;
    /** Remove AnimationTrack all key frames. */
    RemoveAllKeyFrames(): void;
    /** Return AnimationTrack number of key frames. */
    GetNumKeyFrames(): number;
    /** 名称的哈希值。 */
    get nameHash(): StringHash;
}
/** 按时间排列的位置、旋转和缩放关键帧。 */
export type AnimationTrack = AnimationTrackInstance;
/**
 * 在指定动画时间发出事件的触发点。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationTriggerPointInstance {
    private constructor();
    /** 时间值。 */
    get time(): number;
    /** 随场景保存的附加数据。 */
    get data(): Variant;
    /** 创建使用默认参数的 AnimationTriggerPoint。 */
    static new(): AnimationTriggerPoint;
}
/** 在指定动画时间发出事件的触发点。 */
export type AnimationTriggerPoint = AnimationTriggerPointInstance;
/** 创建使用默认参数的 AnimationTriggerPoint。 */
export declare function AnimationTriggerPoint(): AnimationTriggerPoint;
/**
 * Animation control，用于配置动画和骨骼数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationControlInstance {
    private constructor();
    /** 对象名称。 */
    get name(): string;
    /** The AnimationControl speed. */
    get speed(): number;
    /** The AnimationControl target weight. */
    get targetWeight(): number;
    /** The AnimationControl fade time. */
    get fadeTime(): number;
    /** The AnimationControl auto fade time. */
    get autoFadeTime(): number;
    /** 是否在完成后自动移除。 */
    get removeOnCompletion(): boolean;
    /** 创建使用默认参数的 AnimationControl。 */
    static new(): AnimationControl;
    /** The AnimationControl hash. */
    get hash(): StringHash;
}
/** 以 AnimationControlInstance 访问 AnimationControl 的属性和实例方法。 */
export type AnimationControl = AnimationControlInstance;
/** 创建使用默认参数的 AnimationControl。 */
export declare function AnimationControl(): AnimationControl;
/**
 * Root motion delta，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RootMotionDeltaInstance {
    private constructor();
    /** The RootMotionDelta translation. */
    get translation(): Vector3;
    /** 相对父级的旋转。 */
    get rotation(): Quaternion;
    /** The RootMotionDelta position weights. */
    get positionWeights(): Vector3;
    /** The RootMotionDelta rotation weight. */
    get rotationWeight(): number;
    /** The RootMotionDelta channels. */
    get channels(): number;
    /** 持续时间。 */
    get duration(): number;
    /** The RootMotionDelta sequence. */
    get sequence(): number;
    /** Check whether RootMotionDelta is identity. */
    IsIdentity(): boolean;
}
/** 以 RootMotionDeltaInstance 访问 RootMotionDelta 的属性和实例方法。 */
export type RootMotionDelta = RootMotionDeltaInstance;
/**
 * Animation blend weight，用于配置动画和骨骼数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AnimationBlendWeightInstance {
    private constructor();
    /** The AnimationBlendWeight animation path. */
    get animationPath(): string;
    /** The AnimationBlendWeight weight. */
    get weight(): number;
    /** The AnimationBlendWeight speed. */
    get speed(): number;
    /** 创建使用默认参数的 AnimationBlendWeight。 */
    static new(): AnimationBlendWeight;
    /** 用 path、w、s 创建 AnimationBlendWeight。 */
    static new(path: string, w: number, ...options: [s?: number]): AnimationBlendWeight;
}
/** 以 AnimationBlendWeightInstance 访问 AnimationBlendWeight 的属性和实例方法。 */
export type AnimationBlendWeight = AnimationBlendWeightInstance;
/** 创建使用默认参数的 AnimationBlendWeight。 */
export declare function AnimationBlendWeight(): AnimationBlendWeight;
/** 用 path、w、s 创建 AnimationBlendWeight。 */
export declare function AnimationBlendWeight(path: string, w: number, ...options: [s?: number]): AnimationBlendWeight;
/**
 * Blend space base，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BlendSpaceBaseInstance {
    private constructor();
    /** The BlendSpaceBase blend space name. */
    get blendSpaceName(): string;
    /** Return BlendSpaceBase blend space name. */
    GetBlendSpaceName(): string;
    /** Return BlendSpaceBase blend space type. */
    GetBlendSpaceType(): string;
}
/** 以 BlendSpaceBaseInstance 访问 BlendSpaceBase 的属性和实例方法。 */
export type BlendSpaceBase = BlendSpaceBaseInstance;
/**
 * Blend space1 D，继承自 BlendSpaceBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BlendSpace1DInstance {
    private constructor();
    /** The BlendSpace1D parameter name. */
    get parameterName(): string;
    /** Return BlendSpace1D parameter name. */
    GetParameterName(): string;
    /** Add BlendSpace1D point. */
    AddPoint(value: number, animation: string, ...options: [speed?: number]): void;
    /** Clear BlendSpace1D points. */
    ClearPoints(): void;
}
/** 以 BlendSpace1DInstance 访问 BlendSpace1D 的属性和实例方法。 */
export type BlendSpace1D = BlendSpace1DInstance;
/**
 * Blend space2D，继承自 BlendSpaceBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BlendSpace2DInstance {
    private constructor();
    /** The BlendSpace2D parameter name X. */
    get parameterNameX(): string;
    /** The BlendSpace2D parameter name Y. */
    get parameterNameY(): string;
    /** Return BlendSpace2D parameter name X. */
    GetParameterNameX(): string;
    /** Return BlendSpace2D parameter name Y. */
    GetParameterNameY(): string;
    /** Add BlendSpace2D point. */
    AddPoint(x: number, y: number, animation: string, ...options: [speed?: number]): void;
    /** Clear BlendSpace2D points. */
    ClearPoints(): void;
    /** Build BlendSpace2D triangulation. */
    BuildTriangulation(): void;
}
/** 以 BlendSpace2DInstance 访问 BlendSpace2D 的属性和实例方法。 */
export type BlendSpace2D = BlendSpace2DInstance;
/**
 * Audio buffer，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioBufferInstance {
    private constructor();
    /** Sample rate in Hz. */
    get sampleRate(): number;
    /** Number of frames (0 after Release()). */
    get frames(): number;
    /** Duration in seconds. */
    get duration(): number;
    /** Whether Release() freed the samples. */
    get released(): boolean;
    /** Return one channel (0 left, 1 right) of an uncompressed Sound (8 or 16 bits) as a new buffer. */
    FromSound(sound: Sound, ...options: [channel?: number]): AudioBuffer;
    /** Return the sample rate in Hz. */
    GetSampleRate(): number;
    /** Return the number of frames (0 after Release()). */
    GetFrames(): number;
    /** Return the duration in seconds. */
    GetDuration(): number;
    /** Return whether Release() freed the samples. */
    IsReleased(): boolean;
    /** Return the largest absolute sample. */
    GetPeak(): number;
    /** Return a deep copy. */
    Clone(): AudioBuffer;
    /** Change the number of frames (at least 1, at most 120 seconds); new frames are silent. */
    Resize(frames: number): AudioBuffer;
    /** Return the sample at a frame index (0 to frames - 1). */
    GetSample(frame: number): number;
    /** Set the sample at a frame index (0 to frames - 1). */
    SetSample(frame: number, value: number): void;
    /** Free the samples now instead of waiting for the garbage collector; other operations raise errors afterwards. */
    Release(): void;
    /** Set every sample to a value. */
    Fill(value: number): AudioBuffer;
    /** Set every sample to its time in seconds. */
    Time(): AudioBuffer;
    /** Set every sample to its position in the buffer, frame / frames (0 to just below 1). */
    Position(): AudioBuffer;
    /**
     * Add source * gain starting at atSeconds; samples beyond the end are dropped, or with wrap continue from the
     * beginning (for loops). The source needs the same sample rate and may have any length.
     */
    Mix(source: AudioBuffer, ...options: [atSeconds?: number, gain?: number, wrap?: boolean]): AudioBuffer;
    /** Replace every sample by its sine. */
    Sin(): AudioBuffer;
    /** Replace every sample by its exponential. */
    Exp(): AudioBuffer;
    /** Raise every sample to a power. */
    Pow(exponent: number): AudioBuffer;
    /** Replace every sample by its absolute value. */
    Abs(): AudioBuffer;
    /** Replace every sample by its hyperbolic tangent. */
    Tanh(): AudioBuffer;
    /** Replace every sample by its fractional part, x - floor(x): wraps phases and times into periods. */
    Fract(): AudioBuffer;
    /** Clamp every sample to [min, max]. */
    Clamp(min: number, max: number): AudioBuffer;
    /**
     * Add random steps: a value drawn from [min, max) at the first frame and every interval seconds, held until the
     * next step.
     */
    AddSteps(random: RandomGenerator, interval: number, min: number, max: number): AudioBuffer;
    /** Multiply by e^(-t / tau), and by 1 - e^(-t / attack) when attack is above 0. */
    Decay(tau: number, ...options: [attack?: number]): AudioBuffer;
    /** Fade in linearly over inSeconds and out quadratically over outSeconds, each limited to half the buffer. */
    Fade(inSeconds: number, outSeconds: number): AudioBuffer;
    /** Replace x by tanh(x * drive) / tanh(drive). */
    SoftClip(drive: number): AudioBuffer;
    /** Scale so the largest absolute sample becomes peak; a silent buffer stays silent. */
    Normalize(...options: [peak?: number]): AudioBuffer;
    /**
     * Make a seamless loop seconds long: the samples beyond it are crossfaded into the beginning (equal power, or
     * linear when equalPower is false) and the buffer is cut to that length.
     */
    LoopCrossfade(seconds: number, ...options: [equalPower?: boolean]): AudioBuffer;
    /** 用 sampleRate、seconds 创建 AudioBuffer。 */
    static new(sampleRate: number, seconds: number): AudioBuffer;
    /** 创建使用默认参数的 AudioBuffer。 */
    static new(): AudioBuffer;
    /**
     * Create a 16-bit Sound, stereo with right (same frames and sample rate); samples beyond [-1, 1] are clamped and
     * non-finite samples raise an error.
     */
    ToSound(...args: []): Sound;
    /**
     * Create a 16-bit Sound, stereo with right (same frames and sample rate); samples beyond [-1, 1] are clamped and
     * non-finite samples raise an error.
     */
    ToSound(...args: [right: AudioBuffer]): Sound;
    /**
     * Create a 16-bit Sound, stereo with right (same frames and sample rate); samples beyond [-1, 1] are clamped and
     * non-finite samples raise an error.
     */
    ToSound(...args: [right: AudioBuffer, looped: boolean]): Sound;
    /** Add a constant or a buffer. */
    Add(...args: [value: number]): AudioBuffer;
    /** Add a constant or a buffer. */
    Add(...args: [value: AudioBuffer]): AudioBuffer;
    /** Multiply by a constant or a buffer. */
    Multiply(...args: [value: number]): AudioBuffer;
    /** Multiply by a constant or a buffer. */
    Multiply(...args: [value: AudioBuffer]): AudioBuffer;
    /**
     * Add gain * sin(multiplier * phase + offset), with the phase read per sample from a buffer: harmonics of one
     * phase without temporary buffers.
     */
    AddSin(phase: AudioBuffer, multiplier?: number, offset?: number, gain?: AudioLevel): AudioBuffer;
    /** Add white noise in [-gain, gain). */
    AddNoise(random: ApiMath.RandomGeneratorInstance, gain?: AudioLevel): AudioBuffer;
    /**
     * Add an oscillator (WAVE_SINE, WAVE_SAW, WAVE_SQUARE or WAVE_TRIANGLE, not band-limited). The phase is in
     * cycles and advances by frequency / sampleRate before each sample.
     */
    AddOscillator(wave: number, frequency: AudioLevel, phase?: number, gain?: AudioLevel): AudioBuffer;
    /**
     * Add decaying sines, one per mode { frequency (Hz), decay (time constant in seconds), amplitude }, each with a
     * random phase (zero without a generator); modes above 0.46 times the sample rate are skipped. The sum fades in
     * over attack seconds. For struck metal, glass and bells.
     */
    AddModes(modes: ReadonlyArray<ReadonlyArray<number>>, random?: ApiMath.RandomGeneratorInstance, attack?: number): AudioBuffer;
    /**
     * Add count grains of noise, each decaying as e^(-decay t / length). Options (default): from (0) and to (the
     * buffer's duration) bound the start times; fall (1) is the exponent of the start distribution, above 1 crowding
     * grains towards from; minLength (0.001) and maxLength (0.004, at most 120) in seconds; minGain (0.2) and maxGain
     * (1) with gainCurve (1) as the exponent of the amplitude distribution, above 1 making loud grains rarer;
     * gainDecay (0, off) is a time constant over which amplitudes fall with the start time; decay (4); wrap (false)
     * continues grains past the end from the beginning, for loops. For debris, sparks, droplets and rain.
     */
    AddGrains(random: ApiMath.RandomGeneratorInstance, count: number, options?: GrainOptions): AudioBuffer;
    /**
     * Filter with a biquad: BIQUAD_LOWPASS, BIQUAD_HIGHPASS or BIQUAD_BANDPASS (0 dB peak). The frequency is clamped
     * to [10, 0.47 * sampleRate]; q defaults to 0.7071. With a per-sample frequency or q, the coefficients are
     * recomputed every options.interval frames (default 32). With options.passes above 1 (default 1), the earlier
     * passes only warm the filter state up, so a looping buffer starts with the state its end leaves.
     */
    Biquad(kind: number, frequency: AudioLevel, q?: AudioLevel, options?: FilterOptions): AudioBuffer;
    /**
     * Filter with a one-pole lowpass, y += (x - y) * (1 - e^(-2 pi frequency / sampleRate)), starting from
     * options.initial (default 0). With a per-sample frequency the coefficient is recomputed every options.interval
     * frames (default 32).
     */
    OnePole(frequency: AudioLevel, options?: PoleOptions): AudioBuffer;
}
/** 以 AudioBufferInstance 访问 AudioBuffer 的属性和实例方法。 */
export type AudioBuffer = AudioBufferInstance;
/** 用 sampleRate、seconds 创建 AudioBuffer。 */
export declare function AudioBuffer(sampleRate: number, seconds: number): AudioBuffer;
/** 创建使用默认参数的 AudioBuffer。 */
export declare function AudioBuffer(): AudioBuffer;
/**
 * Audio gain effect，继承自 AudioEffect。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioGainEffectInstance {
    private constructor();
    /** Gain, 0 or more. */
    get gain(): number;
    /** Set gain for AudioGainEffect. Gain, 0 or more. */
    set gain(value: number);
    /** Set the gain (0 or more; other values are ignored). */
    SetGain(gain: number): void;
    /** Return the gain. */
    GetGain(): number;
    /** 用 gain 创建 AudioGainEffect。 */
    static new(...options: [gain?: number]): AudioGainEffect;
}
/** 以 AudioGainEffectInstance 访问 AudioGainEffect 的属性和实例方法。 */
export type AudioGainEffect = AudioGainEffectInstance;
/** 用 gain 创建 AudioGainEffect。 */
export declare function AudioGainEffect(...options: [gain?: number]): AudioGainEffect;
/**
 * Audio biquad effect，继承自 AudioEffect。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioBiquadEffectInstance {
    private constructor();
    /** Response: BIQUAD_LOWPASS, BIQUAD_HIGHPASS or BIQUAD_BANDPASS. */
    get type(): number;
    /** Set type for AudioBiquadEffect. Response: BIQUAD_LOWPASS, BIQUAD_HIGHPASS or BIQUAD_BANDPASS. */
    set type(value: number);
    /** Cutoff or centre frequency in Hz. */
    get frequency(): number;
    /** Set frequency for AudioBiquadEffect. Cutoff or centre frequency in Hz. */
    set frequency(value: number);
    /** Linear q. */
    get q(): number;
    /** Set q for AudioBiquadEffect. Linear q. */
    set q(value: number);
    /** Set the response. */
    SetType(typeValue: number): void;
    /** Return the response. */
    GetType(): number;
    /** Set the cutoff or centre frequency in Hz (above 0; other values are ignored). */
    SetFrequency(frequency: number): void;
    /** Return the cutoff or centre frequency in Hz. */
    GetFrequency(): number;
    /** Set the linear q (above 0; other values are ignored). For WebAudio's lowpass or highpass Q in dB, pass 10^(Q / 20). */
    SetQ(q: number): void;
    /** Return the linear q. */
    GetQ(): number;
    /** 创建使用默认参数的 AudioBiquadEffect。 */
    static new(): AudioBiquadEffect;
}
/** 以 AudioBiquadEffectInstance 访问 AudioBiquadEffect 的属性和实例方法。 */
export type AudioBiquadEffect = AudioBiquadEffectInstance;
/** 创建使用默认参数的 AudioBiquadEffect。 */
export declare function AudioBiquadEffect(): AudioBiquadEffect;
/**
 * Audio compressor effect，继承自 AudioEffect。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioCompressorEffectInstance {
    private constructor();
    /** Threshold in dB, -100 to 0. */
    get threshold(): number;
    /** Set threshold for AudioCompressorEffect. Threshold in dB, -100 to 0. */
    set threshold(value: number);
    /** Knee width in dB, 0 to 40. */
    get knee(): number;
    /** Set knee for AudioCompressorEffect. Knee width in dB, 0 to 40. */
    set knee(value: number);
    /** Ratio, 1 to 20. */
    get ratio(): number;
    /** Set ratio for AudioCompressorEffect. Ratio, 1 to 20. */
    set ratio(value: number);
    /** Attack time in seconds, 0 to 1. */
    get attack(): number;
    /** Set attack for AudioCompressorEffect. Attack time in seconds, 0 to 1. */
    set attack(value: number);
    /** Release time in seconds, 0 to 1. */
    get release(): number;
    /** Set release for AudioCompressorEffect. Release time in seconds, 0 to 1. */
    set release(value: number);
    /** Set the threshold in dB, -100 to 0. */
    SetThreshold(db: number): void;
    /** Return the threshold in dB. */
    GetThreshold(): number;
    /** Set the knee width in dB, 0 to 40. */
    SetKnee(db: number): void;
    /** Return the knee width in dB. */
    GetKnee(): number;
    /** Set the ratio, 1 to 20. */
    SetRatio(ratio: number): void;
    /** Return the ratio. */
    GetRatio(): number;
    /** Set the attack time in seconds, 0 to 1. */
    SetAttack(seconds: number): void;
    /** Return the attack time in seconds. */
    GetAttack(): number;
    /** Set the release time in seconds, 0 to 1. */
    SetRelease(seconds: number): void;
    /** Return the release time in seconds. */
    GetRelease(): number;
    /** 创建使用默认参数的 AudioCompressorEffect。 */
    static new(): AudioCompressorEffect;
}
/** 以 AudioCompressorEffectInstance 访问 AudioCompressorEffect 的属性和实例方法。 */
export type AudioCompressorEffect = AudioCompressorEffectInstance;
/** 创建使用默认参数的 AudioCompressorEffect。 */
export declare function AudioCompressorEffect(): AudioCompressorEffect;
/**
 * Audio soft clip effect，继承自 AudioEffect。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioSoftClipEffectInstance {
    private constructor();
    /** Threshold in [0, 1). */
    get threshold(): number;
    /** Set threshold for AudioSoftClipEffect. Threshold in [0, 1). */
    set threshold(value: number);
    /** Set the threshold in [0, 1) (other values are ignored). */
    SetThreshold(threshold: number): void;
    /** Return the threshold. */
    GetThreshold(): number;
    /** 用 threshold 创建 AudioSoftClipEffect。 */
    static new(...options: [threshold?: number]): AudioSoftClipEffect;
}
/** 以 AudioSoftClipEffectInstance 访问 AudioSoftClipEffect 的属性和实例方法。 */
export type AudioSoftClipEffect = AudioSoftClipEffectInstance;
/** 用 threshold 创建 AudioSoftClipEffect。 */
export declare function AudioSoftClipEffect(...options: [threshold?: number]): AudioSoftClipEffect;
/**
 * Audio reverb effect，继承自 AudioEffect。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioReverbEffectInstance {
    private constructor();
    /** Delay before the late reverb in seconds. */
    get preDelay(): number;
    /** Set pre delay for AudioReverbEffect. Delay before the late reverb in seconds. */
    set preDelay(value: number);
    /** Decay time (T60) in seconds. */
    get decayTime(): number;
    /** Set decay time for AudioReverbEffect. Decay time (T60) in seconds. */
    set decayTime(value: number);
    /** High-frequency damping, 0 to 0.95. */
    get damping(): number;
    /** Set damping for AudioReverbEffect. High-frequency damping, 0 to 0.95. */
    set damping(value: number);
    /** Room size, 0.1 to 3. */
    get roomSize(): number;
    /** Set room size for AudioReverbEffect. Room size, 0.1 to 3. */
    set roomSize(value: number);
    /** Stereo width, 0 to 1. */
    get width(): number;
    /** Set width for AudioReverbEffect. Stereo width, 0 to 1. */
    set width(value: number);
    /** Gain of the late reverb. */
    get lateGain(): number;
    /** Set late gain for AudioReverbEffect. Gain of the late reverb. */
    set lateGain(value: number);
    /** Set the delay before the late reverb, 0 to 0.5 seconds. */
    SetPreDelay(seconds: number): void;
    /** Return the pre-delay in seconds. */
    GetPreDelay(): number;
    /** Set the decay time (T60, the time to fall by 60 dB) of low frequencies, 0.1 to 30 seconds. */
    SetDecayTime(seconds: number): void;
    /** Return the decay time in seconds. */
    GetDecayTime(): number;
    /** Set how much faster high frequencies decay, 0 to 0.95: their decay time is decayTime * (1 - damping). */
    SetDamping(damping: number): void;
    /** Return the damping. */
    GetDamping(): number;
    /** Set the room size, 0.1 to 3: scales the delays (larger rooms have sparser, slower echoes); the decay time stays. */
    SetRoomSize(size: number): void;
    /** Return the room size. */
    GetRoomSize(): number;
    /** Set the stereo width of the reverb, 0 (mono) to 1. */
    SetWidth(width: number): void;
    /** Return the width. */
    GetWidth(): number;
    /** Set the gain of the late reverb (0 or more); the early reflections have their own gains. */
    SetLateGain(gain: number): void;
    /** Return the gain of the late reverb. */
    GetLateGain(): number;
    /** Remove the early reflections. */
    ClearReflections(): void;
    /** 创建使用默认参数的 AudioReverbEffect。 */
    static new(): AudioReverbEffect;
    /**
     * Replace the early reflections with a list of { time (s, 0 to 1), gain, pan (-1 left to 1 right) }, at most 32.
     * Each is a copy of the input after its time, panned with equal power. An empty list removes them.
     */
    SetReflections(reflections: ReadonlyArray<ReadonlyArray<number>>): void;
    /** Return the early reflections as { time, gain, pan } lists. */
    GetReflections(): ReadonlyArray<ReadonlyArray<number>>;
}
/** 以 AudioReverbEffectInstance 访问 AudioReverbEffect 的属性和实例方法。 */
export type AudioReverbEffect = AudioReverbEffectInstance;
/** 创建使用默认参数的 AudioReverbEffect。 */
export declare function AudioReverbEffect(): AudioReverbEffect;
/**
 * Bias parameters，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BiasParametersInstance {
    private constructor();
    /** The BiasParameters constant bias. */
    get constantBias(): number;
    /** The BiasParameters slope scaled bias. */
    get slopeScaledBias(): number;
    /** The BiasParameters normal offset. */
    get normalOffset(): number;
    /** 创建使用默认参数的 BiasParameters。 */
    static new(): BiasParameters;
    /** 用 constantBias、slopeScaledBias、normalOffset 创建 BiasParameters。 */
    static new(constantBias: number, slopeScaledBias: number, ...options: [normalOffset?: number]): BiasParameters;
}
/** 以 BiasParametersInstance 访问 BiasParameters 的属性和实例方法。 */
export type BiasParameters = BiasParametersInstance;
/** 创建使用默认参数的 BiasParameters。 */
export declare function BiasParameters(): BiasParameters;
/** 用 constantBias、slopeScaledBias、normalOffset 创建 BiasParameters。 */
export declare function BiasParameters(constantBias: number, slopeScaledBias: number, ...options: [normalOffset?: number]): BiasParameters;
/**
 * Cascade parameters，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CascadeParametersInstance {
    private constructor();
    /** The CascadeParameters fade start. */
    get fadeStart(): number;
    /** The CascadeParameters bias auto adjust. */
    get biasAutoAdjust(): number;
    /** 创建使用默认参数的 CascadeParameters。 */
    static new(): CascadeParameters;
    /** 用 split1、split2、split3、split4、fadeStart、biasAutoAdjust 创建 CascadeParameters。 */
    static new(split1: number, split2: number, split3: number, split4: number, fadeStart: number, ...options: [biasAutoAdjust?: number]): CascadeParameters;
}
/** 以 CascadeParametersInstance 访问 CascadeParameters 的属性和实例方法。 */
export type CascadeParameters = CascadeParametersInstance;
/** 创建使用默认参数的 CascadeParameters。 */
export declare function CascadeParameters(): CascadeParameters;
/** 用 split1、split2、split3、split4、fadeStart、biasAutoAdjust 创建 CascadeParameters。 */
export declare function CascadeParameters(split1: number, split2: number, split3: number, split4: number, fadeStart: number, ...options: [biasAutoAdjust?: number]): CascadeParameters;
/**
 * Focus parameters，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FocusParametersInstance {
    private constructor();
    /** 是否拥有焦点。 */
    get focus(): boolean;
    /** Whether non uniform is enabled for FocusParameters. */
    get nonUniform(): boolean;
    /** 是否自动调整尺寸。 */
    get autoSize(): boolean;
    /** The FocusParameters quantize. */
    get quantize(): number;
    /** The FocusParameters minimum view. */
    get minView(): number;
    /** 用 focus、nonUniform、autoSize、quantize、minView 创建 FocusParameters。 */
    static new(focus: boolean, nonUniform: boolean, autoSize: boolean, quantize: number, minView: number): FocusParameters;
    /** 创建使用默认参数的 FocusParameters。 */
    static new(): FocusParameters;
}
/** 以 FocusParametersInstance 访问 FocusParameters 的属性和实例方法。 */
export type FocusParameters = FocusParametersInstance;
/** 用 focus、nonUniform、autoSize、quantize、minView 创建 FocusParameters。 */
export declare function FocusParameters(focus: boolean, nonUniform: boolean, autoSize: boolean, quantize: number, minView: number): FocusParameters;
/** 创建使用默认参数的 FocusParameters。 */
export declare function FocusParameters(): FocusParameters;
/**
 * Float curve key，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FloatCurveKeyInstance {
    private constructor();
    /** Serialized as "Time". */
    get time(): number;
    /** Serialized as "Value". */
    get value(): number;
    /** Serialized as "Interp Mode". */
    get interpMode(): number;
    /** Serialized as "Tangent Mode". */
    get tangentMode(): number;
    /** Serialized as "Arrive Tangent". */
    get arriveTangent(): number;
    /** Serialized as "Leave Tangent". */
    get leaveTangent(): number;
    /** Serialized as "Tangent Weight Mode". */
    get tangentWeightMode(): number;
    /** Serialized as "Arrive Tangent Weight". */
    get arriveTangentWeight(): number;
    /** Serialized as "Leave Tangent Weight". */
    get leaveTangentWeight(): number;
    /** 创建使用默认参数的 FloatCurveKey。 */
    static new(): FloatCurveKey;
    /** 用 time、value、interpMode 创建 FloatCurveKey。 */
    static new(time: number, value: number, ...options: [interpMode?: number]): FloatCurveKey;
}
/** 以 FloatCurveKeyInstance 访问 FloatCurveKey 的属性和实例方法。 */
export type FloatCurveKey = FloatCurveKeyInstance;
/** 创建使用默认参数的 FloatCurveKey。 */
export declare function FloatCurveKey(): FloatCurveKey;
/** 用 time、value、interpMode 创建 FloatCurveKey。 */
export declare function FloatCurveKey(time: number, value: number, ...options: [interpMode?: number]): FloatCurveKey;
/**
 * Float curve，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FloatCurveInstance {
    private constructor();
    /** The FloatCurve number of keys. */
    get numKeys(): number;
    /** The FloatCurve pre infinity extrap. */
    get preInfinityExtrap(): number;
    /** Set the FloatCurve pre infinity extrap. */
    set preInfinityExtrap(value: number);
    /** The FloatCurve post infinity extrap. */
    get postInfinityExtrap(): number;
    /** Set the FloatCurve post infinity extrap. */
    set postInfinityExtrap(value: number);
    /** The FloatCurve tension. */
    get tension(): number;
    /** Set the FloatCurve tension. */
    set tension(value: number);
    /** Empty curves and non-finite time return defaultValue. */
    Eval(time: number, ...options: [defaultValue?: number]): number;
    /** Add or replace by time; returns the sorted zero-based index. Out-of-range enums and negative weights are clamped; a non-finite time is rejected and returns M_MAX_UNSIGNED. Serialized as "Keys". */
    AddKey(key: FloatCurveKey): number;
    /** Set FloatCurve key. */
    SetKey(index: number, key: FloatCurveKey): boolean;
    /** Return FloatCurve key. */
    GetKey(index: number): FloatCurveKey;
    /** Remove FloatCurve key. */
    RemoveKey(index: number): boolean;
    /** Clear FloatCurve keys. */
    ClearKeys(): void;
    /** Return FloatCurve number of keys. */
    GetNumKeys(): number;
    /** Serialized as "Pre Infinity Extrap". */
    SetPreInfinityExtrap(mode: number): void;
    /** Return FloatCurve pre infinity extrap. */
    GetPreInfinityExtrap(): number;
    /** Serialized as "Post Infinity Extrap". */
    SetPostInfinityExtrap(mode: number): void;
    /** Return FloatCurve post infinity extrap. */
    GetPostInfinityExtrap(): number;
    /** Serialized as "Tension". */
    SetTension(tension: number): void;
    /** Return FloatCurve tension. */
    GetTension(): number;
    /** 从已有的 FloatCurve 创建副本。 */
    static new(...args: [other: FloatCurve]): FloatCurve;
    /** 创建使用默认参数的 FloatCurve。 */
    static new(...args: []): FloatCurve;
}
/** 以 FloatCurveInstance 访问 FloatCurve 的属性和实例方法。 */
export type FloatCurve = FloatCurveInstance;
/** 从已有的 FloatCurve 创建副本。 */
export declare function FloatCurve(...args: [other: FloatCurve]): FloatCurve;
/** 创建使用默认参数的 FloatCurve。 */
export declare function FloatCurve(...args: []): FloatCurve;
/**
 * Geometry，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class GeometryInstance {
    private constructor();
    /** The Geometry number of vertex buffers. */
    get numVertexBuffers(): number;
    /** Set the Geometry number of vertex buffers. */
    set numVertexBuffers(value: number);
    /** The Geometry index buffer. */
    get indexBuffer(): IndexBuffer;
    /** Set the Geometry index buffer. */
    set indexBuffer(value: IndexBuffer);
    /** The Geometry primitive type. */
    get primitiveType(): number;
    /** The Geometry index start. */
    get indexStart(): number;
    /** The Geometry index count. */
    get indexCount(): number;
    /** The Geometry vertex start. */
    get vertexStart(): number;
    /** The Geometry vertex count. */
    get vertexCount(): number;
    /** The Geometry lod distance. */
    get lodDistance(): number;
    /** Set the Geometry lod distance. */
    set lodDistance(value: number);
    /** 是否内容为空。 */
    get empty(): boolean;
    /** Set Geometry number of vertex buffers. */
    SetNumVertexBuffers(num: number): boolean;
    /** Set Geometry vertex buffer. */
    SetVertexBuffer(index: number, buffer: VertexBuffer): boolean;
    /** Set Geometry index buffer. */
    SetIndexBuffer(buffer: IndexBuffer): void;
    /** Set Geometry draw range. */
    SetDrawRange(typeValue: number, indexStart: number, indexCount: number, ...options: [getUsedVertexRange?: boolean]): boolean;
    /** Set Geometry lod distance. */
    SetLodDistance(distance: number): void;
    /** Return Geometry number of vertex buffers. */
    GetNumVertexBuffers(): number;
    /** Return Geometry vertex buffer. */
    GetVertexBuffer(index: number): VertexBuffer;
    /** Return Geometry index buffer. */
    GetIndexBuffer(): IndexBuffer;
    /** Return Geometry primitive type. */
    GetPrimitiveType(): number;
    /** Return Geometry index start. */
    GetIndexStart(): number;
    /** Return Geometry index count. */
    GetIndexCount(): number;
    /** Return Geometry vertex start. */
    GetVertexStart(): number;
    /** Return Geometry vertex count. */
    GetVertexCount(): number;
    /** Return Geometry lod distance. */
    GetLodDistance(): number;
    /** 判断当前是否为空。 */
    IsEmpty(): boolean;
    /** 创建使用默认参数的 Geometry。 */
    static new(): Geometry;
    /** Set Geometry draw range by vertex start. */
    SetDrawRangeByVertexStart(typeValue: number, indexStart: number, indexCount: number, vertexStart: number, vertexCount: number, ...options: [checkIllegal?: boolean]): boolean;
}
/** 以 GeometryInstance 访问 Geometry 的属性和实例方法。 */
export type Geometry = GeometryInstance;
/** 创建使用默认参数的 Geometry。 */
export declare function Geometry(): Geometry;
/**
 * Vertex element，用于描述顶点缓冲区的数据布局。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VertexElementInstance {
    private constructor();
    /** The VertexElement type. */
    get type(): number;
    /** The VertexElement semantic. */
    get semantic(): number;
    /** unsigned char */
    get index(): number;
    /** Whether per instance is enabled for VertexElement. */
    get perInstance(): boolean;
    /** The VertexElement offset. */
    get offset(): number;
    /** 创建使用默认参数的 VertexElement。 */
    static new(): VertexElement;
    /** 用 typeValue、semantic、index、perInstance 创建 VertexElement。 */
    static new(typeValue: number, semantic: number, ...options: [index?: number, perInstance?: boolean]): VertexElement;
}
/** 以 VertexElementInstance 访问 VertexElement 的属性和实例方法。 */
export type VertexElement = VertexElementInstance;
/** 创建使用默认参数的 VertexElement。 */
export declare function VertexElement(): VertexElement;
/** 用 typeValue、semantic、index、perInstance 创建 VertexElement。 */
export declare function VertexElement(typeValue: number, semantic: number, ...options: [index?: number, perInstance?: boolean]): VertexElement;
/**
 * Index buffer，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class IndexBufferInstance {
    private constructor();
    /** Whether shadowed is enabled for IndexBuffer. */
    get shadowed(): boolean;
    /** Enable or disable shadowed for IndexBuffer. */
    set shadowed(value: boolean);
    /** 是否允许动态更新。 */
    get dynamic(): boolean;
    /** The IndexBuffer index count. */
    get indexCount(): number;
    /** The IndexBuffer index size. */
    get indexSize(): number;
    /** Set IndexBuffer shadowed. */
    SetShadowed(enable: boolean): void;
    /** Set IndexBuffer size. */
    SetSize(indexCount: number, largeIndices: boolean, ...options: [dynamic?: boolean]): boolean;
    /** Set IndexBuffer data. */
    SetData(data: VectorBuffer): boolean;
    /** Set IndexBuffer data range. */
    SetDataRange(data: VectorBuffer, start: number, count: number, ...options: [discard?: boolean]): boolean;
    /** Return IndexBuffer data. */
    GetData(): VectorBuffer;
    /** Check whether IndexBuffer is shadowed. */
    IsShadowed(): boolean;
    /** 判断是否允许动态更新。 */
    IsDynamic(): boolean;
    /** Return IndexBuffer index count. */
    GetIndexCount(): number;
    /** Return IndexBuffer index size. */
    GetIndexSize(): number;
    /** 创建使用默认参数的 IndexBuffer。 */
    static new(): IndexBuffer;
}
/** 以 IndexBufferInstance 访问 IndexBuffer 的属性和实例方法。 */
export type IndexBuffer = IndexBufferInstance;
/** 创建使用默认参数的 IndexBuffer。 */
export declare function IndexBuffer(): IndexBuffer;
/**
 * Vertex buffer，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VertexBufferInstance {
    private constructor();
    /** Whether shadowed is enabled for VertexBuffer. */
    get shadowed(): boolean;
    /** Enable or disable shadowed for VertexBuffer. */
    set shadowed(value: boolean);
    /** 是否允许动态更新。 */
    get dynamic(): boolean;
    /** The VertexBuffer vertex count. */
    get vertexCount(): number;
    /** The VertexBuffer vertex size. */
    get vertexSize(): number;
    /** The VertexBuffer element mask. */
    get elementMask(): number;
    /** Set VertexBuffer shadowed. */
    SetShadowed(enable: boolean): void;
    /** Set VertexBuffer size. */
    SetSize(vertexCount: number, elements: ReadonlyArray<VertexElement>, ...options: [dynamic?: boolean]): boolean;
    /** Set VertexBuffer data. */
    SetData(data: VectorBuffer): boolean;
    /** Set VertexBuffer data range. */
    SetDataRange(data: VectorBuffer, start: number, count: number, ...options: [discard?: boolean]): boolean;
    /** Return VertexBuffer data. */
    GetData(): VectorBuffer;
    /** Check whether VertexBuffer is shadowed. */
    IsShadowed(): boolean;
    /** 判断是否允许动态更新。 */
    IsDynamic(): boolean;
    /** Return VertexBuffer vertex count. */
    GetVertexCount(): number;
    /** Return VertexBuffer vertex size. */
    GetVertexSize(): number;
    /** Return VertexBuffer elements. */
    GetElements(): ReadonlyArray<VertexElement>;
    /**
     * Check for element on VertexBuffer.
     * @param options - index — unsigned char
     */
    HasElement(semantic: number, ...options: [index?: number]): boolean;
    /**
     * Return VertexBuffer element offset.
     * @param options - index — unsigned char
     */
    GetElementOffset(semantic: number, ...options: [index?: number]): number;
    /** Return VertexBuffer element mask. */
    GetElementMask(): number;
    /** 创建使用默认参数的 VertexBuffer。 */
    static new(): VertexBuffer;
    /** Set VertexBuffer size by dimensions. */
    SetSizeByDimensions(vertexCount: number, elementMask: number, ...options: [dynamic?: boolean]): boolean;
    /**
     * Check for element by type on VertexBuffer.
     * @param options - index — unsigned char
     */
    HasElementByType(typeValue: number, semantic: number, ...options: [index?: number]): boolean;
    /**
     * Return VertexBuffer element offset by type.
     * @param options - index — unsigned char
     */
    GetElementOffsetByType(typeValue: number, semantic: number, ...options: [index?: number]): number;
}
/** 以 VertexBufferInstance 访问 VertexBuffer 的属性和实例方法。 */
export type VertexBuffer = VertexBufferInstance;
/** 创建使用默认参数的 VertexBuffer。 */
export declare function VertexBuffer(): VertexBuffer;
/**
 * Kawaii physics settings，用于配置骨骼物理模拟。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsSettingsInstance {
    private constructor();
    /** Serialized as "Damping". */
    get damping(): number;
    /** Serialized as "Stiffness". */
    get stiffness(): number;
    /** Serialized as "World Damping Location". */
    get worldDampingLocation(): number;
    /** Serialized as "World Damping Rotation". */
    get worldDampingRotation(): number;
    /** Serialized as "Radius". */
    get radius(): number;
    /** Serialized as "Limit Angle". */
    get limitAngle(): number;
    /** 创建使用默认参数的 KawaiiPhysicsSettings。 */
    static new(): KawaiiPhysicsSettings;
}
/** 以 KawaiiPhysicsSettingsInstance 访问 KawaiiPhysicsSettings 的属性和实例方法。 */
export type KawaiiPhysicsSettings = KawaiiPhysicsSettingsInstance;
/** 创建使用默认参数的 KawaiiPhysicsSettings。 */
export declare function KawaiiPhysicsSettings(): KawaiiPhysicsSettings;
/**
 * Kawaii physics root bone setting，用于配置动画和骨骼数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsRootBoneSettingInstance {
    private constructor();
    /** Serialized as "Root Bone". */
    get rootBone(): string;
    /** Serialized as "Override Exclude Bones". */
    get overrideExcludeBones(): ReadonlyArray<string>;
    /** Serialized as "Use Override Exclude Bones". */
    get useOverrideExcludeBones(): boolean;
    /** 创建使用默认参数的 KawaiiPhysicsRootBoneSetting。 */
    static new(): KawaiiPhysicsRootBoneSetting;
}
/** 以 KawaiiPhysicsRootBoneSettingInstance 访问 KawaiiPhysicsRootBoneSetting 的属性和实例方法。 */
export type KawaiiPhysicsRootBoneSetting = KawaiiPhysicsRootBoneSettingInstance;
/** 创建使用默认参数的 KawaiiPhysicsRootBoneSetting。 */
export declare function KawaiiPhysicsRootBoneSetting(): KawaiiPhysicsRootBoneSetting;
/**
 * Kawaii physics spherical limit，继承自 KawaiiPhysicsCollisionLimitBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsSphericalLimitInstance {
    private constructor();
    /** Serialized as "Radius". */
    get radius(): number;
    /** Serialized as "Limit Type". */
    get limitType(): number;
    /** 创建使用默认参数的 KawaiiPhysicsSphericalLimit。 */
    static new(): KawaiiPhysicsSphericalLimit;
}
/** 以 KawaiiPhysicsSphericalLimitInstance 访问 KawaiiPhysicsSphericalLimit 的属性和实例方法。 */
export type KawaiiPhysicsSphericalLimit = KawaiiPhysicsSphericalLimitInstance;
/** 创建使用默认参数的 KawaiiPhysicsSphericalLimit。 */
export declare function KawaiiPhysicsSphericalLimit(): KawaiiPhysicsSphericalLimit;
/**
 * Kawaii physics capsule limit，继承自 KawaiiPhysicsCollisionLimitBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsCapsuleLimitInstance {
    private constructor();
    /** Serialized as "Radius". */
    get radius(): number;
    /** Serialized as "Length". */
    get length(): number;
    /** 创建使用默认参数的 KawaiiPhysicsCapsuleLimit。 */
    static new(): KawaiiPhysicsCapsuleLimit;
}
/** 以 KawaiiPhysicsCapsuleLimitInstance 访问 KawaiiPhysicsCapsuleLimit 的属性和实例方法。 */
export type KawaiiPhysicsCapsuleLimit = KawaiiPhysicsCapsuleLimitInstance;
/** 创建使用默认参数的 KawaiiPhysicsCapsuleLimit。 */
export declare function KawaiiPhysicsCapsuleLimit(): KawaiiPhysicsCapsuleLimit;
/**
 * Kawaii physics box limit，继承自 KawaiiPhysicsCollisionLimitBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsBoxLimitInstance {
    private constructor();
    /** Half size of the box along its local axes. Serialized as "Extent". */
    get extent(): Vector3;
    /** 创建使用默认参数的 KawaiiPhysicsBoxLimit。 */
    static new(): KawaiiPhysicsBoxLimit;
}
/** 以 KawaiiPhysicsBoxLimitInstance 访问 KawaiiPhysicsBoxLimit 的属性和实例方法。 */
export type KawaiiPhysicsBoxLimit = KawaiiPhysicsBoxLimitInstance;
/** 创建使用默认参数的 KawaiiPhysicsBoxLimit。 */
export declare function KawaiiPhysicsBoxLimit(): KawaiiPhysicsBoxLimit;
/**
 * Kawaii physics planar limit，继承自 KawaiiPhysicsCollisionLimitBase。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsPlanarLimitInstance {
    private constructor();
    /** 创建使用默认参数的 KawaiiPhysicsPlanarLimit。 */
    static new(): KawaiiPhysicsPlanarLimit;
}
/** 以 KawaiiPhysicsPlanarLimitInstance 访问 KawaiiPhysicsPlanarLimit 的属性和实例方法。 */
export type KawaiiPhysicsPlanarLimit = KawaiiPhysicsPlanarLimitInstance;
/** 创建使用默认参数的 KawaiiPhysicsPlanarLimit。 */
export declare function KawaiiPhysicsPlanarLimit(): KawaiiPhysicsPlanarLimit;
/**
 * Kawaii physics modify bone constraint，用于配置动画和骨骼数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsModifyBoneConstraintInstance {
    private constructor();
    /** Serialized as "Bone 1". */
    get bone1(): string;
    /** Serialized as "Bone 2". */
    get bone2(): string;
    /** Serialized as "Override Compliance". */
    get overrideCompliance(): boolean;
    /** Serialized as "Compliance Type". */
    get complianceType(): number;
    /** Serialized as "Exclude From Subdivision". */
    get excludeFromSubdivision(): boolean;
    /** 创建使用默认参数的 KawaiiPhysicsModifyBoneConstraint。 */
    static new(): KawaiiPhysicsModifyBoneConstraint;
}
/** 以 KawaiiPhysicsModifyBoneConstraintInstance 访问 KawaiiPhysicsModifyBoneConstraint 的属性和实例方法。 */
export type KawaiiPhysicsModifyBoneConstraint = KawaiiPhysicsModifyBoneConstraintInstance;
/** 创建使用默认参数的 KawaiiPhysicsModifyBoneConstraint。 */
export declare function KawaiiPhysicsModifyBoneConstraint(): KawaiiPhysicsModifyBoneConstraint;
/**
 * Kawaii physics sync target root，用于配置骨骼物理模拟。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsSyncTargetRootInstance {
    private constructor();
    /** Serialized as "Bone". */
    get bone(): string;
    /** Serialized as "Include Child Bones". */
    get includeChildBones(): boolean;
    /** Scale by length rate from this root (X: length rate, Y: scale); empty applies the full movement. Serialized as "Scale Curve By Bone Length Rate". */
    get scaleCurveByBoneLengthRate(): FloatCurve;
    /** 创建使用默认参数的 KawaiiPhysicsSyncTargetRoot。 */
    static new(): KawaiiPhysicsSyncTargetRoot;
}
/** 以 KawaiiPhysicsSyncTargetRootInstance 访问 KawaiiPhysicsSyncTargetRoot 的属性和实例方法。 */
export type KawaiiPhysicsSyncTargetRoot = KawaiiPhysicsSyncTargetRootInstance;
/** 创建使用默认参数的 KawaiiPhysicsSyncTargetRoot。 */
export declare function KawaiiPhysicsSyncTargetRoot(): KawaiiPhysicsSyncTargetRoot;
/**
 * Kawaii physics sync bone，用于配置动画和骨骼数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class KawaiiPhysicsSyncBoneInstance {
    private constructor();
    /** Serialized as "Bone". */
    get bone(): string;
    /** Overall scale per axis, clamped to [0, 1] when applied to the component. Serialized as "Global Scale". */
    get globalScale(): Vector3;
    /** Scale by movement distance (X: distance, Y: scale); empty applies the full movement. Serialized as "Scale Curve By Delta Distance". */
    get scaleCurveByDeltaDistance(): FloatCurve;
    /** Serialized as "Apply Direction X". */
    get applyDirectionX(): number;
    /** Serialized as "Apply Direction Y". */
    get applyDirectionY(): number;
    /** Serialized as "Apply Direction Z". */
    get applyDirectionZ(): number;
    /** Serialized as "Enable Distance Attenuation". */
    get enableDistanceAttenuation(): boolean;
    /** Serialized as "Attenuation Inner Radius". */
    get attenuationInnerRadius(): number;
    /** Serialized as "Attenuation Outer Radius". */
    get attenuationOuterRadius(): number;
    /** Serialized as "Max Attenuation Rate". */
    get maxAttenuationRate(): number;
    /** Add, read or replace target roots; indices are zero-based. Serialized as "Target Roots". */
    AddTargetRoot(value: KawaiiPhysicsSyncTargetRoot): void;
    /** Clear KawaiiPhysicsSyncBone target roots. */
    ClearTargetRoots(): void;
    /** Return KawaiiPhysicsSyncBone number of target roots. */
    GetNumTargetRoots(): number;
    /** Return KawaiiPhysicsSyncBone target root. */
    GetTargetRoot(index: number): KawaiiPhysicsSyncTargetRoot;
    /** Set KawaiiPhysicsSyncBone target root. */
    SetTargetRoot(index: number, value: KawaiiPhysicsSyncTargetRoot): boolean;
    /** 创建使用默认参数的 KawaiiPhysicsSyncBone。 */
    static new(): KawaiiPhysicsSyncBone;
}
/** 以 KawaiiPhysicsSyncBoneInstance 访问 KawaiiPhysicsSyncBone 的属性和实例方法。 */
export type KawaiiPhysicsSyncBone = KawaiiPhysicsSyncBoneInstance;
/** 创建使用默认参数的 KawaiiPhysicsSyncBone。 */
export declare function KawaiiPhysicsSyncBone(): KawaiiPhysicsSyncBone;
/**
 * Color frame，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ColorFrameInstance {
    private constructor();
    /** 绘制颜色。 */
    get color(): Color;
    /** 时间值。 */
    get time(): number;
    /** 在相邻采样点之间计算给定位置的插值。 */
    Interpolate(next: ColorFrame, time: number): Color;
    /** 用 color 创建 ColorFrame。 */
    static new(...args: [color: Color]): ColorFrame;
    /** 用 color、time 创建 ColorFrame。 */
    static new(...args: [color: Color, time: number]): ColorFrame;
    /** 创建使用默认参数的 ColorFrame。 */
    static new(...args: []): ColorFrame;
}
/** 以 ColorFrameInstance 访问 ColorFrame 的属性和实例方法。 */
export type ColorFrame = ColorFrameInstance;
/** 用 color 创建 ColorFrame。 */
export declare function ColorFrame(...args: [color: Color]): ColorFrame;
/** 用 color、time 创建 ColorFrame。 */
export declare function ColorFrame(...args: [color: Color, time: number]): ColorFrame;
/** 创建使用默认参数的 ColorFrame。 */
export declare function ColorFrame(...args: []): ColorFrame;
/**
 * Texture frame，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TextureFrameInstance {
    private constructor();
    /** The TextureFrame uv. */
    get uv(): Rect;
    /** 时间值。 */
    get time(): number;
    /** 创建使用默认参数的 TextureFrame。 */
    static new(): TextureFrame;
}
/** 以 TextureFrameInstance 访问 TextureFrame 的属性和实例方法。 */
export type TextureFrame = TextureFrameInstance;
/** 创建使用默认参数的 TextureFrame。 */
export declare function TextureFrame(): TextureFrame;
/**
 * Pass，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PassInstance {
    private constructor();
    /** 对象名称。 */
    get name(): string;
    /** The Pass index. */
    get index(): number;
    /** The Pass blend mode. */
    get blendMode(): number;
    /** Set the Pass blend mode. */
    set blendMode(value: number);
    /** The Pass cull mode. */
    get cullMode(): number;
    /** Set the Pass cull mode. */
    set cullMode(value: number);
    /** The Pass depth test mode. */
    get depthTestMode(): number;
    /** Set the Pass depth test mode. */
    set depthTestMode(value: number);
    /** The Pass lighting mode. */
    get lightingMode(): number;
    /** Set the Pass lighting mode. */
    set lightingMode(value: number);
    /** 是否写入深度缓冲区。 */
    get depthWrite(): boolean;
    /** Enable or disable depth write for Pass. */
    set depthWrite(value: boolean);
    /** 是否使用透明度控制采样覆盖率。 */
    get alphaToCoverage(): boolean;
    /** Enable or disable alpha to coverage for Pass. */
    set alphaToCoverage(value: boolean);
    /** 是否使用桌面模式。 */
    get desktop(): boolean;
    /** The Pass vertex shader. */
    get vertexShader(): string;
    /** Set the Pass vertex shader. */
    set vertexShader(value: string);
    /** The Pass pixel shader. */
    get pixelShader(): string;
    /** Set the Pass pixel shader. */
    set pixelShader(value: string);
    /** The Pass vertex shader defines. */
    get vertexShaderDefines(): string;
    /** Set the Pass vertex shader defines. */
    set vertexShaderDefines(value: string);
    /** The Pass pixel shader defines. */
    get pixelShaderDefines(): string;
    /** Set the Pass pixel shader defines. */
    set pixelShaderDefines(value: string);
    /** The Pass vertex shader define excludes. */
    get vertexShaderDefineExcludes(): string;
    /** Set the Pass vertex shader define excludes. */
    set vertexShaderDefineExcludes(value: string);
    /** The Pass pixel shader define excludes. */
    get pixelShaderDefineExcludes(): string;
    /** Set the Pass pixel shader define excludes. */
    set pixelShaderDefineExcludes(value: string);
    /** Set Pass blend mode. */
    SetBlendMode(mode: number): void;
    /** Set Pass cull mode. */
    SetCullMode(mode: number): void;
    /** Set Pass depth test mode. */
    SetDepthTestMode(mode: number): void;
    /** Set Pass lighting mode. */
    SetLightingMode(mode: number): void;
    /** Set Pass depth write. */
    SetDepthWrite(enable: boolean): void;
    /** Set Pass alpha to coverage. */
    SetAlphaToCoverage(enable: boolean): void;
    /** Set Pass is desktop. */
    SetIsDesktop(enable: boolean): void;
    /** Set Pass vertex shader. */
    SetVertexShader(name: string): void;
    /** Set Pass pixel shader. */
    SetPixelShader(name: string): void;
    /** Set Pass vertex shader defines. */
    SetVertexShaderDefines(defines: string): void;
    /** Set Pass pixel shader defines. */
    SetPixelShaderDefines(defines: string): void;
    /** Set Pass vertex shader define excludes. */
    SetVertexShaderDefineExcludes(excludes: string): void;
    /** Set Pass pixel shader define excludes. */
    SetPixelShaderDefineExcludes(excludes: string): void;
    /** Release Pass shaders. */
    ReleaseShaders(): void;
    /** 返回当前对象的名称。 */
    GetName(): string;
    /** Return Pass index. */
    GetIndex(): number;
    /** Return Pass cull mode. */
    GetCullMode(): number;
    /** Return Pass blend mode. */
    GetBlendMode(): number;
    /** Return Pass depth test mode. */
    GetDepthTestMode(): number;
    /** Return Pass lighting mode. */
    GetLightingMode(): number;
    /** Return Pass depth write. */
    GetDepthWrite(): boolean;
    /** Return Pass alpha to coverage. */
    GetAlphaToCoverage(): boolean;
    /** 判断是否使用桌面模式。 */
    IsDesktop(): boolean;
    /** Return Pass vertex shader. */
    GetVertexShader(): string;
    /** Return Pass pixel shader. */
    GetPixelShader(): string;
    /** Return Pass vertex shader defines. */
    GetVertexShaderDefines(): string;
    /** Return Pass pixel shader defines. */
    GetPixelShaderDefines(): string;
    /** Return Pass vertex shader define excludes. */
    GetVertexShaderDefineExcludes(): string;
    /** Return Pass pixel shader define excludes. */
    GetPixelShaderDefineExcludes(): string;
}
/** 以 PassInstance 访问 Pass 的属性和实例方法。 */
export type Pass = PassInstance;
/**
 * Tile map info2D，用于读取二维瓦片地图数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TileMapInfo2DInstance {
    private constructor();
    /** The TileMapInfo2D orientation. */
    get orientation(): number;
    /** 宽度。 */
    get width(): number;
    /** 高度。 */
    get height(): number;
    /** The TileMapInfo2D tile width. */
    get tileWidth(): number;
    /** The TileMapInfo2D tile height. */
    get tileHeight(): number;
    /** The TileMapInfo2D map width. */
    get mapWidth(): number;
    /** The TileMapInfo2D map height. */
    get mapHeight(): number;
    /** Return TileMapInfo2D map width. */
    GetMapWidth(): number;
    /** Return TileMapInfo2D map height. */
    GetMapHeight(): number;
}
/** 以 TileMapInfo2DInstance 访问 TileMapInfo2D 的属性和实例方法。 */
export type TileMapInfo2D = TileMapInfo2DInstance;
/**
 * Property set2D，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PropertySet2DInstance {
    private constructor();
    /** Check for property on PropertySet2D. */
    HasProperty(name: string): boolean;
    /** Return PropertySet2D property. */
    GetProperty(name: string): string;
}
/** 以 PropertySet2DInstance 访问 PropertySet2D 的属性和实例方法。 */
export type PropertySet2D = PropertySet2DInstance;
/**
 * Tile2D，用于读取二维瓦片地图数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Tile2DInstance {
    private constructor();
    /** The Tile2D gid. */
    get gid(): number;
    /** The Tile2D sprite. */
    get sprite(): Sprite2D;
    /** Return Tile2D gid. */
    GetGid(): number;
    /** Return Tile2D flip X. */
    GetFlipX(): boolean;
    /** Return Tile2D flip Y. */
    GetFlipY(): boolean;
    /** Return Tile2D swap XY. */
    GetSwapXY(): boolean;
    /** Return Tile2D sprite. */
    GetSprite(): Sprite2D;
    /** Check for property on Tile2D. */
    HasProperty(name: string): boolean;
    /** Return Tile2D property. */
    GetProperty(name: string): string;
}
/** 以 Tile2DInstance 访问 Tile2D 的属性和实例方法。 */
export type Tile2D = Tile2DInstance;
/**
 * Tile map object2D，用于读取二维瓦片地图数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class TileMapObject2DInstance {
    private constructor();
    /** The TileMapObject2D object type. */
    get objectType(): number;
    /** 对象名称。 */
    get name(): string;
    /** The TileMapObject2D type. */
    get type(): string;
    /** 当前位置。 */
    get position(): Vector2;
    /** 尺寸或大小。 */
    get size(): Vector2;
    /** The TileMapObject2D number of points. */
    get numPoints(): number;
    /** The TileMapObject2D tile gid. */
    get tileGid(): number;
    /** The TileMapObject2D tile sprite. */
    get tileSprite(): Sprite2D;
    /** Return TileMapObject2D object type. */
    GetObjectType(): number;
    /** 返回当前对象的名称。 */
    GetName(): string;
    /** 返回当前值的类型标识。 */
    GetType(): string;
    /** 返回当前对象的位置。 */
    GetPosition(): Vector2;
    /** 返回当前大小。 */
    GetSize(): Vector2;
    /** Return TileMapObject2D number of points. */
    GetNumPoints(): number;
    /** Return TileMapObject2D point. */
    GetPoint(index: number): Vector2;
    /** Return TileMapObject2D tile gid. */
    GetTileGid(): number;
    /** Return TileMapObject2D tile flip X. */
    GetTileFlipX(): boolean;
    /** Return TileMapObject2D tile flip Y. */
    GetTileFlipY(): boolean;
    /** Return TileMapObject2D tile swap XY. */
    GetTileSwapXY(): boolean;
    /** Return TileMapObject2D tile sprite. */
    GetTileSprite(): Sprite2D;
    /** Check for property on TileMapObject2D. */
    HasProperty(name: string): boolean;
    /** Return TileMapObject2D property. */
    GetProperty(name: string): string;
}
/** 以 TileMapObject2DInstance 访问 TileMapObject2D 的属性和实例方法。 */
export type TileMapObject2D = TileMapObject2DInstance;
/**
 * 以类型和资源名标识一项资源。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ResourceRefInstance {
    private constructor();
    /** 对象名称。 */
    get name(): string;
    /** 用 typeValue、name 创建 ResourceRef。 */
    static new(...args: [typeValue: string, name: string]): ResourceRef;
    /** 从已有的 ResourceRef 创建副本。 */
    static new(...args: [rhs: ResourceRef]): ResourceRef;
    /** 创建使用默认参数的 ResourceRef。 */
    static new(...args: []): ResourceRef;
    /** Named by hash on ResourceRef using type, name. */
    static namedByHash(type: StringHash, name: string): ResourceRef;
    /** The ResourceRef type. */
    get type(): StringHash;
    /** For type on ResourceRef using type. */
    static forType(type: string): ResourceRef;
}
/** 以类型和资源名标识一项资源。 */
export type ResourceRef = ResourceRefInstance;
/** 创建使用默认参数的 ResourceRef。 */
export declare function ResourceRef(): ResourceRef;
/**
 * 由资源类型和一组资源名称组成的引用列表。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ResourceRefListInstance {
    private constructor();
    /** 创建使用默认参数的 ResourceRefList。 */
    static new(): ResourceRefList;
    /** The ResourceRefList type. */
    get type(): StringHash;
    /** For type on ResourceRefList using type. */
    static forType(type: string): ResourceRefList;
}
/** 由资源类型和一组资源名称组成的引用列表。 */
export type ResourceRefList = ResourceRefListInstance;
/** 创建使用默认参数的 ResourceRefList。 */
export declare function ResourceRefList(): ResourceRefList;
/**
 * 封装一个带引擎类型标识的值，按实际类型选用读取方法。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantInstance {
    private constructor();
    /** The Variant type. */
    get type(): number;
    /** The Variant type name. */
    get typeName(): string;
    /** 是否为零。 */
    get zero(): boolean;
    /** 是否内容为空。 */
    get empty(): boolean;
    /** Setup on Variant using typeValue. */
    _Setup(typeValue: string): void;
    /** 清空当前内容。 */
    Clear(): void;
    /** Return Variant int. */
    GetInt(): number;
    /** Return Variant U int. */
    GetUInt(): number;
    /** Return Variant int64. */
    GetInt64(): number;
    /** Return Variant U int64. */
    GetUInt64(): number;
    /** Return Variant bool. */
    GetBool(): boolean;
    /** Return Variant float. */
    GetFloat(): number;
    /** Return Variant double. */
    GetDouble(): number;
    /** Return Variant vector2. */
    GetVector2(): Vector2;
    /** Return Variant vector3. */
    GetVector3(): Vector3;
    /** Return Variant vector4. */
    GetVector4(): Vector4;
    /** Return Variant quaternion. */
    GetQuaternion(): Quaternion;
    /** 返回当前使用的颜色。 */
    GetColor(): Color;
    /** Return Variant string. */
    GetString(): string;
    /** Return Variant raw buffer. */
    GetRawBuffer(): ReadonlyArray<number>;
    /** Return Variant buffer. */
    GetBuffer(): VectorBuffer;
    /** Return Variant resource ref. */
    GetResourceRef(): ResourceRef;
    /** Return Variant resource ref list. */
    GetResourceRefList(): ResourceRefList;
    /** Return Variant variant vector. */
    GetVariantVector(): ReadonlyArray<Variant>;
    /** Return Variant variant map. */
    GetVariantMap(): Option<VariantMap>;
    /** Return Variant string vector. */
    GetStringVector(): ReadonlyArray<string>;
    /** Return Variant rect. */
    GetRect(): Rect;
    /** Return Variant integer rect. */
    GetIntRect(): IntRect;
    /** Return Variant integer vector2. */
    GetIntVector2(): IntVector2;
    /** Return Variant integer vector3. */
    GetIntVector3(): IntVector3;
    /** Return Variant matrix3. */
    GetMatrix3(): Matrix3;
    /** Return Variant matrix3x4. */
    GetMatrix3x4(): Matrix3x4;
    /** Return Variant matrix4. */
    GetMatrix4(): Matrix4;
    /** 返回当前值的类型标识。 */
    GetType(): number;
    /** 返回引擎注册的类型名称。 */
    GetTypeName(): string;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** 判断是否为零。 */
    IsZero(): boolean;
    /** 判断当前是否为空。 */
    IsEmpty(): boolean;
    /** 用 value 创建 Variant。 */
    static new(...args: [value: boolean]): Variant;
    /** 用 value 创建 Variant。 */
    static new(...args: [value: number]): Variant;
    /** 用 value 创建 Variant。 */
    static new(...args: [value: string]): Variant;
    /** 用 value 创建 Variant。 */
    static new(...args: [value: Vector2]): Variant;
    /** 用 value 创建 Variant。 */
    static new(...args: [value: Vector3]): Variant;
    /** 用 value 创建 Variant。 */
    static new(...args: [value: Vector4]): Variant;
    /** 用 value 创建 Variant。 */
    static new(...args: [value: Quaternion]): Variant;
    /** 用 value 创建 Variant。 */
    static new(...args: [value: Color]): Variant;
    /** 用 value 创建 Variant。 */
    static new(...args: [value: IntRect]): Variant;
    /** 用 value 创建 Variant。 */
    static new(...args: [value: IntVector2]): Variant;
    /** 用 value 创建 Variant。 */
    static new(...args: [value: IntVector3]): Variant;
    /** 用 typeValue、value 创建 Variant。 */
    static new(...args: [typeValue: string, value: string]): Variant;
    /** 用 typeValue、value 创建 Variant。 */
    static new(...args: [typeValue: number, value: string]): Variant;
    /** 创建尚未存入值的 Variant。 */
    static new(...args: []): Variant;
    private static fromValue;
    /** 设置Variant 的数据。 */
    Set(rhs: Variant): void;
    /** Return Variant string hash. */
    GetStringHash(): StringHash;
}
/** 封装一个带引擎类型标识的值，按实际类型选用读取方法。 */
export type Variant = VariantInstance;
/** 用 value 创建 Variant。 */
export declare function Variant(...args: [value: boolean]): Variant;
/** 用 value 创建 Variant。 */
export declare function Variant(...args: [value: number]): Variant;
/** 用 value 创建 Variant。 */
export declare function Variant(...args: [value: string]): Variant;
/** 用 value 创建 Variant。 */
export declare function Variant(...args: [value: Vector2]): Variant;
/** 用 value 创建 Variant。 */
export declare function Variant(...args: [value: Vector3]): Variant;
/** 用 value 创建 Variant。 */
export declare function Variant(...args: [value: Vector4]): Variant;
/** 用 value 创建 Variant。 */
export declare function Variant(...args: [value: Quaternion]): Variant;
/** 用 value 创建 Variant。 */
export declare function Variant(...args: [value: Color]): Variant;
/** 用 value 创建 Variant。 */
export declare function Variant(...args: [value: IntRect]): Variant;
/** 用 value 创建 Variant。 */
export declare function Variant(...args: [value: IntVector2]): Variant;
/** 用 value 创建 Variant。 */
export declare function Variant(...args: [value: IntVector3]): Variant;
/** 创建尚未存入值的 Variant。 */
export declare function Variant(...args: []): Variant;
/** 用 type、value 创建 Variant。 */
export declare function Variant(...args: [type: string, value: string]): Variant;
/** 用 type、value 创建 Variant。 */
export declare function Variant(...args: [type: number, value: string]): Variant;
/**
 * 以名称为键保存 Variant 值，常用于传递事件参数。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VariantMapInstance {
    private constructor();
    /** Setup on VariantMap using typeValue. */
    _Setup(typeValue: string): void;
    /** Get an integer value from the VariantMap by key */
    GetInt(key: string): number;
    /** Get a string value from the VariantMap by key */
    GetString(key: string): string;
    /** Get a boolean value from the VariantMap by key */
    GetBool(key: string): boolean;
    /** Get a float value from the VariantMap by key */
    GetFloat(key: string): number;
    /** Get a Vector2 value from the VariantMap by key */
    GetVector2(key: string): Vector2;
    /** Get a Vector3 value from the VariantMap by key */
    GetVector3(key: string): Vector3;
    /** Get a Quaternion value from the VariantMap by key */
    GetQuaternion(key: string): Quaternion;
    /** Get a Color value from the VariantMap by key */
    GetColor(key: string): Color;
    /** Get a StringHash value from the VariantMap by key */
    GetStringHash(key: string): StringHash;
    /** Get a buffer value from the VariantMap by key (returns a VectorBuffer copy) */
    GetBuffer(key: string): VectorBuffer;
    /** Get a variant vector value from the VariantMap by key (returns a Lua table) */
    GetVariantVector(key: string): ReadonlyArray<Variant>;
    /** Get a string vector value from the VariantMap by key (returns a Lua table) */
    GetStringVector(key: string): ReadonlyArray<string>;
    /** Get a nested variant map by key; Option.None() when the value is not a VariantMap */
    GetVariantMap(key: string): Option<VariantMap>;
    /** Get an IntRect value from the VariantMap by key */
    GetIntRect(key: string): IntRect;
    /** Get an IntVector2 value from the VariantMap by key */
    GetIntVector2(key: string): IntVector2;
    /** Get an IntVector3 value from the VariantMap by key */
    GetIntVector3(key: string): IntVector3;
    /** Get a Matrix3 value from the VariantMap by key */
    GetMatrix3(key: string): Matrix3;
    /** Get a Matrix3x4 value from the VariantMap by key */
    GetMatrix3x4(key: string): Matrix3x4;
    /** Get a Matrix4 value from the VariantMap by key */
    GetMatrix4(key: string): Matrix4;
    /** 创建使用默认参数的 VariantMap。 */
    static new(): VariantMap;
}
/** 以名称为键保存 Variant 值，常用于传递事件参数。 */
export type VariantMap = VariantMapInstance;
/** 创建使用默认参数的 VariantMap。 */
export declare function VariantMap(): VariantMap;
/**
 * Voxel grid，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelGridInstance {
    private constructor();
    /** The VoxelGrid dimensions. */
    get dimensions(): IntVector3;
    /** The VoxelGrid solid count. */
    get solidCount(): number;
    /** Check whether VoxelGrid is solid. */
    IsSolid(x: number, y: number, z: number): boolean;
    /** Set VoxelGrid solid. */
    SetSolid(x: number, y: number, z: number, solid: boolean): void;
    /** Return VoxelGrid voxel material. */
    GetVoxelMaterial(x: number, y: number, z: number): number;
    /**
     * Set VoxelGrid voxel material.
     * @param material - unsigned char
     */
    SetVoxelMaterial(x: number, y: number, z: number, material: number): void;
    /**
     * Paint box on VoxelGrid using x0, y0, z0, x1, y1, z1, material.
     * @param material - unsigned char
     */
    PaintBox(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, material: number): void;
    /** Fill box on VoxelGrid using x0, y0, z0, x1, y1, z1, solid. */
    FillBox(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, solid: boolean): void;
    /** 清空当前内容。 */
    Clear(): void;
    /** Check whether VoxelGrid is face exposed. */
    IsFaceExposed(x: number, y: number, z: number, face: number): boolean;
    /** Return VoxelGrid dimensions. */
    GetDimensions(): IntVector3;
    /** Return VoxelGrid solid count. */
    GetSolidCount(): number;
}
/** 以 VoxelGridInstance 访问 VoxelGrid 的属性和实例方法。 */
export type VoxelGrid = VoxelGridInstance;
/**
 * Voxel palette slot stats，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class VoxelPaletteSlotStatsInstance {
    private constructor();
    /** Slots in the palette atlas (256 with the Legacy layout). */
    get capacity(): number;
    /** Slots currently holding a bank, referenced or cached. */
    get resident(): number;
    /** Slots referenced by at least one attached volume. */
    get pinned(): number;
    /** Highest pinned count observed. */
    get peakPinned(): number;
    /** Requests that found no free slot and rendered with bank 0 instead. */
    get overflows(): number;
    /** Cached banks evicted to make room for another bank. */
    get evictions(): number;
    /** 创建使用默认参数的 VoxelPaletteSlotStats。 */
    static new(): VoxelPaletteSlotStats;
}
/** 以 VoxelPaletteSlotStatsInstance 访问 VoxelPaletteSlotStats 的属性和实例方法。 */
export type VoxelPaletteSlotStats = VoxelPaletteSlotStatsInstance;
/** 创建使用默认参数的 VoxelPaletteSlotStats。 */
export declare function VoxelPaletteSlotStats(): VoxelPaletteSlotStats;
/**
 * Water surface sample，用于读取水面采样结果。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WaterSurfaceSampleInstance {
    private constructor();
    /** The WaterSurfaceSample status. */
    get status(): number;
    /** The WaterSurfaceSample query position. */
    get queryPosition(): Vector3;
    /** 时间值。 */
    get time(): number;
    /** The WaterSurfaceSample body ID. */
    get bodyID(): number;
    /** 当前位置。 */
    get position(): Vector3;
    /** The WaterSurfaceSample normal. */
    get normal(): Vector3;
    /** The WaterSurfaceSample immersion depth. */
    get immersionDepth(): number;
    /** The WaterSurfaceSample velocity. */
    get velocity(): Vector3;
    /** 是否包含速度数据。 */
    get hasVelocity(): boolean;
    /** The WaterSurfaceSample density. */
    get density(): number;
    /** Check whether WaterSurfaceSample is valid. */
    IsValid(): boolean;
    /** 创建使用默认参数的 WaterSurfaceSample。 */
    static new(): WaterSurfaceSample;
}
/** 以 WaterSurfaceSampleInstance 访问 WaterSurfaceSample 的属性和实例方法。 */
export type WaterSurfaceSample = WaterSurfaceSampleInstance;
/** 创建使用默认参数的 WaterSurfaceSample。 */
export declare function WaterSurfaceSample(): WaterSurfaceSample;
/**
 * Water view state，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WaterViewStateInstance {
    private constructor();
    /**
     * Return whether this view's actual attachments and backend support the Water pipeline. Water materials are
     * not drawn without an enabled water pass, linear HDR, compute and single sampling or forward 4x MSAA, so scripts
     * can use a fallback material. Graphics must support readable depth at the actual format/sample count.
     * Capability eligibility is independent of backend validation coverage. Frozen once per rendered frame.
     */
    IsSupported(): boolean;
    /** Return WaterViewState status. */
    GetStatus(): number;
    /** Check whether WaterViewState is valid. */
    IsValid(): boolean;
    /** Check whether WaterViewState is underwater. */
    IsUnderwater(): boolean;
    /** Check whether WaterViewState is waterline active. */
    IsWaterlineActive(): boolean;
    /** Return WaterViewState immersion depth. */
    GetImmersionDepth(): number;
    /** Return WaterViewState query position. */
    GetQueryPosition(): Vector3;
    /** Return WaterViewState query time. */
    GetQueryTime(): number;
    /** Return WaterViewState latency frames. */
    GetLatencyFrames(): number;
    /** Return WaterViewState latency M sec. */
    GetLatencyMSec(): number;
    /** Return WaterViewState last error. */
    GetLastError(): string;
}
/** 以 WaterViewStateInstance 访问 WaterViewState 的属性和实例方法。 */
export type WaterViewState = WaterViewStateInstance;
/**
 * XML element，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class XMLElementInstance {
    private constructor();
    /** The XMLElement EMPTY. */
    get EMPTY(): XMLElement;
    /** 是否表示空值。 */
    get null(): boolean;
    /** 对象名称。 */
    get name(): string;
    /** 直接父级。 */
    get parent(): XMLElement;
    /** 当前值。 */
    get value(): string;
    /** 设置当前值。 */
    set value(value: string);
    /** The XMLElement number of attributes. */
    get numAttributes(): number;
    /** The XMLElement file. */
    get file(): XMLFile;
    /** Append XMLElement child. */
    AppendChild(element: XMLElement, asCopy: boolean): boolean;
    /** Create XMLElement child. */
    CreateChild(name: string): XMLElement;
    /** Return XMLElement or create child. */
    GetOrCreateChild(name: string): XMLElement;
    /** Remove XMLElement child. */
    RemoveChild(element: XMLElement): boolean;
    /** Remove XMLElement children. */
    RemoveChildren(...options: [name?: string]): boolean;
    /** Remove XMLElement attribute. */
    RemoveAttribute(...options: [name?: string]): boolean;
    /** Remove on XMLElement. */
    Remove(): boolean;
    /** 写入当前值。 */
    SetValue(value: string): boolean;
    /** 写入指定属性的值。 */
    SetAttribute(name: string, value: string): boolean;
    /** Set XMLElement bool. */
    SetBool(name: string, value: boolean): boolean;
    /** Set XMLElement bounding box. */
    SetBoundingBox(value: BoundingBox): boolean;
    /** 设置当前使用的颜色。 */
    SetColor(name: string, value: Color): boolean;
    /** Set XMLElement float. */
    SetFloat(name: string, value: number): boolean;
    /** Set XMLElement double. */
    SetDouble(name: string, value: number): boolean;
    /** Set XMLElement U int. */
    SetUInt(name: string, value: number): boolean;
    /** Set XMLElement int. */
    SetInt(name: string, value: number): boolean;
    /** Set XMLElement U int64. */
    SetUInt64(name: string, value: number): boolean;
    /** Set XMLElement int64. */
    SetInt64(name: string, value: number): boolean;
    /** Set XMLElement integer rect. */
    SetIntRect(name: string, value: IntRect): boolean;
    /** Set XMLElement integer vector2. */
    SetIntVector2(name: string, value: IntVector2): boolean;
    /** Set XMLElement integer vector3. */
    SetIntVector3(name: string, value: IntVector3): boolean;
    /** Set XMLElement rect. */
    SetRect(name: string, value: Rect): boolean;
    /** Set XMLElement quaternion. */
    SetQuaternion(name: string, value: Quaternion): boolean;
    /** Set XMLElement string. */
    SetString(name: string, value: string): boolean;
    /** Set XMLElement resource ref. */
    SetResourceRef(value: ResourceRef): boolean;
    /** Set XMLElement resource ref list. */
    SetResourceRefList(value: ResourceRefList): boolean;
    /** Set XMLElement vector2. */
    SetVector2(name: string, value: Vector2): boolean;
    /** Set XMLElement vector3. */
    SetVector3(name: string, value: Vector3): boolean;
    /** Set XMLElement vector4. */
    SetVector4(name: string, value: Vector4): boolean;
    /** Set XMLElement matrix3. */
    SetMatrix3(name: string, value: Matrix3): boolean;
    /** Set XMLElement matrix3x4. */
    SetMatrix3x4(name: string, value: Matrix3x4): boolean;
    /** Set XMLElement matrix4. */
    SetMatrix4(name: string, value: Matrix4): boolean;
    /** 判断是否表示空值。 */
    IsNull(): boolean;
    /** Not null on XMLElement. */
    NotNull(): boolean;
    /** 返回当前对象的名称。 */
    GetName(): string;
    /** Check for child on XMLElement. */
    HasChild(name: string): boolean;
    /** Return XMLElement child. */
    GetChild(...options: [name?: string]): XMLElement;
    /** Return XMLElement next. */
    GetNext(...options: [name?: string]): XMLElement;
    /** 返回当前对象的直接父级。 */
    GetParent(): XMLElement;
    /** Return XMLElement number of attributes. */
    GetNumAttributes(): number;
    /** Check for attribute on XMLElement. */
    HasAttribute(name: string): boolean;
    /** 读取当前值。 */
    GetValue(): string;
    /** 读取指定属性的当前值。 */
    GetAttribute(...options: [name?: string]): string;
    /** Return XMLElement attribute lower. */
    GetAttributeLower(name: string): string;
    /** Return XMLElement attribute upper. */
    GetAttributeUpper(name: string): string;
    /** Return XMLElement attribute names. */
    GetAttributeNames(): ReadonlyArray<string>;
    /** Return XMLElement bool. */
    GetBool(name: string): boolean;
    /** Return XMLElement bounding box. */
    GetBoundingBox(): BoundingBox;
    /** 返回当前使用的颜色。 */
    GetColor(name: string): Color;
    /** Return XMLElement float. */
    GetFloat(name: string): number;
    /** Return XMLElement double. */
    GetDouble(name: string): number;
    /** Return XMLElement U int. */
    GetUInt(name: string): number;
    /** Return XMLElement int. */
    GetInt(name: string): number;
    /** Return XMLElement U int64. */
    GetUInt64(name: string): number;
    /** Return XMLElement int64. */
    GetInt64(name: string): number;
    /** Return XMLElement integer rect. */
    GetIntRect(name: string): IntRect;
    /** Return XMLElement integer vector2. */
    GetIntVector2(name: string): IntVector2;
    /** Return XMLElement integer vector3. */
    GetIntVector3(name: string): IntVector3;
    /** Return XMLElement rect. */
    GetRect(name: string): Rect;
    /** Return XMLElement quaternion. */
    GetQuaternion(name: string): Quaternion;
    /** Return XMLElement variant. */
    GetVariant(): Variant;
    /** Return XMLElement variant value. */
    GetVariantValue(typeValue: number): Variant;
    /** Return XMLElement resource ref. */
    GetResourceRef(): ResourceRef;
    /** Return XMLElement resource ref list. */
    GetResourceRefList(): ResourceRefList;
    /** Return XMLElement variant map. */
    GetVariantMap(): VariantMap;
    /** Return XMLElement vector2. */
    GetVector2(name: string): Vector2;
    /** Return XMLElement vector3. */
    GetVector3(name: string): Vector3;
    /** Return XMLElement vector4. */
    GetVector4(name: string): Vector4;
    /** Return XMLElement vector. */
    GetVector(name: string): Vector4;
    /** Return XMLElement matrix3. */
    GetMatrix3(name: string): Matrix3;
    /** Return XMLElement matrix3x4. */
    GetMatrix3x4(name: string): Matrix3x4;
    /** Return XMLElement matrix4. */
    GetMatrix4(name: string): Matrix4;
    /** Return XMLElement file. */
    GetFile(): XMLFile;
    /** Remove XMLElement child by name. */
    RemoveChildByName(name: string): boolean;
    /** Set XMLElement variant. */
    SetVariant(value: Variant): boolean;
    /** Set XMLElement variant value. */
    SetVariantValue(value: Variant): boolean;
    /** Set XMLElement vector variant. */
    SetVectorVariant(name: string, value: Variant): boolean;
    /** Set XMLElement attribute by name. */
    SetAttributeByName(value: string): boolean;
}
/** 以 XMLElementInstance 访问 XMLElement 的属性和实例方法。 */
export type XMLElement = XMLElementInstance;
/**
 * Toon shading params，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ToonShadingParamsInstance {
    private constructor();
    /** The ToonShadingParams shadow HSV. */
    get shadowHSV(): Vector3;
    /** The ToonShadingParams skin shadow tint. */
    get skinShadowTint(): Color;
    /** The ToonShadingParams main light maximum contribution. */
    get mainLightMaxContribution(): Color;
    /** The ToonShadingParams main light multiplier. */
    get mainLightMultiplier(): Color;
    /** The ToonShadingParams rim tint. */
    get rimTint(): Color;
    /** The ToonShadingParams rim intensity. */
    get rimIntensity(): number;
    /** The ToonShadingParams depth effects simple offset. */
    get depthEffectsSimpleOffset(): number;
    /** The ToonShadingParams rim depth threshold. */
    get rimDepthThreshold(): number;
    /** The ToonShadingParams rim depth fade range. */
    get rimDepthFadeRange(): number;
    /** The ToonShadingParams face depth effects simple offset multiplier. */
    get faceDepthEffectsSimpleOffsetMultiplier(): number;
    /** The ToonShadingParams depth shadow influence. */
    get depthShadowInfluence(): number;
    /** The ToonShadingParams depth shadow threshold. */
    get depthShadowThreshold(): number;
    /** The ToonShadingParams depth shadow fade range. */
    get depthShadowFadeRange(): number;
    /** 创建使用默认参数的 ToonShadingParams。 */
    static new(): ToonShadingParams;
}
/** 以 ToonShadingParamsInstance 访问 ToonShadingParams 的属性和实例方法。 */
export type ToonShadingParams = ToonShadingParamsInstance;
/** 创建使用默认参数的 ToonShadingParams。 */
export declare function ToonShadingParams(): ToonShadingParams;
/**
 * Package file，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PackageFileInstance {
    private constructor();
    /** 对象名称。 */
    get name(): string;
    /** The PackageFile number of files. */
    get numFiles(): number;
    /** The PackageFile total size. */
    get totalSize(): number;
    /** The PackageFile total data size. */
    get totalDataSize(): number;
    /** The PackageFile checksum. */
    get checksum(): number;
    /** 是否使用了压缩格式。 */
    get compressed(): boolean;
    /** 按指定模式打开文件或数据源。 */
    Open(fileName: string, ...options: [mode?: number, startOffset?: number]): boolean;
    /** 检查给定名称的条目是否存在。 */
    Exists(fileName: string): boolean;
    /** 返回当前对象的名称。 */
    GetName(): string;
    /** Return PackageFile number of files. */
    GetNumFiles(): number;
    /** Return PackageFile total size. */
    GetTotalSize(): number;
    /** Return PackageFile total data size. */
    GetTotalDataSize(): number;
    /** Return PackageFile checksum. */
    GetChecksum(): number;
    /** 判断是否使用了压缩格式。 */
    IsCompressed(): boolean;
    /** 创建使用默认参数的 PackageFile。 */
    static new(...args: []): PackageFile;
    /** 用 fileName、mode、startOffset 创建 PackageFile。 */
    static new(...args: [fileName: string, mode?: number, startOffset?: number]): PackageFile;
    /** 名称的哈希值。 */
    get nameHash(): StringHash;
    /** Return PackageFile name hash. */
    GetNameHash(): StringHash;
}
/** 以 PackageFileInstance 访问 PackageFile 的属性和实例方法。 */
export type PackageFile = PackageFileInstance;
/** 创建使用默认参数的 PackageFile。 */
export declare function PackageFile(...args: []): PackageFile;
/** 用 fileName、mode、startOffset 创建 PackageFile。 */
export declare function PackageFile(...args: [fileName: string, mode?: number, startOffset?: number]): PackageFile;
/**
 * Render target info，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RenderTargetInfoInstance {
    private constructor();
    /** 对象名称。 */
    get name(): string;
    /** The RenderTargetInfo tag. */
    get tag(): string;
    /** The RenderTargetInfo format. */
    get format(): number;
    /** 尺寸或大小。 */
    get size(): Vector2;
    /** The RenderTargetInfo size mode. */
    get sizeMode(): number;
    /** The RenderTargetInfo multi sample. */
    get multiSample(): number;
    /** Whether auto resolve is enabled for RenderTargetInfo. */
    get autoResolve(): boolean;
    /** 启用状态。 */
    get enabled(): boolean;
    /** 是否为立方体贴图。 */
    get cubemap(): boolean;
    /** Whether filtered is enabled for RenderTargetInfo. */
    get filtered(): boolean;
    /** 是否使用 sRGB 色彩空间。 */
    get sRGB(): boolean;
    /** Whether persistent is enabled for RenderTargetInfo. */
    get persistent(): boolean;
    /** Whether round up size is enabled for RenderTargetInfo. */
    get roundUpSize(): boolean;
    /** 从指定数据源加载对象内容。 */
    Load(element: XMLElement): void;
    /** 创建使用默认参数的 RenderTargetInfo。 */
    static new(): RenderTargetInfo;
}
/** 以 RenderTargetInfoInstance 访问 RenderTargetInfo 的属性和实例方法。 */
export type RenderTargetInfo = RenderTargetInfoInstance;
/** 创建使用默认参数的 RenderTargetInfo。 */
export declare function RenderTargetInfo(): RenderTargetInfo;
/**
 * Render path command，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RenderPathCommandInstance {
    private constructor();
    /** The RenderPathCommand tag. */
    get tag(): string;
    /** The RenderPathCommand type. */
    get type(): number;
    /** The RenderPathCommand role. */
    get role(): number;
    /** The RenderPathCommand temporal shadow contract. */
    get temporalShadowContract(): number;
    /** Whether resolve depth is enabled for RenderPathCommand. */
    get resolveDepth(): boolean;
    /** The RenderPathCommand sort mode. */
    get sortMode(): number;
    /** The RenderPathCommand pass. */
    get pass(): string;
    /** The RenderPathCommand metadata. */
    get metadata(): string;
    /** The RenderPathCommand vertex shader name. */
    get vertexShaderName(): string;
    /** The RenderPathCommand pixel shader name. */
    get pixelShaderName(): string;
    /** The RenderPathCommand vertex shader defines. */
    get vertexShaderDefines(): string;
    /** The RenderPathCommand pixel shader defines. */
    get pixelShaderDefines(): string;
    /** The RenderPathCommand clear flags. */
    get clearFlags(): number;
    /** The RenderPathCommand clear color. */
    get clearColor(): Color;
    /** The RenderPathCommand clear depth. */
    get clearDepth(): number;
    /** The RenderPathCommand clear stencil. */
    get clearStencil(): number;
    /** The RenderPathCommand blend mode. */
    get blendMode(): number;
    /** 启用状态。 */
    get enabled(): boolean;
    /** Whether use fog color is enabled for RenderPathCommand. */
    get useFogColor(): boolean;
    /** Whether mark to stencil is enabled for RenderPathCommand. */
    get markToStencil(): boolean;
    /** Whether use lit base is enabled for RenderPathCommand. */
    get useLitBase(): boolean;
    /** Whether vertex lights is enabled for RenderPathCommand. */
    get vertexLights(): boolean;
    /** The RenderPathCommand event name. */
    get eventName(): string;
    /** 从指定数据源加载对象内容。 */
    Load(element: XMLElement): void;
    /** Set RenderPathCommand texture name. */
    SetTextureName(unit: number, name: string): void;
    /** Set RenderPathCommand builtin texture. */
    SetBuiltinTexture(unit: number, texture: number): void;
    /** Set RenderPathCommand input. */
    SetInput(semantic: string, name: string, ...options: [typeValue?: number, optional?: boolean]): void;
    /** Remove RenderPathCommand input. */
    RemoveInput(semantic: string): void;
    /** Set RenderPathCommand conditional shader defines. */
    SetConditionalShaderDefines(condition: string, vsDefines: string, psDefines: string): void;
    /** Remove RenderPathCommand shader parameter. */
    RemoveShaderParameter(name: string): void;
    /** Set RenderPathCommand number of outputs. */
    SetNumOutputs(num: number): void;
    /** Set RenderPathCommand output. */
    SetOutput(index: number, name: string, face: number): void;
    /** Set RenderPathCommand output name. */
    SetOutputName(index: number, name: string): void;
    /** Set RenderPathCommand output face. */
    SetOutputFace(index: number, face: number): void;
    /** Set RenderPathCommand depth stencil name. */
    SetDepthStencilName(name: string): void;
    /** Return RenderPathCommand texture name. */
    GetTextureName(unit: number): string;
    /** Return RenderPathCommand builtin texture. */
    GetBuiltinTexture(unit: number): number;
    /** Return RenderPathCommand shader parameter. */
    GetShaderParameter(name: string): Variant;
    /** Return RenderPathCommand number of outputs. */
    GetNumOutputs(): number;
    /** Return RenderPathCommand output name. */
    GetOutputName(index: number): string;
    /** Return RenderPathCommand output face. */
    GetOutputFace(index: number): number;
    /** Return RenderPathCommand depth stencil name. */
    GetDepthStencilName(): string;
    /** 创建使用默认参数的 RenderPathCommand。 */
    static new(): RenderPathCommand;
    /** Set RenderPathCommand shader parameter. */
    SetShaderParameter(name: string, value: Variant): void;
}
/** 以 RenderPathCommandInstance 访问 RenderPathCommand 的属性和实例方法。 */
export type RenderPathCommand = RenderPathCommandInstance;
/** 创建使用默认参数的 RenderPathCommand。 */
export declare function RenderPathCommand(): RenderPathCommand;
/**
 * 控制视口的渲染目标和绘制命令顺序。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RenderPathInstance {
    private constructor();
    /** 创建当前对象的副本。 */
    Clone(): RenderPath;
    /** 从指定数据源加载对象内容。 */
    Load(file: XMLFile): boolean;
    /** 将新内容追加到现有数据的末尾。 */
    Append(file: XMLFile): boolean;
    /** 启用或停用当前对象。 */
    SetEnabled(tag: string, active: boolean): void;
    /** 检查当前对象是否启用。 */
    IsEnabled(tag: string): boolean;
    /** Check whether RenderPath is added. */
    IsAdded(tag: string): boolean;
    /** Toggle RenderPath enabled. */
    ToggleEnabled(tag: string): void;
    /** Set RenderPath render target. */
    SetRenderTarget(index: number, info: RenderTargetInfo): void;
    /** Add RenderPath render target. */
    AddRenderTarget(info: RenderTargetInfo): void;
    /** Remove RenderPath render target. */
    RemoveRenderTarget(name: string): void;
    /** Remove RenderPath render targets. */
    RemoveRenderTargets(tag: string): void;
    /** Set RenderPath command. */
    SetCommand(index: number, command: RenderPathCommand): void;
    /** Add RenderPath command. */
    AddCommand(command: RenderPathCommand): void;
    /** Insert RenderPath command. */
    InsertCommand(index: number, command: RenderPathCommand): void;
    /** Remove RenderPath command. */
    RemoveCommand(index: number): void;
    /** Remove RenderPath commands. */
    RemoveCommands(tag: string): void;
    /** Return RenderPath number of render targets. */
    GetNumRenderTargets(): number;
    /** Return RenderPath number of commands. */
    GetNumCommands(): number;
    /** Return RenderPath command. */
    GetCommand(index: number): RenderPathCommand;
    /** Return RenderPath shader parameter. */
    GetShaderParameter(name: string): Variant;
    /** Remove RenderPath render target by index. */
    RemoveRenderTargetByIndex(index: number): void;
    /** Set RenderPath shader parameter. */
    SetShaderParameter(name: string, value: Variant): void;
}
/** 控制视口的渲染目标和绘制命令顺序。 */
export type RenderPath = RenderPathInstance;
/**
 * 按指定的数据类型写入输出流。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SerializerInstance {
    private constructor();
    /** 将给定缓冲区的内容写入输出流。 */
    Write(buffer: VectorBuffer): number;
    /** Write int to Serializer. */
    WriteInt(value: number): boolean;
    /** Write int64 to Serializer. */
    WriteInt64(value: number): boolean;
    /** Write short to Serializer. */
    WriteShort(value: number): boolean;
    /** Write byte to Serializer. */
    WriteByte(value: number): boolean;
    /** Write U int to Serializer. */
    WriteUInt(value: number): boolean;
    /** Write U int64 to Serializer. */
    WriteUInt64(value: number): boolean;
    /**
     * Write U short to Serializer.
     * @param value - unsigned short
     */
    WriteUShort(value: number): boolean;
    /**
     * Write U byte to Serializer.
     * @param value - unsigned char
     */
    WriteUByte(value: number): boolean;
    /** Write bool to Serializer. */
    WriteBool(value: boolean): boolean;
    /** Write float to Serializer. */
    WriteFloat(value: number): boolean;
    /** Write double to Serializer. */
    WriteDouble(value: number): boolean;
    /** Write integer rect to Serializer. */
    WriteIntRect(value: IntRect): boolean;
    /** Write integer vector2 to Serializer. */
    WriteIntVector2(value: IntVector2): boolean;
    /** Write integer vector3 to Serializer. */
    WriteIntVector3(value: IntVector3): boolean;
    /** Write rect to Serializer. */
    WriteRect(value: Rect): boolean;
    /** Write vector2 to Serializer. */
    WriteVector2(value: Vector2): boolean;
    /** Write vector3 to Serializer. */
    WriteVector3(value: Vector3): boolean;
    /** Write packed vector3 to Serializer. */
    WritePackedVector3(value: Vector3, maxAbsCoord: number): boolean;
    /** Write vector4 to Serializer. */
    WriteVector4(value: Vector4): boolean;
    /** Write quaternion to Serializer. */
    WriteQuaternion(value: Quaternion): boolean;
    /** Write packed quaternion to Serializer. */
    WritePackedQuaternion(value: Quaternion): boolean;
    /** Write matrix3 to Serializer. */
    WriteMatrix3(value: Matrix3): boolean;
    /** Write matrix3x4 to Serializer. */
    WriteMatrix3x4(value: Matrix3x4): boolean;
    /** Write matrix4 to Serializer. */
    WriteMatrix4(value: Matrix4): boolean;
    /** Write color to Serializer. */
    WriteColor(value: Color): boolean;
    /** Write bounding box to Serializer. */
    WriteBoundingBox(value: BoundingBox): boolean;
    /** Write string to Serializer. */
    WriteString(value: string): boolean;
    /** Write file ID to Serializer. */
    WriteFileID(value: string): boolean;
    /** Write buffer to Serializer. */
    WriteBuffer(buffer: VectorBuffer): boolean;
    /** Write resource ref to Serializer. */
    WriteResourceRef(value: ResourceRef): boolean;
    /** Write resource ref list to Serializer. */
    WriteResourceRefList(value: ResourceRefList): boolean;
    /** Write variant map to Serializer. */
    WriteVariantMap(value: VariantMap): boolean;
    /** Write VLE to Serializer. */
    WriteVLE(value: number): boolean;
    /** Write net ID to Serializer. */
    WriteNetID(value: number): boolean;
    /** Write line to Serializer. */
    WriteLine(value: string): boolean;
    /** Write string hash to Serializer. */
    WriteStringHash(value: string): boolean;
    /** Write variant to Serializer. */
    WriteVariant(value: Variant): boolean;
    /** Write variant data to Serializer. */
    WriteVariantData(value: Variant): boolean;
    /** Write variant vector to Serializer. */
    WriteVariantVector(value: ReadonlyArray<VariantInstance>): boolean;
}
/** 按指定的数据类型写入输出流。 */
export type Serializer = SerializerInstance;
/**
 * 按写入时的数据类型和次序读取输入流。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DeserializerInstance {
    private constructor();
    /** 对象名称。 */
    get name(): string;
    /** The Deserializer checksum. */
    get checksum(): number;
    /** 当前位置。 */
    get position(): number;
    /** 尺寸或大小。 */
    get size(): number;
    /** 是否已到达数据末尾。 */
    get eof(): boolean;
    /** 从当前位置读取指定字节数的数据。 */
    Read(size: number): VectorBuffer;
    /** 把读写或播放位置移动到指定位置。 */
    Seek(position: number): number;
    /** 相对当前字节位置移动读写指针。 */
    SeekRelative(delta: number): number;
    /** 返回当前对象的名称。 */
    GetName(): string;
    /** Return Deserializer checksum. */
    GetChecksum(): number;
    /** 返回当前对象的位置。 */
    GetPosition(): number;
    /** 返回当前的字节偏移量。 */
    Tell(): number;
    /** 返回当前大小。 */
    GetSize(): number;
    /** Check whether Deserializer is eof. */
    IsEof(): boolean;
    /** Read int from Deserializer. */
    ReadInt(): number;
    /** Read int64 from Deserializer. */
    ReadInt64(): number;
    /** Read short from Deserializer. */
    ReadShort(): number;
    /** Read byte from Deserializer. */
    ReadByte(): number;
    /** Read U int from Deserializer. */
    ReadUInt(): number;
    /** Read U int64 from Deserializer. */
    ReadUInt64(): number;
    /** Read U short from Deserializer. */
    ReadUShort(): number;
    /** Read U byte from Deserializer. */
    ReadUByte(): number;
    /** Read bool from Deserializer. */
    ReadBool(): boolean;
    /** Read float from Deserializer. */
    ReadFloat(): number;
    /** Read double from Deserializer. */
    ReadDouble(): number;
    /** Read integer rect from Deserializer. */
    ReadIntRect(): IntRect;
    /** Read integer vector2 from Deserializer. */
    ReadIntVector2(): IntVector2;
    /** Read integer vector3 from Deserializer. */
    ReadIntVector3(): IntVector3;
    /** Read rect from Deserializer. */
    ReadRect(): Rect;
    /** Read vector2 from Deserializer. */
    ReadVector2(): Vector2;
    /** Read vector3 from Deserializer. */
    ReadVector3(): Vector3;
    /** Read packed vector3 from Deserializer. */
    ReadPackedVector3(maxAbsCoord: number): Vector3;
    /** Read vector4 from Deserializer. */
    ReadVector4(): Vector4;
    /** Read quaternion from Deserializer. */
    ReadQuaternion(): Quaternion;
    /** Read packed quaternion from Deserializer. */
    ReadPackedQuaternion(): Quaternion;
    /** Read matrix3 from Deserializer. */
    ReadMatrix3(): Matrix3;
    /** Read matrix3x4 from Deserializer. */
    ReadMatrix3x4(): Matrix3x4;
    /** Read matrix4 from Deserializer. */
    ReadMatrix4(): Matrix4;
    /** Read color from Deserializer. */
    ReadColor(): Color;
    /** Read bounding box from Deserializer. */
    ReadBoundingBox(): BoundingBox;
    /** Read string from Deserializer. */
    ReadString(): string;
    /** Read file ID from Deserializer. */
    ReadFileID(): string;
    /** Read buffer from Deserializer. */
    ReadBuffer(): VectorBuffer;
    /** Read resource ref from Deserializer. */
    ReadResourceRef(): ResourceRef;
    /** Read resource ref list from Deserializer. */
    ReadResourceRefList(): ResourceRefList;
    /** Read variant from Deserializer. */
    ReadVariant(): Variant;
    /** Read variant map from Deserializer. */
    ReadVariantMap(): VariantMap;
    /** Read VLE from Deserializer. */
    ReadVLE(): number;
    /** Read net ID from Deserializer. */
    ReadNetID(): number;
    /** Read line from Deserializer. */
    ReadLine(): string;
    /** Read string hash from Deserializer. */
    ReadStringHash(): StringHash;
    /** Read variant by type from Deserializer. */
    ReadVariantByType(typeValue: number): Variant;
    /** Read variant vector from Deserializer. */
    ReadVariantVector(): ReadonlyArray<VariantInstance>;
}
/** 按写入时的数据类型和次序读取输入流。 */
export type Deserializer = DeserializerInstance;
/**
 * Svg element，继承自 RefCounted。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SvgElementInstance {
    private constructor();
    /** Whether the instance still owns this element generation. */
    get valid(): boolean;
    /** Original SVG id; empty for anonymous or invalid elements. */
    get id(): string;
    /** Parsed SVG tag name; empty after invalidation. */
    get tagName(): string;
    /** Local SVG tag name; empty after invalidation. */
    get localName(): string;
    /** 当前 SVG 实例元素的父元素，需在有效的非根元素上读取。 */
    get parentElement(): SvgElement;
    /** Local script origin, excluding authored transforms; writes use SetTransformOrigin. */
    get transformOrigin(): Vector2;
    /** Set transform origin for SvgElement. Local script origin, excluding authored transforms; writes use SetTransformOrigin. */
    set transformOrigin(value: Vector2);
    /** Local script translation, excluding authored transforms; writes use SetTranslate. */
    get translate(): Vector2;
    /** Set translate for SvgElement. Local script translation, excluding authored transforms; writes use SetTranslate. */
    set translate(value: Vector2);
    /** Script rotation in degrees, excluding authored transforms; writes use SetRotate. */
    get rotate(): number;
    /** Set rotate for SvgElement. Script rotation in degrees, excluding authored transforms; writes use SetRotate. */
    set rotate(value: number);
    /** Script scale, excluding authored transforms; writes use SetScale. */
    get scale(): Vector2;
    /** Set scale for SvgElement. Script scale, excluding authored transforms; writes use SetScale. */
    set scale(value: Vector2);
    /** Evaluated CSS paint string; accepts colors, none, currentColor and local url(#id) with fallback. For Color use SetFill. */
    get fill(): string;
    /** Set fill for SvgElement. Evaluated CSS paint string; accepts colors, none, currentColor and local url(#id) with fallback. For Color use SetFill. */
    set fill(value: string);
    /** Evaluated CSS stroke paint string; same syntax as fill. For Color use SetStroke. */
    get stroke(): string;
    /** Set stroke for SvgElement. Evaluated CSS stroke paint string; same syntax as fill. For Color use SetStroke. */
    set stroke(value: string);
    /** Evaluated currentColor value copied as Color; writes use SetColor. Use SetColor(string) for CSS colors. */
    get color(): Color;
    /** Set color for SvgElement. Evaluated currentColor value copied as Color; writes use SetColor. Use SetColor(string) for CSS colors. */
    set color(value: Color);
    /** CSS color or currentColor string; for Color use SetStopColor. Other paint syntax is unsupported. */
    get stopColor(): string;
    /** Set stop color for SvgElement. CSS color or currentColor string; for Color use SetStopColor. Other paint syntax is unsupported. */
    set stopColor(value: string);
    /** Finite stop opacity in [0,1]; invalid writes are ignored. */
    get stopOpacity(): number;
    /** Set stop opacity for SvgElement. Finite stop opacity in [0,1]; invalid writes are ignored. */
    set stopOpacity(value: number);
    /** Evaluated element opacity; writes use SetOpacity. */
    get opacity(): number;
    /** Set opacity for SvgElement. Evaluated element opacity; writes use SetOpacity. */
    set opacity(value: number);
    /** Evaluated inline/none display eligibility; writes use SetDisplay. */
    get display(): string;
    /** Set display for SvgElement. Evaluated inline/none display eligibility; writes use SetDisplay. */
    set display(value: string);
    /** Evaluated visibility, independent of display; writes use SetVisibility. */
    get visibility(): string;
    /** Set visibility for SvgElement. Evaluated visibility, independent of display; writes use SetVisibility. */
    set visibility(value: string);
    /** Fill opacity in [0,1], excluding group compositing. Writes use SetFillOpacity; invalid writes are ignored. */
    get fillOpacity(): number;
    /** Set fill opacity for SvgElement. Fill opacity in [0,1], excluding group compositing. Writes use SetFillOpacity; invalid writes are ignored. */
    set fillOpacity(value: number);
    /** Stroke opacity in [0,1], excluding group compositing. Writes use SetStrokeOpacity; invalid writes are ignored. */
    get strokeOpacity(): number;
    /** Set stroke opacity for SvgElement. Stroke opacity in [0,1], excluding group compositing. Writes use SetStrokeOpacity; invalid writes are ignored. */
    set strokeOpacity(value: number);
    /** Stroke miter limit, at least 1. Writes use SetStrokeMiterlimit; invalid writes are ignored. */
    get strokeMiterlimit(): number;
    /** Set stroke miterlimit for SvgElement. Stroke miter limit, at least 1. Writes use SetStrokeMiterlimit; invalid writes are ignored. */
    set strokeMiterlimit(value: number);
    /** Evaluated none/url(#id); writes accept local references and resolve missing/wrong-type targets to none. */
    get clipPath(): string;
    /** Set clip path for SvgElement. Evaluated none/url(#id); writes accept local references and resolve missing/wrong-type targets to none. */
    set clipPath(value: string);
    /** Evaluated nonnegative user-unit width; use SetStrokeWidth(string) for units and percentages. */
    get strokeWidth(): number;
    /** Set stroke width for SvgElement. Evaluated nonnegative user-unit width; use SetStrokeWidth(string) for units and percentages. */
    set strokeWidth(value: number);
    /** Evaluated signed user-unit dash offset; use SetStrokeDashoffset(string) for units and percentages. */
    get strokeDashoffset(): number;
    /** Set stroke dashoffset for SvgElement. Evaluated signed user-unit dash offset; use SetStrokeDashoffset(string) for units and percentages. */
    set strokeDashoffset(value: number);
    /** Copied user-unit lengths (at most 256 nonnegative values); empty means none. Use SetStrokeDasharray(string) for units. */
    get strokeDasharray(): ReadonlyArray<number>;
    /** Set stroke dasharray for SvgElement. Copied user-unit lengths (at most 256 nonnegative values); empty means none. Use SetStrokeDasharray(string) for units. */
    set strokeDasharray(value: ReadonlyArray<number>);
    /** Normalized cubic points copied into a Lua array; writes use SetCubicPathPoints with fixed topology. */
    get cubicPathPoints(): ReadonlyArray<Vector2>;
    /** Set cubic path points for SvgElement. Normalized cubic points copied into a Lua array; writes use SetCubicPathPoints with fixed topology. */
    set cubicPathPoints(value: ReadonlyArray<Vector2>);
    /** Return false after the owning instance is destroyed, unloaded or reloaded. */
    IsValid(): boolean;
    /** Return the original SVG id. */
    GetId(): string;
    /** Return the parsed SVG tag name; empty after invalidation. */
    GetTagName(): string;
    /** Return the local tag name; supported SVG element names have no prefix. */
    GetLocalName(): string;
    /** 返回包含当前 SVG 元素的父元素，需在非根元素上使用。 */
    GetParentElement(): SvgElement;
    /** Find a descendant within this group or use instance. */
    GetElementById(id: string): SvgElement;
    /** Set the local script rotation/scale pivot. */
    SetTransformOrigin(x: number, y: number): boolean;
    /** Return the local script rotation/scale origin, excluding authored transforms; zero after invalidation. */
    GetTransformOrigin(): Vector2;
    /** Set the local script translation modifier. */
    SetTranslate(x: number, y: number): boolean;
    /** Return the local script translation modifier, excluding authored transforms; zero after invalidation. */
    GetTranslate(): Vector2;
    /** Set clockwise script rotation in degrees. */
    SetRotate(degrees: number): boolean;
    /** Return script rotation in degrees, excluding authored transforms; zero after invalidation. */
    GetRotate(): number;
    /** Set the local script scale modifier. */
    SetScale(x: number, y: number): boolean;
    /** Return the local script scale modifier, excluding authored transforms; one after invalidation. */
    GetScale(): Vector2;
    /** Override the complete local matrix, preserving underlying animation. */
    SetTransformOverride(a: number, b: number, c: number, d: number, e: number, f: number): boolean;
    /** Restore the animated matrix times the script modifier. */
    ClearTransformOverride(): boolean;
    /** Override fill with a solid Color, including descendants that inherit fill. */
    SetFill(color: Color): boolean;
    /** Return evaluated paint with symbolic values and fallback preserved; empty after invalidation. */
    GetFill(): string;
    /** Override stroke with a finite solid color; invalid input or handles return false without changes. */
    SetStroke(color: Color): boolean;
    /** Return evaluated stroke paint; empty after invalidation. */
    GetStroke(): string;
    /** Override inherited currentColor with a finite solid color; return false without changes on failure. */
    SetColor(color: Color): boolean;
    /** Return evaluated currentColor, excluding paint opacity; transparent black after invalidation. */
    GetColor(): Color;
    /** Override stop-color with a finite solid color, clearing currentColor; return false on failure. */
    SetStopColor(color: Color): boolean;
    /** Return evaluated stop-color, preserving currentColor; empty after invalidation. */
    GetStopColor(): string;
    /** Override stop opacity with a finite value in [0,1]; return false without changes on failure. */
    SetStopOpacity(value: number): boolean;
    /** Return evaluated stop opacity, excluding the color's alpha; zero after invalidation. */
    GetStopOpacity(): number;
    /** Remove fill override and restore the current animated/inherited value. */
    ClearFillOverride(): boolean;
    /** Set element/group opacity in [0,1]. */
    SetOpacity(opacity: number): boolean;
    /** Return evaluated element opacity, excluding ancestor group compositing; zero after invalidation. */
    GetOpacity(): number;
    /** Set subtree display eligibility with inline or none; reject invalid values without changes. */
    SetDisplay(display: string): boolean;
    /** Return evaluated subtree display eligibility as inline or none; empty after invalidation. */
    GetDisplay(): string;
    /** Return evaluated visible/hidden, normalizing collapse to hidden; empty after invalidation. */
    GetVisibility(): string;
    /** Override inherited/animated visibility with visible, hidden or collapse; reject invalid input/handles. */
    SetVisibility(visibility: string): boolean;
    /**
     * Fill opacity in [0,1], excluding group compositing.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetFillOpacity(value: number): boolean;
    /** Return the evaluated value; zero after invalidation. */
    GetFillOpacity(): number;
    /**
     * Stroke opacity in [0,1], excluding group compositing.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetStrokeOpacity(value: number): boolean;
    /** Return the evaluated value; zero after invalidation. */
    GetStrokeOpacity(): number;
    /**
     * Stroke miter limit, at least 1.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetStrokeMiterlimit(value: number): boolean;
    /** Return the evaluated value; zero after invalidation. */
    GetStrokeMiterlimit(): number;
    /**
     * Override clipping with none or a local url(#id), accepting optional quotes and whitespace.
     * Missing/non-clipPath targets resolve to none as during loading; malformed/external values are rejected.
     */
    SetClipPath(value: string): boolean;
    /** Return evaluated none/url(#id), or empty after invalidation; clip-path does not inherit by default. */
    GetClipPath(): string;
    /**
     * Override stroke width with a nonnegative length. Supports unitless, px/pt/pc/mm/cm/in/em/ex and percent.
     * Percentages follow the current viewport diagonal; em/ex use the declaring element's loaded font size.
     */
    SetStrokeWidth(value: string): boolean;
    /** Return evaluated stroke width in SVG user units; zero after invalidation. */
    GetStrokeWidth(): number;
    /** Override dash offset with the same length syntax as stroke width, including negative lengths/percentages. */
    SetStrokeDashoffset(value: string): boolean;
    /** Return evaluated dash offset in SVG user units; zero after invalidation. */
    GetStrokeDashoffset(): number;
    /**
     * Override dashes with none or up to 256 comma/space-separated lengths using stroke width's units.
     * Retain percentages through inheritance and viewport changes; invalid input leaves the override unchanged.
     */
    SetStrokeDasharray(value: string): boolean;
    /** Return a copy of evaluated dash lengths in user units; empty for none or after invalidation. */
    GetStrokeDasharray(): ReadonlyArray<number>;
    /** Replace instance line geometry without changing the shared resource. */
    SetLine(x1: number, y1: number, x2: number, y2: number): boolean;
    /** Return normalized cubic control points in subpath order. */
    GetCubicPathPoints(): ReadonlyArray<Vector2>;
    /** Set points using exactly the current normalized subpath layout. */
    SetCubicPathPoints(points: ReadonlyArray<Vector2>): boolean;
    /** Bind SVG values/keyTimes lists once for native sampling; no per-frame parsing. */
    BindKeyframes(property: string, values: string, keyTimes: string, duration: number, loop: boolean, ...options: [transformType?: string]): boolean;
    /** Set the local script scale modifier through the scalar setter. */
    SetScaleByVector2(scale: Vector2): boolean;
    /** Gradient interpolation only; auto reads as sRGB, empty after invalidation. Invalid writes are ignored. */
    get colorInterpolation(): 'sRGB' | 'linearRGB' | 'auto' | '';
    /** Hit-test eligibility; bounding-box is unsupported. Writes use SetPointerEvents; invalid writes are ignored. */
    get pointerEvents(): 'none' | 'auto' | 'visiblePainted' | 'visibleFill' | 'visibleStroke' | 'visible' | 'painted' | 'fill' | 'stroke' | 'all' | '';
    /** Stroke endpoint shape. Writes use SetStrokeLinecap; invalid writes are ignored. */
    get strokeLinecap(): 'butt' | 'round' | 'square' | '';
    /** Stroke corner shape; arcs and miter-clip are unsupported. Writes use SetStrokeLinejoin; invalid writes are ignored. */
    get strokeLinejoin(): 'miter' | 'round' | 'bevel' | '';
    /** Fill winding rule. Writes use SetFillRule; invalid writes are ignored. */
    get fillRule(): 'nonzero' | 'evenodd' | '';
    /** Winding rule for geometry inside a clipPath. Writes use SetClipRule; invalid writes are ignored. */
    get clipRule(): 'nonzero' | 'evenodd' | '';
    /** Paint order; markers tokens are accepted but markers are not rendered. Reads normalize to fill stroke or stroke fill. Writes use SetPaintOrder; invalid writes are ignored. */
    get paintOrder(): 'normal' | 'fill' | 'stroke' | 'markers' | 'fill stroke' | 'fill markers' | 'stroke fill' | 'stroke markers' | 'markers fill' | 'markers stroke' | 'fill stroke markers' | 'fill markers stroke' | 'stroke fill markers' | 'stroke markers fill' | 'markers fill stroke' | 'markers stroke fill' | '';
    /** Viewport overflow; scroll reads as hidden and auto reads as visible. Empty after invalidation; invalid writes are ignored. */
    get overflow(): 'visible' | 'hidden' | 'scroll' | 'auto' | '';
    /** Set the local script rotation/scale origin through the scalar setter. */
    SetTransformOriginVector(origin: Vector2): boolean;
    /** Set the local script translation modifier through the scalar setter. */
    SetTranslateVector(translate: Vector2): boolean;
    /**
     * Override fill with a CSS color, none, currentColor or url(#id) with an optional color/none fallback.
     * External paint servers are unsupported. Invalid input or handles return false without changes.
     */
    SetFillText(value: string): boolean;
    /** Override stroke with the same supported syntax as SetFill(String). */
    SetStrokeText(value: string): boolean;
    /** Override inherited currentColor with a supported CSS color; CSS-wide keywords are not accepted. */
    SetColorText(value: string): boolean;
    /** Override stop-color with a supported CSS color or currentColor; invalid values are rejected. */
    SetStopColorText(value: string): boolean;
    /**
     * Override inherited gradient interpolation with sRGB, linearRGB or auto (resolved to sRGB).
     * Return false for invalid input or handles; this does not enable other SVG interpolation effects.
     */
    SetColorInterpolation(value: 'sRGB' | 'linearRGB' | 'auto'): boolean;
    /** Return evaluated sRGB/linearRGB gradient interpolation; empty after invalidation. */
    GetColorInterpolation(): 'sRGB' | 'linearRGB' | '';
    /**
     * Hit-test eligibility; bounding-box is unsupported.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetPointerEvents(value: 'none' | 'auto' | 'visiblePainted' | 'visibleFill' | 'visibleStroke' | 'visible' | 'painted' | 'fill' | 'stroke' | 'all'): boolean;
    /** Return the evaluated value; empty after invalidation. */
    GetPointerEvents(): 'none' | 'auto' | 'visiblePainted' | 'visibleFill' | 'visibleStroke' | 'visible' | 'painted' | 'fill' | 'stroke' | 'all' | '';
    /**
     * Stroke endpoint shape.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetStrokeLinecap(value: 'butt' | 'round' | 'square'): boolean;
    /** Return the evaluated value; empty after invalidation. */
    GetStrokeLinecap(): 'butt' | 'round' | 'square' | '';
    /**
     * Stroke corner shape; arcs and miter-clip are unsupported.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetStrokeLinejoin(value: 'miter' | 'round' | 'bevel'): boolean;
    /** Return the evaluated value; empty after invalidation. */
    GetStrokeLinejoin(): 'miter' | 'round' | 'bevel' | '';
    /**
     * Fill winding rule.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetFillRule(value: 'nonzero' | 'evenodd'): boolean;
    /** Return the evaluated value; empty after invalidation. */
    GetFillRule(): 'nonzero' | 'evenodd' | '';
    /**
     * Winding rule for geometry inside a clipPath.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetClipRule(value: 'nonzero' | 'evenodd'): boolean;
    /** Return the evaluated value; empty after invalidation. */
    GetClipRule(): 'nonzero' | 'evenodd' | '';
    /**
     * Paint order; markers tokens are accepted but markers are not rendered. Reads normalize to fill stroke or stroke fill.
     * Override this instance; invalid input/handles return false without changes.
     */
    SetPaintOrder(value: 'normal' | 'fill' | 'stroke' | 'markers' | 'fill stroke' | 'fill markers' | 'stroke fill' | 'stroke markers' | 'markers fill' | 'markers stroke' | 'fill stroke markers' | 'fill markers stroke' | 'stroke fill markers' | 'stroke markers fill' | 'markers fill stroke' | 'markers stroke fill'): boolean;
    /** Return the evaluated value; empty after invalidation. */
    GetPaintOrder(): 'fill stroke' | 'stroke fill' | '';
    /**
     * Override dashes with up to 256 finite nonnegative user-unit lengths; an empty array means none.
     * Odd lists repeat during stroking, and all-zero lists produce a solid stroke. Return false on failure.
     */
    SetStrokeDasharrayByValues(values: ReadonlyArray<number>): boolean;
    /**
     * Override viewport overflow; scroll clips like hidden and auto resolves to visible. No scrolling UI is created.
     * Invalid input/handles return false without changes; only viewport containers clip.
     */
    SetOverflow(value: 'visible' | 'hidden' | 'scroll' | 'auto'): boolean;
    /** Return evaluated visible/hidden overflow; empty after invalidation. */
    GetOverflow(): 'visible' | 'hidden' | '';
    /**
     * Remove one script override by its SVG property name, restoring authored/animated/inherited style.
     * Other overrides are retained; unsupported names or invalid handles return false.
     */
    ClearStyleOverride(property: 'fill' | 'stroke' | 'color' | 'opacity' | 'fill-opacity' | 'stroke-opacity' | 'stroke-width' | 'stroke-miterlimit' | 'stroke-dasharray' | 'stroke-dashoffset' | 'paint-order' | 'stroke-linecap' | 'stroke-linejoin' | 'fill-rule' | 'clip-rule' | 'visibility' | 'display' | 'clip-path' | 'pointer-events' | 'stop-color' | 'stop-opacity' | 'overflow' | 'color-interpolation'): boolean;
    /** Override stroke width with finite nonnegative SVG user units; return false without changes on failure. */
    SetStrokeWidthNumber(value: number): boolean;
    /** Override dash offset with finite SVG user units, including negative values; return false on failure. */
    SetStrokeDashoffsetNumber(value: number): boolean;
}
/** 以 SvgElementInstance 访问 SvgElement 的属性和实例方法。 */
export type SvgElement = SvgElementInstance;
/**
 * Svg instance，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SvgInstanceInstance {
    private constructor();
    /** Non-wrapped time in seconds; writes use SetCurrentTime without changing playback state. */
    get currentTime(): number;
    /** Set current time for SvgInstance. Non-wrapped time in seconds; writes use SetCurrentTime without changing playback state. */
    set currentTime(value: number);
    /** Nonnegative timeline multiplier; writes use SetPlaybackRate. */
    get playbackRate(): number;
    /** Set playback rate for SvgInstance. Nonnegative timeline multiplier; writes use SetPlaybackRate. */
    set playbackRate(value: number);
    /** Whether timeline advancement is paused; use PauseAnimations/UnpauseAnimations to change it. */
    get animationsPaused(): boolean;
    /** Whether a document is loaded. */
    get loaded(): boolean;
    /** Most recent load or rendering error. */
    get error(): string;
    /** Root viewport width in SVG logical units. */
    get width(): number;
    /** Root viewport height in SVG logical units. */
    get height(): number;
    /** Load a .svg resource; failure preserves the previous document and node handles. */
    Load(path: string): boolean;
    /** Unload and invalidate all existing node handles. */
    Unload(): void;
    /** Advance the playing clock by nonnegative seconds. */
    Update(dt: number): void;
    /** Evaluate an absolute nonnegative time without changing playback state. */
    SetCurrentTime(seconds: number): boolean;
    /** Resume Update-driven playback. */
    UnpauseAnimations(): void;
    /** PauseAnimations clock advancement. */
    PauseAnimations(): void;
    /** Set a finite nonnegative playback multiplier. */
    SetPlaybackRate(speed: number): boolean;
    /** Return the nonnegative timeline multiplier. */
    GetPlaybackRate(): number;
    /** Return the unwrapped time in seconds. */
    GetCurrentTime(): number;
    /** Return whether timeline advancement is paused. */
    AnimationsPaused(): boolean;
    /** Return whether a document is loaded. */
    IsLoaded(): boolean;
    /** Return the most recent error. */
    GetError(): string;
    /** Return the SVG viewport width. */
    GetWidth(): number;
    /** Return the SVG viewport height. */
    GetHeight(): number;
    /** Find an instance node by SVG id. */
    GetElementById(id: string): SvgElement;
    /**
     * Pick in SVG viewport coordinates; tolerance is in viewport units and should account for display scale.
     * Return the first ElementsFromPoint result, including an eligible root SVG in blank space, or Lua nil.
     * The viewport's right and bottom edges are excluded.
     * Hits inside a use instance return its outermost use host in the loaded document.
     * pointer-events="bounding-box" is unsupported; that declaration is ignored.
     * 封装要求返回有效对象，原生返回空值时会触发 SDK 返回值检查。
     */
    ElementFromPoint(x: number, y: number, ...options: [tolerance?: number]): SvgElement;
    /**
     * Return all eligible elements, topmost first and without duplicates, using ElementFromPoint's content hit rules.
     * The root SVG viewport is included last, even in blank space, subject to display, visibility, pointer-events and clipping.
     * The viewport's right and bottom edges are excluded. pointer-events="bounding-box" is unsupported and ignored.
     * Each use instance contributes its outermost use host once, rather than its shadow-tree descendants.
     * Coordinates are in SVG viewport units; tolerance defaults to 0.1. No prior draw is required.
     * Return an empty array for no hits, an unloaded instance or invalid coordinates/tolerance.
     */
    ElementsFromPoint(x: number, y: number, ...options: [tolerance?: number]): ReadonlyArray<SvgElement>;
}
/** 以 SvgInstanceInstance 访问 SvgInstance 的属性和实例方法。 */
export type SvgInstance = SvgInstanceInstance;
/**
 * 描述骨骼层级、绑定姿势和关联节点。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BoneInstance {
    private constructor();
    /** 对象名称。 */
    get name(): string;
    /** The Bone parent index. */
    get parentIndex(): number;
    /** The Bone initial position. */
    get initialPosition(): Vector3;
    /** The Bone initial rotation. */
    get initialRotation(): Quaternion;
    /** The Bone initial scale. */
    get initialScale(): Vector3;
    /** The Bone offset matrix. */
    get offsetMatrix(): Matrix3x4;
    /** 是否使用动画。 */
    get animated(): boolean;
    /** unsigned char */
    get collisionMask(): number;
    /** 半径。 */
    get radius(): number;
    /** The Bone bounding box. */
    get boundingBox(): BoundingBox;
    /** Return Bone final world transform. */
    GetFinalWorldTransform(): Matrix3x4;
    /** 创建使用默认参数的 Bone。 */
    static new(): Bone;
    /** 名称的哈希值。 */
    get nameHash(): StringHash;
}
/** 描述骨骼层级、绑定姿势和关联节点。 */
export type Bone = BoneInstance;
/** 创建使用默认参数的 Bone。 */
export declare function Bone(): Bone;
/**
 * 管理模型的骨骼层级并按名称或索引查找骨骼。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SkeletonInstance {
    private constructor();
    /** The Skeleton number of bones. */
    get numBones(): number;
    /** The Skeleton root bone. */
    get rootBone(): Bone;
    /** Return Skeleton number of bones. */
    GetNumBones(): number;
    /** Return Skeleton root bone. */
    GetRootBone(): Bone;
    /** Return Skeleton bone. */
    GetBone(name: string): Bone;
    /** Return Skeleton bone index. */
    GetBoneIndex(boneName: string): number;
    /** Return Skeleton bone parent. */
    GetBoneParent(bone: Bone): Bone;
    /** 创建使用默认参数的 Skeleton。 */
    static new(): Skeleton;
    /** Return Skeleton bone by index. */
    GetBoneByIndex(index: number): Bone;
    /** Return Skeleton bone index by bone. */
    GetBoneIndexByBone(bone: Bone): number;
    /**
     * Build a skeleton in one call, for example to pass to ProceduralGeometry:ToModel(): one entry per bone, parents
     * before their children, each { name, parent = name of an earlier entry (none for a root bone), position,
     * rotation, scale } with the initial transform relative to the parent (defaults: origin, no rotation, scale 1).
     * Bone indices follow the list from 0. Names must be non-empty and unique; a bad entry or an unknown key raises
     * an error naming the entry. Lua cannot add bones to a skeleton afterwards.
     */
    FromBones(bones: ReadonlyArray<BoneDefinition>): Skeleton;
}
/** 管理模型的骨骼层级并按名称或索引查找骨骼。 */
export type Skeleton = SkeletonInstance;
/** 创建使用默认参数的 Skeleton。 */
export declare function Skeleton(): Skeleton;
/**
 * 通过一组控制点进行插值的曲线。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SplineInstance {
    private constructor();
    /** The Spline interpolation mode. */
    get interpolationMode(): number;
    /** Return Spline point. */
    GetPoint(f: number): Variant;
    /** Return Spline knot. */
    GetKnot(index: number): Variant;
    /** Remove Spline knot. */
    RemoveKnot(): void;
    /** 清空当前内容。 */
    Clear(): void;
    /** 用 mode 创建 Spline。 */
    static new(...args: [mode: number]): Spline;
    /** 从已有的 Spline 创建副本。 */
    static new(...args: [rhs: Spline]): Spline;
    /** 创建使用默认参数的 Spline。 */
    static new(...args: []): Spline;
    /** Set Spline knot. */
    SetKnot(knot: Variant, param1: number): void;
    /** Add Spline knot. */
    AddKnot(knot: Variant): void;
    /** Add Spline knot by index. */
    AddKnotByIndex(knot: Variant, index: number): void;
    /** Remove Spline knot by index. */
    RemoveKnotByIndex(index: number): void;
}
/** 通过一组控制点进行插值的曲线。 */
export type Spline = SplineInstance;
/** 用 mode 创建 Spline。 */
export declare function Spline(...args: [mode: number]): Spline;
/** 从已有的 Spline 创建副本。 */
export declare function Spline(...args: [rhs: Spline]): Spline;
/** 创建使用默认参数的 Spline。 */
export declare function Spline(...args: []): Spline;
/** Set global var. */
export declare function SetGlobalVar(key: string, value: Variant): void;
/** Return global var. */
export declare function GetGlobalVar(key: string): Variant;
/** Return global vars. */
export declare function GetGlobalVars(): VariantMap;
/**
 * Audio level，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class AudioLevel {
    private constructor();
    /** 用固定数值作为整个时段的电平。 */
    static constant(value: number): AudioLevel;
    /** 使用一组采样值描述随时间变化的电平。 */
    static samples(value: AudioBuffer): AudioLevel;
}
/**
 * Grain options，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class GrainOptions {
    /** Set GrainOptions from. */
    setFrom(value: number): this;
    /** Set GrainOptions to. */
    setTo(value: number): this;
    /** Set GrainOptions fall. */
    setFall(value: number): this;
    /** Set GrainOptions minimum length. */
    setMinLength(value: number): this;
    /** Set GrainOptions maximum length. */
    setMaxLength(value: number): this;
    /** Set GrainOptions minimum gain. */
    setMinGain(value: number): this;
    /** Set GrainOptions maximum gain. */
    setMaxGain(value: number): this;
    /** Set GrainOptions gain curve. */
    setGainCurve(value: number): this;
    /** Set GrainOptions gain decay. */
    setGainDecay(value: number): this;
    /** Set GrainOptions decay. */
    setDecay(value: number): this;
    /** Set GrainOptions wrap. */
    setWrap(value: boolean): this;
}
/**
 * Filter options，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FilterOptions {
    /** Set FilterOptions interval. */
    setInterval(value: number): this;
    /** Set FilterOptions passes. */
    setPasses(value: number): this;
}
/**
 * Pole options，用于访问引擎资源数据。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PoleOptions {
    /** Set PoleOptions interval. */
    setInterval(value: number): this;
    /** Set PoleOptions initial. */
    setInitial(value: number): this;
}
/**
 * Open package file.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function OpenPackageFile(container: PackageFile, fileName: string): File;
/**
 * Empty file.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function EmptyFile(): File;
/**
 * Resource ref for type using type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function ResourceRefForType(type: string): ResourceRef;
/**
 * Resource ref list for type using type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function ResourceRefListForType(type: string): ResourceRefList;
/**
 * Named resource ref using type, name.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function NamedResourceRef(type: string, name: string): ResourceRef;
/** Named resource ref by hash using type, name. */
export declare function NamedResourceRefByHash(type: StringHash, name: string): ResourceRef;
/**
 * Copy resource ref.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function CopyResourceRef(other: ResourceRef): ResourceRef;
/**
 * 构建骨架时使用的单根骨骼定义，支持链式指定父级和局部变换。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BoneDefinition {
    /** 以骨骼名创建定义，供 Skeleton.FromBones 构建骨架。 */
    constructor(name: string);
    /** 指定父骨骼的名称。 */
    parent(name: string): this;
    /** 设置相对父骨骼的局部位置。 */
    position(value: Vector3): this;
    /** 设置相对父骨骼的局部旋转。 */
    rotation(value: Quaternion): this;
    /** 设置相对父骨骼的局部缩放。 */
    scale(value: Vector3): this;
}
export {};
