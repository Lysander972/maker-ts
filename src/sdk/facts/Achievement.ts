import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// ---@alias AchievementOperation "unlock"|"increment"
// ---@alias AchievementType "normal"|"platinum"
// ---@class AchievementResult 成就写入成功结果
// ---@field operation AchievementOperation 本次完成的操作
// ---@field achievementId string 普通成就 achievementId；白金成就透传宿主值，可能为空字符串
// ---@field achievementName string 成就展示名称
// ---@field achievementType AchievementType 成就类型
// ---@field currentStep integer 当前累计步数；unlock 固定为 0，increment 为当前累计进度
// ---@class AchievementError 成就写入失败信息
// ---@field achievementId string 失败请求对应的普通成就 achievementId
// ---@field message string 错误描述
// ---@class AchievementCallbacks 成就异步回调
// ---@field onSuccess? fun(result: AchievementResult)
// ---@field onFailure? fun(code: integer, error: AchievementError)
// ---@class SDK 客户端 SDK 全局对象
// --- 控制宿主原生成就解锁提示。
// ---@param enabled boolean
// --- 打开当前登录用户的原生成就页面。
// --- 解锁一个单步普通成就。
// ---@param achievementId string 长度 1..40，仅允许字母、数字、- 和 _
// --- 增加普通进度成就的步数。
// ---@param achievementId string 长度 1..40，仅允许字母、数字、- 和 _
// ---@param steps integer 本次增加步数，范围 1..INT_MAX（客户端 Native 接口使用 int）
// --- 注册当前 Lua 状态的成就 listener；再次注册会替换已有 listener。
// ---@param listener AchievementCallbacks
// --- 移除当前成就 listener。
// ---@class RewardVideoAdResult 激励视频广告结果
// ---@field success boolean 广告是否完整播放
// ---@field code integer 结果码：0 完整观看；宿主广告错误码；负数为本地失败，只用于日志
// ---@field msg string 结果消息
// ---@field extra string 广告 SDK 返回的扩展信息 JSON，未返回时为空字符串
// ---@class NativeExitMenuRect 宿主退出胶囊位置，归一化坐标 (0~1)，左上角为原点
// ---@field left number
// ---@field top number
// ---@field right number
// ---@field bottom number
// --- 播放激励视频广告。返回 true 只表示请求已受理，是否发奖以回调的 result.success 为准。
// ---@param callback fun(result: RewardVideoAdResult)
// ---@return boolean
// --- 短震动；type 省略时为 "medium"。不支持的平台返回 false。
// ---@param type? "light"|"medium"|"heavy"
// ---@return boolean
// --- 长震动。不支持的平台返回 false。
// ---@return boolean
// --- 宿主退出胶囊的位置；没有胶囊时返回 nil。
// ---@return NativeExitMenuRect|nil
// --- 上报 TapDB 埋点，只在手机内嵌宿主有效。返回 true 只表示已转给宿主，结果以回调为准。
// ---@param name string 事件名，非空 UTF-8 字符串
// ---@param properties? table<string, string|number|boolean> 可选属性，值只能是字符串、有限数字或布尔
// ---@param callback? fun(code: integer, message: string) 最多触发一次；0 表示本地持久化成功
// ---@return boolean
// ---@overload fun(self: SDK, name: string, callback: fun(code: integer, message: string)): boolean
// ---@type SDK?
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Achievement.d.lua',
      line: 3,
      kind: 'alias',
      owner: '',
      name: 'AchievementOperation',
      documentation: '',
      invocation: 'global',
      declaration: 'AchievementOperation "unlock"|"increment"',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 4,
      kind: 'alias',
      owner: '',
      name: 'AchievementType',
      documentation: '',
      invocation: 'global',
      declaration: 'AchievementType "normal"|"platinum"',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 6,
      kind: 'class',
      owner: '',
      name: 'AchievementResult',
      documentation: '',
      invocation: 'global',
      declaration: 'AchievementResult 成就写入成功结果',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 7,
      kind: 'field',
      owner: 'AchievementResult',
      name: 'operation',
      documentation: '',
      invocation: 'instance',
      declaration: 'operation AchievementOperation 本次完成的操作',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 8,
      kind: 'field',
      owner: 'AchievementResult',
      name: 'achievementId',
      documentation: '',
      invocation: 'instance',
      declaration:
        'achievementId string 普通成就 achievementId；白金成就透传宿主值，可能为空字符串',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 9,
      kind: 'field',
      owner: 'AchievementResult',
      name: 'achievementName',
      documentation: '',
      invocation: 'instance',
      declaration: 'achievementName string 成就展示名称',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 10,
      kind: 'field',
      owner: 'AchievementResult',
      name: 'achievementType',
      documentation: '',
      invocation: 'instance',
      declaration: 'achievementType AchievementType 成就类型',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 11,
      kind: 'field',
      owner: 'AchievementResult',
      name: 'currentStep',
      documentation: '',
      invocation: 'instance',
      declaration: 'currentStep integer 当前累计步数；unlock 固定为 0，increment 为当前累计进度',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 13,
      kind: 'class',
      owner: '',
      name: 'AchievementError',
      documentation: '',
      invocation: 'global',
      declaration: 'AchievementError 成就写入失败信息',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 14,
      kind: 'field',
      owner: 'AchievementError',
      name: 'achievementId',
      documentation: '',
      invocation: 'instance',
      declaration: 'achievementId string 失败请求对应的普通成就 achievementId',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 15,
      kind: 'field',
      owner: 'AchievementError',
      name: 'message',
      documentation: '',
      invocation: 'instance',
      declaration: 'message string 错误描述',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 17,
      kind: 'class',
      owner: '',
      name: 'AchievementCallbacks',
      documentation: '',
      invocation: 'global',
      declaration: 'AchievementCallbacks 成就异步回调',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 18,
      kind: 'field',
      owner: 'AchievementCallbacks',
      name: 'onSuccess?',
      documentation: '',
      invocation: 'instance',
      declaration: 'onSuccess? fun(result: AchievementResult)',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 19,
      kind: 'field',
      owner: 'AchievementCallbacks',
      name: 'onFailure?',
      documentation: '',
      invocation: 'instance',
      declaration: 'onFailure? fun(code: integer, error: AchievementError)',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 21,
      kind: 'class',
      owner: '',
      name: 'SDK',
      documentation: '',
      invocation: 'global',
      declaration: 'SDK 客户端 SDK 全局对象',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 26,
      kind: 'function',
      owner: 'SDK',
      name: 'SetAchievementToastEnabled',
      documentation: '控制宿主原生成就解锁提示。',
      invocation: 'instance',
      declaration: 'SDK:SetAchievementToastEnabled(enabled) end',
      annotations: ['@param enabled boolean'],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 29,
      kind: 'function',
      owner: 'SDK',
      name: 'ShowAchievements',
      documentation: '打开当前登录用户的原生成就页面。',
      invocation: 'instance',
      declaration: 'SDK:ShowAchievements() end',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 33,
      kind: 'function',
      owner: 'SDK',
      name: 'UnlockAchievement',
      documentation: '解锁一个单步普通成就。',
      invocation: 'instance',
      declaration: 'SDK:UnlockAchievement(achievementId) end',
      annotations: ['@param achievementId string 长度 1..40，仅允许字母、数字、- 和 _'],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 38,
      kind: 'function',
      owner: 'SDK',
      name: 'IncrementAchievement',
      documentation: '增加普通进度成就的步数。',
      invocation: 'instance',
      declaration: 'SDK:IncrementAchievement(achievementId, steps) end',
      annotations: [
        '@param achievementId string 长度 1..40，仅允许字母、数字、- 和 _',
        '@param steps integer 本次增加步数，范围 1..INT_MAX（客户端 Native 接口使用 int）',
      ],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 42,
      kind: 'function',
      owner: 'SDK',
      name: 'RegisterAchievementListener',
      documentation: '注册当前 Lua 状态的成就 listener；再次注册会替换已有 listener。',
      invocation: 'instance',
      declaration: 'SDK:RegisterAchievementListener(listener) end',
      annotations: ['@param listener AchievementCallbacks'],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 45,
      kind: 'function',
      owner: 'SDK',
      name: 'UnregisterAchievementListener',
      documentation: '移除当前成就 listener。',
      invocation: 'instance',
      declaration: 'SDK:UnregisterAchievementListener() end',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 47,
      kind: 'class',
      owner: '',
      name: 'RewardVideoAdResult',
      documentation: '',
      invocation: 'global',
      declaration: 'RewardVideoAdResult 激励视频广告结果',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 48,
      kind: 'field',
      owner: 'RewardVideoAdResult',
      name: 'success',
      documentation: '',
      invocation: 'instance',
      declaration: 'success boolean 广告是否完整播放',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 49,
      kind: 'field',
      owner: 'RewardVideoAdResult',
      name: 'code',
      documentation: '',
      invocation: 'instance',
      declaration: 'code integer 结果码：0 完整观看；宿主广告错误码；负数为本地失败，只用于日志',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 50,
      kind: 'field',
      owner: 'RewardVideoAdResult',
      name: 'msg',
      documentation: '',
      invocation: 'instance',
      declaration: 'msg string 结果消息',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 51,
      kind: 'field',
      owner: 'RewardVideoAdResult',
      name: 'extra',
      documentation: '',
      invocation: 'instance',
      declaration: 'extra string 广告 SDK 返回的扩展信息 JSON，未返回时为空字符串',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 53,
      kind: 'class',
      owner: '',
      name: 'NativeExitMenuRect',
      documentation: '',
      invocation: 'global',
      declaration: 'NativeExitMenuRect 宿主退出胶囊位置，归一化坐标 (0~1)，左上角为原点',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 54,
      kind: 'field',
      owner: 'NativeExitMenuRect',
      name: 'left',
      documentation: '',
      invocation: 'instance',
      declaration: 'left number',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 55,
      kind: 'field',
      owner: 'NativeExitMenuRect',
      name: 'top',
      documentation: '',
      invocation: 'instance',
      declaration: 'top number',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 56,
      kind: 'field',
      owner: 'NativeExitMenuRect',
      name: 'right',
      documentation: '',
      invocation: 'instance',
      declaration: 'right number',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 57,
      kind: 'field',
      owner: 'NativeExitMenuRect',
      name: 'bottom',
      documentation: '',
      invocation: 'instance',
      declaration: 'bottom number',
      annotations: [],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 62,
      kind: 'function',
      owner: 'SDK',
      name: 'ShowRewardVideoAd',
      documentation:
        '播放激励视频广告。返回 true 只表示请求已受理，是否发奖以回调的 result.success 为准。',
      invocation: 'instance',
      declaration: 'SDK:ShowRewardVideoAd(callback) end',
      annotations: ['@param callback fun(result: RewardVideoAdResult)', '@return boolean'],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 67,
      kind: 'function',
      owner: 'SDK',
      name: 'VibrateShort',
      documentation: '短震动；type 省略时为 "medium"。不支持的平台返回 false。',
      invocation: 'instance',
      declaration: 'SDK:VibrateShort(type) end',
      annotations: ['@param type? "light"|"medium"|"heavy"', '@return boolean'],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 71,
      kind: 'function',
      owner: 'SDK',
      name: 'VibrateLong',
      documentation: '长震动。不支持的平台返回 false。',
      invocation: 'instance',
      declaration: 'SDK:VibrateLong() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 75,
      kind: 'function',
      owner: 'SDK',
      name: 'GetNativeExitMenuRect',
      documentation: '宿主退出胶囊的位置；没有胶囊时返回 nil。',
      invocation: 'instance',
      declaration: 'SDK:GetNativeExitMenuRect() end',
      annotations: ['@return NativeExitMenuRect|nil'],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 83,
      kind: 'function',
      owner: 'SDK',
      name: 'LogEvent',
      documentation:
        '上报 TapDB 埋点，只在手机内嵌宿主有效。返回 true 只表示已转给宿主，结果以回调为准。',
      invocation: 'instance',
      declaration: 'SDK:LogEvent(name, properties, callback) end',
      annotations: [
        '@param name string 事件名，非空 UTF-8 字符串',
        '@param properties? table<string, string|number|boolean> 可选属性，值只能是字符串、有限数字或布尔',
        '@param callback? fun(code: integer, message: string) 最多触发一次；0 表示本地持久化成功',
        '@return boolean',
        '@overload fun(self: SDK, name: string, callback: fun(code: integer, message: string)): boolean',
      ],
    },
    {
      source: '.emmylua/Achievement.d.lua',
      line: 86,
      kind: 'value',
      owner: '',
      name: 'sdk',
      documentation: '',
      invocation: 'global',
      declaration: 'sdk = {}',
      annotations: ['@type SDK?'],
    },
  ]
}
