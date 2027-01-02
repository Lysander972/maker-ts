/** @noSelf */
declare module 'maker/internal' {
  type AchievementOperation = 'unlock' | 'increment'
  type AchievementType = 'normal' | 'platinum'
  /** 成就写入成功结果 */
  interface AchievementResult {
    /** 本次完成的操作 */
    operation: AchievementOperation
    /** 普通成就 achievementId；白金成就透传宿主值，可能为空字符串 */
    achievementId: string
    /** 成就展示名称 */
    achievementName: string
    /** 成就类型 */
    achievementType: AchievementType
    /** 当前累计步数；unlock 固定为 0，increment 为当前累计进度 */
    currentStep: number
  }
  /** 成就写入失败信息 */
  interface AchievementError {
    /** 失败请求对应的普通成就 achievementId */
    achievementId: string
    /** 错误描述 */
    message: string
  }
  /** 成就异步回调 */
  interface AchievementCallbacks {
    onSuccess?: (this: void, result: AchievementResult) => void
    onFailure?: (this: void, code: number, error: AchievementError) => void
  }
  /** 客户端 SDK 全局对象 */
  interface SDK {
    /** 控制宿主原生成就解锁提示。 */
    SetAchievementToastEnabled(enabled: boolean): void
    /** 打开当前登录用户的原生成就页面。 */
    ShowAchievements(): void
    /**
     * 解锁一个单步普通成就。
     * @param achievementId - 长度 1..40，仅允许字母、数字、- 和 _
     */
    UnlockAchievement(achievementId: string): void
    /**
     * 增加普通进度成就的步数。
     * @param achievementId - 长度 1..40，仅允许字母、数字、- 和 _
     * @param steps - 本次增加步数，范围 1..INT_MAX（客户端 Native 接口使用 int）
     */
    IncrementAchievement(achievementId: string, steps: number): void
    /** 注册当前 Lua 状态的成就 listener；再次注册会替换已有 listener。 */
    RegisterAchievementListener(listener: AchievementCallbacks): void
    /** 移除当前成就 listener。 */
    UnregisterAchievementListener(): void
    /** 播放激励视频广告。返回 true 只表示请求已受理，是否发奖以回调的 result.success 为准。 */
    ShowRewardVideoAd(callback: (this: void, result: RewardVideoAdResult) => void): boolean
    /** 短震动；type 省略时为 "medium"。不支持的平台返回 false。 */
    VibrateShort(type?: 'light' | 'medium' | 'heavy'): boolean
    /** 长震动。不支持的平台返回 false。 */
    VibrateLong(): boolean
    /** 宿主退出胶囊的位置；没有胶囊时返回 nil。 */
    GetNativeExitMenuRect(): NativeExitMenuRect | undefined
    /**
     * 上报 TapDB 埋点，只在手机内嵌宿主有效。返回 true 只表示已转给宿主，结果以回调为准。
     * @param name - 事件名，非空 UTF-8 字符串
     * @param callback - 最多触发一次；0 表示本地持久化成功
     */
    LogEvent(name: string, callback: (this: void, code: number, message: string) => void): boolean
    /**
     * 上报 TapDB 埋点，只在手机内嵌宿主有效。返回 true 只表示已转给宿主，结果以回调为准。
     * @param name - 事件名，非空 UTF-8 字符串
     * @param properties - 可选属性，值只能是字符串、有限数字或布尔
     * @param callback - 最多触发一次；0 表示本地持久化成功
     */
    LogEvent(
      name: string,
      properties?: Record<string, string | number | boolean>,
      callback?: (this: void, code: number, message: string) => void,
    ): boolean
    /** Leaderboard collection constants */
    LeaderboardCollection: LeaderboardCollectionEnum
    /**
     * Opens the host's native leaderboard panel.
     * @param leaderboardId - The leaderboard's leaderboardOpenId
     * @param collection - Defaults to "public"
     * @returns submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure
     */
    OpenLeaderboard(
      leaderboardId: string,
      collection?: LeaderboardCollectionName,
      callback?: LeaderboardCallbacks,
    ): boolean
    /**
     * Submits scores to one or more leaderboards. Android Embed accepts only 1-5 entries per call.
     * The outer shape of the success data differs by platform: it may be the result array itself or { results = {...} }.
     * @returns submitted false when the Lua entry could not start the call (no SDK, unsupported build platform, or scores fail local validation); true only means the call started, the platform may still reject it via onFailure
     */
    SubmitLeaderboardScores(
      scores: ReadonlyArray<LeaderboardScoreInput>,
      callback?: LeaderboardCallbacks,
    ): boolean
    /**
     * Loads a leaderboard page by page.
     * @param leaderboardId - The leaderboard's leaderboardOpenId
     * @param continuationToken - nextContinuationToken from the previous page; nil for the first page
     * @param maxSize - Entries per page, defaults to 20
     * @param collection - Defaults to "public"
     * @param periodToken - Period identifier of a periodic leaderboard; nil means the platform's default period
     * @returns submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure
     */
    LoadLeaderboardScores(
      leaderboardId: string,
      continuationToken?: string,
      maxSize?: number,
      collection?: LeaderboardCollectionName,
      periodToken?: string,
      callback?: LeaderboardCallbacks,
    ): boolean
    /**
     * Loads the current player's score and rank on a leaderboard.
     * @param leaderboardId - The leaderboard's leaderboardOpenId
     * @param collection - Defaults to "public"
     * @param periodToken - Period identifier of a periodic leaderboard; nil means the platform's default period
     * @returns submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure
     */
    LoadCurrentPlayerLeaderboardScore(
      leaderboardId: string,
      collection?: LeaderboardCollectionName,
      periodToken?: string,
      callback?: LeaderboardCallbacks,
    ): boolean
    /**
     * Loads a slice of the leaderboard centered on the current player; no pagination.
     * @param leaderboardId - The leaderboard's leaderboardOpenId
     * @param collection - Defaults to "public"
     * @param maxCount - Number of entries to return, defaults to 20
     * @returns submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure
     */
    LoadPlayerCenteredLeaderboardScores(
      leaderboardId: string,
      collection?: LeaderboardCollectionName,
      maxCount?: number,
      callback?: LeaderboardCallbacks,
    ): boolean
  }
  /** 激励视频广告结果 */
  interface RewardVideoAdResult {
    /** 广告是否完整播放 */
    success: boolean
    /** 结果码：0 完整观看；宿主广告错误码；负数为本地失败，只用于日志 */
    code: number
    /** 结果消息 */
    msg: string
    /** 广告 SDK 返回的扩展信息 JSON，未返回时为空字符串 */
    extra: string
  }
  /** 宿主退出胶囊位置，归一化坐标 (0~1)，左上角为原点 */
  interface NativeExitMenuRect {
    left: number
    top: number
    right: number
    bottom: number
  }
  const sdk:
    | (SDK & {
        /** Check whether an SDK instance is available; this does not guarantee login. */
        IsAvailable(): boolean
      })
    | undefined
}
