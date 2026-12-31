/** @noSelf */
declare module 'maker/internal' {
  type DownloadTaskState = number
  const DOWNLOAD_PENDING: DownloadTaskState
  const DOWNLOAD_DOWNLOADING: DownloadTaskState
  const DOWNLOAD_COMPLETED: DownloadTaskState
  const DOWNLOAD_FAILED: DownloadTaskState
  const DOWNLOAD_CANCELLED: DownloadTaskState
  type DownloadPriority = number
  const DOWNLOAD_PRIORITY_LOW: DownloadPriority
  const DOWNLOAD_PRIORITY_NORMAL: DownloadPriority
  const DOWNLOAD_PRIORITY_HIGH: DownloadPriority
  const DOWNLOAD_PRIORITY_CRITICAL: DownloadPriority
  interface DownloadTask extends Omit<
    RefCounted,
    'state' | 'errorMessage' | 'downloadedBytes' | 'totalBytes' | 'IsSuccess' | 'IsFailed'
  > {
    state: DownloadTaskState
    errorMessage: string
    downloadedBytes: number
    totalBytes: number
    IsSuccess(): boolean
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
    SetConcurrency(count: number): undefined
    GetConcurrency(): number
    SetMaxRetry(count: number): undefined
    GetMaxRetry(): number
    SetTimeout(ms: number): undefined
    GetTimeout(): number
    GetDefaultDirectory(): string
    SetCompressionEnabled(enabled: boolean): undefined
    GetCompressionEnabled(): boolean
    SetStreamThreshold(bytes: number): undefined
    GetStreamThreshold(): number
    CanResolve(resourcePath: string): boolean
    DownloadResource(resourcePath: string): undefined
    DownloadResources(resourcePaths: StringVector): number
    CancelResourceTask(resourcePath: string): boolean
    CancelGroup(groupId: number): undefined
    CancelAll(): undefined
    GetResourceTaskState(resourcePath: string): DownloadTaskState
    GetActiveCount(): number
    GetPendingCount(): number
    SetDownloadObserver(): undefined
    ClearDownloadObserver(): undefined
  }
  const DownloadManager: {}
  function GetDownloadManager(): DownloadManager
}
