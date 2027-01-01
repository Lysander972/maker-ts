/** @noSelf */
declare module 'maker/internal' {
  /** GetRankList 返回的排行榜项 */
  interface ClientCloudRankItem {
    /** 用户 ID（推荐使用） */
    userId: number
    /** 用户 ID（已废弃，请用 userId） */
    player: number
    /** 整数类型云变量（通过 SetInt/Add 写入） */
    iscore: Record<string, number>
    /** 任意类型云变量（通过 Set 写入） */
    score: Record<string, unknown>
    /** 已废弃，总是空表 */
    sscore: Record<string, string>
  }
  /** 批量读取构建器 */
  interface ClientCloudBatchGet {
    /** @param key - 云变量 key */
    Key(key: string): ClientCloudBatchGet
    /**
     * 执行批量读取
     * @param events - 回调表 { ok = function(values, iscores), error = function(code, reason) }
     */
    Fetch(events: ScoreEvents): void
  }
  /** 批量写入构建器 */
  interface ClientCloudBatchSet {
    /**
     * 设置任意类型值 (写入到 values 表)
     * @param key - 云变量 key
     * @param value - 任意类型值
     */
    Set(key: string, value: unknown): ClientCloudBatchSet
    /**
     * 设置整数值 (写入到 iscores 表，可参与排行榜排序)
     * @param key - 云变量 key
     * @param value - 整数值
     */
    SetInt(key: string, value: number): ClientCloudBatchSet
    /**
     * 整数增量操作 (写入到 iscores 表)
     * @param key - 云变量 key
     * @param delta - 增量（可为负数）
     */
    Add(key: string, delta: number): ClientCloudBatchSet
    /** @param key - 云变量 key */
    Delete(key: string): ClientCloudBatchSet
    /**
     * @param description - 操作描述
     * @param events - 回调表
     */
    Save(description: string, events?: ScoreEvents): void
  }
  /** 客户端云变量全局对象 */
  interface ClientCloud {
    /** 当前用户 ID */
    userId: number
    /** 当前地图名称 */
    mapName: string
    /**
     * 在帧末同步采集到磁盘，随后异步分块上传。完成/错误回调在主线程执行。
     * 场景和 options.data 保持引用直到实际采集；项目切换取消任务并解除回调。
     * @param slot - 1-32 个 ASCII 字母、数字或短横线
     * @returns taskId 已入队的任务标识；本期不提供断点续传、error 参数无效或宿主未就绪时同步返回
     */
    SaveScene(
      slot: string,
      scene: Scene,
      options?: CloudSceneSaveOptions,
      events?: CloudSceneSaveEvents,
    ): LuaMultiReturn<[string | undefined, string | undefined]>
    /**
     * 下载到磁盘并校验后，在主线程同步构建新场景，大场景加载可能暂停一帧。
     * @param options - 当前版本保留参数
     * @returns taskId、error
     */
    LoadScene(
      slot: string,
      options?: Record<string | number, unknown>,
      events?: CloudSceneLoadEvents,
    ): LuaMultiReturn<[string | undefined, string | undefined]>
    /**
     * 单个读取
     * 回调签名: ok = function(values, iscores)
     *   - values: 通过 Set 写入的任意类型值
     *   - iscores: 通过 SetInt/Add 写入的整数值
     * @param key - 云变量 key
     * @param events - 回调表 { ok = function(values, iscores) }
     */
    Get(key: string, events: ScoreEvents): void
    /**
     * 单个写入任意类型值 (写入到 values 表)
     * 支持 string, number, boolean, table 等任意 Lua 类型
     * @param key - 云变量 key
     * @param value - 任意类型值
     * @param events - 回调表
     */
    Set(key: string, value: unknown, events?: ScoreEvents): void
    /**
     * 单个写入整数值 (写入到 iscores 表，可参与排行榜排序)
     * @param key - 云变量 key
     * @param value - 整数值
     * @param events - 回调表
     */
    SetInt(key: string, value: number, events?: ScoreEvents): void
    /**
     * 单个整数增量操作 (写入到 iscores 表)
     * @param key - 云变量 key
     * @param delta - 增量（可为负数）
     * @param events - 回调表
     */
    Add(key: string, delta: number, events?: ScoreEvents): void
    /** 批量读取（链式调用） */
    BatchGet(): ClientCloudBatchGet
    /** 批量写入（链式调用） */
    BatchSet(): ClientCloudBatchSet
    /**
     * 获取排行榜
     * 可选 orderAsc 参数控制排序方向（默认降序），events 之后可传入额外 key 名称
     * @param key - 排序 key (必须是 iscores 中的 key)
     * @param start - 起始位置（0 开始）
     * @param count - 获取数量
     * @param events - 回调表 { ok = function(rankList: ClientCloudRankItem[]) }
     * @param args - 可选的附加字段名
     */
    GetRankList(
      key: string,
      start: number,
      count: number,
      events: ScoreEvents,
      ...args: string[]
    ): void
    /**
     * 获取排行榜
     * 可选 orderAsc 参数控制排序方向（默认降序），events 之后可传入额外 key 名称
     * @param key - 排序 key (必须是 iscores 中的 key)
     * @param start - 起始位置（0 开始）
     * @param count - 获取数量
     * @param orderAsc - true 为升序排列，默认降序
     * @param events - 回调表 { ok = function(rankList: ClientCloudRankItem[]) }
     * @param args - 可选的附加字段名
     */
    GetRankList(
      key: string,
      start: number,
      count: number,
      orderAsc: boolean,
      events: ScoreEvents,
      ...args: string[]
    ): void
    /**
     * 获取用户排名
     * @param userId - 用户 ID
     * @param key - 排序 key (必须是 iscores 中的 key)
     * @param events - 回调表 { ok = function(rank: number|nil, scoreValue: number) }
     */
    GetUserRank(userId: number, key: string, events: ScoreEvents): void
    /**
     * 获取排行榜总人数
     * @param key - 排序 key (必须是 iscores 中的 key)
     * @param events - 回调表 { ok = function(total: number) }
     */
    GetRankTotal(key: string, events: ScoreEvents): void
  }
  interface CloudSceneInfo {
    /** 不可变归档版本 */
    version: string
    /** 压缩后的归档字节数 */
    totalBytes: number
    /** 云分块数量 */
    chunkCount: number
  }
  interface CloudSceneSaveOptions {
    /** 同场景一起采集的附加数据，cmsgpack 上限 1 MiB */
    data?: unknown
    /** 默认 true，按归档内部块使用 LZ4 */
    compress?: boolean
    /** 内部块大小，4096 至 262144 字节 */
    blockSize?: number
  }
  interface CloudSceneSaveEvents {
    /** 仅 head 已确认后调用 */
    ok?: (this: void, info: CloudSceneInfo) => void
    /** Failed 或 PublishUnknown；后者可能已发布 */
    error?: (this: void, code: string, reason: string) => void
  }
  interface CloudSceneLoadEvents {
    /** 校验成功后的新场景；业务负责替换和释放旧场景 */
    ok?: (this: void, scene: Scene, data: unknown, info: CloudSceneInfo) => void
    error?: (this: void, code: string, reason: string) => void
  }
  const clientCloud: ClientCloud
  /** &#64;deprecated 为兼容老项目保留，推荐使用 clientCloud */
  const clientScore: ClientCloud
}
