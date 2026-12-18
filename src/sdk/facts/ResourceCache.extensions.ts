import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// -- =============================================================================
// -- ResourceCache Extensions (Manual Definitions)
// -- =============================================================================
// -- Manifest query methods: registered via ManifestLuaAPI (C++) onto metatable.
// -- Download proxy methods: registered via ResourceCacheExtensions.lua onto metatable.
// -- Also available as global functions (deprecated).
// --- Resource metadata returned by GetResInfo
// ---@class ResInfo
// ---@field uuid string
// ---@field fsPath string
// ---@field size integer
// ---@field source string
// ---@field ext string
// ---@field alias? string
// -- =============================================================================
// -- Manifest Query (C++ ManifestLuaAPI)
// -- =============================================================================
// --- Get recursive refs for a resource URI or array of URIs (merged, deduplicated)
// ---@param uri string Resource URI (uuid://, alias://, fs_path)
// ---@param includeSelf? boolean Include the input URI(s) themselves (default false)
// ---@return string[] refs Array of uuid:// refs
// ---@overload fun(self: ResourceCache, uris: string[], includeSelf?: boolean): string[]
// --- Get resource metadata
// ---@param uri string Resource URI
// ---@return ResInfo|nil info Resource info table, or nil if not found
// --- Get fs_path (virtual path) for a resource URI
// ---@param uri string Resource URI
// ---@return string fsPath
// --- Get raw UUID for a resource
// ---@param uri string Resource URI (fs_path, alias://, uuid://)
// ---@return string uuid Raw UUID string (e.g. "B_J0gVyL...")
// --- Get uuid:// path for a resource
// ---@param uri string Resource URI (fs_path, alias://, uuid://)
// ---@return string uuidPath Full UUID path (e.g. "uuid://B_J0gVyL...")
// -- =============================================================================
// -- Download Proxy (Lua ResourceCacheExtensions.lua → DownloadManager)
// -- =============================================================================
// --- Download a single resource
// ---@param uri string Resource URI (uuid://, alias://, fs_path)
// ---@param onComplete? fun(success: boolean, errorMessage: string) Completion callback
// --- Download multiple resources
// ---@param uris string[] Array of resource URIs
// ---@param onComplete? fun(success: boolean, failedCount: integer) Completion callback
// ---@param onProgress? fun(completed: integer, total: integer, downloadedBytes: number, totalBytes: number) Progress callback
// ---@return integer groupId Download group ID
// --- Cancel a resource download
// ---@param uri string Resource URI
// ---@return boolean cancelled
// --- Cancel a download group (returned by DownloadResources)
// ---@param groupId integer Group ID from DownloadResources
// --- Get download state of a resource
// ---@param uri string Resource URI
// ---@return DownloadTaskState state
// -- =============================================================================
// -- Async Loading (Lua ResourceCacheExtensions.lua)
// -- =============================================================================
// --- Async load a resource (download if needed, clear null-cache, then load).
// --- callback(resource) is called with the loaded resource or nil.
// ---@param typeName string Resource type name (e.g. "JSONFile", "XMLFile", "BinaryFile")
// ---@param uri string Resource URI (uuid://, alias://, fs_path)
// ---@param callback fun(resource: Resource|nil) Completion callback
// -- =============================================================================
// -- Download Observer (Lua ResourceCacheExtensions.lua)
// -- =============================================================================
// --- Start observing background download activity.
// --- Monitors activeCount changes and accumulates downloaded bytes.
// --- With onComplete: auto-ends when activeCount reaches 0.
// --- Without onComplete: persists until StopObservingDownloads is called.
// ---@param onProgress fun(completedCount: integer, totalCount: integer, completedBytes: number) Progress callback
// ---@param onComplete? fun(completedBytes: number) Called when activeCount reaches 0 (enables auto-end)
// ---@return integer observerId Use with StopObservingDownloads to cancel
// --- Stop observing downloads early (before activeCount reaches 0).
// ---@param observerId integer ID returned by ObserveDownloads
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 11,
      kind: 'class',
      owner: '',
      name: 'ResInfo',
      documentation: 'Resource metadata returned by GetResInfo',
      invocation: 'global',
      declaration: 'ResInfo',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 12,
      kind: 'field',
      owner: 'ResInfo',
      name: 'uuid',
      documentation: '',
      invocation: 'instance',
      declaration: 'uuid string',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 13,
      kind: 'field',
      owner: 'ResInfo',
      name: 'fsPath',
      documentation: '',
      invocation: 'instance',
      declaration: 'fsPath string',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 14,
      kind: 'field',
      owner: 'ResInfo',
      name: 'size',
      documentation: '',
      invocation: 'instance',
      declaration: 'size integer',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 15,
      kind: 'field',
      owner: 'ResInfo',
      name: 'source',
      documentation: '',
      invocation: 'instance',
      declaration: 'source string',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 16,
      kind: 'field',
      owner: 'ResInfo',
      name: 'ext',
      documentation: '',
      invocation: 'instance',
      declaration: 'ext string',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 17,
      kind: 'field',
      owner: 'ResInfo',
      name: 'alias?',
      documentation: '',
      invocation: 'instance',
      declaration: 'alias? string',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 28,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetResRefs',
      documentation:
        'Get recursive refs for a resource URI or array of URIs (merged, deduplicated)',
      invocation: 'instance',
      declaration: 'ResourceCache:GetResRefs(uri, includeSelf) end',
      annotations: [
        '@param uri string Resource URI (uuid://, alias://, fs_path)',
        '@param includeSelf? boolean Include the input URI(s) themselves (default false)',
        '@return string[] refs Array of uuid:// refs',
        '@overload fun(self: ResourceCache, uris: string[], includeSelf?: boolean): string[]',
      ],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 33,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetResInfo',
      documentation: 'Get resource metadata',
      invocation: 'instance',
      declaration: 'ResourceCache:GetResInfo(uri) end',
      annotations: [
        '@param uri string Resource URI',
        '@return ResInfo|nil info Resource info table, or nil if not found',
      ],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 38,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetResVirtualPath',
      documentation: 'Get fs_path (virtual path) for a resource URI',
      invocation: 'instance',
      declaration: 'ResourceCache:GetResVirtualPath(uri) end',
      annotations: ['@param uri string Resource URI', '@return string fsPath'],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 43,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetResUuid',
      documentation: 'Get raw UUID for a resource',
      invocation: 'instance',
      declaration: 'ResourceCache:GetResUuid(uri) end',
      annotations: [
        '@param uri string Resource URI (fs_path, alias://, uuid://)',
        '@return string uuid Raw UUID string (e.g. "B_J0gVyL...")',
      ],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 48,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetResUuidPath',
      documentation: 'Get uuid:// path for a resource',
      invocation: 'instance',
      declaration: 'ResourceCache:GetResUuidPath(uri) end',
      annotations: [
        '@param uri string Resource URI (fs_path, alias://, uuid://)',
        '@return string uuidPath Full UUID path (e.g. "uuid://B_J0gVyL...")',
      ],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 57,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'DownloadResource',
      documentation: 'Download a single resource',
      invocation: 'instance',
      declaration: 'ResourceCache:DownloadResource(uri, onComplete) end',
      annotations: [
        '@param uri string Resource URI (uuid://, alias://, fs_path)',
        '@param onComplete? fun(success: boolean, errorMessage: string) Completion callback',
      ],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 64,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'DownloadResources',
      documentation: 'Download multiple resources',
      invocation: 'instance',
      declaration: 'ResourceCache:DownloadResources(uris, onComplete, onProgress) end',
      annotations: [
        '@param uris string[] Array of resource URIs',
        '@param onComplete? fun(success: boolean, failedCount: integer) Completion callback',
        '@param onProgress? fun(completed: integer, total: integer, downloadedBytes: number, totalBytes: number) Progress callback',
        '@return integer groupId Download group ID',
      ],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 69,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'CancelDownload',
      documentation: 'Cancel a resource download',
      invocation: 'instance',
      declaration: 'ResourceCache:CancelDownload(uri) end',
      annotations: ['@param uri string Resource URI', '@return boolean cancelled'],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 73,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'CancelDownloadGroup',
      documentation: 'Cancel a download group (returned by DownloadResources)',
      invocation: 'instance',
      declaration: 'ResourceCache:CancelDownloadGroup(groupId) end',
      annotations: ['@param groupId integer Group ID from DownloadResources'],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 78,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetDownloadState',
      documentation: 'Get download state of a resource',
      invocation: 'instance',
      declaration: 'ResourceCache:GetDownloadState(uri) end',
      annotations: ['@param uri string Resource URI', '@return DownloadTaskState state'],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 89,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetResourceAsync',
      documentation:
        'Async load a resource (download if needed, clear null-cache, then load).\ncallback(resource) is called with the loaded resource or nil.',
      invocation: 'instance',
      declaration: 'ResourceCache:GetResourceAsync(typeName, uri, callback) end',
      annotations: [
        '@param typeName string Resource type name (e.g. "JSONFile", "XMLFile", "BinaryFile")',
        '@param uri string Resource URI (uuid://, alias://, fs_path)',
        '@param callback fun(resource: Resource|nil) Completion callback',
      ],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 102,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'ObserveDownloads',
      documentation:
        'Start observing background download activity.\nMonitors activeCount changes and accumulates downloaded bytes.\nWith onComplete: auto-ends when activeCount reaches 0.\nWithout onComplete: persists until StopObservingDownloads is called.',
      invocation: 'instance',
      declaration: 'ResourceCache:ObserveDownloads(onProgress, onComplete) end',
      annotations: [
        '@param onProgress fun(completedCount: integer, totalCount: integer, completedBytes: number) Progress callback',
        '@param onComplete? fun(completedBytes: number) Called when activeCount reaches 0 (enables auto-end)',
        '@return integer observerId Use with StopObservingDownloads to cancel',
      ],
    },
    {
      source: '.emmylua/ResourceCache.extensions.d.lua',
      line: 106,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'StopObservingDownloads',
      documentation: 'Stop observing downloads early (before activeCount reaches 0).',
      invocation: 'instance',
      declaration: 'ResourceCache:StopObservingDownloads(observerId) end',
      annotations: ['@param observerId integer ID returned by ObserveDownloads'],
    },
  ]
}
