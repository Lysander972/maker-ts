import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Network_Http/HttpClient
// --- HttpMethod enum values
// ---@alias HttpMethod integer
// ---@type HttpMethod
// ---@type HttpMethod
// ---@type HttpMethod
// ---@type HttpMethod
// ---@type HttpMethod
// ---@class HttpClient : RefCounted
// ---@param url string
// ---@return HttpClient
// ---@param method HttpMethod
// ---@return HttpClient
// ---@param key string
// ---@param value string
// ---@return HttpClient
// ---@param key string
// ---@param value string
// ---@return HttpClient
// ---@param data string
// ---@return HttpClient
// ---@param contentType string
// ---@return HttpClient
// ---@param msecs integer
// ---@return HttpClient
// ---@param callback fun(client: HttpClient, response: HttpResponse)
// ---@return HttpClient
// ---@param callback fun(client: HttpClient, statusCode: integer, error: string)
// ---@return HttpClient
// ---@param callback fun(client: HttpClient, downloaded: integer, total: integer)
// ---@return HttpClient
// ---@return nil
// ---@return nil
// ---@return Context
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'HttpMethod',
      documentation: 'HttpMethod enum values',
      invocation: 'global',
      declaration: 'HttpMethod integer',
      annotations: [],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'HTTP_GET',
      documentation: '',
      invocation: 'global',
      declaration: 'HTTP_GET = HTTP_GET',
      annotations: ['@type HttpMethod'],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'HTTP_POST',
      documentation: '',
      invocation: 'global',
      declaration: 'HTTP_POST = HTTP_POST',
      annotations: ['@type HttpMethod'],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'HTTP_PUT',
      documentation: '',
      invocation: 'global',
      declaration: 'HTTP_PUT = HTTP_PUT',
      annotations: ['@type HttpMethod'],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'HTTP_DELETE',
      documentation: '',
      invocation: 'global',
      declaration: 'HTTP_DELETE = HTTP_DELETE',
      annotations: ['@type HttpMethod'],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'HTTP_PATCH',
      documentation: '',
      invocation: 'global',
      declaration: 'HTTP_PATCH = HTTP_PATCH',
      annotations: ['@type HttpMethod'],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 19,
      kind: 'class',
      owner: '',
      name: 'HttpClient',
      documentation: '',
      invocation: 'global',
      declaration: 'HttpClient : RefCounted',
      annotations: [],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 20,
      kind: 'value',
      owner: '',
      name: 'HttpClient',
      documentation: '',
      invocation: 'global',
      declaration: 'HttpClient = {}',
      annotations: [],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 24,
      kind: 'function',
      owner: 'HttpClient',
      name: 'SetUrl',
      documentation: '',
      invocation: 'instance',
      declaration: 'HttpClient:SetUrl(url) end',
      annotations: ['@param url string', '@return HttpClient'],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 28,
      kind: 'function',
      owner: 'HttpClient',
      name: 'SetMethod',
      documentation: '',
      invocation: 'instance',
      declaration: 'HttpClient:SetMethod(method) end',
      annotations: ['@param method HttpMethod', '@return HttpClient'],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 33,
      kind: 'function',
      owner: 'HttpClient',
      name: 'AddQuery',
      documentation: '',
      invocation: 'instance',
      declaration: 'HttpClient:AddQuery(key, value) end',
      annotations: ['@param key string', '@param value string', '@return HttpClient'],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 38,
      kind: 'function',
      owner: 'HttpClient',
      name: 'AddHeader',
      documentation: '',
      invocation: 'instance',
      declaration: 'HttpClient:AddHeader(key, value) end',
      annotations: ['@param key string', '@param value string', '@return HttpClient'],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 42,
      kind: 'function',
      owner: 'HttpClient',
      name: 'SetBody',
      documentation: '',
      invocation: 'instance',
      declaration: 'HttpClient:SetBody(data) end',
      annotations: ['@param data string', '@return HttpClient'],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 46,
      kind: 'function',
      owner: 'HttpClient',
      name: 'SetContentType',
      documentation: '',
      invocation: 'instance',
      declaration: 'HttpClient:SetContentType(contentType) end',
      annotations: ['@param contentType string', '@return HttpClient'],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 50,
      kind: 'function',
      owner: 'HttpClient',
      name: 'SetTimeout',
      documentation: '',
      invocation: 'instance',
      declaration: 'HttpClient:SetTimeout(msecs) end',
      annotations: ['@param msecs integer', '@return HttpClient'],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 54,
      kind: 'function',
      owner: 'HttpClient',
      name: 'OnSuccess',
      documentation: '',
      invocation: 'instance',
      declaration: 'HttpClient:OnSuccess(callback) end',
      annotations: [
        '@param callback fun(client: HttpClient, response: HttpResponse)',
        '@return HttpClient',
      ],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 58,
      kind: 'function',
      owner: 'HttpClient',
      name: 'OnError',
      documentation: '',
      invocation: 'instance',
      declaration: 'HttpClient:OnError(callback) end',
      annotations: [
        '@param callback fun(client: HttpClient, statusCode: integer, error: string)',
        '@return HttpClient',
      ],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 62,
      kind: 'function',
      owner: 'HttpClient',
      name: 'OnProgress',
      documentation: '',
      invocation: 'instance',
      declaration: 'HttpClient:OnProgress(callback) end',
      annotations: [
        '@param callback fun(client: HttpClient, downloaded: integer, total: integer)',
        '@return HttpClient',
      ],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 65,
      kind: 'function',
      owner: 'HttpClient',
      name: 'Send',
      documentation: '',
      invocation: 'instance',
      declaration: 'HttpClient:Send() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 68,
      kind: 'function',
      owner: 'HttpClient',
      name: 'Cancel',
      documentation: '',
      invocation: 'instance',
      declaration: 'HttpClient:Cancel() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/HttpClient.d.lua',
      line: 71,
      kind: 'function',
      owner: 'HttpClient',
      name: 'GetContext',
      documentation: '',
      invocation: 'instance',
      declaration: 'HttpClient:GetContext() end',
      annotations: ['@return Context'],
    },
  ]
}
