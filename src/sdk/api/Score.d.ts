/** @noSelf */
declare module 'maker/internal' {
  type ScoreValue = number | string | Record<string | number, unknown>
  interface ScoreEvents {
    ok?: (this: void, ...args: unknown[]) => void
    error?: (this: void, code: number, reason: string) => void
    timeout?: (this: void) => void
  }
  interface ScoreData {
    [key: string]: ScoreValue | ((...args: never[]) => unknown)
  }
  interface RankItem {
    player: number
    score: ScoreData
    iscore: ScoreData
    sscore: ScoreData
  }
  interface MessageItem {
    message_id: number
    src_user_id: number
    target_user_id: number
    key: string
    read: boolean
    value: unknown
    time: number
  }
  interface ListItem {
    user_id: number
    key: string
    value: unknown
    list_id: number
    time: number
  }
  interface Item {
    user_id: number
    key: string
    item_name: string
    expire_type: number
    expire_time: number | string
    count: number
    value: unknown
    item_id: number
  }
  interface MoneyDetail {
    key: string
    value: number
    user_id: number
  }
  interface ScoreCommit {
    commit(description: string, events?: ScoreEvents): LuaMultiReturn<[undefined]>
    client_score_set(key: string, value: ScoreValue): LuaMultiReturn<[undefined]>
    client_score_seti(key: string, value: number): LuaMultiReturn<[undefined]>
    client_score_addi(key: string, delta: number): LuaMultiReturn<[undefined]>
    client_score_delete(key: string): LuaMultiReturn<[undefined]>
    client_score_deletei(key: string): LuaMultiReturn<[undefined]>
    score_set(player_id: number, key: string, value: ScoreValue): LuaMultiReturn<[undefined]>
    score_seti(player_id: number, key: string, value: number): LuaMultiReturn<[undefined]>
    score_addi(
      player_id: number,
      key: string,
      delta: number,
      target_map?: string,
    ): LuaMultiReturn<[undefined]>
    score_sets(player_id: number, key: string, value: string): LuaMultiReturn<[undefined]>
    score_delete(player_id: number, key: string): LuaMultiReturn<[undefined]>
    score_deletei(player_id: number, key: string): LuaMultiReturn<[undefined]>
    score_deletes(player_id: number, key: string): LuaMultiReturn<[undefined]>
    money_add(player_id: number, key: string, amount: number): LuaMultiReturn<[undefined]>
    money_cost(player_id: number, key: string, amount: number): LuaMultiReturn<[undefined]>
    platform_money_cost(player_id: number, order: unknown): LuaMultiReturn<[undefined]>
    list_add(player_id: number, key: string, value: unknown): number
    list_modify(
      _0: unknown,
      _1: unknown,
      list_id: number,
      value: unknown,
    ): LuaMultiReturn<[undefined]>
    list_delete(_0: unknown, _1: unknown, list_id: number): LuaMultiReturn<[undefined]>
    list_modify_key(list_id: number, key: string): LuaMultiReturn<[undefined]>
    item_add(
      player_id: number,
      key: string,
      item_name: string,
      count: number,
      value: unknown,
      expire_type: number,
      expire_time?: number | string,
    ): LuaMultiReturn<[undefined]>
    item_use(player_id: number, item_id: number, count: number): LuaMultiReturn<[undefined]>
    name_new(key: string, name: string, value: unknown): LuaMultiReturn<[undefined]>
    name_delete(key: string, name: string): LuaMultiReturn<[undefined]>
    withlimit_add(
      player_id: number,
      key: string,
      value: number,
      limit: number,
      refresh_type?: string,
      refresh_count?: number,
    ): LuaMultiReturn<[undefined]>
    withlimit_reset(player_id: number, key: string): LuaMultiReturn<[undefined]>
    world_data_set(
      player_id: number,
      key: string,
      world_id: number,
      value: unknown,
    ): LuaMultiReturn<[undefined]>
    world_data_delete(player_id: number, key: string, world_id: number): LuaMultiReturn<[undefined]>
    world_list_add(
      player_id: number,
      key: string,
      world_id: number,
      value: unknown,
    ): LuaMultiReturn<[undefined]>
    world_list_modify(list_id: number, value: unknown): LuaMultiReturn<[undefined]>
    world_list_delete(list_id: number): LuaMultiReturn<[undefined]>
  }
  interface score {}
  const score: score & {
    readonly_map: string
    readwrite_map: string
    /** @noSelf */
    client_score_init(
      player_id: number | undefined,
      key1: string,
      ...args: unknown[]
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    client_score_init(
      player_id: number | undefined,
      events?: ScoreEvents,
      ...args: string[]
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    client_get_rank_list(
      key: string,
      start: number,
      count: number,
      type: string | undefined,
      events: ScoreEvents,
      ...args: string[]
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    client_get_user_rank(
      player_id: number,
      key: string,
      type?: string,
      events?: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    client_get_rank_total(
      key: string,
      type: string | undefined,
      events: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    get_commit(): ScoreCommit
    /** @noSelf */
    score_init(
      map_name: string | undefined,
      player_id: number | ReadonlyArray<number> | undefined,
      events?: ScoreEvents,
      ...args: string[]
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    money_init(
      map_name: string | undefined,
      player_id: number | ReadonlyArray<number> | undefined,
      events?: ScoreEvents,
      ...args: (string | Record<string | number, unknown>)[]
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    message_query(
      player_id: number | undefined,
      key: string,
      read: boolean | undefined,
      events: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    message_send(
      player_id: number,
      key: string,
      target_user_id: number,
      value: unknown,
      events?: ScoreEvents,
    ): number
    /** @noSelf */
    message_modify_read(
      _0: unknown,
      message_id: number,
      read: boolean,
      events?: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    message_delete(
      _0: unknown,
      message_id: number,
      events?: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    subscribe_channel(player_id: number, channel_name: string, events: ScoreEvents): boolean
    /** @noSelf */
    subscribe_message(channel_name: string, events: ScoreEvents): boolean
    /** @noSelf */
    unsubscribe_message(channel_name: string): boolean
    /** @noSelf */
    publish_message(channel_name: string, value: unknown): LuaMultiReturn<[undefined]>
    /** @noSelf */
    unsubscribe_channel(player_id: number, channel_name: string): LuaMultiReturn<[undefined]>
    /** @noSelf */
    list_query(
      map_name: string | undefined,
      player_id: number | undefined,
      key: string,
      limit: number | undefined,
      events: ScoreEvents,
      timetype?: string,
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    list_query_by_listid(
      map_name: string | undefined,
      list_id: number,
      events: ScoreEvents,
      timetype?: string,
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    query_item(player_id: number, events: ScoreEvents, key?: string): LuaMultiReturn<[undefined]>
    /** @noSelf */
    name_search(
      map_name: string | undefined,
      key: string,
      name_substr: string,
      events?: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    name_exist(
      map_name: string | undefined,
      key: string,
      name: string,
      events?: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    get_user_status(player_id: number): unknown
    /** @noSelf */
    async_get_user_status(
      player_or_players: number | ReadonlyArray<number>,
      events: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    async_set_user_status(player_id: number, status: unknown): LuaMultiReturn<[undefined]>
    /** @noSelf */
    world_data_init(
      map_name: string | undefined,
      world_id: number,
      player_id: number | undefined,
      events?: ScoreEvents,
      ...args: string[]
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    world_list_query(
      map_name: string | undefined,
      world_id: number,
      player_id: number | undefined,
      key: string,
      limit: number | undefined,
      events: ScoreEvents,
      timetype?: string,
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    world_list_query_by_listid(
      map_name: string | undefined,
      list_id: number,
      events: ScoreEvents,
      timetype?: string,
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    withlimit_query(
      map_name: string | undefined,
      player_id: number | undefined,
      key: string,
      events: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    async_hset(key: string, field: string, value: unknown): LuaMultiReturn<[undefined]>
    /** @noSelf */
    async_hdel(key: string, field: string): LuaMultiReturn<[undefined]>
    /** @noSelf */
    channel_push(channel: string, value: unknown): LuaMultiReturn<[undefined]>
    /** @noSelf */
    stat_upload(
      player_id: number,
      key: string,
      value: unknown,
      events?: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    rollback_score(
      map_name: string,
      player_id: number | undefined,
      req_id: string,
      events?: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /** @noSelf */
    is_old_player(player_id: number, events: ScoreEvents): LuaMultiReturn<[undefined]>
    /** @noSelf */
    test_cloud_value(value: unknown, events: ScoreEvents): LuaMultiReturn<[undefined]>
  }
}
