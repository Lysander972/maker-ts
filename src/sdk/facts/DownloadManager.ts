import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Resource/DownloadManager
// --- DownloadTaskState enum values
// ---@alias DownloadTaskState integer
// ---@type DownloadTaskState
// ---@type DownloadTaskState
// ---@type DownloadTaskState
// ---@type DownloadTaskState
// ---@type DownloadTaskState
// --- DownloadPriority enum values
// ---@alias DownloadPriority integer
// ---@type DownloadPriority
// ---@type DownloadPriority
// ---@type DownloadPriority
// ---@type DownloadPriority
// ---@class DownloadTask : RefCounted
// ---@field state DownloadTaskState Current download state
// ---@field errorMessage string Error message (when failed)
// ---@field downloadedBytes integer Progress info for UI display
// ---@field totalBytes integer
// --- Check if download succeeded
// ---@return boolean
// --- Check if download failed
// ---@return boolean
// ---@class DownloadManager : Object
// ---@field concurrency integer
// ---@field maxRetry integer
// ---@field timeout integer
// ---@field defaultDirectory string
// ---@field compressionEnabled boolean
// ---@field activeCount integer
// ---@field pendingCount integer
// --- Set maximum concurrent downloads (default: 5)
// ---@param count integer
// ---@return nil
// --- Get maximum concurrent downloads
// ---@return integer
// --- Set maximum retry count for failed downloads (default: 3)
// ---@param count integer
// ---@return nil
// --- Get maximum retry count
// ---@return integer
// --- Set download timeout in milliseconds (default: 30000)
// ---@param ms integer
// ---@return nil
// --- Get download timeout in milliseconds
// ---@return integer
// --- Get default download directory
// ---@return string
// --- Enable/disable HTTP compression (gzip/deflate)
// --- When enabled, server compresses response data, reducing transfer by 60-90%
// --- Default: enabled. Streaming mode does inflate-on-the-fly.
// ---@param enabled boolean
// ---@return nil
// --- Check if HTTP compression is enabled
// ---@return boolean
// --- Set streaming download size threshold in bytes (default: 10MB)
// --- Resources larger than this are streamed to disk instead of buffered in memory
// ---@param bytes integer
// ---@return nil
// --- Get streaming download size threshold
// ---@return integer
// --- Check if any resolver can handle the resource path
// ---@param resourcePath string Resource path (uuid://{uuid} or virtualPath)
// ---@return boolean # true if resolvable
// --- Download a single resource (via resolver)
// ---@param resourcePath string Resource path (uuid://{uuid} or virtualPath)
// ---@return nil
// --- Download multiple resources (via resolver)
// ---@param resourcePaths StringVector Resource path list
// ---@return integer # groupId
// --- Cancel a resource download task (via resolver)
// ---@param resourcePath string Resource path (uuid://{uuid} or virtualPath)
// ---@return boolean # true if cancelled
// --- Cancel a download group by groupId
// ---@param groupId integer
// ---@return nil
// --- Cancel all downloads
// ---@return nil
// --- Get resource download state (via resolver)
// ---@param resourcePath string Resource path (uuid://{uuid} or virtualPath)
// ---@return DownloadTaskState # download state
// --- Get number of active downloads
// ---@return integer
// --- Get number of pending downloads
// ---@return integer
// --- Set global download observer callback: function(activeCount, completedTaskBytes)
// --- Fires when activeCount changes (task start or complete)
// ---@return nil
// --- Clear global download observer
// ---@return nil
// -- Global functions
// --- Get the DownloadManager subsystem
// ---@return DownloadManager
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'DownloadTaskState',
      documentation: 'DownloadTaskState enum values',
      invocation: 'global',
      declaration: 'DownloadTaskState integer',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'DOWNLOAD_PENDING',
      documentation: '',
      invocation: 'global',
      declaration: 'DOWNLOAD_PENDING = DOWNLOAD_PENDING',
      annotations: ['@type DownloadTaskState'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'DOWNLOAD_DOWNLOADING',
      documentation: '',
      invocation: 'global',
      declaration: 'DOWNLOAD_DOWNLOADING = DOWNLOAD_DOWNLOADING',
      annotations: ['@type DownloadTaskState'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'DOWNLOAD_COMPLETED',
      documentation: '',
      invocation: 'global',
      declaration: 'DOWNLOAD_COMPLETED = DOWNLOAD_COMPLETED',
      annotations: ['@type DownloadTaskState'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'DOWNLOAD_FAILED',
      documentation: '',
      invocation: 'global',
      declaration: 'DOWNLOAD_FAILED = DOWNLOAD_FAILED',
      annotations: ['@type DownloadTaskState'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'DOWNLOAD_CANCELLED',
      documentation: '',
      invocation: 'global',
      declaration: 'DOWNLOAD_CANCELLED = DOWNLOAD_CANCELLED',
      annotations: ['@type DownloadTaskState'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 20,
      kind: 'alias',
      owner: '',
      name: 'DownloadPriority',
      documentation: 'DownloadPriority enum values',
      invocation: 'global',
      declaration: 'DownloadPriority integer',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 23,
      kind: 'value',
      owner: '',
      name: 'DOWNLOAD_PRIORITY_LOW',
      documentation: '',
      invocation: 'global',
      declaration: 'DOWNLOAD_PRIORITY_LOW = 0',
      annotations: ['@type DownloadPriority'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 25,
      kind: 'value',
      owner: '',
      name: 'DOWNLOAD_PRIORITY_NORMAL',
      documentation: '',
      invocation: 'global',
      declaration: 'DOWNLOAD_PRIORITY_NORMAL = 50',
      annotations: ['@type DownloadPriority'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 27,
      kind: 'value',
      owner: '',
      name: 'DOWNLOAD_PRIORITY_HIGH',
      documentation: '',
      invocation: 'global',
      declaration: 'DOWNLOAD_PRIORITY_HIGH = 100',
      annotations: ['@type DownloadPriority'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 29,
      kind: 'value',
      owner: '',
      name: 'DOWNLOAD_PRIORITY_CRITICAL',
      documentation: '',
      invocation: 'global',
      declaration: 'DOWNLOAD_PRIORITY_CRITICAL = 200',
      annotations: ['@type DownloadPriority'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 31,
      kind: 'class',
      owner: '',
      name: 'DownloadTask',
      documentation: '',
      invocation: 'global',
      declaration: 'DownloadTask : RefCounted',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 32,
      kind: 'field',
      owner: 'DownloadTask',
      name: 'state',
      documentation: '',
      invocation: 'instance',
      declaration: 'state DownloadTaskState Current download state',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 33,
      kind: 'field',
      owner: 'DownloadTask',
      name: 'errorMessage',
      documentation: '',
      invocation: 'instance',
      declaration: 'errorMessage string Error message (when failed)',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 34,
      kind: 'field',
      owner: 'DownloadTask',
      name: 'downloadedBytes',
      documentation: '',
      invocation: 'instance',
      declaration: 'downloadedBytes integer Progress info for UI display',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 35,
      kind: 'field',
      owner: 'DownloadTask',
      name: 'totalBytes',
      documentation: '',
      invocation: 'instance',
      declaration: 'totalBytes integer',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 36,
      kind: 'value',
      owner: '',
      name: 'DownloadTask',
      documentation: '',
      invocation: 'global',
      declaration: 'DownloadTask = {}',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 40,
      kind: 'function',
      owner: 'DownloadTask',
      name: 'IsSuccess',
      documentation: 'Check if download succeeded',
      invocation: 'instance',
      declaration: 'DownloadTask:IsSuccess() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 44,
      kind: 'function',
      owner: 'DownloadTask',
      name: 'IsFailed',
      documentation: 'Check if download failed',
      invocation: 'instance',
      declaration: 'DownloadTask:IsFailed() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 47,
      kind: 'class',
      owner: '',
      name: 'DownloadManager',
      documentation: '',
      invocation: 'global',
      declaration: 'DownloadManager : Object',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 48,
      kind: 'field',
      owner: 'DownloadManager',
      name: 'concurrency',
      documentation: '',
      invocation: 'instance',
      declaration: 'concurrency integer',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 49,
      kind: 'field',
      owner: 'DownloadManager',
      name: 'maxRetry',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxRetry integer',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 50,
      kind: 'field',
      owner: 'DownloadManager',
      name: 'timeout',
      documentation: '',
      invocation: 'instance',
      declaration: 'timeout integer',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 51,
      kind: 'field',
      owner: 'DownloadManager',
      name: 'defaultDirectory',
      documentation: '',
      invocation: 'instance',
      declaration: 'defaultDirectory string',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 52,
      kind: 'field',
      owner: 'DownloadManager',
      name: 'compressionEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'compressionEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 53,
      kind: 'field',
      owner: 'DownloadManager',
      name: 'activeCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'activeCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 54,
      kind: 'field',
      owner: 'DownloadManager',
      name: 'pendingCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'pendingCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 55,
      kind: 'value',
      owner: '',
      name: 'DownloadManager',
      documentation: '',
      invocation: 'global',
      declaration: 'DownloadManager = {}',
      annotations: [],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 60,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'SetConcurrency',
      documentation: 'Set maximum concurrent downloads (default: 5)',
      invocation: 'instance',
      declaration: 'DownloadManager:SetConcurrency(count) end',
      annotations: ['@param count integer', '@return nil'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 64,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'GetConcurrency',
      documentation: 'Get maximum concurrent downloads',
      invocation: 'instance',
      declaration: 'DownloadManager:GetConcurrency() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 69,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'SetMaxRetry',
      documentation: 'Set maximum retry count for failed downloads (default: 3)',
      invocation: 'instance',
      declaration: 'DownloadManager:SetMaxRetry(count) end',
      annotations: ['@param count integer', '@return nil'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 73,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'GetMaxRetry',
      documentation: 'Get maximum retry count',
      invocation: 'instance',
      declaration: 'DownloadManager:GetMaxRetry() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 78,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'SetTimeout',
      documentation: 'Set download timeout in milliseconds (default: 30000)',
      invocation: 'instance',
      declaration: 'DownloadManager:SetTimeout(ms) end',
      annotations: ['@param ms integer', '@return nil'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 82,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'GetTimeout',
      documentation: 'Get download timeout in milliseconds',
      invocation: 'instance',
      declaration: 'DownloadManager:GetTimeout() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 86,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'GetDefaultDirectory',
      documentation: 'Get default download directory',
      invocation: 'instance',
      declaration: 'DownloadManager:GetDefaultDirectory() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 93,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'SetCompressionEnabled',
      documentation:
        'Enable/disable HTTP compression (gzip/deflate)\nWhen enabled, server compresses response data, reducing transfer by 60-90%\nDefault: enabled. Streaming mode does inflate-on-the-fly.',
      invocation: 'instance',
      declaration: 'DownloadManager:SetCompressionEnabled(enabled) end',
      annotations: ['@param enabled boolean', '@return nil'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 97,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'GetCompressionEnabled',
      documentation: 'Check if HTTP compression is enabled',
      invocation: 'instance',
      declaration: 'DownloadManager:GetCompressionEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 103,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'SetStreamThreshold',
      documentation:
        'Set streaming download size threshold in bytes (default: 10MB)\nResources larger than this are streamed to disk instead of buffered in memory',
      invocation: 'instance',
      declaration: 'DownloadManager:SetStreamThreshold(bytes) end',
      annotations: ['@param bytes integer', '@return nil'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 107,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'GetStreamThreshold',
      documentation: 'Get streaming download size threshold',
      invocation: 'instance',
      declaration: 'DownloadManager:GetStreamThreshold() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 112,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'CanResolve',
      documentation: 'Check if any resolver can handle the resource path',
      invocation: 'instance',
      declaration: 'DownloadManager:CanResolve(resourcePath) end',
      annotations: [
        '@param resourcePath string Resource path (uuid://{uuid} or virtualPath)',
        '@return boolean # true if resolvable',
      ],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 117,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'DownloadResource',
      documentation: 'Download a single resource (via resolver)',
      invocation: 'instance',
      declaration: 'DownloadManager:DownloadResource(resourcePath) end',
      annotations: [
        '@param resourcePath string Resource path (uuid://{uuid} or virtualPath)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 122,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'DownloadResources',
      documentation: 'Download multiple resources (via resolver)',
      invocation: 'instance',
      declaration: 'DownloadManager:DownloadResources(resourcePaths) end',
      annotations: [
        '@param resourcePaths StringVector Resource path list',
        '@return integer # groupId',
      ],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 127,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'CancelResourceTask',
      documentation: 'Cancel a resource download task (via resolver)',
      invocation: 'instance',
      declaration: 'DownloadManager:CancelResourceTask(resourcePath) end',
      annotations: [
        '@param resourcePath string Resource path (uuid://{uuid} or virtualPath)',
        '@return boolean # true if cancelled',
      ],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 132,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'CancelGroup',
      documentation: 'Cancel a download group by groupId',
      invocation: 'instance',
      declaration: 'DownloadManager:CancelGroup(groupId) end',
      annotations: ['@param groupId integer', '@return nil'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 136,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'CancelAll',
      documentation: 'Cancel all downloads',
      invocation: 'instance',
      declaration: 'DownloadManager:CancelAll() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 141,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'GetResourceTaskState',
      documentation: 'Get resource download state (via resolver)',
      invocation: 'instance',
      declaration: 'DownloadManager:GetResourceTaskState(resourcePath) end',
      annotations: [
        '@param resourcePath string Resource path (uuid://{uuid} or virtualPath)',
        '@return DownloadTaskState # download state',
      ],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 145,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'GetActiveCount',
      documentation: 'Get number of active downloads',
      invocation: 'instance',
      declaration: 'DownloadManager:GetActiveCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 149,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'GetPendingCount',
      documentation: 'Get number of pending downloads',
      invocation: 'instance',
      declaration: 'DownloadManager:GetPendingCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 154,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'SetDownloadObserver',
      documentation:
        'Set global download observer callback: function(activeCount, completedTaskBytes)\nFires when activeCount changes (task start or complete)',
      invocation: 'instance',
      declaration: 'DownloadManager:SetDownloadObserver() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 158,
      kind: 'function',
      owner: 'DownloadManager',
      name: 'ClearDownloadObserver',
      documentation: 'Clear global download observer',
      invocation: 'instance',
      declaration: 'DownloadManager:ClearDownloadObserver() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/DownloadManager.d.lua',
      line: 164,
      kind: 'function',
      owner: '',
      name: 'GetDownloadManager',
      documentation: 'Get the DownloadManager subsystem',
      invocation: 'global',
      declaration: 'GetDownloadManager() end',
      annotations: ['@return DownloadManager'],
    },
  ]
}
