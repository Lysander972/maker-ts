/** @noSelf */
declare module 'maker/internal' {
  interface ResourceCache {
    totalMemoryUse: number
    autoReloadResources: boolean
    returnFailedResources: boolean
    searchPackagesFirst: boolean
    numBackgroundLoadResources: number
    resourceDirs: ReadonlyArray<string>
    finishBackgroundResourcesMs: number
    GetResource<
      K extends
        Parameters<__union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT>[0],
      F extends Extract<
        __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT,
        (type: K, ...args: never[]) => unknown
      > = Extract<
        __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT,
        (type: K, ...args: never[]) => unknown
      >,
    >(
      type: K,
      ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
    ): ReturnType<F>
    AddResourceDir(pathName: string, append?: boolean): boolean
    ReleaseAllResources(force?: boolean): LuaMultiReturn<[undefined]>
    ReloadResource(resource: Resource): boolean
    ReloadResourceWithDependencies(fileName: string): LuaMultiReturn<[undefined]>
    SetMemoryBudget(type: StringHash | string, budget: number): LuaMultiReturn<[undefined]>
    SetMemoryBudget(type: string, budget: number): LuaMultiReturn<[undefined]>
    SetAutoReloadResources(enable: boolean): LuaMultiReturn<[undefined]>
    SetReturnFailedResources(enable: boolean): LuaMultiReturn<[undefined]>
    SetSearchPackagesFirst(value: boolean): LuaMultiReturn<[undefined]>
    SetFinishBackgroundResourcesMs(ms: number): LuaMultiReturn<[undefined]>
    GetFile(name: string): File
    GetResourceAsyncEx(type: string, name: string, sendEventOnFailure?: boolean): Resource
    GetExistingResource(type: string, name: string): Resource
    BackgroundLoadResource(type: string, name: string, sendEventOnFailure?: boolean): boolean
    GetNumBackgroundLoadResources(): number
    GetResourceDirs(): ReadonlyArray<string>
    Exists(name: string): boolean
    GetMemoryBudget(type: StringHash | string): number
    GetMemoryUse(type: StringHash | string): number
    GetTotalMemoryUse(): number
    GetResourceFileName(name: string): string
    GetAutoReloadResources(): boolean
    GetReturnFailedResources(): boolean
    GetSearchPackagesFirst(): boolean
    GetFinishBackgroundResourcesMs(): number
    GetPreferredResourceDir(path: string): string
    SanitateResourceName(name: string): string
    SanitateResourceDirName(name: string): string
    ReleaseResource(type: string, name: string, force?: boolean): LuaMultiReturn<[undefined]>
    /**
     * Get recursive refs for a resource URI or array of URIs (merged, deduplicated)
     * @param includeSelf - Include the input URI(s) themselves (default false)
     * @returns refs Array of uuid:// refs
     */
    GetResRefs(uris: ReadonlyArray<string>, includeSelf?: boolean): ReadonlyArray<string>
    /**
     * Get recursive refs for a resource URI or array of URIs (merged, deduplicated)
     * @param uri - Resource URI (uuid://, alias://, fs_path)
     * @param includeSelf - Include the input URI(s) themselves (default false)
     * @returns refs Array of uuid:// refs
     */
    GetResRefs(uri: string, includeSelf?: boolean): ReadonlyArray<string>
    /**
     * Get resource metadata
     * @param uri - Resource URI
     * @returns info Resource info table, or nil if not found
     */
    GetResInfo(uri: string): ResInfo | undefined
    /**
     * Get fs_path (virtual path) for a resource URI
     * @param uri - Resource URI
     * @returns fsPath
     */
    GetResVirtualPath(uri: string): string
    /**
     * Get raw UUID for a resource
     * @param uri - Resource URI (fs_path, alias://, uuid://)
     * @returns uuid Raw UUID string (e.g. "B_J0gVyL...")
     */
    GetResUuid(uri: string): string
    /**
     * Get uuid:// path for a resource
     * @param uri - Resource URI (fs_path, alias://, uuid://)
     * @returns uuidPath Full UUID path (e.g. "uuid://B_J0gVyL...")
     */
    GetResUuidPath(uri: string): string
    /**
     * Download a single resource
     * @param uri - Resource URI (uuid://, alias://, fs_path)
     * @param onComplete - Completion callback
     */
    DownloadResource(
      uri: string,
      onComplete?: (this: void, success: boolean, errorMessage: string) => void,
    ): void
    /**
     * Download multiple resources
     * @param uris - Array of resource URIs
     * @param onComplete - Completion callback
     * @param onProgress - Progress callback
     * @returns groupId Download group ID
     */
    DownloadResources(
      uris: ReadonlyArray<string>,
      onComplete?: (this: void, success: boolean, failedCount: number) => void,
      onProgress?: (
        this: void,
        completed: number,
        total: number,
        downloadedBytes: number,
        totalBytes: number,
      ) => void,
    ): number
    /**
     * Cancel a resource download
     * @param uri - Resource URI
     * @returns cancelled
     */
    CancelDownload(uri: string): boolean
    /**
     * Cancel a download group (returned by DownloadResources)
     * @param groupId - Group ID from DownloadResources
     */
    CancelDownloadGroup(groupId: number): void
    /**
     * Get download state of a resource
     * @param uri - Resource URI
     * @returns state
     */
    GetDownloadState(uri: string): DownloadTaskState
    /**
     * Async load a resource (download if needed, clear null-cache, then load).
     * callback(resource) is called with the loaded resource or nil.
     * @param typeName - Resource type name (e.g. "JSONFile", "XMLFile", "BinaryFile")
     * @param uri - Resource URI (uuid://, alias://, fs_path)
     * @param callback - Completion callback
     */
    GetResourceAsync(
      typeName: string,
      uri: string,
      callback: (this: void, resource: Resource | undefined) => void,
    ): void
    /**
     * Start observing background download activity.
     * Monitors activeCount changes and accumulates downloaded bytes.
     * With onComplete: auto-ends when activeCount reaches 0.
     * Without onComplete: persists until StopObservingDownloads is called.
     * @param onProgress - Progress callback
     * @param onComplete - Called when activeCount reaches 0 (enables auto-end)
     * @returns observerId Use with StopObservingDownloads to cancel
     */
    ObserveDownloads(
      onProgress: (
        this: void,
        completedCount: number,
        totalCount: number,
        completedBytes: number,
      ) => void,
      onComplete?: (this: void, completedBytes: number) => void,
    ): number
    /**
     * Stop observing downloads early (before activeCount reaches 0).
     * @param observerId - ID returned by ObserveDownloads
     */
    StopObservingDownloads(observerId: number): void
  }
  const ResourceCache: {}
  function GetCache(): ResourceCache
  const cache: ResourceCache
}
