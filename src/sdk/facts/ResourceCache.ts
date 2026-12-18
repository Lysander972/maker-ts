import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Resource/ResourceCache
// ---@class ResourceCache
// ---@field totalMemoryUse integer
// ---@field autoReloadResources boolean
// ---@field returnFailedResources boolean
// ---@field searchPackagesFirst boolean
// ---@field numBackgroundLoadResources integer
// ---@field resourceDirs string[]
// ---@field finishBackgroundResourcesMs integer
// ---@field GetResource __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT
// ---@param pathName string
// ---@param append? boolean
// ---@return boolean
// ---@param force? boolean
// ---@return nil
// ---@param resource Resource
// ---@return boolean
// ---@param fileName string
// ---@return nil
// ---@param type StringHash|string
// ---@param budget integer
// ---@return nil
// ---@param type string
// ---@param budget integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param value boolean
// ---@return nil
// ---@param ms integer
// ---@return nil
// ---@param name string
// ---@return File
// ---@param type string
// ---@param name string
// ---@param sendEventOnFailure? boolean
// ---@return Resource
// ---@param type string
// ---@param name string
// ---@return Resource
// ---@param type string
// ---@param name string
// ---@param sendEventOnFailure? boolean
// ---@return boolean
// ---@return integer
// ---@return string[]
// ---@param name string
// ---@return boolean
// ---@param type StringHash|string
// ---@return integer
// ---@param type StringHash|string
// ---@return integer
// ---@return integer
// ---@param name string
// ---@return string
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return integer
// ---@param path string
// ---@return string
// ---@param name string
// ---@return string
// ---@param name string
// ---@return string
// ---@param type string
// ---@param name string
// ---@param force? boolean
// ---@return nil
// -- Global functions
// ---@return ResourceCache
// -- Global variables
// ---@type ResourceCache
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'ResourceCache',
      documentation: '',
      invocation: 'global',
      declaration: 'ResourceCache',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 6,
      kind: 'field',
      owner: 'ResourceCache',
      name: 'totalMemoryUse',
      documentation: '',
      invocation: 'instance',
      declaration: 'totalMemoryUse integer',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 7,
      kind: 'field',
      owner: 'ResourceCache',
      name: 'autoReloadResources',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoReloadResources boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 8,
      kind: 'field',
      owner: 'ResourceCache',
      name: 'returnFailedResources',
      documentation: '',
      invocation: 'instance',
      declaration: 'returnFailedResources boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 9,
      kind: 'field',
      owner: 'ResourceCache',
      name: 'searchPackagesFirst',
      documentation: '',
      invocation: 'instance',
      declaration: 'searchPackagesFirst boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 10,
      kind: 'field',
      owner: 'ResourceCache',
      name: 'numBackgroundLoadResources',
      documentation: '',
      invocation: 'instance',
      declaration: 'numBackgroundLoadResources integer',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 11,
      kind: 'field',
      owner: 'ResourceCache',
      name: 'resourceDirs',
      documentation: '',
      invocation: 'instance',
      declaration: 'resourceDirs string[]',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 12,
      kind: 'field',
      owner: 'ResourceCache',
      name: 'finishBackgroundResourcesMs',
      documentation: '',
      invocation: 'instance',
      declaration: 'finishBackgroundResourcesMs integer',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 13,
      kind: 'field',
      owner: 'ResourceCache',
      name: 'GetResource',
      documentation: '',
      invocation: 'instance',
      declaration:
        'GetResource __union_func__type_str__name_str__sendEventOnFailure_bool_opt__ret_ResourceT',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 14,
      kind: 'value',
      owner: '',
      name: 'ResourceCache',
      documentation: '',
      invocation: 'global',
      declaration: 'ResourceCache = {}',
      annotations: [],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 19,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'AddResourceDir',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:AddResourceDir(pathName, append) end',
      annotations: ['@param pathName string', '@param append? boolean', '@return boolean'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 23,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'ReleaseAllResources',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:ReleaseAllResources(force) end',
      annotations: ['@param force? boolean', '@return nil'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 27,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'ReloadResource',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:ReloadResource(resource) end',
      annotations: ['@param resource Resource', '@return boolean'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 31,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'ReloadResourceWithDependencies',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:ReloadResourceWithDependencies(fileName) end',
      annotations: ['@param fileName string', '@return nil'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 36,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'SetMemoryBudget',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:SetMemoryBudget(type, budget) end',
      annotations: ['@param type StringHash|string', '@param budget integer', '@return nil'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 41,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'SetMemoryBudget',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:SetMemoryBudget(type, budget) end',
      annotations: ['@param type string', '@param budget integer', '@return nil'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 45,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'SetAutoReloadResources',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:SetAutoReloadResources(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 49,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'SetReturnFailedResources',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:SetReturnFailedResources(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 53,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'SetSearchPackagesFirst',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:SetSearchPackagesFirst(value) end',
      annotations: ['@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 57,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'SetFinishBackgroundResourcesMs',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:SetFinishBackgroundResourcesMs(ms) end',
      annotations: ['@param ms integer', '@return nil'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 61,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetFile',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:GetFile(name) end',
      annotations: ['@param name string', '@return File'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 67,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetResourceAsyncEx',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:GetResourceAsyncEx(type, name, sendEventOnFailure) end',
      annotations: [
        '@param type string',
        '@param name string',
        '@param sendEventOnFailure? boolean',
        '@return Resource',
      ],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 72,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetExistingResource',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:GetExistingResource(type, name) end',
      annotations: ['@param type string', '@param name string', '@return Resource'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 78,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'BackgroundLoadResource',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:BackgroundLoadResource(type, name, sendEventOnFailure) end',
      annotations: [
        '@param type string',
        '@param name string',
        '@param sendEventOnFailure? boolean',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 81,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetNumBackgroundLoadResources',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:GetNumBackgroundLoadResources() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 84,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetResourceDirs',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:GetResourceDirs() end',
      annotations: ['@return string[]'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 88,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'Exists',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:Exists(name) end',
      annotations: ['@param name string', '@return boolean'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 92,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetMemoryBudget',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:GetMemoryBudget(type) end',
      annotations: ['@param type StringHash|string', '@return integer'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 96,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetMemoryUse',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:GetMemoryUse(type) end',
      annotations: ['@param type StringHash|string', '@return integer'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 99,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetTotalMemoryUse',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:GetTotalMemoryUse() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 103,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetResourceFileName',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:GetResourceFileName(name) end',
      annotations: ['@param name string', '@return string'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 106,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetAutoReloadResources',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:GetAutoReloadResources() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 109,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetReturnFailedResources',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:GetReturnFailedResources() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 112,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetSearchPackagesFirst',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:GetSearchPackagesFirst() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 115,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetFinishBackgroundResourcesMs',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:GetFinishBackgroundResourcesMs() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 119,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'GetPreferredResourceDir',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:GetPreferredResourceDir(path) end',
      annotations: ['@param path string', '@return string'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 123,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'SanitateResourceName',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:SanitateResourceName(name) end',
      annotations: ['@param name string', '@return string'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 127,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'SanitateResourceDirName',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:SanitateResourceDirName(name) end',
      annotations: ['@param name string', '@return string'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 133,
      kind: 'function',
      owner: 'ResourceCache',
      name: 'ReleaseResource',
      documentation: '',
      invocation: 'instance',
      declaration: 'ResourceCache:ReleaseResource(type, name, force) end',
      annotations: [
        '@param type string',
        '@param name string',
        '@param force? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 138,
      kind: 'function',
      owner: '',
      name: 'GetCache',
      documentation: '',
      invocation: 'global',
      declaration: 'GetCache() end',
      annotations: ['@return ResourceCache'],
    },
    {
      source: '.emmylua/ResourceCache.d.lua',
      line: 142,
      kind: 'value',
      owner: '',
      name: 'cache',
      documentation: '',
      invocation: 'global',
      declaration: 'cache = nil',
      annotations: ['@type ResourceCache'],
    },
  ]
}
