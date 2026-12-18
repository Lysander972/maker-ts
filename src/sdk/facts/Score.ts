import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Score Module - Game scoring, leaderboard, messaging and item system Lua API
// --- Auto-generated from docs/Leaderboard_CloudVariable_API.md
// ---@alias ScoreValue number|string|table
// ---@class ScoreEvents Callback table for async operations
// ---@field ok? fun(...) Success callback
// ---@field error? fun(code: integer, reason: string) Error callback
// ---@field timeout? fun() Timeout callback
// ---@class ScoreData Score data returned from queries
// ---@field [string] ScoreValue
// ---@class RankItem Rank list item
// ---@field player number Player user ID (注意是 number 不是 string)
// ---@field score ScoreData Any type score data (通过 Set 写入)
// ---@field iscore ScoreData Integer type score data (通过 SetInt/Add 写入)
// ---@field sscore ScoreData String type score data (已废弃，总是空表)
// ---@class MessageItem Message data
// ---@field message_id integer Message ID
// ---@field src_user_id integer Sender user ID
// ---@field target_user_id integer Receiver user ID
// ---@field key string Message type key
// ---@field read boolean Is read
// ---@field value any Message content
// ---@field time integer Timestamp
// ---@class ListItem List item data
// ---@field user_id integer User ID
// ---@field key string List key
// ---@field value any Item value
// ---@field list_id integer List ID
// ---@field time integer Timestamp
// ---@class Item Item data
// ---@field user_id integer User ID
// ---@field key string Item key
// ---@field item_name string Item name
// ---@field expire_type integer Expire type: 0=permanent, 1=deadline, 2=duration
// ---@field expire_time integer|string Expire time
// ---@field count integer Item count
// ---@field value any Extra data
// ---@field item_id integer Item ID
// ---@class MoneyDetail Money detail
// ---@field key string Currency key
// ---@field value number Currency amount
// ---@field user_id integer User ID
// ---@class ScoreCommit Commit object for batch operations
// --- Commit all changes
// ---@param description string Operation description
// ---@param events? ScoreEvents Callback table
// ---@return nil
// --- Set any type client score (client only, no player_id needed)
// ---@param key string Score key
// ---@param value ScoreValue Score value
// ---@return nil
// --- Set integer client score (client only, no player_id needed)
// ---@param key string Score key
// ---@param value integer Score value
// ---@return nil
// --- Add integer client score (client only, no player_id needed)
// ---@param key string Score key
// ---@param delta integer Delta value
// ---@return nil
// --- Delete any type client score (client only, no player_id needed)
// ---@param key string Score key
// ---@return nil
// --- Delete integer client score (client only, no player_id needed)
// ---@param key string Score key
// ---@return nil
// --- Set any type server score (server only)
// ---@param player_id integer Player ID
// ---@param key string Score key
// ---@param value ScoreValue Score value
// ---@return nil
// --- Set integer server score (server only)
// ---@param player_id integer Player ID
// ---@param key string Score key
// ---@param value integer Score value
// ---@return nil
// --- Add integer server score (server only)
// ---@param player_id integer Player ID
// ---@param key string Score key
// ---@param delta integer Delta value
// ---@param target_map? string Target map name
// ---@return nil
// --- Set string server score (server only)
// ---@param player_id integer Player ID
// ---@param key string Score key
// ---@param value string Score value
// ---@return nil
// --- Delete any type server score (server only)
// ---@param player_id integer Player ID
// ---@param key string Score key
// ---@return nil
// --- Delete integer server score (server only)
// ---@param player_id integer Player ID
// ---@param key string Score key
// ---@return nil
// --- Delete string server score (server only)
// ---@param player_id integer Player ID
// ---@param key string Score key
// ---@return nil
// --- Add money (server only)
// ---@param player_id integer Player ID
// ---@param key string Currency key
// ---@param amount number Amount to add
// ---@return nil
// --- Cost money (server only, amount must > 0)
// ---@param player_id integer Player ID
// ---@param key string Currency key
// ---@param amount number Amount to cost
// ---@return nil
// --- Platform money cost (server only)
// ---@param player_id integer Player ID
// ---@param order any Order data
// ---@return nil
// --- Add list item (server only)
// ---@param player_id integer Player ID
// ---@param key string List key
// ---@param value any Item value
// ---@return integer list_id
// --- Modify list item (server only, first two params are placeholders)
// ---@param _ any Placeholder (ignored)
// ---@param _ any Placeholder (ignored)
// ---@param list_id integer List ID
// ---@param value any New value
// ---@return nil
// --- Delete list item (server only, first two params are placeholders)
// ---@param _ any Placeholder (ignored)
// ---@param _ any Placeholder (ignored)
// ---@param list_id integer List ID
// ---@return nil
// --- Modify list item key (server only)
// ---@param list_id integer List ID
// ---@param key string New key
// ---@return nil
// --- Add item (server only)
// ---@param player_id integer Player ID
// ---@param key string Item key
// ---@param item_name string Item name
// ---@param count integer Item count
// ---@param value any Extra data
// ---@param expire_type integer Expire type: 0=permanent, 1=deadline, 2=duration
// ---@param expire_time? integer|string Expire time
// ---@return nil
// --- Use item (server only)
// ---@param player_id integer Player ID
// ---@param item_id integer Item ID
// ---@param count integer Use count
// ---@return nil
// --- Create named score (server only)
// ---@param key string Score key
// ---@param name string Name
// ---@param value any Value
// ---@return nil
// --- Delete named score (server only)
// ---@param key string Score key
// ---@param name string Name
// ---@return nil
// --- Add score with limit (server only)
// ---@param player_id integer Player ID
// ---@param key string Score key
// ---@param value number Value to add
// ---@param limit number Max limit
// ---@param refresh_type? string Refresh type
// ---@param refresh_count? integer Refresh count
// ---@return nil
// --- Reset score with limit (server only)
// ---@param player_id integer Player ID
// ---@param key string Score key
// ---@return nil
// --- Set world data (server only)
// ---@param player_id integer Player ID
// ---@param key string Data key
// ---@param world_id integer World ID
// ---@param value any Data value
// ---@return nil
// --- Delete world data (server only)
// ---@param player_id integer Player ID
// ---@param key string Data key
// ---@param world_id integer World ID
// ---@return nil
// --- Add world list item (server only)
// ---@param player_id integer Player ID
// ---@param key string List key
// ---@param world_id integer World ID
// ---@param value any Item value
// ---@return nil
// --- Modify world list item (server only)
// ---@param list_id integer List ID
// ---@param value any New value
// ---@return nil
// --- Delete world list item (server only)
// ---@param list_id integer List ID
// ---@return nil
// ---@class score Score module
// --- Client readonly map identifier
// ---@type string
// --- Client read-write map identifier
// ---@type string
// -- ============================================================================
// -- Client API
// -- ============================================================================
// --- Query client score data
// ---@param player_id integer|nil Player ID, nil for current player
// ---@param events? ScoreEvents Callback table
// ---@param ... string Score keys to query
// ---@return nil
// ---@overload fun(player_id: integer|nil, key1: string, ...): nil
// --- Get client score rank list
// ---@param key string Rank key
// ---@param start integer Start rank (0-based)
// ---@param count integer Number of items to get
// ---@param type? string Score type, default "iscore"
// ---@param events ScoreEvents Callback table
// ---@param ... string Additional score keys to return
// ---@return nil
// --- Get player's rank in client score leaderboard
// ---@param player_id integer Player ID
// ---@param key string Rank key
// ---@param type? string Score type, default "iscore"
// ---@param events? ScoreEvents Callback table
// ---@return nil
// --- Get total count of client score leaderboard
// ---@param key string Rank key
// ---@param type? string Score type, default "iscore"
// ---@param events ScoreEvents Callback table
// ---@return nil
// --- Get a commit object for batch operations (client version)
// ---@return ScoreCommit
// -- ============================================================================
// -- Server API
// -- ============================================================================
// --- Query server score data (server only)
// ---@param map_name? string Map name, nil for current map
// ---@param player_id integer|integer[]|nil Player ID, array for multi-player query, nil for current player
// ---@param events? ScoreEvents Callback table
// ---@param ... string Score keys to query
// ---@return nil
// --- Query money data (server only)
// ---@param map_name? string Map name
// ---@param player_id integer|integer[]|nil Player ID, supports array for multi-player query
// ---@param events? ScoreEvents Callback table
// ---@param ... string|table Currency keys
// ---@return nil
// --- Query message list (server only)
// ---@param player_id integer|nil Player ID
// ---@param key string Message type key
// ---@param read boolean|nil Filter by read status, nil for all
// ---@param events ScoreEvents Callback table
// ---@return nil
// --- Send message (server only)
// ---@param player_id integer Sender player ID
// ---@param key string Message type key
// ---@param target_user_id integer Receiver user ID
// ---@param value any Message content
// ---@param events? ScoreEvents Callback table
// ---@return integer message_id
// --- Modify message read status (server only)
// ---@param _ any Placeholder (ignored)
// ---@param message_id integer Message ID
// ---@param read boolean Read status
// ---@param events? ScoreEvents Callback table
// ---@return nil
// --- Delete message (server only)
// ---@param _ any Placeholder (ignored)
// ---@param message_id integer Message ID
// ---@param events? ScoreEvents Callback table
// ---@return nil
// --- Subscribe to channel (server only)
// ---@param player_id integer Player ID
// ---@param channel_name string Channel name
// ---@param events ScoreEvents Callback table
// ---@return boolean success
// --- Subscribe to channel message without user ID (server only)
// ---@param channel_name string Channel name
// ---@param events ScoreEvents Callback table
// ---@return boolean success
// --- Unsubscribe from channel message (server only)
// ---@param channel_name string Channel name
// ---@return boolean success
// --- Publish message to channel (server only)
// ---@param channel_name string Channel name
// ---@param value any Message content
// ---@return nil
// --- Unsubscribe from channel (server only)
// ---@param player_id integer Player ID
// ---@param channel_name string Channel name
// ---@return nil
// --- Query list data (server only)
// ---@param map_name? string Map name
// ---@param player_id integer|nil Player ID
// ---@param key string List key
// ---@param limit? integer Number limit
// ---@param events ScoreEvents Callback table
// ---@param timetype? string Time type
// ---@return nil
// --- Query list item by list_id (server only)
// ---@param map_name? string Map name
// ---@param list_id integer List ID
// ---@param events ScoreEvents Callback table
// ---@param timetype? string Time type
// ---@return nil
// --- Query items (server only)
// ---@param player_id integer Player ID
// ---@param events ScoreEvents Callback table
// ---@param key? string Item key filter
// ---@return nil
// --- Search by name (server only)
// ---@param map_name? string Map name
// ---@param key string Score key
// ---@param name_substr string Name substring to search
// ---@param events? ScoreEvents Callback table
// ---@return nil
// --- Check if name exists (server only)
// ---@param map_name? string Map name
// ---@param key string Score key
// ---@param name string Name to check
// ---@param events? ScoreEvents Callback table
// ---@return nil
// --- Get user status synchronously (server only)
// ---@param player_id integer Player ID
// ---@return any status
// --- Get user status asynchronously (server only)
// ---@param player_or_players integer|integer[] Player ID or array of IDs
// ---@param events ScoreEvents Callback table
// ---@return nil
// --- Set user status asynchronously (server only)
// ---@param player_id integer Player ID
// ---@param status any Status data
// ---@return nil
// --- Query world data (server only)
// ---@param map_name? string Map name
// ---@param world_id integer World ID
// ---@param player_id integer|nil Player ID
// ---@param events? ScoreEvents Callback table
// ---@param ... string Data keys to query
// ---@return nil
// --- Query world list data (server only)
// ---@param map_name? string Map name
// ---@param world_id integer World ID
// ---@param player_id integer|nil Player ID
// ---@param key string List key
// ---@param limit? integer Number limit
// ---@param events ScoreEvents Callback table
// ---@param timetype? string Time type
// ---@return nil
// --- Query world list item by list_id (server only)
// ---@param map_name? string Map name
// ---@param list_id integer List ID
// ---@param events ScoreEvents Callback table
// ---@param timetype? string Time type
// ---@return nil
// --- Query score with limit (server only)
// ---@param map_name? string Map name
// ---@param player_id integer|nil Player ID
// ---@param key string Score key
// ---@param events ScoreEvents Callback table
// ---@return nil
// --- Async Redis HSET operation (server only)
// ---@param key string Redis key
// ---@param field string Hash field
// ---@param value any Value
// ---@return nil
// --- Async Redis HDEL operation (server only)
// ---@param key string Redis key
// ---@param field string Hash field
// ---@return nil
// --- Redis channel push (server only)
// ---@param channel string Channel name
// ---@param value any Value to push
// ---@return nil
// --- Upload statistics data (server only)
// ---@param player_id integer Player ID
// ---@param key string Stat key
// ---@param value any Stat value
// ---@param events? ScoreEvents Callback table
// ---@return nil
// --- Rollback score operation (server only)
// ---@param map_name string Map name
// ---@param player_id integer|nil Player ID
// ---@param req_id string Request ID to rollback
// ---@param events? ScoreEvents Callback table
// ---@return nil
// --- Check if player is an old player (server only)
// ---@param player_id integer Player ID
// ---@param events ScoreEvents Callback table
// ---@return nil
// --- Test cloud value serialization size (server only)
// ---@param value any Value to test
// ---@param events ScoreEvents Callback table
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Score.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'ScoreValue',
      documentation: '',
      invocation: 'global',
      declaration: 'ScoreValue number|string|table',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 8,
      kind: 'class',
      owner: '',
      name: 'ScoreEvents',
      documentation: '',
      invocation: 'global',
      declaration: 'ScoreEvents Callback table for async operations',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 9,
      kind: 'field',
      owner: 'ScoreEvents',
      name: 'ok?',
      documentation: '',
      invocation: 'instance',
      declaration: 'ok? fun(...) Success callback',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 10,
      kind: 'field',
      owner: 'ScoreEvents',
      name: 'error?',
      documentation: '',
      invocation: 'instance',
      declaration: 'error? fun(code: integer, reason: string) Error callback',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 11,
      kind: 'field',
      owner: 'ScoreEvents',
      name: 'timeout?',
      documentation: '',
      invocation: 'instance',
      declaration: 'timeout? fun() Timeout callback',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 13,
      kind: 'class',
      owner: '',
      name: 'ScoreData',
      documentation: '',
      invocation: 'global',
      declaration: 'ScoreData Score data returned from queries',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 14,
      kind: 'field',
      owner: 'ScoreData',
      name: '[string]',
      documentation: '',
      invocation: 'instance',
      declaration: '[string] ScoreValue',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 16,
      kind: 'class',
      owner: '',
      name: 'RankItem',
      documentation: '',
      invocation: 'global',
      declaration: 'RankItem Rank list item',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 17,
      kind: 'field',
      owner: 'RankItem',
      name: 'player',
      documentation: '',
      invocation: 'instance',
      declaration: 'player number Player user ID (注意是 number 不是 string)',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 18,
      kind: 'field',
      owner: 'RankItem',
      name: 'score',
      documentation: '',
      invocation: 'instance',
      declaration: 'score ScoreData Any type score data (通过 Set 写入)',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 19,
      kind: 'field',
      owner: 'RankItem',
      name: 'iscore',
      documentation: '',
      invocation: 'instance',
      declaration: 'iscore ScoreData Integer type score data (通过 SetInt/Add 写入)',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 20,
      kind: 'field',
      owner: 'RankItem',
      name: 'sscore',
      documentation: '',
      invocation: 'instance',
      declaration: 'sscore ScoreData String type score data (已废弃，总是空表)',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 22,
      kind: 'class',
      owner: '',
      name: 'MessageItem',
      documentation: '',
      invocation: 'global',
      declaration: 'MessageItem Message data',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 23,
      kind: 'field',
      owner: 'MessageItem',
      name: 'message_id',
      documentation: '',
      invocation: 'instance',
      declaration: 'message_id integer Message ID',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 24,
      kind: 'field',
      owner: 'MessageItem',
      name: 'src_user_id',
      documentation: '',
      invocation: 'instance',
      declaration: 'src_user_id integer Sender user ID',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 25,
      kind: 'field',
      owner: 'MessageItem',
      name: 'target_user_id',
      documentation: '',
      invocation: 'instance',
      declaration: 'target_user_id integer Receiver user ID',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 26,
      kind: 'field',
      owner: 'MessageItem',
      name: 'key',
      documentation: '',
      invocation: 'instance',
      declaration: 'key string Message type key',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 27,
      kind: 'field',
      owner: 'MessageItem',
      name: 'read',
      documentation: '',
      invocation: 'instance',
      declaration: 'read boolean Is read',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 28,
      kind: 'field',
      owner: 'MessageItem',
      name: 'value',
      documentation: '',
      invocation: 'instance',
      declaration: 'value any Message content',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 29,
      kind: 'field',
      owner: 'MessageItem',
      name: 'time',
      documentation: '',
      invocation: 'instance',
      declaration: 'time integer Timestamp',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 31,
      kind: 'class',
      owner: '',
      name: 'ListItem',
      documentation: '',
      invocation: 'global',
      declaration: 'ListItem List item data',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 32,
      kind: 'field',
      owner: 'ListItem',
      name: 'user_id',
      documentation: '',
      invocation: 'instance',
      declaration: 'user_id integer User ID',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 33,
      kind: 'field',
      owner: 'ListItem',
      name: 'key',
      documentation: '',
      invocation: 'instance',
      declaration: 'key string List key',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 34,
      kind: 'field',
      owner: 'ListItem',
      name: 'value',
      documentation: '',
      invocation: 'instance',
      declaration: 'value any Item value',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 35,
      kind: 'field',
      owner: 'ListItem',
      name: 'list_id',
      documentation: '',
      invocation: 'instance',
      declaration: 'list_id integer List ID',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 36,
      kind: 'field',
      owner: 'ListItem',
      name: 'time',
      documentation: '',
      invocation: 'instance',
      declaration: 'time integer Timestamp',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 38,
      kind: 'class',
      owner: '',
      name: 'Item',
      documentation: '',
      invocation: 'global',
      declaration: 'Item Item data',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 39,
      kind: 'field',
      owner: 'Item',
      name: 'user_id',
      documentation: '',
      invocation: 'instance',
      declaration: 'user_id integer User ID',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 40,
      kind: 'field',
      owner: 'Item',
      name: 'key',
      documentation: '',
      invocation: 'instance',
      declaration: 'key string Item key',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 41,
      kind: 'field',
      owner: 'Item',
      name: 'item_name',
      documentation: '',
      invocation: 'instance',
      declaration: 'item_name string Item name',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 42,
      kind: 'field',
      owner: 'Item',
      name: 'expire_type',
      documentation: '',
      invocation: 'instance',
      declaration: 'expire_type integer Expire type: 0=permanent, 1=deadline, 2=duration',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 43,
      kind: 'field',
      owner: 'Item',
      name: 'expire_time',
      documentation: '',
      invocation: 'instance',
      declaration: 'expire_time integer|string Expire time',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 44,
      kind: 'field',
      owner: 'Item',
      name: 'count',
      documentation: '',
      invocation: 'instance',
      declaration: 'count integer Item count',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 45,
      kind: 'field',
      owner: 'Item',
      name: 'value',
      documentation: '',
      invocation: 'instance',
      declaration: 'value any Extra data',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 46,
      kind: 'field',
      owner: 'Item',
      name: 'item_id',
      documentation: '',
      invocation: 'instance',
      declaration: 'item_id integer Item ID',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 48,
      kind: 'class',
      owner: '',
      name: 'MoneyDetail',
      documentation: '',
      invocation: 'global',
      declaration: 'MoneyDetail Money detail',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 49,
      kind: 'field',
      owner: 'MoneyDetail',
      name: 'key',
      documentation: '',
      invocation: 'instance',
      declaration: 'key string Currency key',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 50,
      kind: 'field',
      owner: 'MoneyDetail',
      name: 'value',
      documentation: '',
      invocation: 'instance',
      declaration: 'value number Currency amount',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 51,
      kind: 'field',
      owner: 'MoneyDetail',
      name: 'user_id',
      documentation: '',
      invocation: 'instance',
      declaration: 'user_id integer User ID',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 53,
      kind: 'class',
      owner: '',
      name: 'ScoreCommit',
      documentation: '',
      invocation: 'global',
      declaration: 'ScoreCommit Commit object for batch operations',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 60,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'commit',
      documentation: 'Commit all changes',
      invocation: 'instance',
      declaration: 'ScoreCommit:commit(description, events) end',
      annotations: [
        '@param description string Operation description',
        '@param events? ScoreEvents Callback table',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 66,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'client_score_set',
      documentation: 'Set any type client score (client only, no player_id needed)',
      invocation: 'instance',
      declaration: 'ScoreCommit:client_score_set(key, value) end',
      annotations: [
        '@param key string Score key',
        '@param value ScoreValue Score value',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 72,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'client_score_seti',
      documentation: 'Set integer client score (client only, no player_id needed)',
      invocation: 'instance',
      declaration: 'ScoreCommit:client_score_seti(key, value) end',
      annotations: [
        '@param key string Score key',
        '@param value integer Score value',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 78,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'client_score_addi',
      documentation: 'Add integer client score (client only, no player_id needed)',
      invocation: 'instance',
      declaration: 'ScoreCommit:client_score_addi(key, delta) end',
      annotations: [
        '@param key string Score key',
        '@param delta integer Delta value',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 83,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'client_score_delete',
      documentation: 'Delete any type client score (client only, no player_id needed)',
      invocation: 'instance',
      declaration: 'ScoreCommit:client_score_delete(key) end',
      annotations: ['@param key string Score key', '@return nil'],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 88,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'client_score_deletei',
      documentation: 'Delete integer client score (client only, no player_id needed)',
      invocation: 'instance',
      declaration: 'ScoreCommit:client_score_deletei(key) end',
      annotations: ['@param key string Score key', '@return nil'],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 95,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'score_set',
      documentation: 'Set any type server score (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:score_set(player_id, key, value) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Score key',
        '@param value ScoreValue Score value',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 102,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'score_seti',
      documentation: 'Set integer server score (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:score_seti(player_id, key, value) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Score key',
        '@param value integer Score value',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 110,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'score_addi',
      documentation: 'Add integer server score (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:score_addi(player_id, key, delta, target_map) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Score key',
        '@param delta integer Delta value',
        '@param target_map? string Target map name',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 117,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'score_sets',
      documentation: 'Set string server score (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:score_sets(player_id, key, value) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Score key',
        '@param value string Score value',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 123,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'score_delete',
      documentation: 'Delete any type server score (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:score_delete(player_id, key) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Score key',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 129,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'score_deletei',
      documentation: 'Delete integer server score (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:score_deletei(player_id, key) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Score key',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 135,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'score_deletes',
      documentation: 'Delete string server score (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:score_deletes(player_id, key) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Score key',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 142,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'money_add',
      documentation: 'Add money (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:money_add(player_id, key, amount) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Currency key',
        '@param amount number Amount to add',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 149,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'money_cost',
      documentation: 'Cost money (server only, amount must > 0)',
      invocation: 'instance',
      declaration: 'ScoreCommit:money_cost(player_id, key, amount) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Currency key',
        '@param amount number Amount to cost',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 155,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'platform_money_cost',
      documentation: 'Platform money cost (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:platform_money_cost(player_id, order) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param order any Order data',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 162,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'list_add',
      documentation: 'Add list item (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:list_add(player_id, key, value) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string List key',
        '@param value any Item value',
        '@return integer list_id',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 170,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'list_modify',
      documentation: 'Modify list item (server only, first two params are placeholders)',
      invocation: 'instance',
      declaration: 'ScoreCommit:list_modify(_, _, list_id, value) end',
      annotations: [
        '@param _ any Placeholder (ignored)',
        '@param _ any Placeholder (ignored)',
        '@param list_id integer List ID',
        '@param value any New value',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 177,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'list_delete',
      documentation: 'Delete list item (server only, first two params are placeholders)',
      invocation: 'instance',
      declaration: 'ScoreCommit:list_delete(_, _, list_id) end',
      annotations: [
        '@param _ any Placeholder (ignored)',
        '@param _ any Placeholder (ignored)',
        '@param list_id integer List ID',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 183,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'list_modify_key',
      documentation: 'Modify list item key (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:list_modify_key(list_id, key) end',
      annotations: ['@param list_id integer List ID', '@param key string New key', '@return nil'],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 194,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'item_add',
      documentation: 'Add item (server only)',
      invocation: 'instance',
      declaration:
        'ScoreCommit:item_add(player_id, key, item_name, count, value, expire_type, expire_time) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Item key',
        '@param item_name string Item name',
        '@param count integer Item count',
        '@param value any Extra data',
        '@param expire_type integer Expire type: 0=permanent, 1=deadline, 2=duration',
        '@param expire_time? integer|string Expire time',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 201,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'item_use',
      documentation: 'Use item (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:item_use(player_id, item_id, count) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param item_id integer Item ID',
        '@param count integer Use count',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 208,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'name_new',
      documentation: 'Create named score (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:name_new(key, name, value) end',
      annotations: [
        '@param key string Score key',
        '@param name string Name',
        '@param value any Value',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 214,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'name_delete',
      documentation: 'Delete named score (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:name_delete(key, name) end',
      annotations: ['@param key string Score key', '@param name string Name', '@return nil'],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 224,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'withlimit_add',
      documentation: 'Add score with limit (server only)',
      invocation: 'instance',
      declaration:
        'ScoreCommit:withlimit_add(player_id, key, value, limit, refresh_type, refresh_count) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Score key',
        '@param value number Value to add',
        '@param limit number Max limit',
        '@param refresh_type? string Refresh type',
        '@param refresh_count? integer Refresh count',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 230,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'withlimit_reset',
      documentation: 'Reset score with limit (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:withlimit_reset(player_id, key) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Score key',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 238,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'world_data_set',
      documentation: 'Set world data (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:world_data_set(player_id, key, world_id, value) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Data key',
        '@param world_id integer World ID',
        '@param value any Data value',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 245,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'world_data_delete',
      documentation: 'Delete world data (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:world_data_delete(player_id, key, world_id) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Data key',
        '@param world_id integer World ID',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 253,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'world_list_add',
      documentation: 'Add world list item (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:world_list_add(player_id, key, world_id, value) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string List key',
        '@param world_id integer World ID',
        '@param value any Item value',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 259,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'world_list_modify',
      documentation: 'Modify world list item (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:world_list_modify(list_id, value) end',
      annotations: ['@param list_id integer List ID', '@param value any New value', '@return nil'],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 264,
      kind: 'function',
      owner: 'ScoreCommit',
      name: 'world_list_delete',
      documentation: 'Delete world list item (server only)',
      invocation: 'instance',
      declaration: 'ScoreCommit:world_list_delete(list_id) end',
      annotations: ['@param list_id integer List ID', '@return nil'],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 266,
      kind: 'class',
      owner: '',
      name: 'score',
      documentation: '',
      invocation: 'global',
      declaration: 'score Score module',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 267,
      kind: 'value',
      owner: '',
      name: 'score',
      documentation: '',
      invocation: 'global',
      declaration: 'score = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 271,
      kind: 'value',
      owner: 'score',
      name: 'readonly_map',
      documentation: 'Client readonly map identifier',
      invocation: 'static',
      declaration: 'score.readonly_map = "ClientReadonlyMap"',
      annotations: ['@type string'],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 275,
      kind: 'value',
      owner: 'score',
      name: 'readwrite_map',
      documentation: 'Client read-write map identifier',
      invocation: 'static',
      declaration: 'score.readwrite_map = "ClientReadWriteMap"',
      annotations: ['@type string'],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 287,
      kind: 'function',
      owner: 'score',
      name: 'client_score_init',
      documentation: 'Query client score data',
      invocation: 'static',
      declaration: 'score.client_score_init(player_id, events, ...) end',
      annotations: [
        '@param player_id integer|nil Player ID, nil for current player',
        '@param events? ScoreEvents Callback table',
        '@param ... string Score keys to query',
        '@return nil',
        '@overload fun(player_id: integer|nil, key1: string, ...): nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 297,
      kind: 'function',
      owner: 'score',
      name: 'client_get_rank_list',
      documentation: 'Get client score rank list',
      invocation: 'static',
      declaration: 'score.client_get_rank_list(key, start, count, type, events, ...) end',
      annotations: [
        '@param key string Rank key',
        '@param start integer Start rank (0-based)',
        '@param count integer Number of items to get',
        '@param type? string Score type, default "iscore"',
        '@param events ScoreEvents Callback table',
        '@param ... string Additional score keys to return',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 305,
      kind: 'function',
      owner: 'score',
      name: 'client_get_user_rank',
      documentation: "Get player's rank in client score leaderboard",
      invocation: 'static',
      declaration: 'score.client_get_user_rank(player_id, key, type, events) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Rank key',
        '@param type? string Score type, default "iscore"',
        '@param events? ScoreEvents Callback table',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 312,
      kind: 'function',
      owner: 'score',
      name: 'client_get_rank_total',
      documentation: 'Get total count of client score leaderboard',
      invocation: 'static',
      declaration: 'score.client_get_rank_total(key, type, events) end',
      annotations: [
        '@param key string Rank key',
        '@param type? string Score type, default "iscore"',
        '@param events ScoreEvents Callback table',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 316,
      kind: 'function',
      owner: 'score',
      name: 'get_commit',
      documentation: 'Get a commit object for batch operations (client version)',
      invocation: 'static',
      declaration: 'score.get_commit() end',
      annotations: ['@return ScoreCommit'],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 328,
      kind: 'function',
      owner: 'score',
      name: 'score_init',
      documentation: 'Query server score data (server only)',
      invocation: 'static',
      declaration: 'score.score_init(map_name, player_id, events, ...) end',
      annotations: [
        '@param map_name? string Map name, nil for current map',
        '@param player_id integer|integer[]|nil Player ID, array for multi-player query, nil for current player',
        '@param events? ScoreEvents Callback table',
        '@param ... string Score keys to query',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 336,
      kind: 'function',
      owner: 'score',
      name: 'money_init',
      documentation: 'Query money data (server only)',
      invocation: 'static',
      declaration: 'score.money_init(map_name, player_id, events, ...) end',
      annotations: [
        '@param map_name? string Map name',
        '@param player_id integer|integer[]|nil Player ID, supports array for multi-player query',
        '@param events? ScoreEvents Callback table',
        '@param ... string|table Currency keys',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 344,
      kind: 'function',
      owner: 'score',
      name: 'message_query',
      documentation: 'Query message list (server only)',
      invocation: 'static',
      declaration: 'score.message_query(player_id, key, read, events) end',
      annotations: [
        '@param player_id integer|nil Player ID',
        '@param key string Message type key',
        '@param read boolean|nil Filter by read status, nil for all',
        '@param events ScoreEvents Callback table',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 353,
      kind: 'function',
      owner: 'score',
      name: 'message_send',
      documentation: 'Send message (server only)',
      invocation: 'static',
      declaration: 'score.message_send(player_id, key, target_user_id, value, events) end',
      annotations: [
        '@param player_id integer Sender player ID',
        '@param key string Message type key',
        '@param target_user_id integer Receiver user ID',
        '@param value any Message content',
        '@param events? ScoreEvents Callback table',
        '@return integer message_id',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 361,
      kind: 'function',
      owner: 'score',
      name: 'message_modify_read',
      documentation: 'Modify message read status (server only)',
      invocation: 'static',
      declaration: 'score.message_modify_read(_, message_id, read, events) end',
      annotations: [
        '@param _ any Placeholder (ignored)',
        '@param message_id integer Message ID',
        '@param read boolean Read status',
        '@param events? ScoreEvents Callback table',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 368,
      kind: 'function',
      owner: 'score',
      name: 'message_delete',
      documentation: 'Delete message (server only)',
      invocation: 'static',
      declaration: 'score.message_delete(_, message_id, events) end',
      annotations: [
        '@param _ any Placeholder (ignored)',
        '@param message_id integer Message ID',
        '@param events? ScoreEvents Callback table',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 375,
      kind: 'function',
      owner: 'score',
      name: 'subscribe_channel',
      documentation: 'Subscribe to channel (server only)',
      invocation: 'static',
      declaration: 'score.subscribe_channel(player_id, channel_name, events) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param channel_name string Channel name',
        '@param events ScoreEvents Callback table',
        '@return boolean success',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 381,
      kind: 'function',
      owner: 'score',
      name: 'subscribe_message',
      documentation: 'Subscribe to channel message without user ID (server only)',
      invocation: 'static',
      declaration: 'score.subscribe_message(channel_name, events) end',
      annotations: [
        '@param channel_name string Channel name',
        '@param events ScoreEvents Callback table',
        '@return boolean success',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 386,
      kind: 'function',
      owner: 'score',
      name: 'unsubscribe_message',
      documentation: 'Unsubscribe from channel message (server only)',
      invocation: 'static',
      declaration: 'score.unsubscribe_message(channel_name) end',
      annotations: ['@param channel_name string Channel name', '@return boolean success'],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 392,
      kind: 'function',
      owner: 'score',
      name: 'publish_message',
      documentation: 'Publish message to channel (server only)',
      invocation: 'static',
      declaration: 'score.publish_message(channel_name, value) end',
      annotations: [
        '@param channel_name string Channel name',
        '@param value any Message content',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 398,
      kind: 'function',
      owner: 'score',
      name: 'unsubscribe_channel',
      documentation: 'Unsubscribe from channel (server only)',
      invocation: 'static',
      declaration: 'score.unsubscribe_channel(player_id, channel_name) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param channel_name string Channel name',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 408,
      kind: 'function',
      owner: 'score',
      name: 'list_query',
      documentation: 'Query list data (server only)',
      invocation: 'static',
      declaration: 'score.list_query(map_name, player_id, key, limit, events, timetype) end',
      annotations: [
        '@param map_name? string Map name',
        '@param player_id integer|nil Player ID',
        '@param key string List key',
        '@param limit? integer Number limit',
        '@param events ScoreEvents Callback table',
        '@param timetype? string Time type',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 416,
      kind: 'function',
      owner: 'score',
      name: 'list_query_by_listid',
      documentation: 'Query list item by list_id (server only)',
      invocation: 'static',
      declaration: 'score.list_query_by_listid(map_name, list_id, events, timetype) end',
      annotations: [
        '@param map_name? string Map name',
        '@param list_id integer List ID',
        '@param events ScoreEvents Callback table',
        '@param timetype? string Time type',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 423,
      kind: 'function',
      owner: 'score',
      name: 'query_item',
      documentation: 'Query items (server only)',
      invocation: 'static',
      declaration: 'score.query_item(player_id, events, key) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param events ScoreEvents Callback table',
        '@param key? string Item key filter',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 431,
      kind: 'function',
      owner: 'score',
      name: 'name_search',
      documentation: 'Search by name (server only)',
      invocation: 'static',
      declaration: 'score.name_search(map_name, key, name_substr, events) end',
      annotations: [
        '@param map_name? string Map name',
        '@param key string Score key',
        '@param name_substr string Name substring to search',
        '@param events? ScoreEvents Callback table',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 439,
      kind: 'function',
      owner: 'score',
      name: 'name_exist',
      documentation: 'Check if name exists (server only)',
      invocation: 'static',
      declaration: 'score.name_exist(map_name, key, name, events) end',
      annotations: [
        '@param map_name? string Map name',
        '@param key string Score key',
        '@param name string Name to check',
        '@param events? ScoreEvents Callback table',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 444,
      kind: 'function',
      owner: 'score',
      name: 'get_user_status',
      documentation: 'Get user status synchronously (server only)',
      invocation: 'static',
      declaration: 'score.get_user_status(player_id) end',
      annotations: ['@param player_id integer Player ID', '@return any status'],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 450,
      kind: 'function',
      owner: 'score',
      name: 'async_get_user_status',
      documentation: 'Get user status asynchronously (server only)',
      invocation: 'static',
      declaration: 'score.async_get_user_status(player_or_players, events) end',
      annotations: [
        '@param player_or_players integer|integer[] Player ID or array of IDs',
        '@param events ScoreEvents Callback table',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 456,
      kind: 'function',
      owner: 'score',
      name: 'async_set_user_status',
      documentation: 'Set user status asynchronously (server only)',
      invocation: 'static',
      declaration: 'score.async_set_user_status(player_id, status) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param status any Status data',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 465,
      kind: 'function',
      owner: 'score',
      name: 'world_data_init',
      documentation: 'Query world data (server only)',
      invocation: 'static',
      declaration: 'score.world_data_init(map_name, world_id, player_id, events, ...) end',
      annotations: [
        '@param map_name? string Map name',
        '@param world_id integer World ID',
        '@param player_id integer|nil Player ID',
        '@param events? ScoreEvents Callback table',
        '@param ... string Data keys to query',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 476,
      kind: 'function',
      owner: 'score',
      name: 'world_list_query',
      documentation: 'Query world list data (server only)',
      invocation: 'static',
      declaration:
        'score.world_list_query(map_name, world_id, player_id, key, limit, events, timetype) end',
      annotations: [
        '@param map_name? string Map name',
        '@param world_id integer World ID',
        '@param player_id integer|nil Player ID',
        '@param key string List key',
        '@param limit? integer Number limit',
        '@param events ScoreEvents Callback table',
        '@param timetype? string Time type',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 484,
      kind: 'function',
      owner: 'score',
      name: 'world_list_query_by_listid',
      documentation: 'Query world list item by list_id (server only)',
      invocation: 'static',
      declaration: 'score.world_list_query_by_listid(map_name, list_id, events, timetype) end',
      annotations: [
        '@param map_name? string Map name',
        '@param list_id integer List ID',
        '@param events ScoreEvents Callback table',
        '@param timetype? string Time type',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 492,
      kind: 'function',
      owner: 'score',
      name: 'withlimit_query',
      documentation: 'Query score with limit (server only)',
      invocation: 'static',
      declaration: 'score.withlimit_query(map_name, player_id, key, events) end',
      annotations: [
        '@param map_name? string Map name',
        '@param player_id integer|nil Player ID',
        '@param key string Score key',
        '@param events ScoreEvents Callback table',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 499,
      kind: 'function',
      owner: 'score',
      name: 'async_hset',
      documentation: 'Async Redis HSET operation (server only)',
      invocation: 'static',
      declaration: 'score.async_hset(key, field, value) end',
      annotations: [
        '@param key string Redis key',
        '@param field string Hash field',
        '@param value any Value',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 505,
      kind: 'function',
      owner: 'score',
      name: 'async_hdel',
      documentation: 'Async Redis HDEL operation (server only)',
      invocation: 'static',
      declaration: 'score.async_hdel(key, field) end',
      annotations: ['@param key string Redis key', '@param field string Hash field', '@return nil'],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 511,
      kind: 'function',
      owner: 'score',
      name: 'channel_push',
      documentation: 'Redis channel push (server only)',
      invocation: 'static',
      declaration: 'score.channel_push(channel, value) end',
      annotations: [
        '@param channel string Channel name',
        '@param value any Value to push',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 519,
      kind: 'function',
      owner: 'score',
      name: 'stat_upload',
      documentation: 'Upload statistics data (server only)',
      invocation: 'static',
      declaration: 'score.stat_upload(player_id, key, value, events) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param key string Stat key',
        '@param value any Stat value',
        '@param events? ScoreEvents Callback table',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 527,
      kind: 'function',
      owner: 'score',
      name: 'rollback_score',
      documentation: 'Rollback score operation (server only)',
      invocation: 'static',
      declaration: 'score.rollback_score(map_name, player_id, req_id, events) end',
      annotations: [
        '@param map_name string Map name',
        '@param player_id integer|nil Player ID',
        '@param req_id string Request ID to rollback',
        '@param events? ScoreEvents Callback table',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 533,
      kind: 'function',
      owner: 'score',
      name: 'is_old_player',
      documentation: 'Check if player is an old player (server only)',
      invocation: 'static',
      declaration: 'score.is_old_player(player_id, events) end',
      annotations: [
        '@param player_id integer Player ID',
        '@param events ScoreEvents Callback table',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Score.d.lua',
      line: 539,
      kind: 'function',
      owner: 'score',
      name: 'test_cloud_value',
      documentation: 'Test cloud value serialization size (server only)',
      invocation: 'static',
      declaration: 'score.test_cloud_value(value, events) end',
      annotations: [
        '@param value any Value to test',
        '@param events ScoreEvents Callback table',
        '@return nil',
      ],
    },
  ]
}
