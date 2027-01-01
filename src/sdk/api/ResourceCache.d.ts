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
    GetResRefs(uris: ReadonlyArray<string>, includeSelf?: boolean): ReadonlyArray<string>
    GetResRefs(uri: string, includeSelf?: boolean): ReadonlyArray<string>
    GetResInfo(uri: string): ResInfo | undefined
    GetResVirtualPath(uri: string): string
    GetResUuid(uri: string): string
    GetResUuidPath(uri: string): string
    DownloadResource(
      uri: string,
      onComplete?: (this: void, success: boolean, errorMessage: string) => void,
    ): void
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
    CancelDownload(uri: string): boolean
    CancelDownloadGroup(groupId: number): void
    GetDownloadState(uri: string): DownloadTaskState
    GetResourceAsync(
      typeName: string,
      uri: string,
      callback: (this: void, resource: Resource | undefined) => void,
    ): void
    ObserveDownloads(
      onProgress: (
        this: void,
        completedCount: number,
        totalCount: number,
        completedBytes: number,
      ) => void,
      onComplete?: (this: void, completedBytes: number) => void,
    ): number
    StopObservingDownloads(observerId: number): void
  }
  const ResourceCache: {}
  function GetCache(): ResourceCache
  const cache: ResourceCache
}
