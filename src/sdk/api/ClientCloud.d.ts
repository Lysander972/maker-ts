/** @noSelf */
declare module 'maker/internal' {
  interface ClientCloudRankItem {
    userId: number
    player: number
    iscore: Record<string, number>
    score: Record<string, unknown>
    sscore: Record<string, string>
  }
  interface ClientCloudBatchGet {
    Key(key: string): ClientCloudBatchGet
    Fetch(events: ScoreEvents): void
  }
  interface ClientCloudBatchSet {
    Set(key: string, value: unknown): ClientCloudBatchSet
    SetInt(key: string, value: number): ClientCloudBatchSet
    Add(key: string, delta: number): ClientCloudBatchSet
    Delete(key: string): ClientCloudBatchSet
    Save(description: string, events?: ScoreEvents): void
  }
  interface ClientCloud {
    userId: number
    mapName: string
    SaveScene(
      slot: string,
      scene: Scene,
      options?: CloudSceneSaveOptions,
      events?: CloudSceneSaveEvents,
    ): LuaMultiReturn<[string | undefined, string | undefined]>
    LoadScene(
      slot: string,
      options?: Record<string | number, unknown>,
      events?: CloudSceneLoadEvents,
    ): LuaMultiReturn<[string | undefined, string | undefined]>
    Get(key: string, events: ScoreEvents): void
    Set(key: string, value: unknown, events?: ScoreEvents): void
    SetInt(key: string, value: number, events?: ScoreEvents): void
    Add(key: string, delta: number, events?: ScoreEvents): void
    BatchGet(): ClientCloudBatchGet
    BatchSet(): ClientCloudBatchSet
    GetRankList(
      key: string,
      start: number,
      count: number,
      events: ScoreEvents,
      ...args: string[]
    ): void
    GetRankList(
      key: string,
      start: number,
      count: number,
      orderAsc: boolean,
      events: ScoreEvents,
      ...args: string[]
    ): void
    GetUserRank(userId: number, key: string, events: ScoreEvents): void
    GetRankTotal(key: string, events: ScoreEvents): void
  }
  interface CloudSceneInfo {
    version: string
    totalBytes: number
    chunkCount: number
  }
  interface CloudSceneSaveOptions {
    data?: unknown
    compress?: boolean
    blockSize?: number
  }
  interface CloudSceneSaveEvents {
    ok?: (this: void, info: CloudSceneInfo) => void
    error?: (this: void, code: string, reason: string) => void
  }
  interface CloudSceneLoadEvents {
    ok?: (this: void, scene: Scene, data: unknown, info: CloudSceneInfo) => void
    error?: (this: void, code: string, reason: string) => void
  }
  const clientCloud: ClientCloud
  const clientScore: ClientCloud
}
