import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Network_Http/HttpResponse
// ---@class HttpResponse
// ---@field statusCode integer 状态码 (等同于 GetStatusCode())
// ---@field statusText string 状态文本 (等同于 GetStatusText())
// ---@field success boolean 是否成功 (等同于 IsSuccess())
// ---@field dataAsString string 响应数据字符串 (等同于 GetDataAsString())
// ---@field downloadedBytes integer 已下载字节数 (等同于 GetDownloadedBytes())
// ---@field totalBytes integer 总字节数 (等同于 GetTotalBytes())
// ---@field progress number 进度 0.0-1.0 (等同于 GetProgress())
// --- 获取状态码
// ---@return integer
// --- 获取状态文本
// ---@return string
// --- 判断请求是否成功（2xx）
// ---@return boolean
// --- 获取响应数据（字符串形式）
// ---@return string
// --- 获取指定响应头
// ---@param name string
// ---@return string
// --- 获取已下载字节数
// ---@return integer
// --- 获取总字节数
// ---@return integer
// --- 获取进度（0.0 - 1.0）
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'HttpResponse',
      documentation: '',
      invocation: 'global',
      declaration: 'HttpResponse',
      annotations: [],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 6,
      kind: 'field',
      owner: 'HttpResponse',
      name: 'statusCode',
      documentation: '',
      invocation: 'instance',
      declaration: 'statusCode integer 状态码 (等同于 GetStatusCode())',
      annotations: [],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 7,
      kind: 'field',
      owner: 'HttpResponse',
      name: 'statusText',
      documentation: '',
      invocation: 'instance',
      declaration: 'statusText string 状态文本 (等同于 GetStatusText())',
      annotations: [],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 8,
      kind: 'field',
      owner: 'HttpResponse',
      name: 'success',
      documentation: '',
      invocation: 'instance',
      declaration: 'success boolean 是否成功 (等同于 IsSuccess())',
      annotations: [],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 9,
      kind: 'field',
      owner: 'HttpResponse',
      name: 'dataAsString',
      documentation: '',
      invocation: 'instance',
      declaration: 'dataAsString string 响应数据字符串 (等同于 GetDataAsString())',
      annotations: [],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 10,
      kind: 'field',
      owner: 'HttpResponse',
      name: 'downloadedBytes',
      documentation: '',
      invocation: 'instance',
      declaration: 'downloadedBytes integer 已下载字节数 (等同于 GetDownloadedBytes())',
      annotations: [],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 11,
      kind: 'field',
      owner: 'HttpResponse',
      name: 'totalBytes',
      documentation: '',
      invocation: 'instance',
      declaration: 'totalBytes integer 总字节数 (等同于 GetTotalBytes())',
      annotations: [],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 12,
      kind: 'field',
      owner: 'HttpResponse',
      name: 'progress',
      documentation: '',
      invocation: 'instance',
      declaration: 'progress number 进度 0.0-1.0 (等同于 GetProgress())',
      annotations: [],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'HttpResponse',
      documentation: '',
      invocation: 'global',
      declaration: 'HttpResponse = {}',
      annotations: [],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 17,
      kind: 'function',
      owner: 'HttpResponse',
      name: 'GetStatusCode',
      documentation: '获取状态码',
      invocation: 'instance',
      declaration: 'HttpResponse:GetStatusCode() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 21,
      kind: 'function',
      owner: 'HttpResponse',
      name: 'GetStatusText',
      documentation: '获取状态文本',
      invocation: 'instance',
      declaration: 'HttpResponse:GetStatusText() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 25,
      kind: 'function',
      owner: 'HttpResponse',
      name: 'IsSuccess',
      documentation: '判断请求是否成功（2xx）',
      invocation: 'instance',
      declaration: 'HttpResponse:IsSuccess() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 29,
      kind: 'function',
      owner: 'HttpResponse',
      name: 'GetDataAsString',
      documentation: '获取响应数据（字符串形式）',
      invocation: 'instance',
      declaration: 'HttpResponse:GetDataAsString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 34,
      kind: 'function',
      owner: 'HttpResponse',
      name: 'GetHeader',
      documentation: '获取指定响应头',
      invocation: 'instance',
      declaration: 'HttpResponse:GetHeader(name) end',
      annotations: ['@param name string', '@return string'],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 38,
      kind: 'function',
      owner: 'HttpResponse',
      name: 'GetDownloadedBytes',
      documentation: '获取已下载字节数',
      invocation: 'instance',
      declaration: 'HttpResponse:GetDownloadedBytes() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 42,
      kind: 'function',
      owner: 'HttpResponse',
      name: 'GetTotalBytes',
      documentation: '获取总字节数',
      invocation: 'instance',
      declaration: 'HttpResponse:GetTotalBytes() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/HttpResponse.d.lua',
      line: 46,
      kind: 'function',
      owner: 'HttpResponse',
      name: 'GetProgress',
      documentation: '获取进度（0.0 - 1.0）',
      invocation: 'instance',
      declaration: 'HttpResponse:GetProgress() end',
      annotations: ['@return number'],
    },
  ]
}
