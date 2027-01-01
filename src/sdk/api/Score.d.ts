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
    commit(description: string, events?: ScoreEvents): undefined
    client_score_set(key: string, value: ScoreValue): undefined
    client_score_seti(key: string, value: number): undefined
    client_score_addi(key: string, delta: number): undefined
    client_score_delete(key: string): undefined
    client_score_deletei(key: string): undefined
    score_set(player_id: number, key: string, value: ScoreValue): undefined
    score_seti(player_id: number, key: string, value: number): undefined
    score_addi(player_id: number, key: string, delta: number, target_map?: string): undefined
    score_sets(player_id: number, key: string, value: string): undefined
    score_delete(player_id: number, key: string): undefined
    score_deletei(player_id: number, key: string): undefined
    score_deletes(player_id: number, key: string): undefined
    money_add(player_id: number, key: string, amount: number): undefined
    money_cost(player_id: number, key: string, amount: number): undefined
    platform_money_cost(player_id: number, order: unknown): undefined
    list_add(player_id: number, key: string, value: unknown): number
    list_modify(_0: unknown, _1: unknown, list_id: number, value: unknown): undefined
    list_delete(_0: unknown, _1: unknown, list_id: number): undefined
    list_modify_key(list_id: number, key: string): undefined
    item_add(
      player_id: number,
      key: string,
      item_name: string,
      count: number,
      value: unknown,
      expire_type: number,
      expire_time?: number | string,
    ): undefined
    item_use(player_id: number, item_id: number, count: number): undefined
    name_new(key: string, name: string, value: unknown): undefined
    name_delete(key: string, name: string): undefined
    withlimit_add(
      player_id: number,
      key: string,
      value: number,
      limit: number,
      refresh_type?: string,
      refresh_count?: number,
    ): undefined
    withlimit_reset(player_id: number, key: string): undefined
    world_data_set(player_id: number, key: string, world_id: number, value: unknown): undefined
    world_data_delete(player_id: number, key: string, world_id: number): undefined
    world_list_add(player_id: number, key: string, world_id: number, value: unknown): undefined
    world_list_modify(list_id: number, value: unknown): undefined
    world_list_delete(list_id: number): undefined
  }
  interface score {}
  const score: score & {
    readonly_map: string
    readwrite_map: string
    /** @noSelf */
    client_score_init(player_id: number | undefined, key1: string, ...args: unknown[]): undefined
    /** @noSelf */
    client_score_init(
      player_id: number | undefined,
      events?: ScoreEvents,
      ...args: string[]
    ): undefined
    /** @noSelf */
    client_get_rank_list(
      key: string,
      start: number,
      count: number,
      type: string | undefined,
      events: ScoreEvents,
      ...args: string[]
    ): undefined
    /** @noSelf */
    client_get_user_rank(
      player_id: number,
      key: string,
      type?: string,
      events?: ScoreEvents,
    ): undefined
    /** @noSelf */
    client_get_rank_total(key: string, type: string | undefined, events: ScoreEvents): undefined
    /** @noSelf */
    get_commit(): ScoreCommit
    /** @noSelf */
    score_init(
      map_name: string | undefined,
      player_id: number | ReadonlyArray<number> | undefined,
      events?: ScoreEvents,
      ...args: string[]
    ): undefined
    /** @noSelf */
    money_init(
      map_name: string | undefined,
      player_id: number | ReadonlyArray<number> | undefined,
      events?: ScoreEvents,
      ...args: (string | Record<string | number, unknown>)[]
    ): undefined
    /** @noSelf */
    message_query(
      player_id: number | undefined,
      key: string,
      read: boolean | undefined,
      events: ScoreEvents,
    ): undefined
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
    ): undefined
    /** @noSelf */
    message_delete(_0: unknown, message_id: number, events?: ScoreEvents): undefined
    /** @noSelf */
    subscribe_channel(player_id: number, channel_name: string, events: ScoreEvents): boolean
    /** @noSelf */
    subscribe_message(channel_name: string, events: ScoreEvents): boolean
    /** @noSelf */
    unsubscribe_message(channel_name: string): boolean
    /** @noSelf */
    publish_message(channel_name: string, value: unknown): undefined
    /** @noSelf */
    unsubscribe_channel(player_id: number, channel_name: string): undefined
    /** @noSelf */
    list_query(
      map_name: string | undefined,
      player_id: number | undefined,
      key: string,
      limit: number | undefined,
      events: ScoreEvents,
      timetype?: string,
    ): undefined
    /** @noSelf */
    list_query_by_listid(
      map_name: string | undefined,
      list_id: number,
      events: ScoreEvents,
      timetype?: string,
    ): undefined
    /** @noSelf */
    query_item(player_id: number, events: ScoreEvents, key?: string): undefined
    /** @noSelf */
    name_search(
      map_name: string | undefined,
      key: string,
      name_substr: string,
      events?: ScoreEvents,
    ): undefined
    /** @noSelf */
    name_exist(
      map_name: string | undefined,
      key: string,
      name: string,
      events?: ScoreEvents,
    ): undefined
    /** @noSelf */
    get_user_status(player_id: number): unknown
    /** @noSelf */
    async_get_user_status(
      player_or_players: number | ReadonlyArray<number>,
      events: ScoreEvents,
    ): undefined
    /** @noSelf */
    async_set_user_status(player_id: number, status: unknown): undefined
    /** @noSelf */
    world_data_init(
      map_name: string | undefined,
      world_id: number,
      player_id: number | undefined,
      events?: ScoreEvents,
      ...args: string[]
    ): undefined
    /** @noSelf */
    world_list_query(
      map_name: string | undefined,
      world_id: number,
      player_id: number | undefined,
      key: string,
      limit: number | undefined,
      events: ScoreEvents,
      timetype?: string,
    ): undefined
    /** @noSelf */
    world_list_query_by_listid(
      map_name: string | undefined,
      list_id: number,
      events: ScoreEvents,
      timetype?: string,
    ): undefined
    /** @noSelf */
    withlimit_query(
      map_name: string | undefined,
      player_id: number | undefined,
      key: string,
      events: ScoreEvents,
    ): undefined
    /** @noSelf */
    async_hset(key: string, field: string, value: unknown): undefined
    /** @noSelf */
    async_hdel(key: string, field: string): undefined
    /** @noSelf */
    channel_push(channel: string, value: unknown): undefined
    /** @noSelf */
    stat_upload(player_id: number, key: string, value: unknown, events?: ScoreEvents): undefined
    /** @noSelf */
    rollback_score(
      map_name: string,
      player_id: number | undefined,
      req_id: string,
      events?: ScoreEvents,
    ): undefined
    /** @noSelf */
    is_old_player(player_id: number, events: ScoreEvents): undefined
    /** @noSelf */
    test_cloud_value(value: unknown, events: ScoreEvents): undefined
  }
}
