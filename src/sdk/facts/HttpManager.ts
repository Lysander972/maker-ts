import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Network_Http/HttpManager
// ---@class HttpManager : Object
// ---@field activeRequestCount integer
// ---@return HttpClient
// --- 取消所有进行中的请求
// ---@return nil
// --- 获取当前活动的请求数量
// ---@return integer # Web Runtime: not allowed
// -- Global functions
// ---@return HttpManager
// -- Global variables
// ---@type HttpManager
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/HttpManager.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'HttpManager',
      documentation: '',
      invocation: 'global',
      declaration: 'HttpManager : Object',
      annotations: [],
    },
    {
      source: '.emmylua/HttpManager.d.lua',
      line: 6,
      kind: 'field',
      owner: 'HttpManager',
      name: 'activeRequestCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'activeRequestCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/HttpManager.d.lua',
      line: 7,
      kind: 'value',
      owner: '',
      name: 'HttpManager',
      documentation: '',
      invocation: 'global',
      declaration: 'HttpManager = {}',
      annotations: [],
    },
    {
      source: '.emmylua/HttpManager.d.lua',
      line: 10,
      kind: 'function',
      owner: 'HttpManager',
      name: 'Create',
      documentation: '',
      invocation: 'instance',
      declaration: 'HttpManager:Create() end',
      annotations: ['@return HttpClient'],
    },
    {
      source: '.emmylua/HttpManager.d.lua',
      line: 14,
      kind: 'function',
      owner: 'HttpManager',
      name: 'CancelAllRequests',
      documentation: '取消所有进行中的请求',
      invocation: 'instance',
      declaration: 'HttpManager:CancelAllRequests() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/HttpManager.d.lua',
      line: 18,
      kind: 'function',
      owner: 'HttpManager',
      name: 'GetActiveRequestCount',
      documentation: '获取当前活动的请求数量',
      invocation: 'instance',
      declaration: 'HttpManager:GetActiveRequestCount() end',
      annotations: ['@return integer # Web Runtime: not allowed'],
    },
    {
      source: '.emmylua/HttpManager.d.lua',
      line: 23,
      kind: 'function',
      owner: '',
      name: 'GetHttp',
      documentation: '',
      invocation: 'global',
      declaration: 'GetHttp() end',
      annotations: ['@return HttpManager'],
    },
    {
      source: '.emmylua/HttpManager.d.lua',
      line: 27,
      kind: 'value',
      owner: '',
      name: 'http',
      documentation: '',
      invocation: 'global',
      declaration: 'http = nil',
      annotations: ['@type HttpManager'],
    },
  ]
}
