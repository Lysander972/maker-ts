/** @noSelf */
declare module 'maker/internal' {
  /** 批量读取构建器 */
  interface ServerCloudBatchGet {
    /**
     * 添加查询玩家（多玩家模式）
     * 调用 :Player() 后进入多玩家模式，Fetch 回调变为数组格式
     * 用法: serverCloud:BatchGet():Player(uid1):Player(uid2):Key("k"):Fetch(events)
     * @param userId - 用户 ID
     */
    Player(userId: number): ServerCloudBatchGet
    /**
     * 添加要查询的 key
     * @param key - 云变量 key
     */
    Key(key: string): ServerCloudBatchGet
    /**
     * 执行批量读取
     * 单人模式 (BatchGet(uid)):  ok = function(scores, iscores, sscores)
     * 多人模式 (BatchGet():Player()):  ok = function(results)
     *   results[i] = { userId = number, score = {}, iscore = {}, sscore = {} }
     * @param events - 回调表
     */
    Fetch(events: ScoreEvents): void
  }
  /** 多玩家查询返回项 */
  interface ServerCloudBatchGetResult {
    /** 用户 ID */
    userId: number
    /** 任意类型云变量 */
    score: Record<string, unknown>
    /** 整数类型云变量 */
    iscore: Record<string, number>
    /** 已废弃，总是空表 */
    sscore: Record<string, string>
  }
  /** 排行榜条目 */
  interface ServerCloudRankItem {
    /** 用户 ID（推荐使用） */
    userId: number
    /** 用户 ID（已废弃，请用 userId） */
    player: number
    /** 任意类型云变量 */
    score: Record<string, unknown>
    /** 整数类型云变量 */
    iscore: Record<string, number>
    /** 已废弃，总是空表 */
    sscore: Record<string, string>
  }
  /** 批量写入构建器 */
  interface ServerCloudBatchSet {
    /**
     * 设置任意类型值
     * @param key - 云变量 key
     * @param value - 任意类型值
     */
    Set(key: string, value: unknown): ServerCloudBatchSet
    /**
     * 设置整数值
     * @param key - 云变量 key
     * @param value - 整数值
     */
    SetInt(key: string, value: number): ServerCloudBatchSet
    /**
     * 整数增量操作
     * @param key - 云变量 key
     * @param delta - 增量
     */
    Add(key: string, delta: number): ServerCloudBatchSet
    /**
     * 删除 key
     * @param key - 云变量 key
     */
    Delete(key: string): ServerCloudBatchSet
    /**
     * 提交批量写入
     * @param description - 操作描述
     * @param events - 回调表
     */
    Save(description: string, events?: ScoreEvents): void
  }
  /** 事务提交对象 */
  interface ServerCloudCommit {
    /**
     * 提交所有操作
     * @param events - 回调表
     */
    Commit(events?: ScoreEvents): void
    /**
     * 设置任意类型云变量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param value - 值
     */
    ScoreSet(userId: number, key: string, value: unknown): ServerCloudCommit
    /**
     * 设置整数云变量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param value - 整数值
     */
    ScoreSetInt(userId: number, key: string, value: number): ServerCloudCommit
    /**
     * 整数增量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param delta - 增量
     */
    ScoreAddInt(userId: number, key: string, delta: number): ServerCloudCommit
    /**
     * 设置字符串云变量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param value - 字符串值
     */
    ScoreSetStr(userId: number, key: string, value: string): ServerCloudCommit
    /**
     * 删除任意类型云变量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     */
    ScoreDelete(userId: number, key: string): ServerCloudCommit
    /**
     * 删除整数云变量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     */
    ScoreDeleteInt(userId: number, key: string): ServerCloudCommit
    /**
     * 删除字符串云变量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     */
    ScoreDeleteStr(userId: number, key: string): ServerCloudCommit
    /**
     * 增加货币
     * @param userId - 用户 ID
     * @param key - 货币 key
     * @param amount - 金额
     */
    MoneyAdd(userId: number, key: string, amount: number): ServerCloudCommit
    /**
     * 扣除货币
     * @param userId - 用户 ID
     * @param key - 货币 key
     * @param amount - 金额（必须 > 0）
     */
    MoneyCost(userId: number, key: string, amount: number): ServerCloudCommit
    /**
     * 添加列表项
     * @param userId - 用户 ID
     * @param key - 列表 key
     * @param value - 值
     * @returns listId
     */
    ListAdd(
      userId: number,
      key: string,
      value: unknown,
    ): LuaMultiReturn<[ServerCloudCommit, number]>
    /**
     * 修改列表项
     * @param listId - 列表项 ID
     * @param value - 新值
     */
    ListModify(listId: number, value: unknown): ServerCloudCommit
    /**
     * 修改列表项 key
     * @param listId - 列表项 ID
     * @param key - 新 key
     */
    ListModifyKey(listId: number, key: string): ServerCloudCommit
    /**
     * 删除列表项
     * @param listId - 列表项 ID
     */
    ListDelete(listId: number): ServerCloudCommit
    /**
     * 添加配额计数器（有限次云变量）
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param value - 增加的值
     * @param limit - 上限
     * @param refreshType - 刷新类型 ("hour"/"day"/"week_monday"/etc.)
     * @param refreshCount - 刷新周期
     */
    QuotaAdd(
      userId: number,
      key: string,
      value: number,
      limit: number,
      refreshType?: string,
      refreshCount?: number,
    ): ServerCloudCommit
    /**
     * 重置配额计数器
     * @param userId - 用户 ID
     * @param key - 云变量 key
     */
    QuotaReset(userId: number, key: string): ServerCloudCommit
    /**
     * 创建命名积分（已废弃）
     * @param key - key
     * @param name - 名字
     * @param value - 值
     */
    NameNew(key: string, name: string, value: unknown): ServerCloudCommit
    /**
     * 删除命名积分（已废弃）
     * @param key - key
     * @param name - 名字
     */
    NameDelete(key: string, name: string): ServerCloudCommit
  }
  /** 货币子对象 */
  interface ServerCloudMoney {
    /**
     * 查询货币余额
     * 回调签名: ok = function(moneys) 其中 moneys = {key = amount, ...}
     * @param userId - 用户 ID
     * @param events - 回调表
     */
    Get(userId: number, events: ScoreEvents): void
    /**
     * 增加货币
     * @param userId - 用户 ID
     * @param key - 货币 key
     * @param amount - 金额
     * @param events - 回调表
     */
    Add(userId: number, key: string, amount: number, events?: ScoreEvents): void
    /**
     * 扣除货币
     * @param userId - 用户 ID
     * @param key - 货币 key
     * @param amount - 金额（必须 > 0）
     * @param events - 回调表
     */
    Cost(userId: number, key: string, amount: number, events?: ScoreEvents): void
  }
  /** 列表子对象 */
  interface ServerCloudList {
    /**
     * 查询列表
     * 回调签名: ok = function(list) 其中 list = {{user_id, key, value, list_id, time}, ...}
     * @param userId - 用户 ID
     * @param key - 列表 key
     * @param events - 回调表
     */
    Get(userId: number, key: string, events: ScoreEvents): void
    /**
     * 通过 list_id 查询列表项
     * @param listId - 列表项 ID
     * @param events - 回调表
     */
    GetById(listId: number, events: ScoreEvents): void
    /**
     * 添加列表项
     * @param userId - 用户 ID
     * @param key - 列表 key
     * @param value - 值
     * @param events - 回调表
     * @returns listId 列表项 ID
     */
    Add(userId: number, key: string, value: unknown, events?: ScoreEvents): number
    /**
     * 修改列表项
     * @param listId - 列表项 ID
     * @param value - 新值
     * @param events - 回调表
     */
    Modify(listId: number, value: unknown, events?: ScoreEvents): void
    /**
     * 修改列表项 key
     * @param listId - 列表项 ID
     * @param key - 新 key
     * @param events - 回调表
     */
    ModifyKey(listId: number, key: string, events?: ScoreEvents): void
    /**
     * 删除列表项
     * @param listId - 列表项 ID
     * @param events - 回调表
     */
    Delete(listId: number, events?: ScoreEvents): void
  }
  /** 道具子对象 */
  interface ServerCloudItem {
    /**
     * 查询道具
     * @param userId - 用户 ID
     * @param key - 道具 key 过滤
     * @param events - 回调表
     */
    Get(userId: number, key: string | undefined, events: ScoreEvents): void
    /**
     * 添加道具
     * @param userId - 用户 ID
     * @param key - 道具 key
     * @param name - 道具名称
     * @param count - 数量
     * @param value - 道具数据
     * @param expireType - 过期类型
     * @param expireTime - 过期时间
     * @param events - 回调表
     * @returns itemId 道具 ID
     */
    Add(
      userId: number,
      key: string,
      name: string,
      count: number,
      value: unknown,
      expireType?: number,
      expireTime?: string,
      events?: ScoreEvents,
    ): number
    /**
     * 使用道具
     * @param userId - 用户 ID
     * @param itemId - 道具 ID
     * @param count - 使用数量（默认 1）
     * @param events - 回调表
     */
    Use(userId: number, itemId: number, count?: number, events?: ScoreEvents): void
  }
  /** 消息查询返回的单条消息 */
  interface ServerCloudMessageItem {
    /** 消息 ID */
    message_id: number
    /** 消息类型 key */
    key: string
    /** 消息内容 */
    value: unknown
    /** 消息发送时间（由积分服返回） */
    time?: string
  }
  /** 消息子对象 */
  interface ServerCloudMessage {
    /**
     * 发送消息
     * @param userId - 发送者 ID
     * @param key - 消息类型 key
     * @param targetUserId - 接收者 ID
     * @param value - 消息内容
     * @param events - 回调表 { ok = function(errorCode, errorDesc) }
     */
    Send(
      userId: number,
      key: string,
      targetUserId: number,
      value: unknown,
      events?: ScoreEvents,
    ): void
    /**
     * 查询消息
     * @param userId - 用户 ID
     * @param key - 消息类型 key
     * @param read - 是否只查已读
     * @param events - 回调表 { ok = function(messages: ServerCloudMessageItem[]) }
     */
    Get(userId: number, key: string, read: boolean | false, events: ScoreEvents): void
    /**
     * 标记消息已读
     * @param messageId - 消息 ID
     * @param events - 回调表
     */
    MarkRead(messageId: number, events?: ScoreEvents): void
    /**
     * 删除消息
     * @param messageId - 消息 ID
     * @param events - 回调表
     */
    Delete(messageId: number, events?: ScoreEvents): void
  }
  /** 配额计数器子对象（有限次云变量） */
  interface ServerCloudQuota {
    /**
     * 查询配额计数器
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param events - 回调表 { ok = function(datas) }
     */
    Get(userId: number, key: string, events: ScoreEvents): void
    /**
     * 增加配额计数
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param value - 增加的值
     * @param limit - 上限
     * @param refreshType - 刷新类型 ("hour"/"day"/"week_monday"/etc.)
     * @param refreshCount - 刷新周期
     * @param events - 回调表
     */
    Add(
      userId: number,
      key: string,
      value: number,
      limit: number,
      refreshType?: string,
      refreshCount?: number,
      events?: ScoreEvents,
    ): void
    /**
     * 重置配额计数器
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param events - 回调表
     */
    Reset(userId: number, key: string, events?: ScoreEvents): void
  }
  /** 服务端云变量全局对象 */
  interface ServerCloud {
    /** 当前地图名称 */
    mapName: string
    /** 货币操作 */
    money: ServerCloudMoney
    /** 列表操作 */
    list: ServerCloudList
    /** 道具操作 */
    item: ServerCloudItem
    /** 消息操作 */
    message: ServerCloudMessage
    /** 配额计数器操作 */
    quota: ServerCloudQuota
    /**
     * 服务端场景归档，与普通云变量共用房间预算。需设置 URHOX_SCENE_ARCHIVE_ROOT 为可写绝对磁盘目录。
     * 在主线程帧末采集到磁盘，全部 chunk 确认后独立提交 head。
     * @param slot - 1-32 个 ASCII 字母、数字或短横线
     * @returns taskId、error 参数/通道/暂存配置无效时同步返回
     */
    SaveScene(
      target: CloudSceneTarget,
      slot: string,
      scene: Scene,
      options?: CloudSceneSaveOptions,
      events?: CloudSceneSaveEvents,
    ): LuaMultiReturn<[string | undefined, string | undefined]>
    /**
     * 从磁盘归档构建新场景；业务负责替换旧场景及清理引用。
     * @param options - 当前版本保留参数
     * @returns taskId、error
     */
    LoadScene(
      target: CloudSceneTarget,
      slot: string,
      options?: Record<string | number, unknown>,
      events?: CloudSceneLoadEvents,
    ): LuaMultiReturn<[string | undefined, string | undefined]>
    /**
     * 单个读取
     * 回调签名: ok = function(scores, iscores, sscores)
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param events - 回调表
     */
    Get(userId: number, key: string, events: ScoreEvents): void
    /**
     * 单个写入任意类型值
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param value - 任意类型值
     * @param events - 回调表
     */
    Set(userId: number, key: string, value: unknown, events?: ScoreEvents): void
    /**
     * 单个写入整数值
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param value - 整数值
     * @param events - 回调表
     */
    SetInt(userId: number, key: string, value: number, events?: ScoreEvents): void
    /**
     * 单个整数增量
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param delta - 增量
     * @param events - 回调表
     */
    Add(userId: number, key: string, delta: number, events?: ScoreEvents): void
    /**
     * 单个删除
     * @param userId - 用户 ID
     * @param key - 云变量 key
     * @param events - 回调表
     */
    Delete(userId: number, key: string, events?: ScoreEvents): void
    /**
     * 批量读取（链式调用）
     * 单人: serverCloud:BatchGet(uid):Key("k1"):Key("k2"):Fetch(events)
     *   ok(scores, iscores, sscores)
     * 多人: serverCloud:BatchGet():Player(uid1):Player(uid2):Key("k1"):Fetch(events)
     *   ok(results)  -- results[i] = {userId, score, iscore, sscore}
     * @param userId - 用户 ID（传入则为单人模式，不传则需调用 :Player()）
     */
    BatchGet(userId?: number): ServerCloudBatchGet
    /**
     * 批量写入（链式调用）
     * 用法: serverCloud:BatchSet(uid):Set("k",v):SetInt("k",n):Save("desc", events)
     * @param userId - 用户 ID
     */
    BatchSet(userId: number): ServerCloudBatchSet
    /**
     * 创建事务提交对象（可混合多用户、多类型操作）
     * 用法: serverCloud:BatchCommit("desc"):ScoreSet(uid,"k",v):MoneyAdd(uid,"gold",100):Commit(events)
     * @param description - 操作描述
     */
    BatchCommit(description: string): ServerCloudCommit
    /**
     * 获取排行榜
     * 回调签名: ok = function(rankList) 其中 rankList = ServerCloudRankItem[]
     * @param key - 排序 key
     * @param start - 起始位置（1 开始）
     * @param count - 获取数量
     * @param events - 回调表
     * @luaParameterTypes string,integer,integer,ScoreEvents
     */
    GetRankList(key: string, start: number, count: number, events: ScoreEvents): void
    /**
     * 获取排行榜
     * 回调签名: ok = function(rankList) 其中 rankList = ServerCloudRankItem[]
     * @param key - 排序 key
     * @param start - 起始位置（1 开始）
     * @param count - 获取数量
     * @param orderAsc - true 为升序排列，默认降序
     * @param events - 回调表
     */
    GetRankList(
      key: string,
      start: number,
      count: number,
      orderAsc: boolean,
      events: ScoreEvents,
    ): void
    /**
     * 获取用户排名
     * @param userId - 用户 ID
     * @param key - 排序 key
     * @param events - 回调表 { ok = function(rank, score) }
     */
    GetUserRank(userId: number, key: string, events: ScoreEvents): void
    /**
     * 获取排行榜总人数
     * @param key - 排序 key
     * @param events - 回调表 { ok = function(total) }
     */
    GetRankTotal(key: string, events: ScoreEvents): void
    /**
     * 查询是否为老玩家
     * @param userId - 用户 ID
     * @param events - 回调表 { ok = function(isOld: boolean) }
     */
    IsOldPlayer(userId: number, events: ScoreEvents): void
    /**
     * 搜索命名积分（已废弃）
     * @param key - key
     * @param nameSubstr - 名字子串
     * @param events - 回调表
     */
    NameSearch(key: string, nameSubstr: string, events?: ScoreEvents): void
    /**
     * 检查名字是否存在（已废弃）
     * @param key - key
     * @param name - 名字
     * @param events - 回调表
     */
    NameExist(key: string, name: string, events?: ScoreEvents): void
  }
  interface CloudSceneTarget {
    kind: 'player' | 'world'
    /** kind=player 时指定玩家 */
    playerId?: number
    /** kind=world 时必须使用世界元数据中的真实所有者 */
    ownerId?: number
    /** kind=world 时指定世界 */
    worldId?: number
  }
  const serverCloud: ServerCloud
}
