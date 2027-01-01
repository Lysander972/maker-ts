/** @noSelf */
declare module 'maker/internal' {
  /** DownloadTaskState enum values */
  type DownloadTaskState = number
  const DOWNLOAD_PENDING: DownloadTaskState
  const DOWNLOAD_DOWNLOADING: DownloadTaskState
  const DOWNLOAD_COMPLETED: DownloadTaskState
  const DOWNLOAD_FAILED: DownloadTaskState
  const DOWNLOAD_CANCELLED: DownloadTaskState
  /** DownloadPriority enum values */
  type DownloadPriority = number
  const DOWNLOAD_PRIORITY_LOW: DownloadPriority
  const DOWNLOAD_PRIORITY_NORMAL: DownloadPriority
  const DOWNLOAD_PRIORITY_HIGH: DownloadPriority
  const DOWNLOAD_PRIORITY_CRITICAL: DownloadPriority
  interface DownloadTask extends Omit<
    RefCounted,
    'state' | 'errorMessage' | 'downloadedBytes' | 'totalBytes' | 'IsSuccess' | 'IsFailed'
  > {
    /** Current download state */
    state: DownloadTaskState
    /** Error message (when failed) */
    errorMessage: string
    /** Progress info for UI display */
    downloadedBytes: number
    totalBytes: number
    /** Check if download succeeded */
    IsSuccess(): boolean
    /** Check if download failed */
    IsFailed(): boolean
  }
  const DownloadTask: {}
  interface DownloadManager extends Omit<
    Object,
    | 'concurrency'
    | 'maxRetry'
    | 'timeout'
    | 'defaultDirectory'
    | 'compressionEnabled'
    | 'activeCount'
    | 'pendingCount'
    | 'SetConcurrency'
    | 'GetConcurrency'
    | 'SetMaxRetry'
    | 'GetMaxRetry'
    | 'SetTimeout'
    | 'GetTimeout'
    | 'GetDefaultDirectory'
    | 'SetCompressionEnabled'
    | 'GetCompressionEnabled'
    | 'SetStreamThreshold'
    | 'GetStreamThreshold'
    | 'CanResolve'
    | 'DownloadResource'
    | 'DownloadResources'
    | 'CancelResourceTask'
    | 'CancelGroup'
    | 'CancelAll'
    | 'GetResourceTaskState'
    | 'GetActiveCount'
    | 'GetPendingCount'
    | 'SetDownloadObserver'
    | 'ClearDownloadObserver'
  > {
    concurrency: number
    maxRetry: number
    timeout: number
    defaultDirectory: string
    compressionEnabled: boolean
    activeCount: number
    pendingCount: number
    /** Set maximum concurrent downloads (default: 5) */
    SetConcurrency(count: number): LuaMultiReturn<[undefined]>
    /** Get maximum concurrent downloads */
    GetConcurrency(): number
    /** Set maximum retry count for failed downloads (default: 3) */
    SetMaxRetry(count: number): LuaMultiReturn<[undefined]>
    /** Get maximum retry count */
    GetMaxRetry(): number
    /** Set download timeout in milliseconds (default: 30000) */
    SetTimeout(ms: number): LuaMultiReturn<[undefined]>
    /** Get download timeout in milliseconds */
    GetTimeout(): number
    /** Get default download directory */
    GetDefaultDirectory(): string
    /**
     * Enable/disable HTTP compression (gzip/deflate)
     * When enabled, server compresses response data, reducing transfer by 60-90%
     * Default: enabled. Streaming mode does inflate-on-the-fly.
     */
    SetCompressionEnabled(enabled: boolean): LuaMultiReturn<[undefined]>
    /** Check if HTTP compression is enabled */
    GetCompressionEnabled(): boolean
    /**
     * Set streaming download size threshold in bytes (default: 10MB)
     * Resources larger than this are streamed to disk instead of buffered in memory
     */
    SetStreamThreshold(bytes: number): LuaMultiReturn<[undefined]>
    /** Get streaming download size threshold */
    GetStreamThreshold(): number
    /**
     * Check if any resolver can handle the resource path
     * @param resourcePath - Resource path (uuid://{uuid} or virtualPath)
     * @returns true if resolvable
     */
    CanResolve(resourcePath: string): boolean
    /**
     * Download a single resource (via resolver)
     * @param resourcePath - Resource path (uuid://{uuid} or virtualPath)
     */
    DownloadResource(resourcePath: string): LuaMultiReturn<[undefined]>
    /**
     * Download multiple resources (via resolver)
     * @param resourcePaths - Resource path list
     * @returns groupId
     */
    DownloadResources(resourcePaths: StringVector): number
    /**
     * Cancel a resource download task (via resolver)
     * @param resourcePath - Resource path (uuid://{uuid} or virtualPath)
     * @returns true if cancelled
     */
    CancelResourceTask(resourcePath: string): boolean
    /** Cancel a download group by groupId */
    CancelGroup(groupId: number): LuaMultiReturn<[undefined]>
    /** Cancel all downloads */
    CancelAll(): LuaMultiReturn<[undefined]>
    /**
     * Get resource download state (via resolver)
     * @param resourcePath - Resource path (uuid://{uuid} or virtualPath)
     * @returns download state
     */
    GetResourceTaskState(resourcePath: string): DownloadTaskState
    /** Get number of active downloads */
    GetActiveCount(): number
    /** Get number of pending downloads */
    GetPendingCount(): number
    /**
     * Set global download observer callback: function(activeCount, completedTaskBytes)
     * Fires when activeCount changes (task start or complete)
     */
    SetDownloadObserver(): LuaMultiReturn<[undefined]>
    /** Clear global download observer */
    ClearDownloadObserver(): LuaMultiReturn<[undefined]>
  }
  const DownloadManager: {}
  /** Get the DownloadManager subsystem */
  function GetDownloadManager(): DownloadManager
}
