/** @noSelf */
declare module 'maker/internal' {
  type ScoreValue = number | string | Record<string | number, unknown>
  /** Callback table for async operations */
  interface ScoreEvents {
    /** Success callback */
    ok?: (this: void, ...args: unknown[]) => void
    /** Error callback */
    error?: (this: void, code: number, reason: string) => void
    /** Timeout callback */
    timeout?: (this: void) => void
  }
  /** Score data returned from queries */
  interface ScoreData {
    [key: string]: ScoreValue | ((...args: never[]) => unknown)
  }
  /** Rank list item */
  interface RankItem {
    /** Player user ID (注意是 number 不是 string) */
    player: number
    /** Any type score data (通过 Set 写入) */
    score: ScoreData
    /** Integer type score data (通过 SetInt/Add 写入) */
    iscore: ScoreData
    /** String type score data (已废弃，总是空表) */
    sscore: ScoreData
  }
  /** Message data */
  interface MessageItem {
    /** Message ID */
    message_id: number
    /** Sender user ID */
    src_user_id: number
    /** Receiver user ID */
    target_user_id: number
    /** Message type key */
    key: string
    /** Is read */
    read: boolean
    /** Message content */
    value: unknown
    /** Timestamp */
    time: number
  }
  /** List item data */
  interface ListItem {
    /** User ID */
    user_id: number
    /** List key */
    key: string
    /** Item value */
    value: unknown
    /** List ID */
    list_id: number
    /** Timestamp */
    time: number
  }
  /** Item data */
  interface Item {
    /** User ID */
    user_id: number
    /** Item key */
    key: string
    /** Item name */
    item_name: string
    /** Expire type: 0=permanent, 1=deadline, 2=duration */
    expire_type: number
    /** Expire time */
    expire_time: number | string
    /** Item count */
    count: number
    /** Extra data */
    value: unknown
    /** Item ID */
    item_id: number
  }
  /** Money detail */
  interface MoneyDetail {
    /** Currency key */
    key: string
    /** Currency amount */
    value: number
    /** User ID */
    user_id: number
  }
  /** Commit object for batch operations */
  interface ScoreCommit {
    /**
     * Commit all changes
     * @param description - Operation description
     * @param events - Callback table
     */
    commit(description: string, events?: ScoreEvents): LuaMultiReturn<[undefined]>
    /**
     * Set any type client score (client only, no player_id needed)
     * @param key - Score key
     * @param value - Score value
     */
    client_score_set(key: string, value: ScoreValue): LuaMultiReturn<[undefined]>
    /**
     * Set integer client score (client only, no player_id needed)
     * @param key - Score key
     * @param value - Score value
     */
    client_score_seti(key: string, value: number): LuaMultiReturn<[undefined]>
    /**
     * Add integer client score (client only, no player_id needed)
     * @param key - Score key
     * @param delta - Delta value
     */
    client_score_addi(key: string, delta: number): LuaMultiReturn<[undefined]>
    /**
     * Delete any type client score (client only, no player_id needed)
     * @param key - Score key
     */
    client_score_delete(key: string): LuaMultiReturn<[undefined]>
    /**
     * Delete integer client score (client only, no player_id needed)
     * @param key - Score key
     */
    client_score_deletei(key: string): LuaMultiReturn<[undefined]>
    /**
     * Set any type server score (server only)
     * @param player_id - Player ID
     * @param key - Score key
     * @param value - Score value
     */
    score_set(player_id: number, key: string, value: ScoreValue): LuaMultiReturn<[undefined]>
    /**
     * Set integer server score (server only)
     * @param player_id - Player ID
     * @param key - Score key
     * @param value - Score value
     */
    score_seti(player_id: number, key: string, value: number): LuaMultiReturn<[undefined]>
    /**
     * Add integer server score (server only)
     * @param player_id - Player ID
     * @param key - Score key
     * @param delta - Delta value
     * @param target_map - Target map name
     */
    score_addi(
      player_id: number,
      key: string,
      delta: number,
      target_map?: string,
    ): LuaMultiReturn<[undefined]>
    /**
     * Set string server score (server only)
     * @param player_id - Player ID
     * @param key - Score key
     * @param value - Score value
     */
    score_sets(player_id: number, key: string, value: string): LuaMultiReturn<[undefined]>
    /**
     * Delete any type server score (server only)
     * @param player_id - Player ID
     * @param key - Score key
     */
    score_delete(player_id: number, key: string): LuaMultiReturn<[undefined]>
    /**
     * Delete integer server score (server only)
     * @param player_id - Player ID
     * @param key - Score key
     */
    score_deletei(player_id: number, key: string): LuaMultiReturn<[undefined]>
    /**
     * Delete string server score (server only)
     * @param player_id - Player ID
     * @param key - Score key
     */
    score_deletes(player_id: number, key: string): LuaMultiReturn<[undefined]>
    /**
     * Add money (server only)
     * @param player_id - Player ID
     * @param key - Currency key
     * @param amount - Amount to add
     */
    money_add(player_id: number, key: string, amount: number): LuaMultiReturn<[undefined]>
    /**
     * Cost money (server only, amount must > 0)
     * @param player_id - Player ID
     * @param key - Currency key
     * @param amount - Amount to cost
     */
    money_cost(player_id: number, key: string, amount: number): LuaMultiReturn<[undefined]>
    /**
     * Platform money cost (server only)
     * @param player_id - Player ID
     * @param order - Order data
     */
    platform_money_cost(player_id: number, order: unknown): LuaMultiReturn<[undefined]>
    /**
     * Add list item (server only)
     * @param player_id - Player ID
     * @param key - List key
     * @param value - Item value
     * @returns list_id
     */
    list_add(player_id: number, key: string, value: unknown): number
    /**
     * Modify list item (server only, first two params are placeholders)
     * @param _0 - Placeholder (ignored)
     * @param _1 - Placeholder (ignored)
     * @param list_id - List ID
     * @param value - New value
     */
    list_modify(
      _0: unknown,
      _1: unknown,
      list_id: number,
      value: unknown,
    ): LuaMultiReturn<[undefined]>
    /**
     * Delete list item (server only, first two params are placeholders)
     * @param _0 - Placeholder (ignored)
     * @param _1 - Placeholder (ignored)
     * @param list_id - List ID
     */
    list_delete(_0: unknown, _1: unknown, list_id: number): LuaMultiReturn<[undefined]>
    /**
     * Modify list item key (server only)
     * @param list_id - List ID
     * @param key - New key
     */
    list_modify_key(list_id: number, key: string): LuaMultiReturn<[undefined]>
    /**
     * Add item (server only)
     * @param player_id - Player ID
     * @param key - Item key
     * @param item_name - Item name
     * @param count - Item count
     * @param value - Extra data
     * @param expire_type - Expire type: 0=permanent, 1=deadline, 2=duration
     * @param expire_time - Expire time
     */
    item_add(
      player_id: number,
      key: string,
      item_name: string,
      count: number,
      value: unknown,
      expire_type: number,
      expire_time?: number | string,
    ): LuaMultiReturn<[undefined]>
    /**
     * Use item (server only)
     * @param player_id - Player ID
     * @param item_id - Item ID
     * @param count - Use count
     */
    item_use(player_id: number, item_id: number, count: number): LuaMultiReturn<[undefined]>
    /**
     * Create named score (server only)
     * @param key - Score key
     * @param name - Name
     * @param value - Value
     */
    name_new(key: string, name: string, value: unknown): LuaMultiReturn<[undefined]>
    /**
     * Delete named score (server only)
     * @param key - Score key
     * @param name - Name
     */
    name_delete(key: string, name: string): LuaMultiReturn<[undefined]>
    /**
     * Add score with limit (server only)
     * @param player_id - Player ID
     * @param key - Score key
     * @param value - Value to add
     * @param limit - Max limit
     * @param refresh_type - Refresh type
     * @param refresh_count - Refresh count
     */
    withlimit_add(
      player_id: number,
      key: string,
      value: number,
      limit: number,
      refresh_type?: string,
      refresh_count?: number,
    ): LuaMultiReturn<[undefined]>
    /**
     * Reset score with limit (server only)
     * @param player_id - Player ID
     * @param key - Score key
     */
    withlimit_reset(player_id: number, key: string): LuaMultiReturn<[undefined]>
    /**
     * Set world data (server only)
     * @param player_id - Player ID
     * @param key - Data key
     * @param world_id - World ID
     * @param value - Data value
     */
    world_data_set(
      player_id: number,
      key: string,
      world_id: number,
      value: unknown,
    ): LuaMultiReturn<[undefined]>
    /**
     * Delete world data (server only)
     * @param player_id - Player ID
     * @param key - Data key
     * @param world_id - World ID
     */
    world_data_delete(player_id: number, key: string, world_id: number): LuaMultiReturn<[undefined]>
    /**
     * Add world list item (server only)
     * @param player_id - Player ID
     * @param key - List key
     * @param world_id - World ID
     * @param value - Item value
     */
    world_list_add(
      player_id: number,
      key: string,
      world_id: number,
      value: unknown,
    ): LuaMultiReturn<[undefined]>
    /**
     * Modify world list item (server only)
     * @param list_id - List ID
     * @param value - New value
     */
    world_list_modify(list_id: number, value: unknown): LuaMultiReturn<[undefined]>
    /**
     * Delete world list item (server only)
     * @param list_id - List ID
     */
    world_list_delete(list_id: number): LuaMultiReturn<[undefined]>
  }
  /** Score module */
  interface score {}
  const score: score & {
    /** Client readonly map identifier */
    readonly_map: string
    /** Client read-write map identifier */
    readwrite_map: string
    /**
     * Query client score data
     * @param player_id - Player ID, nil for current player
     * @param args - Score keys to query
     * @noSelf
     */
    client_score_init(
      player_id: number | undefined,
      key1: string,
      ...args: unknown[]
    ): LuaMultiReturn<[undefined]>
    /**
     * Query client score data
     * @param player_id - Player ID, nil for current player
     * @param events - Callback table
     * @param args - Score keys to query
     * @noSelf
     */
    client_score_init(
      player_id: number | undefined,
      events?: ScoreEvents,
      ...args: string[]
    ): LuaMultiReturn<[undefined]>
    /**
     * Get client score rank list
     * @param key - Rank key
     * @param start - Start rank (0-based)
     * @param count - Number of items to get
     * @param type - Score type, default "iscore"
     * @param events - Callback table
     * @param args - Additional score keys to return
     * @noSelf
     */
    client_get_rank_list(
      key: string,
      start: number,
      count: number,
      type: string | undefined,
      events: ScoreEvents,
      ...args: string[]
    ): LuaMultiReturn<[undefined]>
    /**
     * Get player's rank in client score leaderboard
     * @param player_id - Player ID
     * @param key - Rank key
     * @param type - Score type, default "iscore"
     * @param events - Callback table
     * @noSelf
     */
    client_get_user_rank(
      player_id: number,
      key: string,
      type?: string,
      events?: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /**
     * Get total count of client score leaderboard
     * @param key - Rank key
     * @param type - Score type, default "iscore"
     * @param events - Callback table
     * @noSelf
     */
    client_get_rank_total(
      key: string,
      type: string | undefined,
      events: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /**
     * Get a commit object for batch operations (client version)
     * @noSelf
     */
    get_commit(): ScoreCommit
    /**
     * Query server score data (server only)
     * @param map_name - Map name, nil for current map
     * @param player_id - Player ID, array for multi-player query, nil for current player
     * @param events - Callback table
     * @param args - Score keys to query
     * @noSelf
     */
    score_init(
      map_name: string | undefined,
      player_id: number | ReadonlyArray<number> | undefined,
      events?: ScoreEvents,
      ...args: string[]
    ): LuaMultiReturn<[undefined]>
    /**
     * Query money data (server only)
     * @param map_name - Map name
     * @param player_id - Player ID, supports array for multi-player query
     * @param events - Callback table
     * @param args - Currency keys
     * @noSelf
     */
    money_init(
      map_name: string | undefined,
      player_id: number | ReadonlyArray<number> | undefined,
      events?: ScoreEvents,
      ...args: (string | Record<string | number, unknown>)[]
    ): LuaMultiReturn<[undefined]>
    /**
     * Query message list (server only)
     * @param player_id - Player ID
     * @param key - Message type key
     * @param read - Filter by read status, nil for all
     * @param events - Callback table
     * @noSelf
     */
    message_query(
      player_id: number | undefined,
      key: string,
      read: boolean | undefined,
      events: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /**
     * Send message (server only)
     * @param player_id - Sender player ID
     * @param key - Message type key
     * @param target_user_id - Receiver user ID
     * @param value - Message content
     * @param events - Callback table
     * @returns message_id
     * @noSelf
     */
    message_send(
      player_id: number,
      key: string,
      target_user_id: number,
      value: unknown,
      events?: ScoreEvents,
    ): number
    /**
     * Modify message read status (server only)
     * @param _0 - Placeholder (ignored)
     * @param message_id - Message ID
     * @param read - Read status
     * @param events - Callback table
     * @noSelf
     */
    message_modify_read(
      _0: unknown,
      message_id: number,
      read: boolean,
      events?: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /**
     * Delete message (server only)
     * @param _0 - Placeholder (ignored)
     * @param message_id - Message ID
     * @param events - Callback table
     * @noSelf
     */
    message_delete(
      _0: unknown,
      message_id: number,
      events?: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /**
     * Subscribe to channel (server only)
     * @param player_id - Player ID
     * @param channel_name - Channel name
     * @param events - Callback table
     * @returns success
     * @noSelf
     */
    subscribe_channel(player_id: number, channel_name: string, events: ScoreEvents): boolean
    /**
     * Subscribe to channel message without user ID (server only)
     * @param channel_name - Channel name
     * @param events - Callback table
     * @returns success
     * @noSelf
     */
    subscribe_message(channel_name: string, events: ScoreEvents): boolean
    /**
     * Unsubscribe from channel message (server only)
     * @param channel_name - Channel name
     * @returns success
     * @noSelf
     */
    unsubscribe_message(channel_name: string): boolean
    /**
     * Publish message to channel (server only)
     * @param channel_name - Channel name
     * @param value - Message content
     * @noSelf
     */
    publish_message(channel_name: string, value: unknown): LuaMultiReturn<[undefined]>
    /**
     * Unsubscribe from channel (server only)
     * @param player_id - Player ID
     * @param channel_name - Channel name
     * @noSelf
     */
    unsubscribe_channel(player_id: number, channel_name: string): LuaMultiReturn<[undefined]>
    /**
     * Query list data (server only)
     * @param map_name - Map name
     * @param player_id - Player ID
     * @param key - List key
     * @param limit - Number limit
     * @param events - Callback table
     * @param timetype - Time type
     * @noSelf
     */
    list_query(
      map_name: string | undefined,
      player_id: number | undefined,
      key: string,
      limit: number | undefined,
      events: ScoreEvents,
      timetype?: string,
    ): LuaMultiReturn<[undefined]>
    /**
     * Query list item by list_id (server only)
     * @param map_name - Map name
     * @param list_id - List ID
     * @param events - Callback table
     * @param timetype - Time type
     * @noSelf
     */
    list_query_by_listid(
      map_name: string | undefined,
      list_id: number,
      events: ScoreEvents,
      timetype?: string,
    ): LuaMultiReturn<[undefined]>
    /**
     * Query items (server only)
     * @param player_id - Player ID
     * @param events - Callback table
     * @param key - Item key filter
     * @noSelf
     */
    query_item(player_id: number, events: ScoreEvents, key?: string): LuaMultiReturn<[undefined]>
    /**
     * Search by name (server only)
     * @param map_name - Map name
     * @param key - Score key
     * @param name_substr - Name substring to search
     * @param events - Callback table
     * @noSelf
     */
    name_search(
      map_name: string | undefined,
      key: string,
      name_substr: string,
      events?: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /**
     * Check if name exists (server only)
     * @param map_name - Map name
     * @param key - Score key
     * @param name - Name to check
     * @param events - Callback table
     * @noSelf
     */
    name_exist(
      map_name: string | undefined,
      key: string,
      name: string,
      events?: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /**
     * Get user status synchronously (server only)
     * @param player_id - Player ID
     * @returns status
     * @noSelf
     */
    get_user_status(player_id: number): unknown
    /**
     * Get user status asynchronously (server only)
     * @param player_or_players - Player ID or array of IDs
     * @param events - Callback table
     * @noSelf
     */
    async_get_user_status(
      player_or_players: number | ReadonlyArray<number>,
      events: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /**
     * Set user status asynchronously (server only)
     * @param player_id - Player ID
     * @param status - Status data
     * @noSelf
     */
    async_set_user_status(player_id: number, status: unknown): LuaMultiReturn<[undefined]>
    /**
     * Query world data (server only)
     * @param map_name - Map name
     * @param world_id - World ID
     * @param player_id - Player ID
     * @param events - Callback table
     * @param args - Data keys to query
     * @noSelf
     */
    world_data_init(
      map_name: string | undefined,
      world_id: number,
      player_id: number | undefined,
      events?: ScoreEvents,
      ...args: string[]
    ): LuaMultiReturn<[undefined]>
    /**
     * Query world list data (server only)
     * @param map_name - Map name
     * @param world_id - World ID
     * @param player_id - Player ID
     * @param key - List key
     * @param limit - Number limit
     * @param events - Callback table
     * @param timetype - Time type
     * @noSelf
     */
    world_list_query(
      map_name: string | undefined,
      world_id: number,
      player_id: number | undefined,
      key: string,
      limit: number | undefined,
      events: ScoreEvents,
      timetype?: string,
    ): LuaMultiReturn<[undefined]>
    /**
     * Query world list item by list_id (server only)
     * @param map_name - Map name
     * @param list_id - List ID
     * @param events - Callback table
     * @param timetype - Time type
     * @noSelf
     */
    world_list_query_by_listid(
      map_name: string | undefined,
      list_id: number,
      events: ScoreEvents,
      timetype?: string,
    ): LuaMultiReturn<[undefined]>
    /**
     * Query score with limit (server only)
     * @param map_name - Map name
     * @param player_id - Player ID
     * @param key - Score key
     * @param events - Callback table
     * @noSelf
     */
    withlimit_query(
      map_name: string | undefined,
      player_id: number | undefined,
      key: string,
      events: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /**
     * Async Redis HSET operation (server only)
     * @param key - Redis key
     * @param field - Hash field
     * @param value - Value
     * @noSelf
     */
    async_hset(key: string, field: string, value: unknown): LuaMultiReturn<[undefined]>
    /**
     * Async Redis HDEL operation (server only)
     * @param key - Redis key
     * @param field - Hash field
     * @noSelf
     */
    async_hdel(key: string, field: string): LuaMultiReturn<[undefined]>
    /**
     * Redis channel push (server only)
     * @param channel - Channel name
     * @param value - Value to push
     * @noSelf
     */
    channel_push(channel: string, value: unknown): LuaMultiReturn<[undefined]>
    /**
     * Upload statistics data (server only)
     * @param player_id - Player ID
     * @param key - Stat key
     * @param value - Stat value
     * @param events - Callback table
     * @noSelf
     */
    stat_upload(
      player_id: number,
      key: string,
      value: unknown,
      events?: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /**
     * Rollback score operation (server only)
     * @param map_name - Map name
     * @param player_id - Player ID
     * @param req_id - Request ID to rollback
     * @param events - Callback table
     * @noSelf
     */
    rollback_score(
      map_name: string,
      player_id: number | undefined,
      req_id: string,
      events?: ScoreEvents,
    ): LuaMultiReturn<[undefined]>
    /**
     * Check if player is an old player (server only)
     * @param player_id - Player ID
     * @param events - Callback table
     * @noSelf
     */
    is_old_player(player_id: number, events: ScoreEvents): LuaMultiReturn<[undefined]>
    /**
     * Test cloud value serialization size (server only)
     * @param value - Value to test
     * @param events - Callback table
     * @noSelf
     */
    test_cloud_value(value: unknown, events: ScoreEvents): LuaMultiReturn<[undefined]>
  }
}
