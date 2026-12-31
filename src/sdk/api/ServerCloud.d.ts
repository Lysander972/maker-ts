/** @noSelf */
declare module 'maker/internal' {
  interface ServerCloudBatchGet {
    Player(userId: number): ServerCloudBatchGet
    Key(key: string): ServerCloudBatchGet
    Fetch(events: ScoreEvents): void
  }
  interface ServerCloudBatchGetResult {
    userId: number
    score: Record<string, unknown>
    iscore: Record<string, number>
    sscore: Record<string, string>
  }
  interface ServerCloudRankItem {
    userId: number
    player: number
    score: Record<string, unknown>
    iscore: Record<string, number>
    sscore: Record<string, string>
  }
  interface ServerCloudBatchSet {
    Set(key: string, value: unknown): ServerCloudBatchSet
    SetInt(key: string, value: number): ServerCloudBatchSet
    Add(key: string, delta: number): ServerCloudBatchSet
    Delete(key: string): ServerCloudBatchSet
    Save(description: string, events?: ScoreEvents): void
  }
  interface ServerCloudCommit {
    Commit(events?: ScoreEvents): void
    ScoreSet(userId: number, key: string, value: unknown): ServerCloudCommit
    ScoreSetInt(userId: number, key: string, value: number): ServerCloudCommit
    ScoreAddInt(userId: number, key: string, delta: number): ServerCloudCommit
    ScoreSetStr(userId: number, key: string, value: string): ServerCloudCommit
    ScoreDelete(userId: number, key: string): ServerCloudCommit
    ScoreDeleteInt(userId: number, key: string): ServerCloudCommit
    ScoreDeleteStr(userId: number, key: string): ServerCloudCommit
    MoneyAdd(userId: number, key: string, amount: number): ServerCloudCommit
    MoneyCost(userId: number, key: string, amount: number): ServerCloudCommit
    ListAdd(
      userId: number,
      key: string,
      value: unknown,
    ): LuaMultiReturn<[ServerCloudCommit, number]>
    ListModify(listId: number, value: unknown): ServerCloudCommit
    ListModifyKey(listId: number, key: string): ServerCloudCommit
    ListDelete(listId: number): ServerCloudCommit
    QuotaAdd(
      userId: number,
      key: string,
      value: number,
      limit: number,
      refreshType?: string,
      refreshCount?: number,
    ): ServerCloudCommit
    QuotaReset(userId: number, key: string): ServerCloudCommit
    NameNew(key: string, name: string, value: unknown): ServerCloudCommit
    NameDelete(key: string, name: string): ServerCloudCommit
  }
  interface ServerCloudMoney {
    Get(userId: number, events: ScoreEvents): void
    Add(userId: number, key: string, amount: number, events?: ScoreEvents): void
    Cost(userId: number, key: string, amount: number, events?: ScoreEvents): void
  }
  interface ServerCloudList {
    Get(userId: number, key: string, events: ScoreEvents): void
    GetById(listId: number, events: ScoreEvents): void
    Add(userId: number, key: string, value: unknown, events?: ScoreEvents): number
    Modify(listId: number, value: unknown, events?: ScoreEvents): void
    ModifyKey(listId: number, key: string, events?: ScoreEvents): void
    Delete(listId: number, events?: ScoreEvents): void
  }
  interface ServerCloudItem {
    Get(userId: number, key: string | undefined, events: ScoreEvents): void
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
    Use(userId: number, itemId: number, count?: number, events?: ScoreEvents): void
  }
  interface ServerCloudMessageItem {
    message_id: number
    key: string
    value: unknown
    time?: string
  }
  interface ServerCloudMessage {
    Send(
      userId: number,
      key: string,
      targetUserId: number,
      value: unknown,
      events?: ScoreEvents,
    ): void
    Get(userId: number, key: string, read: boolean | false, events: ScoreEvents): void
    MarkRead(messageId: number, events?: ScoreEvents): void
    Delete(messageId: number, events?: ScoreEvents): void
  }
  interface ServerCloudQuota {
    Get(userId: number, key: string, events: ScoreEvents): void
    Add(
      userId: number,
      key: string,
      value: number,
      limit: number,
      refreshType?: string,
      refreshCount?: number,
      events?: ScoreEvents,
    ): void
    Reset(userId: number, key: string, events?: ScoreEvents): void
  }
  interface ServerCloud {
    mapName: string
    money: ServerCloudMoney
    list: ServerCloudList
    item: ServerCloudItem
    message: ServerCloudMessage
    quota: ServerCloudQuota
    SaveScene(
      target: CloudSceneTarget,
      slot: string,
      scene: Scene,
      options?: CloudSceneSaveOptions,
      events?: CloudSceneSaveEvents,
    ): LuaMultiReturn<[string | undefined, string | undefined]>
    LoadScene(
      target: CloudSceneTarget,
      slot: string,
      options?: Record<string | number, unknown>,
      events?: CloudSceneLoadEvents,
    ): LuaMultiReturn<[string | undefined, string | undefined]>
    Get(userId: number, key: string, events: ScoreEvents): void
    Set(userId: number, key: string, value: unknown, events?: ScoreEvents): void
    SetInt(userId: number, key: string, value: number, events?: ScoreEvents): void
    Add(userId: number, key: string, delta: number, events?: ScoreEvents): void
    Delete(userId: number, key: string, events?: ScoreEvents): void
    BatchGet(userId?: number): ServerCloudBatchGet
    BatchSet(userId: number): ServerCloudBatchSet
    BatchCommit(description: string): ServerCloudCommit
    GetRankList(key: string, start: number, count: number, events: ScoreEvents): void
    GetRankList(
      key: string,
      start: number,
      count: number,
      orderAsc: boolean,
      events: ScoreEvents,
    ): void
    GetUserRank(userId: number, key: string, events: ScoreEvents): void
    GetRankTotal(key: string, events: ScoreEvents): void
    IsOldPlayer(userId: number, events: ScoreEvents): void
    NameSearch(key: string, nameSubstr: string, events?: ScoreEvents): void
    NameExist(key: string, name: string, events?: ScoreEvents): void
  }
  interface CloudSceneTarget {
    kind: 'player' | 'world'
    playerId?: number
    ownerId?: number
    worldId?: number
  }
  const serverCloud: ServerCloud
}
