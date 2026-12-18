import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- serverCloud - 服务端云变量 API
// --- 子对象风格，AI 友好命名
// ---
// --- 使用方式:
// ---   serverCloud:Get(uid, key, events)         -- Score 操作（顶层）
// ---   serverCloud:GetRankList(key, 1, 10, ev)   -- 排行榜（顶层）
// ---   serverCloud.money:Get(uid, events)         -- 货币操作（子对象）
// ---   serverCloud.list:Add(uid, key, value)      -- 列表操作（子对象）
// ---   serverCloud:BatchCommit("desc"):...        -- 事务（顶层）
// ---
// --- 数据类型说明:
// ---   - scores (回调第一个参数): 通过 Set/BatchSet():Set() 写入的任意类型值
// ---   - iscores (回调第二个参数): 通过 SetInt/Add/BatchSet():SetInt()/Add() 写入的整数
// ---   - sscores (回调第三个参数): 已废弃，总是空表
// ---@class ServerCloudBatchGet 批量读取构建器
// --- 添加查询玩家（多玩家模式）
// --- 调用 :Player() 后进入多玩家模式，Fetch 回调变为数组格式
// --- 用法: serverCloud:BatchGet():Player(uid1):Player(uid2):Key("k"):Fetch(events)
// ---@param userId integer 用户 ID
// ---@return ServerCloudBatchGet
// --- 添加要查询的 key
// ---@param key string 云变量 key
// ---@return ServerCloudBatchGet
// --- 执行批量读取
// --- 单人模式 (BatchGet(uid)):  ok = function(scores, iscores, sscores)
// --- 多人模式 (BatchGet():Player()):  ok = function(results)
// ---   results[i] = { userId = number, score = {}, iscore = {}, sscore = {} }
// ---@param events ScoreEvents 回调表
// ---@class ServerCloudBatchGetResult 多玩家查询返回项
// ---@field userId integer 用户 ID
// ---@field score table<string, any> 任意类型云变量
// ---@field iscore table<string, number> 整数类型云变量
// ---@field sscore table<string, string> 已废弃，总是空表
// ---@class ServerCloudRankItem 排行榜条目
// ---@field userId integer 用户 ID（推荐使用）
// ---@field player integer 用户 ID（已废弃，请用 userId）
// ---@field score table<string, any> 任意类型云变量
// ---@field iscore table<string, number> 整数类型云变量
// ---@field sscore table<string, string> 已废弃，总是空表
// ---@class ServerCloudBatchSet 批量写入构建器
// --- 设置任意类型值
// ---@param key string 云变量 key
// ---@param value any 任意类型值
// ---@return ServerCloudBatchSet
// --- 设置整数值
// ---@param key string 云变量 key
// ---@param value integer 整数值
// ---@return ServerCloudBatchSet
// --- 整数增量操作
// ---@param key string 云变量 key
// ---@param delta integer 增量
// ---@return ServerCloudBatchSet
// --- 删除 key
// ---@param key string 云变量 key
// ---@return ServerCloudBatchSet
// --- 提交批量写入
// ---@param description string 操作描述
// ---@param events? ScoreEvents 回调表
// ---@class ServerCloudCommit 事务提交对象
// --- 提交所有操作
// ---@param events? ScoreEvents 回调表
// --- 设置任意类型云变量
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@param value any 值
// ---@return ServerCloudCommit
// --- 设置整数云变量
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@param value integer 整数值
// ---@return ServerCloudCommit
// --- 整数增量
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@param delta integer 增量
// ---@return ServerCloudCommit
// --- 设置字符串云变量
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@param value string 字符串值
// ---@return ServerCloudCommit
// --- 删除任意类型云变量
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@return ServerCloudCommit
// --- 删除整数云变量
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@return ServerCloudCommit
// --- 删除字符串云变量
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@return ServerCloudCommit
// --- 增加货币
// ---@param userId integer 用户 ID
// ---@param key string 货币 key
// ---@param amount number 金额
// ---@return ServerCloudCommit
// --- 扣除货币
// ---@param userId integer 用户 ID
// ---@param key string 货币 key
// ---@param amount number 金额（必须 > 0）
// ---@return ServerCloudCommit
// --- 添加列表项
// ---@param userId integer 用户 ID
// ---@param key string 列表 key
// ---@param value any 值
// ---@return ServerCloudCommit, integer listId
// --- 修改列表项
// ---@param listId integer 列表项 ID
// ---@param value any 新值
// ---@return ServerCloudCommit
// --- 修改列表项 key
// ---@param listId integer 列表项 ID
// ---@param key string 新 key
// ---@return ServerCloudCommit
// --- 删除列表项
// ---@param listId integer 列表项 ID
// ---@return ServerCloudCommit
// --- 添加配额计数器（有限次云变量）
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@param value integer 增加的值
// ---@param limit integer 上限
// ---@param refreshType? string 刷新类型 ("hour"/"day"/"week_monday"/etc.)
// ---@param refreshCount? integer 刷新周期
// ---@return ServerCloudCommit
// --- 重置配额计数器
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@return ServerCloudCommit
// --- 创建命名积分（已废弃）
// ---@param key string key
// ---@param name string 名字
// ---@param value any 值
// ---@return ServerCloudCommit
// --- 删除命名积分（已废弃）
// ---@param key string key
// ---@param name string 名字
// ---@return ServerCloudCommit
// -- ============================================================================
// -- Sub-objects
// -- ============================================================================
// ---@class ServerCloudMoney 货币子对象
// --- 查询货币余额
// --- 回调签名: ok = function(moneys) 其中 moneys = {key = amount, ...}
// ---@param userId integer 用户 ID
// ---@param events ScoreEvents 回调表
// --- 增加货币
// ---@param userId integer 用户 ID
// ---@param key string 货币 key
// ---@param amount integer 金额
// ---@param events? ScoreEvents 回调表
// --- 扣除货币
// ---@param userId integer 用户 ID
// ---@param key string 货币 key
// ---@param amount integer 金额（必须 > 0）
// ---@param events? ScoreEvents 回调表
// ---@class ServerCloudList 列表子对象
// --- 查询列表
// --- 回调签名: ok = function(list) 其中 list = {{user_id, key, value, list_id, time}, ...}
// ---@param userId integer 用户 ID
// ---@param key string 列表 key
// ---@param events ScoreEvents 回调表
// --- 通过 list_id 查询列表项
// ---@param listId integer 列表项 ID
// ---@param events ScoreEvents 回调表
// --- 添加列表项
// ---@param userId integer 用户 ID
// ---@param key string 列表 key
// ---@param value any 值
// ---@param events? ScoreEvents 回调表
// ---@return integer listId 列表项 ID
// --- 修改列表项
// ---@param listId integer 列表项 ID
// ---@param value any 新值
// ---@param events? ScoreEvents 回调表
// --- 修改列表项 key
// ---@param listId integer 列表项 ID
// ---@param key string 新 key
// ---@param events? ScoreEvents 回调表
// --- 删除列表项
// ---@param listId integer 列表项 ID
// ---@param events? ScoreEvents 回调表
// ---@class ServerCloudItem 道具子对象
// --- 查询道具
// ---@param userId integer 用户 ID
// ---@param key? string 道具 key 过滤
// ---@param events ScoreEvents 回调表
// --- 添加道具
// ---@param userId integer 用户 ID
// ---@param key string 道具 key
// ---@param name string 道具名称
// ---@param count integer 数量
// ---@param value any 道具数据
// ---@param expireType? integer 过期类型
// ---@param expireTime? string 过期时间
// ---@param events? ScoreEvents 回调表
// ---@return integer itemId 道具 ID
// --- 使用道具
// ---@param userId integer 用户 ID
// ---@param itemId integer 道具 ID
// ---@param count? integer 使用数量（默认 1）
// ---@param events? ScoreEvents 回调表
// ---@class ServerCloudMessageItem 消息查询返回的单条消息
// ---@field message_id integer 消息 ID
// ---@field key string 消息类型 key
// ---@field value any 消息内容
// ---@field time? string 消息发送时间（由积分服返回）
// ---@class ServerCloudMessage 消息子对象
// --- 发送消息
// ---@param userId integer 发送者 ID
// ---@param key string 消息类型 key
// ---@param targetUserId integer 接收者 ID
// ---@param value any 消息内容
// ---@param events? ScoreEvents 回调表 { ok = function(errorCode, errorDesc) }
// --- 查询消息
// ---@param userId integer 用户 ID
// ---@param key string 消息类型 key
// ---@param read boolean|false 是否只查已读
// ---@param events ScoreEvents 回调表 { ok = function(messages: ServerCloudMessageItem[]) }
// --- 标记消息已读
// ---@param messageId integer 消息 ID
// ---@param events? ScoreEvents 回调表
// --- 删除消息
// ---@param messageId integer 消息 ID
// ---@param events? ScoreEvents 回调表
// ---@class ServerCloudQuota 配额计数器子对象（有限次云变量）
// --- 查询配额计数器
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@param events ScoreEvents 回调表 { ok = function(datas) }
// --- 增加配额计数
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@param value integer 增加的值
// ---@param limit integer 上限
// ---@param refreshType? string 刷新类型 ("hour"/"day"/"week_monday"/etc.)
// ---@param refreshCount? integer 刷新周期
// ---@param events? ScoreEvents 回调表
// --- 重置配额计数器
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@param events? ScoreEvents 回调表
// -- ============================================================================
// -- Main object
// -- ============================================================================
// ---@class ServerCloud 服务端云变量全局对象
// ---@field mapName string 当前地图名称
// ---@field money ServerCloudMoney 货币操作
// ---@field list ServerCloudList 列表操作
// ---@field item ServerCloudItem 道具操作
// ---@field message ServerCloudMessage 消息操作
// ---@field quota ServerCloudQuota 配额计数器操作
// ---@class CloudSceneTarget
// ---@field kind 'player'|'world'
// ---@field playerId? integer kind=player 时指定玩家
// ---@field ownerId? integer kind=world 时必须使用世界元数据中的真实所有者
// ---@field worldId? integer kind=world 时指定世界
// --- 服务端场景归档，与普通云变量共用房间预算。需设置 URHOX_SCENE_ARCHIVE_ROOT 为可写绝对磁盘目录。
// --- 在主线程帧末采集到磁盘，全部 chunk 确认后独立提交 head。
// ---@param target CloudSceneTarget
// ---@param slot string 1-32 个 ASCII 字母、数字或短横线
// ---@param scene Scene
// ---@param options? CloudSceneSaveOptions
// ---@param events? CloudSceneSaveEvents
// ---@return string? taskId
// ---@return string? error 参数/通道/暂存配置无效时同步返回
// --- 从磁盘归档构建新场景；业务负责替换旧场景及清理引用。
// ---@param target CloudSceneTarget
// ---@param slot string
// ---@param options? table 当前版本保留参数
// ---@param events? CloudSceneLoadEvents
// ---@return string? taskId
// ---@return string? error
// --- 单个读取
// --- 回调签名: ok = function(scores, iscores, sscores)
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@param events ScoreEvents 回调表
// --- 单个写入任意类型值
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@param value any 任意类型值
// ---@param events? ScoreEvents 回调表
// --- 单个写入整数值
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@param value integer 整数值
// ---@param events? ScoreEvents 回调表
// --- 单个整数增量
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@param delta integer 增量
// ---@param events? ScoreEvents 回调表
// --- 单个删除
// ---@param userId integer 用户 ID
// ---@param key string 云变量 key
// ---@param events? ScoreEvents 回调表
// --- 批量读取（链式调用）
// --- 单人: serverCloud:BatchGet(uid):Key("k1"):Key("k2"):Fetch(events)
// ---   ok(scores, iscores, sscores)
// --- 多人: serverCloud:BatchGet():Player(uid1):Player(uid2):Key("k1"):Fetch(events)
// ---   ok(results)  -- results[i] = {userId, score, iscore, sscore}
// ---@param userId? integer 用户 ID（传入则为单人模式，不传则需调用 :Player()）
// ---@return ServerCloudBatchGet
// --- 批量写入（链式调用）
// --- 用法: serverCloud:BatchSet(uid):Set("k",v):SetInt("k",n):Save("desc", events)
// ---@param userId integer 用户 ID
// ---@return ServerCloudBatchSet
// --- 创建事务提交对象（可混合多用户、多类型操作）
// --- 用法: serverCloud:BatchCommit("desc"):ScoreSet(uid,"k",v):MoneyAdd(uid,"gold",100):Commit(events)
// ---@param description string 操作描述
// ---@return ServerCloudCommit
// --- 获取排行榜
// --- 回调签名: ok = function(rankList) 其中 rankList = ServerCloudRankItem[]
// ---@param key string 排序 key
// ---@param start integer 起始位置（1 开始）
// ---@param count integer 获取数量
// ---@param orderAsc boolean true 为升序排列，默认降序
// ---@param events ScoreEvents 回调表
// ---@overload fun(self: ServerCloud, key: string, start: integer, count: integer, events: ScoreEvents)
// --- 获取用户排名
// ---@param userId integer 用户 ID
// ---@param key string 排序 key
// ---@param events ScoreEvents 回调表 { ok = function(rank, score) }
// --- 获取排行榜总人数
// ---@param key string 排序 key
// ---@param events ScoreEvents 回调表 { ok = function(total) }
// --- 查询是否为老玩家
// ---@param userId integer 用户 ID
// ---@param events ScoreEvents 回调表 { ok = function(isOld: boolean) }
// --- 搜索命名积分（已废弃）
// ---@param key string key
// ---@param nameSubstr string 名字子串
// ---@param events? ScoreEvents 回调表
// --- 检查名字是否存在（已废弃）
// ---@param key string key
// ---@param name string 名字
// ---@param events? ScoreEvents 回调表
// ---@type ServerCloud
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 18,
      kind: 'class',
      owner: '',
      name: 'ServerCloudBatchGet',
      documentation: '',
      invocation: 'global',
      declaration: 'ServerCloudBatchGet 批量读取构建器',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 26,
      kind: 'function',
      owner: 'ServerCloudBatchGet',
      name: 'Player',
      documentation:
        '添加查询玩家（多玩家模式）\n调用 :Player() 后进入多玩家模式，Fetch 回调变为数组格式\n用法: serverCloud:BatchGet():Player(uid1):Player(uid2):Key("k"):Fetch(events)',
      invocation: 'instance',
      declaration: 'ServerCloudBatchGet:Player(userId) end',
      annotations: ['@param userId integer 用户 ID', '@return ServerCloudBatchGet'],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 31,
      kind: 'function',
      owner: 'ServerCloudBatchGet',
      name: 'Key',
      documentation: '添加要查询的 key',
      invocation: 'instance',
      declaration: 'ServerCloudBatchGet:Key(key) end',
      annotations: ['@param key string 云变量 key', '@return ServerCloudBatchGet'],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 38,
      kind: 'function',
      owner: 'ServerCloudBatchGet',
      name: 'Fetch',
      documentation:
        '执行批量读取\n单人模式 (BatchGet(uid)):  ok = function(scores, iscores, sscores)\n多人模式 (BatchGet():Player()):  ok = function(results)\n  results[i] = { userId = number, score = {}, iscore = {}, sscore = {} }',
      invocation: 'instance',
      declaration: 'ServerCloudBatchGet:Fetch(events) end',
      annotations: ['@param events ScoreEvents 回调表'],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 40,
      kind: 'class',
      owner: '',
      name: 'ServerCloudBatchGetResult',
      documentation: '',
      invocation: 'global',
      declaration: 'ServerCloudBatchGetResult 多玩家查询返回项',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 41,
      kind: 'field',
      owner: 'ServerCloudBatchGetResult',
      name: 'userId',
      documentation: '',
      invocation: 'instance',
      declaration: 'userId integer 用户 ID',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 42,
      kind: 'field',
      owner: 'ServerCloudBatchGetResult',
      name: 'score',
      documentation: '',
      invocation: 'instance',
      declaration: 'score table<string, any> 任意类型云变量',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 43,
      kind: 'field',
      owner: 'ServerCloudBatchGetResult',
      name: 'iscore',
      documentation: '',
      invocation: 'instance',
      declaration: 'iscore table<string, number> 整数类型云变量',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 44,
      kind: 'field',
      owner: 'ServerCloudBatchGetResult',
      name: 'sscore',
      documentation: '',
      invocation: 'instance',
      declaration: 'sscore table<string, string> 已废弃，总是空表',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 46,
      kind: 'class',
      owner: '',
      name: 'ServerCloudRankItem',
      documentation: '',
      invocation: 'global',
      declaration: 'ServerCloudRankItem 排行榜条目',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 47,
      kind: 'field',
      owner: 'ServerCloudRankItem',
      name: 'userId',
      documentation: '',
      invocation: 'instance',
      declaration: 'userId integer 用户 ID（推荐使用）',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 48,
      kind: 'field',
      owner: 'ServerCloudRankItem',
      name: 'player',
      documentation: '',
      invocation: 'instance',
      declaration: 'player integer 用户 ID（已废弃，请用 userId）',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 49,
      kind: 'field',
      owner: 'ServerCloudRankItem',
      name: 'score',
      documentation: '',
      invocation: 'instance',
      declaration: 'score table<string, any> 任意类型云变量',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 50,
      kind: 'field',
      owner: 'ServerCloudRankItem',
      name: 'iscore',
      documentation: '',
      invocation: 'instance',
      declaration: 'iscore table<string, number> 整数类型云变量',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 51,
      kind: 'field',
      owner: 'ServerCloudRankItem',
      name: 'sscore',
      documentation: '',
      invocation: 'instance',
      declaration: 'sscore table<string, string> 已废弃，总是空表',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 53,
      kind: 'class',
      owner: '',
      name: 'ServerCloudBatchSet',
      documentation: '',
      invocation: 'global',
      declaration: 'ServerCloudBatchSet 批量写入构建器',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 60,
      kind: 'function',
      owner: 'ServerCloudBatchSet',
      name: 'Set',
      documentation: '设置任意类型值',
      invocation: 'instance',
      declaration: 'ServerCloudBatchSet:Set(key, value) end',
      annotations: [
        '@param key string 云变量 key',
        '@param value any 任意类型值',
        '@return ServerCloudBatchSet',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 66,
      kind: 'function',
      owner: 'ServerCloudBatchSet',
      name: 'SetInt',
      documentation: '设置整数值',
      invocation: 'instance',
      declaration: 'ServerCloudBatchSet:SetInt(key, value) end',
      annotations: [
        '@param key string 云变量 key',
        '@param value integer 整数值',
        '@return ServerCloudBatchSet',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 72,
      kind: 'function',
      owner: 'ServerCloudBatchSet',
      name: 'Add',
      documentation: '整数增量操作',
      invocation: 'instance',
      declaration: 'ServerCloudBatchSet:Add(key, delta) end',
      annotations: [
        '@param key string 云变量 key',
        '@param delta integer 增量',
        '@return ServerCloudBatchSet',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 77,
      kind: 'function',
      owner: 'ServerCloudBatchSet',
      name: 'Delete',
      documentation: '删除 key',
      invocation: 'instance',
      declaration: 'ServerCloudBatchSet:Delete(key) end',
      annotations: ['@param key string 云变量 key', '@return ServerCloudBatchSet'],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 82,
      kind: 'function',
      owner: 'ServerCloudBatchSet',
      name: 'Save',
      documentation: '提交批量写入',
      invocation: 'instance',
      declaration: 'ServerCloudBatchSet:Save(description, events) end',
      annotations: ['@param description string 操作描述', '@param events? ScoreEvents 回调表'],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 84,
      kind: 'class',
      owner: '',
      name: 'ServerCloudCommit',
      documentation: '',
      invocation: 'global',
      declaration: 'ServerCloudCommit 事务提交对象',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 89,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'Commit',
      documentation: '提交所有操作',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:Commit(events) end',
      annotations: ['@param events? ScoreEvents 回调表'],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 96,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'ScoreSet',
      documentation: '设置任意类型云变量',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:ScoreSet(userId, key, value) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@param value any 值',
        '@return ServerCloudCommit',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 103,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'ScoreSetInt',
      documentation: '设置整数云变量',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:ScoreSetInt(userId, key, value) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@param value integer 整数值',
        '@return ServerCloudCommit',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 110,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'ScoreAddInt',
      documentation: '整数增量',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:ScoreAddInt(userId, key, delta) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@param delta integer 增量',
        '@return ServerCloudCommit',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 117,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'ScoreSetStr',
      documentation: '设置字符串云变量',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:ScoreSetStr(userId, key, value) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@param value string 字符串值',
        '@return ServerCloudCommit',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 123,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'ScoreDelete',
      documentation: '删除任意类型云变量',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:ScoreDelete(userId, key) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@return ServerCloudCommit',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 129,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'ScoreDeleteInt',
      documentation: '删除整数云变量',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:ScoreDeleteInt(userId, key) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@return ServerCloudCommit',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 135,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'ScoreDeleteStr',
      documentation: '删除字符串云变量',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:ScoreDeleteStr(userId, key) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@return ServerCloudCommit',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 142,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'MoneyAdd',
      documentation: '增加货币',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:MoneyAdd(userId, key, amount) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 货币 key',
        '@param amount number 金额',
        '@return ServerCloudCommit',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 149,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'MoneyCost',
      documentation: '扣除货币',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:MoneyCost(userId, key, amount) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 货币 key',
        '@param amount number 金额（必须 > 0）',
        '@return ServerCloudCommit',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 156,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'ListAdd',
      documentation: '添加列表项',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:ListAdd(userId, key, value) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 列表 key',
        '@param value any 值',
        '@return ServerCloudCommit, integer listId',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 162,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'ListModify',
      documentation: '修改列表项',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:ListModify(listId, value) end',
      annotations: [
        '@param listId integer 列表项 ID',
        '@param value any 新值',
        '@return ServerCloudCommit',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 168,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'ListModifyKey',
      documentation: '修改列表项 key',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:ListModifyKey(listId, key) end',
      annotations: [
        '@param listId integer 列表项 ID',
        '@param key string 新 key',
        '@return ServerCloudCommit',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 173,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'ListDelete',
      documentation: '删除列表项',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:ListDelete(listId) end',
      annotations: ['@param listId integer 列表项 ID', '@return ServerCloudCommit'],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 183,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'QuotaAdd',
      documentation: '添加配额计数器（有限次云变量）',
      invocation: 'instance',
      declaration:
        'ServerCloudCommit:QuotaAdd(userId, key, value, limit, refreshType, refreshCount) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@param value integer 增加的值',
        '@param limit integer 上限',
        '@param refreshType? string 刷新类型 ("hour"/"day"/"week_monday"/etc.)',
        '@param refreshCount? integer 刷新周期',
        '@return ServerCloudCommit',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 189,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'QuotaReset',
      documentation: '重置配额计数器',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:QuotaReset(userId, key) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@return ServerCloudCommit',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 196,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'NameNew',
      documentation: '创建命名积分（已废弃）',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:NameNew(key, name, value) end',
      annotations: [
        '@param key string key',
        '@param name string 名字',
        '@param value any 值',
        '@return ServerCloudCommit',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 202,
      kind: 'function',
      owner: 'ServerCloudCommit',
      name: 'NameDelete',
      documentation: '删除命名积分（已废弃）',
      invocation: 'instance',
      declaration: 'ServerCloudCommit:NameDelete(key, name) end',
      annotations: [
        '@param key string key',
        '@param name string 名字',
        '@return ServerCloudCommit',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 208,
      kind: 'class',
      owner: '',
      name: 'ServerCloudMoney',
      documentation: '',
      invocation: 'global',
      declaration: 'ServerCloudMoney 货币子对象',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 215,
      kind: 'function',
      owner: 'ServerCloudMoney',
      name: 'Get',
      documentation:
        '查询货币余额\n回调签名: ok = function(moneys) 其中 moneys = {key = amount, ...}',
      invocation: 'instance',
      declaration: 'ServerCloudMoney:Get(userId, events) end',
      annotations: ['@param userId integer 用户 ID', '@param events ScoreEvents 回调表'],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 222,
      kind: 'function',
      owner: 'ServerCloudMoney',
      name: 'Add',
      documentation: '增加货币',
      invocation: 'instance',
      declaration: 'ServerCloudMoney:Add(userId, key, amount, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 货币 key',
        '@param amount integer 金额',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 229,
      kind: 'function',
      owner: 'ServerCloudMoney',
      name: 'Cost',
      documentation: '扣除货币',
      invocation: 'instance',
      declaration: 'ServerCloudMoney:Cost(userId, key, amount, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 货币 key',
        '@param amount integer 金额（必须 > 0）',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 231,
      kind: 'class',
      owner: '',
      name: 'ServerCloudList',
      documentation: '',
      invocation: 'global',
      declaration: 'ServerCloudList 列表子对象',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 239,
      kind: 'function',
      owner: 'ServerCloudList',
      name: 'Get',
      documentation:
        '查询列表\n回调签名: ok = function(list) 其中 list = {{user_id, key, value, list_id, time}, ...}',
      invocation: 'instance',
      declaration: 'ServerCloudList:Get(userId, key, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 列表 key',
        '@param events ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 244,
      kind: 'function',
      owner: 'ServerCloudList',
      name: 'GetById',
      documentation: '通过 list_id 查询列表项',
      invocation: 'instance',
      declaration: 'ServerCloudList:GetById(listId, events) end',
      annotations: ['@param listId integer 列表项 ID', '@param events ScoreEvents 回调表'],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 252,
      kind: 'function',
      owner: 'ServerCloudList',
      name: 'Add',
      documentation: '添加列表项',
      invocation: 'instance',
      declaration: 'ServerCloudList:Add(userId, key, value, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 列表 key',
        '@param value any 值',
        '@param events? ScoreEvents 回调表',
        '@return integer listId 列表项 ID',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 258,
      kind: 'function',
      owner: 'ServerCloudList',
      name: 'Modify',
      documentation: '修改列表项',
      invocation: 'instance',
      declaration: 'ServerCloudList:Modify(listId, value, events) end',
      annotations: [
        '@param listId integer 列表项 ID',
        '@param value any 新值',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 264,
      kind: 'function',
      owner: 'ServerCloudList',
      name: 'ModifyKey',
      documentation: '修改列表项 key',
      invocation: 'instance',
      declaration: 'ServerCloudList:ModifyKey(listId, key, events) end',
      annotations: [
        '@param listId integer 列表项 ID',
        '@param key string 新 key',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 269,
      kind: 'function',
      owner: 'ServerCloudList',
      name: 'Delete',
      documentation: '删除列表项',
      invocation: 'instance',
      declaration: 'ServerCloudList:Delete(listId, events) end',
      annotations: ['@param listId integer 列表项 ID', '@param events? ScoreEvents 回调表'],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 271,
      kind: 'class',
      owner: '',
      name: 'ServerCloudItem',
      documentation: '',
      invocation: 'global',
      declaration: 'ServerCloudItem 道具子对象',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 278,
      kind: 'function',
      owner: 'ServerCloudItem',
      name: 'Get',
      documentation: '查询道具',
      invocation: 'instance',
      declaration: 'ServerCloudItem:Get(userId, key, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key? string 道具 key 过滤',
        '@param events ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 290,
      kind: 'function',
      owner: 'ServerCloudItem',
      name: 'Add',
      documentation: '添加道具',
      invocation: 'instance',
      declaration:
        'ServerCloudItem:Add(userId, key, name, count, value, expireType, expireTime, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 道具 key',
        '@param name string 道具名称',
        '@param count integer 数量',
        '@param value any 道具数据',
        '@param expireType? integer 过期类型',
        '@param expireTime? string 过期时间',
        '@param events? ScoreEvents 回调表',
        '@return integer itemId 道具 ID',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 297,
      kind: 'function',
      owner: 'ServerCloudItem',
      name: 'Use',
      documentation: '使用道具',
      invocation: 'instance',
      declaration: 'ServerCloudItem:Use(userId, itemId, count, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param itemId integer 道具 ID',
        '@param count? integer 使用数量（默认 1）',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 299,
      kind: 'class',
      owner: '',
      name: 'ServerCloudMessageItem',
      documentation: '',
      invocation: 'global',
      declaration: 'ServerCloudMessageItem 消息查询返回的单条消息',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 300,
      kind: 'field',
      owner: 'ServerCloudMessageItem',
      name: 'message_id',
      documentation: '',
      invocation: 'instance',
      declaration: 'message_id integer 消息 ID',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 301,
      kind: 'field',
      owner: 'ServerCloudMessageItem',
      name: 'key',
      documentation: '',
      invocation: 'instance',
      declaration: 'key string 消息类型 key',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 302,
      kind: 'field',
      owner: 'ServerCloudMessageItem',
      name: 'value',
      documentation: '',
      invocation: 'instance',
      declaration: 'value any 消息内容',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 303,
      kind: 'field',
      owner: 'ServerCloudMessageItem',
      name: 'time?',
      documentation: '',
      invocation: 'instance',
      declaration: 'time? string 消息发送时间（由积分服返回）',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 305,
      kind: 'class',
      owner: '',
      name: 'ServerCloudMessage',
      documentation: '',
      invocation: 'global',
      declaration: 'ServerCloudMessage 消息子对象',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 314,
      kind: 'function',
      owner: 'ServerCloudMessage',
      name: 'Send',
      documentation: '发送消息',
      invocation: 'instance',
      declaration: 'ServerCloudMessage:Send(userId, key, targetUserId, value, events) end',
      annotations: [
        '@param userId integer 发送者 ID',
        '@param key string 消息类型 key',
        '@param targetUserId integer 接收者 ID',
        '@param value any 消息内容',
        '@param events? ScoreEvents 回调表 { ok = function(errorCode, errorDesc) }',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 321,
      kind: 'function',
      owner: 'ServerCloudMessage',
      name: 'Get',
      documentation: '查询消息',
      invocation: 'instance',
      declaration: 'ServerCloudMessage:Get(userId, key, read, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 消息类型 key',
        '@param read boolean|false 是否只查已读',
        '@param events ScoreEvents 回调表 { ok = function(messages: ServerCloudMessageItem[]) }',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 326,
      kind: 'function',
      owner: 'ServerCloudMessage',
      name: 'MarkRead',
      documentation: '标记消息已读',
      invocation: 'instance',
      declaration: 'ServerCloudMessage:MarkRead(messageId, events) end',
      annotations: ['@param messageId integer 消息 ID', '@param events? ScoreEvents 回调表'],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 331,
      kind: 'function',
      owner: 'ServerCloudMessage',
      name: 'Delete',
      documentation: '删除消息',
      invocation: 'instance',
      declaration: 'ServerCloudMessage:Delete(messageId, events) end',
      annotations: ['@param messageId integer 消息 ID', '@param events? ScoreEvents 回调表'],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 333,
      kind: 'class',
      owner: '',
      name: 'ServerCloudQuota',
      documentation: '',
      invocation: 'global',
      declaration: 'ServerCloudQuota 配额计数器子对象（有限次云变量）',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 340,
      kind: 'function',
      owner: 'ServerCloudQuota',
      name: 'Get',
      documentation: '查询配额计数器',
      invocation: 'instance',
      declaration: 'ServerCloudQuota:Get(userId, key, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@param events ScoreEvents 回调表 { ok = function(datas) }',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 350,
      kind: 'function',
      owner: 'ServerCloudQuota',
      name: 'Add',
      documentation: '增加配额计数',
      invocation: 'instance',
      declaration:
        'ServerCloudQuota:Add(userId, key, value, limit, refreshType, refreshCount, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@param value integer 增加的值',
        '@param limit integer 上限',
        '@param refreshType? string 刷新类型 ("hour"/"day"/"week_monday"/etc.)',
        '@param refreshCount? integer 刷新周期',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 356,
      kind: 'function',
      owner: 'ServerCloudQuota',
      name: 'Reset',
      documentation: '重置配额计数器',
      invocation: 'instance',
      declaration: 'ServerCloudQuota:Reset(userId, key, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 362,
      kind: 'class',
      owner: '',
      name: 'ServerCloud',
      documentation: '',
      invocation: 'global',
      declaration: 'ServerCloud 服务端云变量全局对象',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 363,
      kind: 'field',
      owner: 'ServerCloud',
      name: 'mapName',
      documentation: '',
      invocation: 'instance',
      declaration: 'mapName string 当前地图名称',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 364,
      kind: 'field',
      owner: 'ServerCloud',
      name: 'money',
      documentation: '',
      invocation: 'instance',
      declaration: 'money ServerCloudMoney 货币操作',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 365,
      kind: 'field',
      owner: 'ServerCloud',
      name: 'list',
      documentation: '',
      invocation: 'instance',
      declaration: 'list ServerCloudList 列表操作',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 366,
      kind: 'field',
      owner: 'ServerCloud',
      name: 'item',
      documentation: '',
      invocation: 'instance',
      declaration: 'item ServerCloudItem 道具操作',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 367,
      kind: 'field',
      owner: 'ServerCloud',
      name: 'message',
      documentation: '',
      invocation: 'instance',
      declaration: 'message ServerCloudMessage 消息操作',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 368,
      kind: 'field',
      owner: 'ServerCloud',
      name: 'quota',
      documentation: '',
      invocation: 'instance',
      declaration: 'quota ServerCloudQuota 配额计数器操作',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 371,
      kind: 'class',
      owner: '',
      name: 'CloudSceneTarget',
      documentation: '',
      invocation: 'global',
      declaration: 'CloudSceneTarget',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 372,
      kind: 'field',
      owner: 'CloudSceneTarget',
      name: 'kind',
      documentation: '',
      invocation: 'instance',
      declaration: "kind 'player'|'world'",
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 373,
      kind: 'field',
      owner: 'CloudSceneTarget',
      name: 'playerId?',
      documentation: '',
      invocation: 'instance',
      declaration: 'playerId? integer kind=player 时指定玩家',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 374,
      kind: 'field',
      owner: 'CloudSceneTarget',
      name: 'ownerId?',
      documentation: '',
      invocation: 'instance',
      declaration: 'ownerId? integer kind=world 时必须使用世界元数据中的真实所有者',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 375,
      kind: 'field',
      owner: 'CloudSceneTarget',
      name: 'worldId?',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldId? integer kind=world 时指定世界',
      annotations: [],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 386,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'SaveScene',
      documentation:
        '服务端场景归档，与普通云变量共用房间预算。需设置 URHOX_SCENE_ARCHIVE_ROOT 为可写绝对磁盘目录。\n在主线程帧末采集到磁盘，全部 chunk 确认后独立提交 head。',
      invocation: 'instance',
      declaration: 'ServerCloud:SaveScene(target, slot, scene, options, events) end',
      annotations: [
        '@param target CloudSceneTarget',
        '@param slot string 1-32 个 ASCII 字母、数字或短横线',
        '@param scene Scene',
        '@param options? CloudSceneSaveOptions',
        '@param events? CloudSceneSaveEvents',
        '@return string? taskId',
        '@return string? error 参数/通道/暂存配置无效时同步返回',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 395,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'LoadScene',
      documentation: '从磁盘归档构建新场景；业务负责替换旧场景及清理引用。',
      invocation: 'instance',
      declaration: 'ServerCloud:LoadScene(target, slot, options, events) end',
      annotations: [
        '@param target CloudSceneTarget',
        '@param slot string',
        '@param options? table 当前版本保留参数',
        '@param events? CloudSceneLoadEvents',
        '@return string? taskId',
        '@return string? error',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 402,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'Get',
      documentation: '单个读取\n回调签名: ok = function(scores, iscores, sscores)',
      invocation: 'instance',
      declaration: 'ServerCloud:Get(userId, key, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@param events ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 409,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'Set',
      documentation: '单个写入任意类型值',
      invocation: 'instance',
      declaration: 'ServerCloud:Set(userId, key, value, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@param value any 任意类型值',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 416,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'SetInt',
      documentation: '单个写入整数值',
      invocation: 'instance',
      declaration: 'ServerCloud:SetInt(userId, key, value, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@param value integer 整数值',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 423,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'Add',
      documentation: '单个整数增量',
      invocation: 'instance',
      declaration: 'ServerCloud:Add(userId, key, delta, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@param delta integer 增量',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 429,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'Delete',
      documentation: '单个删除',
      invocation: 'instance',
      declaration: 'ServerCloud:Delete(userId, key, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 云变量 key',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 438,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'BatchGet',
      documentation:
        '批量读取（链式调用）\n单人: serverCloud:BatchGet(uid):Key("k1"):Key("k2"):Fetch(events)\n  ok(scores, iscores, sscores)\n多人: serverCloud:BatchGet():Player(uid1):Player(uid2):Key("k1"):Fetch(events)\n  ok(results)  -- results[i] = {userId, score, iscore, sscore}',
      invocation: 'instance',
      declaration: 'ServerCloud:BatchGet(userId) end',
      annotations: [
        '@param userId? integer 用户 ID（传入则为单人模式，不传则需调用 :Player()）',
        '@return ServerCloudBatchGet',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 444,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'BatchSet',
      documentation:
        '批量写入（链式调用）\n用法: serverCloud:BatchSet(uid):Set("k",v):SetInt("k",n):Save("desc", events)',
      invocation: 'instance',
      declaration: 'ServerCloud:BatchSet(userId) end',
      annotations: ['@param userId integer 用户 ID', '@return ServerCloudBatchSet'],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 450,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'BatchCommit',
      documentation:
        '创建事务提交对象（可混合多用户、多类型操作）\n用法: serverCloud:BatchCommit("desc"):ScoreSet(uid,"k",v):MoneyAdd(uid,"gold",100):Commit(events)',
      invocation: 'instance',
      declaration: 'ServerCloud:BatchCommit(description) end',
      annotations: ['@param description string 操作描述', '@return ServerCloudCommit'],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 460,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'GetRankList',
      documentation:
        '获取排行榜\n回调签名: ok = function(rankList) 其中 rankList = ServerCloudRankItem[]',
      invocation: 'instance',
      declaration: 'ServerCloud:GetRankList(key, start, count, orderAsc, events) end',
      annotations: [
        '@param key string 排序 key',
        '@param start integer 起始位置（1 开始）',
        '@param count integer 获取数量',
        '@param orderAsc boolean true 为升序排列，默认降序',
        '@param events ScoreEvents 回调表',
        '@overload fun(self: ServerCloud, key: string, start: integer, count: integer, events: ScoreEvents)',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 466,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'GetUserRank',
      documentation: '获取用户排名',
      invocation: 'instance',
      declaration: 'ServerCloud:GetUserRank(userId, key, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param key string 排序 key',
        '@param events ScoreEvents 回调表 { ok = function(rank, score) }',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 471,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'GetRankTotal',
      documentation: '获取排行榜总人数',
      invocation: 'instance',
      declaration: 'ServerCloud:GetRankTotal(key, events) end',
      annotations: [
        '@param key string 排序 key',
        '@param events ScoreEvents 回调表 { ok = function(total) }',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 476,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'IsOldPlayer',
      documentation: '查询是否为老玩家',
      invocation: 'instance',
      declaration: 'ServerCloud:IsOldPlayer(userId, events) end',
      annotations: [
        '@param userId integer 用户 ID',
        '@param events ScoreEvents 回调表 { ok = function(isOld: boolean) }',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 482,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'NameSearch',
      documentation: '搜索命名积分（已废弃）',
      invocation: 'instance',
      declaration: 'ServerCloud:NameSearch(key, nameSubstr, events) end',
      annotations: [
        '@param key string key',
        '@param nameSubstr string 名字子串',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 488,
      kind: 'function',
      owner: 'ServerCloud',
      name: 'NameExist',
      documentation: '检查名字是否存在（已废弃）',
      invocation: 'instance',
      declaration: 'ServerCloud:NameExist(key, name, events) end',
      annotations: [
        '@param key string key',
        '@param name string 名字',
        '@param events? ScoreEvents 回调表',
      ],
    },
    {
      source: '.emmylua/ServerCloud.d.lua',
      line: 491,
      kind: 'value',
      owner: '',
      name: 'serverCloud',
      documentation: '',
      invocation: 'global',
      declaration: 'serverCloud = {}',
      annotations: ['@type ServerCloud'],
    },
  ]
}
