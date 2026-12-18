import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- clientCloud - 客户端云变量 API
// --- 面向对象风格，AI 友好命名
// ---
// --- 数据类型说明:
// ---   - values (回调第一个参数): 通过 Set/BatchSet():Set() 写入的任意类型值
// ---   - iscores (回调第二个参数): 通过 SetInt/Add/BatchSet():SetInt()/Add() 写入的整数
// ---   - 注意: sscores 参数已废弃，不再使用
// ---@class ClientCloudRankItem GetRankList 返回的排行榜项
// ---@field userId integer 用户 ID（推荐使用）
// ---@field player integer 用户 ID（已废弃，请用 userId）
// ---@field iscore table<string, number> 整数类型云变量（通过 SetInt/Add 写入）
// ---@field score table<string, any> 任意类型云变量（通过 Set 写入）
// ---@field sscore table<string, string> 已废弃，总是空表
// ---@class ClientCloudBatchGet 批量读取构建器
// ---@param key string 云变量 key
// ---@return ClientCloudBatchGet
// --- 执行批量读取
// ---@param events ScoreEvents 回调表 { ok = function(values, iscores), error = function(code, reason) }
// ---@class ClientCloudBatchSet 批量写入构建器
// --- 设置任意类型值 (写入到 values 表)
// ---@param key string 云变量 key
// ---@param value any 任意类型值
// ---@return ClientCloudBatchSet
// --- 设置整数值 (写入到 iscores 表，可参与排行榜排序)
// ---@param key string 云变量 key
// ---@param value integer 整数值
// ---@return ClientCloudBatchSet
// --- 整数增量操作 (写入到 iscores 表)
// ---@param key string 云变量 key
// ---@param delta integer 增量（可为负数）
// ---@return ClientCloudBatchSet
// ---@param key string 云变量 key
// ---@return ClientCloudBatchSet
// ---@param description string 操作描述
// ---@param events? ScoreEvents 回调表
// ---@class ClientCloud 客户端云变量全局对象
// ---@field userId integer 当前用户 ID
// ---@field mapName string 当前地图名称
// ---@class CloudSceneInfo
// ---@field version string 不可变归档版本
// ---@field totalBytes integer 压缩后的归档字节数
// ---@field chunkCount integer 云分块数量
// ---@class CloudSceneSaveOptions
// ---@field data? any 同场景一起采集的附加数据，cmsgpack 上限 1 MiB
// ---@field compress? boolean 默认 true，按归档内部块使用 LZ4
// ---@field blockSize? integer 内部块大小，4096 至 262144 字节
// ---@class CloudSceneSaveEvents
// ---@field ok? fun(info: CloudSceneInfo) 仅 head 已确认后调用
// ---@field error? fun(code: string, reason: string) Failed 或 PublishUnknown；后者可能已发布
// ---@class CloudSceneLoadEvents
// ---@field ok? fun(scene: Scene, data: any, info: CloudSceneInfo) 校验成功后的新场景；业务负责替换和释放旧场景
// ---@field error? fun(code: string, reason: string)
// --- 在帧末同步采集到磁盘，随后异步分块上传。完成/错误回调在主线程执行。
// --- 场景和 options.data 保持引用直到实际采集；项目切换取消任务并解除回调。
// ---@param slot string 1-32 个 ASCII 字母、数字或短横线
// ---@param scene Scene
// ---@param options? CloudSceneSaveOptions
// ---@param events? CloudSceneSaveEvents
// ---@return string? taskId 已入队的任务标识；本期不提供断点续传
// ---@return string? error 参数无效或宿主未就绪时同步返回
// --- 下载到磁盘并校验后，在主线程同步构建新场景，大场景加载可能暂停一帧。
// ---@param slot string
// ---@param options? table 当前版本保留参数
// ---@param events? CloudSceneLoadEvents
// ---@return string? taskId
// ---@return string? error
// --- 单个读取
// --- 回调签名: ok = function(values, iscores)
// ---   - values: 通过 Set 写入的任意类型值
// ---   - iscores: 通过 SetInt/Add 写入的整数值
// ---@param key string 云变量 key
// ---@param events ScoreEvents 回调表 { ok = function(values, iscores) }
// --- 单个写入任意类型值 (写入到 values 表)
// --- 支持 string, number, boolean, table 等任意 Lua 类型
// ---@param key string 云变量 key
// ---@param value any 任意类型值
// ---@param events? ScoreEvents 回调表
// --- 单个写入整数值 (写入到 iscores 表，可参与排行榜排序)
// ---@param key string 云变量 key
// ---@param value integer 整数值
// ---@param events? ScoreEvents 回调表
// --- 单个整数增量操作 (写入到 iscores 表)
// ---@param key string 云变量 key
// ---@param delta integer 增量（可为负数）
// ---@param events? ScoreEvents 回调表
// --- 批量读取（链式调用）
// ---@return ClientCloudBatchGet
// --- 批量写入（链式调用）
// ---@return ClientCloudBatchSet
// --- 获取排行榜
// --- 可选 orderAsc 参数控制排序方向（默认降序），events 之后可传入额外 key 名称
// ---@param key string 排序 key (必须是 iscores 中的 key)
// ---@param start number 起始位置（0 开始）
// ---@param count number 获取数量
// ---@param orderAsc boolean true 为升序排列，默认降序
// ---@param events ScoreEvents 回调表 { ok = function(rankList: ClientCloudRankItem[]) }
// ---@param ... string 可选的附加字段名
// ---@overload fun(self: ClientCloud, key: string, start: number, count: number, events: ScoreEvents, ...: string)
// --- 获取用户排名
// ---@param userId number 用户 ID
// ---@param key string 排序 key (必须是 iscores 中的 key)
// ---@param events ScoreEvents 回调表 { ok = function(rank: number|nil, scoreValue: number) }
// --- 获取排行榜总人数
// ---@param key string 排序 key (必须是 iscores 中的 key)
// ---@param events ScoreEvents 回调表 { ok = function(total: number) }
// ---@type ClientCloud
// --- @deprecated 为兼容老项目保留，推荐使用 clientCloud
// ---@type ClientCloud
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 11,
      kind: 'class',
      owner: '',
      name: 'ClientCloudRankItem',
      documentation: '',
      invocation: 'global',
      declaration: 'ClientCloudRankItem GetRankList 返回的排行榜项',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 12,
      kind: 'field',
      owner: 'ClientCloudRankItem',
      name: 'userId',
      documentation: '',
      invocation: 'instance',
      declaration: 'userId integer 用户 ID（推荐使用）',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 13,
      kind: 'field',
      owner: 'ClientCloudRankItem',
      name: 'player',
      documentation: '',
      invocation: 'instance',
      declaration: 'player integer 用户 ID（已废弃，请用 userId）',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 14,
      kind: 'field',
      owner: 'ClientCloudRankItem',
      name: 'iscore',
      documentation: '',
      invocation: 'instance',
      declaration: 'iscore table<string, number> 整数类型云变量（通过 SetInt/Add 写入）',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 15,
      kind: 'field',
      owner: 'ClientCloudRankItem',
      name: 'score',
      documentation: '',
      invocation: 'instance',
      declaration: 'score table<string, any> 任意类型云变量（通过 Set 写入）',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 16,
      kind: 'field',
      owner: 'ClientCloudRankItem',
      name: 'sscore',
      documentation: '',
      invocation: 'instance',
      declaration: 'sscore table<string, string> 已废弃，总是空表',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 18,
      kind: 'class',
      owner: '',
      name: 'ClientCloudBatchGet',
      documentation: '',
      invocation: 'global',
      declaration: 'ClientCloudBatchGet 批量读取构建器',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 23,
      kind: 'function',
      owner: 'ClientCloudBatchGet',
      name: 'Key',
      documentation: '',
      invocation: 'instance',
      declaration: 'ClientCloudBatchGet:Key(key) end',
      annotations: ['@param key string 云变量 key', '@return ClientCloudBatchGet'],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 27,
      kind: 'function',
      owner: 'ClientCloudBatchGet',
      name: 'Fetch',
      documentation: '执行批量读取',
      invocation: 'instance',
      declaration: 'ClientCloudBatchGet:Fetch(events) end',
      annotations: [
        '@param events ScoreEvents 回调表 { ok = function(values, iscores), error = function(code, reason) }',
      ],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 29,
      kind: 'class',
      owner: '',
      name: 'ClientCloudBatchSet',
      documentation: '',
      invocation: 'global',
      declaration: 'ClientCloudBatchSet 批量写入构建器',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 36,
      kind: 'function',
      owner: 'ClientCloudBatchSet',
      name: 'Set',
      documentation: '设置任意类型值 (写入到 values 表)',
      invocation: 'instance',
      declaration: 'ClientCloudBatchSet:Set(key, value) end',
      annotations: [
        '@param key string 云变量 key',
        '@param value any 任意类型值',
        '@return ClientCloudBatchSet',
      ],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 42,
      kind: 'function',
      owner: 'ClientCloudBatchSet',
      name: 'SetInt',
      documentation: '设置整数值 (写入到 iscores 表，可参与排行榜排序)',
      invocation: 'instance',
      declaration: 'ClientCloudBatchSet:SetInt(key, value) end',
      annotations: [
        '@param key string 云变量 key',
        '@param value integer 整数值',
        '@return ClientCloudBatchSet',
      ],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 48,
      kind: 'function',
      owner: 'ClientCloudBatchSet',
      name: 'Add',
      documentation: '整数增量操作 (写入到 iscores 表)',
      invocation: 'instance',
      declaration: 'ClientCloudBatchSet:Add(key, delta) end',
      annotations: [
        '@param key string 云变量 key',
        '@param delta integer 增量（可为负数）',
        '@return ClientCloudBatchSet',
      ],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 52,
      kind: 'function',
      owner: 'ClientCloudBatchSet',
      name: 'Delete',
      documentation: '',
      invocation: 'instance',
      declaration: 'ClientCloudBatchSet:Delete(key) end',
      annotations: ['@param key string 云变量 key', '@return ClientCloudBatchSet'],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 56,
      kind: 'function',
      owner: 'ClientCloudBatchSet',
      name: 'Save',
      documentation: '',
      invocation: 'instance',
      declaration: 'ClientCloudBatchSet:Save(description, events) end',
      annotations: ['@param description string 操作描述', '@param events? ScoreEvents 回调表'],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 58,
      kind: 'class',
      owner: '',
      name: 'ClientCloud',
      documentation: '',
      invocation: 'global',
      declaration: 'ClientCloud 客户端云变量全局对象',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 59,
      kind: 'field',
      owner: 'ClientCloud',
      name: 'userId',
      documentation: '',
      invocation: 'instance',
      declaration: 'userId integer 当前用户 ID',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 60,
      kind: 'field',
      owner: 'ClientCloud',
      name: 'mapName',
      documentation: '',
      invocation: 'instance',
      declaration: 'mapName string 当前地图名称',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 63,
      kind: 'class',
      owner: '',
      name: 'CloudSceneInfo',
      documentation: '',
      invocation: 'global',
      declaration: 'CloudSceneInfo',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 64,
      kind: 'field',
      owner: 'CloudSceneInfo',
      name: 'version',
      documentation: '',
      invocation: 'instance',
      declaration: 'version string 不可变归档版本',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 65,
      kind: 'field',
      owner: 'CloudSceneInfo',
      name: 'totalBytes',
      documentation: '',
      invocation: 'instance',
      declaration: 'totalBytes integer 压缩后的归档字节数',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 66,
      kind: 'field',
      owner: 'CloudSceneInfo',
      name: 'chunkCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'chunkCount integer 云分块数量',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 68,
      kind: 'class',
      owner: '',
      name: 'CloudSceneSaveOptions',
      documentation: '',
      invocation: 'global',
      declaration: 'CloudSceneSaveOptions',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 69,
      kind: 'field',
      owner: 'CloudSceneSaveOptions',
      name: 'data?',
      documentation: '',
      invocation: 'instance',
      declaration: 'data? any 同场景一起采集的附加数据，cmsgpack 上限 1 MiB',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 70,
      kind: 'field',
      owner: 'CloudSceneSaveOptions',
      name: 'compress?',
      documentation: '',
      invocation: 'instance',
      declaration: 'compress? boolean 默认 true，按归档内部块使用 LZ4',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 71,
      kind: 'field',
      owner: 'CloudSceneSaveOptions',
      name: 'blockSize?',
      documentation: '',
      invocation: 'instance',
      declaration: 'blockSize? integer 内部块大小，4096 至 262144 字节',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 73,
      kind: 'class',
      owner: '',
      name: 'CloudSceneSaveEvents',
      documentation: '',
      invocation: 'global',
      declaration: 'CloudSceneSaveEvents',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 74,
      kind: 'field',
      owner: 'CloudSceneSaveEvents',
      name: 'ok?',
      documentation: '',
      invocation: 'instance',
      declaration: 'ok? fun(info: CloudSceneInfo) 仅 head 已确认后调用',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 75,
      kind: 'field',
      owner: 'CloudSceneSaveEvents',
      name: 'error?',
      documentation: '',
      invocation: 'instance',
      declaration:
        'error? fun(code: string, reason: string) Failed 或 PublishUnknown；后者可能已发布',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 77,
      kind: 'class',
      owner: '',
      name: 'CloudSceneLoadEvents',
      documentation: '',
      invocation: 'global',
      declaration: 'CloudSceneLoadEvents',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 78,
      kind: 'field',
      owner: 'CloudSceneLoadEvents',
      name: 'ok?',
      documentation: '',
      invocation: 'instance',
      declaration:
        'ok? fun(scene: Scene, data: any, info: CloudSceneInfo) 校验成功后的新场景；业务负责替换和释放旧场景',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 79,
      kind: 'field',
      owner: 'CloudSceneLoadEvents',
      name: 'error?',
      documentation: '',
      invocation: 'instance',
      declaration: 'error? fun(code: string, reason: string)',
      annotations: [],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 89,
      kind: 'function',
      owner: 'ClientCloud',
      name: 'SaveScene',
      documentation:
        '在帧末同步采集到磁盘，随后异步分块上传。完成/错误回调在主线程执行。\n场景和 options.data 保持引用直到实际采集；项目切换取消任务并解除回调。',
      invocation: 'instance',
      declaration: 'ClientCloud:SaveScene(slot, scene, options, events) end',
      annotations: [
        '@param slot string 1-32 个 ASCII 字母、数字或短横线',
        '@param scene Scene',
        '@param options? CloudSceneSaveOptions',
        '@param events? CloudSceneSaveEvents',
        '@return string? taskId 已入队的任务标识；本期不提供断点续传',
        '@return string? error 参数无效或宿主未就绪时同步返回',
      ],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 97,
      kind: 'function',
      owner: 'ClientCloud',
      name: 'LoadScene',
      documentation: '下载到磁盘并校验后，在主线程同步构建新场景，大场景加载可能暂停一帧。',
      invocation: 'instance',
      declaration: 'ClientCloud:LoadScene(slot, options, events) end',
      annotations: [
        '@param slot string',
        '@param options? table 当前版本保留参数',
        '@param events? CloudSceneLoadEvents',
        '@return string? taskId',
        '@return string? error',
      ],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 105,
      kind: 'function',
      owner: 'ClientCloud',
      name: 'Get',
      documentation:
        '单个读取\n回调签名: ok = function(values, iscores)\n  - values: 通过 Set 写入的任意类型值\n  - iscores: 通过 SetInt/Add 写入的整数值',
      invocation: 'instance',
      declaration: 'ClientCloud:Get(key, events) end',
      annotations: [
        '@param key string 云变量 key',
        '@param events ScoreEvents 回调表 { ok = function(values, iscores) }',
      ],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 112,
      kind: 'function',
      owner: 'ClientCloud',
      name: 'Set',
      documentation:
        '单个写入任意类型值 (写入到 values 表)\n支持 string, number, boolean, table 等任意 Lua 类型',
      invocation: 'instance',
      declaration: 'ClientCloud:Set(key, value, events) end',
      annotations: [
        '@param key string 云变量 key',
        '@param value any 任意类型值',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 118,
      kind: 'function',
      owner: 'ClientCloud',
      name: 'SetInt',
      documentation: '单个写入整数值 (写入到 iscores 表，可参与排行榜排序)',
      invocation: 'instance',
      declaration: 'ClientCloud:SetInt(key, value, events) end',
      annotations: [
        '@param key string 云变量 key',
        '@param value integer 整数值',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 124,
      kind: 'function',
      owner: 'ClientCloud',
      name: 'Add',
      documentation: '单个整数增量操作 (写入到 iscores 表)',
      invocation: 'instance',
      declaration: 'ClientCloud:Add(key, delta, events) end',
      annotations: [
        '@param key string 云变量 key',
        '@param delta integer 增量（可为负数）',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 128,
      kind: 'function',
      owner: 'ClientCloud',
      name: 'BatchGet',
      documentation: '批量读取（链式调用）',
      invocation: 'instance',
      declaration: 'ClientCloud:BatchGet() end',
      annotations: ['@return ClientCloudBatchGet'],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 132,
      kind: 'function',
      owner: 'ClientCloud',
      name: 'BatchSet',
      documentation: '批量写入（链式调用）',
      invocation: 'instance',
      declaration: 'ClientCloud:BatchSet() end',
      annotations: ['@return ClientCloudBatchSet'],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 143,
      kind: 'function',
      owner: 'ClientCloud',
      name: 'GetRankList',
      documentation:
        '获取排行榜\n可选 orderAsc 参数控制排序方向（默认降序），events 之后可传入额外 key 名称',
      invocation: 'instance',
      declaration: 'ClientCloud:GetRankList(key, start, count, orderAsc, events, ...) end',
      annotations: [
        '@param key string 排序 key (必须是 iscores 中的 key)',
        '@param start number 起始位置（0 开始）',
        '@param count number 获取数量',
        '@param orderAsc boolean true 为升序排列，默认降序',
        '@param events ScoreEvents 回调表 { ok = function(rankList: ClientCloudRankItem[]) }',
        '@param ... string 可选的附加字段名',
        '@overload fun(self: ClientCloud, key: string, start: number, count: number, events: ScoreEvents, ...: string)',
      ],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 149,
      kind: 'function',
      owner: 'ClientCloud',
      name: 'GetUserRank',
      documentation: '获取用户排名',
      invocation: 'instance',
      declaration: 'ClientCloud:GetUserRank(userId, key, events) end',
      annotations: [
        '@param userId number 用户 ID',
        '@param key string 排序 key (必须是 iscores 中的 key)',
        '@param events ScoreEvents 回调表 { ok = function(rank: number|nil, scoreValue: number) }',
      ],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 154,
      kind: 'function',
      owner: 'ClientCloud',
      name: 'GetRankTotal',
      documentation: '获取排行榜总人数',
      invocation: 'instance',
      declaration: 'ClientCloud:GetRankTotal(key, events) end',
      annotations: [
        '@param key string 排序 key (必须是 iscores 中的 key)',
        '@param events ScoreEvents 回调表 { ok = function(total: number) }',
      ],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 157,
      kind: 'value',
      owner: '',
      name: 'clientCloud',
      documentation: '',
      invocation: 'global',
      declaration: 'clientCloud = {}',
      annotations: ['@type ClientCloud'],
    },
    {
      source: '.emmylua/ClientCloud.d.lua',
      line: 161,
      kind: 'value',
      owner: '',
      name: 'clientScore',
      documentation: '@deprecated 为兼容老项目保留，推荐使用 clientCloud',
      invocation: 'global',
      declaration: 'clientScore = {}',
      annotations: ['@type ClientCloud'],
    },
  ]
}
