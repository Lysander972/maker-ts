import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Additional Urho3D types that are not defined in pkg files but referenced in the API
// ---@alias ViewOverride integer
// --- Crowd obstacle avoidance parameters (from Detour library)
// ---@class CrowdObstacleAvoidanceParams
// ---@field velBias number # Velocity bias
// ---@field weightDesVel number # Desired velocity weight
// ---@field weightCurVel number # Current velocity weight
// ---@field weightSide number # Side bias weight
// ---@field weightToi number # Time of impact weight
// ---@field horizTime number # Horizon time
// ---@field gridSize integer # Grid size
// ---@field adaptiveDivs integer # Adaptive divisions
// ---@field adaptiveRings integer # Adaptive rings
// ---@field adaptiveDepth integer # Adaptive depth
// ---@class RefCounted
// --- Manually delete the C++ object (tolua++ method)
// --- This is needed for objects returned from functions that transfer ownership to Lua
// --- Internal event handler class (not directly used in Lua scripting)
// ---@class EventHandler
// --- Event sender type alias
// ---@alias EventSender Object
// ---@class LogicComponent : Component
// ---@alias Algorithm integer
// ---@class JSONArray
// ---@class JSONObject
// ---@class LuaFile : Resource
// ---@class SceneResolver
// ---@alias StringVector string[]
// ---@alias VariantVector Variant[]
// ---@alias SharedPtr<T> T
// ---@class ModelMorph
// ---@alias DragAndDropMode integer
// --- tolua++ library global object
// ---@class tolua
// --- Cast an object to a specific type
// ---@param object any
// ---@param typeName string
// ---@return any
// --- Get the type name of an object
// ---@param object any
// ---@return string
// -- =============================================================================
// -- Coroutine Extensions (Urho3D)
// -- =============================================================================
// -- These are custom extensions to Lua's standard coroutine library provided by Urho3D
// ---@class coroutine : table
// ---@field start fun(func: function): boolean, any
// ---@field sleep fun(time: number): any
// ---@field update fun(steptime: number)
// ---@field waitevent fun(event: string): any
// ---@field sendevent fun(event: string)
// --- Start a new coroutine immediately
// ---@param func function # The function to run in the coroutine
// ---@return boolean success, any ... # Returns the result of coroutine.resume()
// --- Suspend the current coroutine for a specified time
// ---@param time number # Time to sleep in seconds
// ---@return any ... # Returns when the coroutine is resumed after the specified time
// --- Update all sleeping coroutines (internal use, called by the engine)
// ---@param steptime number # Time step in seconds
// --- Wait for a specific event in the current coroutine
// ---@param event string # The event name to wait for
// ---@return any ... # Returns when the event is sent via coroutine.sendevent()
// --- Send an event to wake up all coroutines waiting for it
// ---@param event string # The event name to send
// -- =============================================================================
// -- Model Extensions (Missing from auto-generated definitions)
// -- =============================================================================
// ---@class Model
// ---@field SetVertexBuffers fun(self: Model, buffers: VertexBuffer[], morphRangeStarts: integer[], morphRangeCounts: integer[]): boolean
// --- Set vertex buffers with morph range data
// ---@param buffers VertexBuffer[] # Array of vertex buffers
// ---@param morphRangeStarts integer[] # Starting indices for morph ranges
// ---@param morphRangeCounts integer[] # Counts for morph ranges
// ---@return boolean # True if successful
// -- =============================================================================
// -- TileMap2D Extensions (Fix output parameter return values)
// -- =============================================================================
// ---@class TileMap2D
// --- Convert world position to tile index (returns 3 values: success, x, y)
// --- Note: In Lua, output parameters (int*) become additional return values
// ---@param position Vector2 # World position
// ---@return boolean # True if position is within map bounds
// ---@return integer # Tile x index (0 if out of bounds)
// ---@return integer # Tile y index (0 if out of bounds)
// -- =============================================================================
// -- Internal Rendering Types (not exported to Lua but referenced in events)
// -- =============================================================================
// --- Internal rendering view class (not directly usable in Lua)
// --- Referenced in graphics events: BeginViewUpdate, EndViewUpdate, etc.
// ---@class View
// --- SDL event structure (from SDL library, opaque in Lua)
// --- Referenced in SDLRawInputEvent
// ---@class SDL_Event
// -- =============================================================================
// -- Common Module (Global utility functions for cloud services)
// -- =============================================================================
// ---@class common Common utility module for cloud services
// --- Get the current map/game name
// ---@return string mapName The current map/game identifier
// --- Get the current user's ID
// ---@return integer userId The current player's user ID (int64)
// --- Get the opaque JSON payload supplied by the host runtime environment
// ---@return string extraJson The original JSON string, or an empty string when the host did not provide one
// ---@class LaunchReferrerInfo
// ---@field appId string|nil Mini game id of the game that opened this one
// ---@field extraData table|nil extraData passed to navigateToMiniProgram / navigateBackMiniProgram
// ---@class LaunchOptions
// ---@field query table<string, string>|nil Launch query, e.g. query.sceneParam
// ---@field referrerInfo LaunchReferrerInfo|nil Present only when another game opened this one
// --- Get the current entry options from the host (cold start, or the latest hot start).
// --- Fields may be missing; new host fields appear as extra keys.
// ---@return LaunchOptions options An empty table when the host provides nothing
// ---@class ProjectLaunchOptions
// ---@field project_id string Target project ID. Both fields accept ASCII letters, digits, and -._~+@ as a single path segment.
// ---@field version? string Target version. An omitted or empty version selects the target project's latest tag.
// --- Queue a client Runtime restart into a CDN project. The current script stops before the new bootstrap starts.
// --- The project address, version selection, and the `game` / `project_id` identity follow the target, so cloud
// --- variables, leaderboards, and login use the target project. Other host launch arguments, including container
// --- identity such as `miniapp_id`, are preserved. Unknown option fields are ignored.
// ---@param options ProjectLaunchOptions
// ---@return boolean accepted Whether the launch was queued
// ---@return string? reason One of invalid_options, invalid_project_id, invalid_version, or busy on rejection
// --- Check whether an SDK instance is available; this does not guarantee login.
// ---@return boolean
// --- Authoritative server Unix time in seconds (UTC); 0 until the server time is known.
// --- Changing the device clock does not affect it.
// ---@return integer
// ---@class DeviceOrientationRequest
// ---@field value "portrait"|"landscape"
// ---@field onSuccess? fun()
// ---@field onError? fun(err: { errMsg: string })
// ---@class DeviceOrientationChangeResult
// ---@field value "portrait"|"landscape"|"landscapeReverse" landscapeReverse is reported when the display is flipped; not a set target
// --- Request a host orientation change. onSuccess means the request was accepted, not that the backbuffer has swapped.
// --- Landscape allows both landscape sides on iOS and Android and respects the user's rotation lock.
// ---@param options DeviceOrientationRequest
// ---@return nil
// --- Listen for device orientation changes. A new listener replaces the previous one; pass nil to clear it.
// ---@param listener fun(res: DeviceOrientationChangeResult)|nil
// ---@return nil
// -- =============================================================================
// -- Runtime Preview APIs
// -- =============================================================================
// ---@alias UserNicknameId integer|string
// ---@class UserNicknameInfo
// ---@field userId integer
// ---@field nickname string
// ---@class GetUserNicknameOptions
// ---@field userIds UserNicknameId[] User IDs to query
// ---@field onSuccess? fun(nicknames: UserNicknameInfo[]) Called with results after a successful query
// ---@field onError? fun(errorCode: integer) Called when the query fails
// --- Check whether the application is running in network mode.
// ---@return boolean
// --- Current user ID on the client; same value as clientCloud.userId, 0 when no user is logged in.
// --- The server does not register this function.
// ---@return integer
// --- Query TapTap nicknames for one or more users.
// ---@param options GetUserNicknameOptions
// ---@return nil
// --- Check player text before publishing it. Call inside coroutine.start.
// --- Uses the current login automatically; only a final pass returns true.
// ---@param text string
// ---@return boolean allowed
// ---@return string reason # pass, reject, review, or an error code
// -- =============================================================================
// -- cjson Module (JSON encode/decode, backed by RapidJSON)
// -- =============================================================================
// ---@class cjson
// ---@field _NAME string # Module name ("cjson")
// ---@field _VERSION string # Module version ("1.1.0")
// --- Encode a Lua value to a JSON string.
// --- Tables with consecutive integer keys (1..n) are encoded as JSON arrays;
// --- tables with string keys are encoded as JSON objects.
// --- Maximum nesting depth: 64.
// ---@param value any # The Lua value to encode (table, string, number, boolean, or nil)
// ---@return string # The JSON string
// --- Decode a JSON string into a Lua value.
// --- JSON objects become Lua tables with string keys;
// --- JSON arrays become Lua tables with integer keys starting from 1.
// ---@param json string # The JSON string to decode
// ---@return any # The decoded Lua value
// --- Return a JSON null sentinel value (currently returns nil).
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 5,
      kind: 'alias',
      owner: '',
      name: 'ViewOverride',
      documentation: '',
      invocation: 'global',
      declaration: 'ViewOverride integer',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 8,
      kind: 'class',
      owner: '',
      name: 'CrowdObstacleAvoidanceParams',
      documentation: 'Crowd obstacle avoidance parameters (from Detour library)',
      invocation: 'global',
      declaration: 'CrowdObstacleAvoidanceParams',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 9,
      kind: 'field',
      owner: 'CrowdObstacleAvoidanceParams',
      name: 'velBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'velBias number # Velocity bias',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 10,
      kind: 'field',
      owner: 'CrowdObstacleAvoidanceParams',
      name: 'weightDesVel',
      documentation: '',
      invocation: 'instance',
      declaration: 'weightDesVel number # Desired velocity weight',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 11,
      kind: 'field',
      owner: 'CrowdObstacleAvoidanceParams',
      name: 'weightCurVel',
      documentation: '',
      invocation: 'instance',
      declaration: 'weightCurVel number # Current velocity weight',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 12,
      kind: 'field',
      owner: 'CrowdObstacleAvoidanceParams',
      name: 'weightSide',
      documentation: '',
      invocation: 'instance',
      declaration: 'weightSide number # Side bias weight',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 13,
      kind: 'field',
      owner: 'CrowdObstacleAvoidanceParams',
      name: 'weightToi',
      documentation: '',
      invocation: 'instance',
      declaration: 'weightToi number # Time of impact weight',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 14,
      kind: 'field',
      owner: 'CrowdObstacleAvoidanceParams',
      name: 'horizTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'horizTime number # Horizon time',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 15,
      kind: 'field',
      owner: 'CrowdObstacleAvoidanceParams',
      name: 'gridSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'gridSize integer # Grid size',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 16,
      kind: 'field',
      owner: 'CrowdObstacleAvoidanceParams',
      name: 'adaptiveDivs',
      documentation: '',
      invocation: 'instance',
      declaration: 'adaptiveDivs integer # Adaptive divisions',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 17,
      kind: 'field',
      owner: 'CrowdObstacleAvoidanceParams',
      name: 'adaptiveRings',
      documentation: '',
      invocation: 'instance',
      declaration: 'adaptiveRings integer # Adaptive rings',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 18,
      kind: 'field',
      owner: 'CrowdObstacleAvoidanceParams',
      name: 'adaptiveDepth',
      documentation: '',
      invocation: 'instance',
      declaration: 'adaptiveDepth integer # Adaptive depth',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'CrowdObstacleAvoidanceParams',
      documentation: '',
      invocation: 'global',
      declaration: 'CrowdObstacleAvoidanceParams = {}',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 21,
      kind: 'class',
      owner: '',
      name: 'RefCounted',
      documentation: '',
      invocation: 'global',
      declaration: 'RefCounted',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 22,
      kind: 'value',
      owner: '',
      name: 'RefCounted',
      documentation: '',
      invocation: 'global',
      declaration: 'RefCounted = {}',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 26,
      kind: 'function',
      owner: 'RefCounted',
      name: 'delete',
      documentation:
        'Manually delete the C++ object (tolua++ method)\nThis is needed for objects returned from functions that transfer ownership to Lua',
      invocation: 'instance',
      declaration: 'RefCounted:delete() end',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 29,
      kind: 'class',
      owner: '',
      name: 'EventHandler',
      documentation: 'Internal event handler class (not directly used in Lua scripting)',
      invocation: 'global',
      declaration: 'EventHandler',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 30,
      kind: 'value',
      owner: '',
      name: 'EventHandler',
      documentation: '',
      invocation: 'global',
      declaration: 'EventHandler = {}',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 33,
      kind: 'alias',
      owner: '',
      name: 'EventSender',
      documentation: 'Event sender type alias',
      invocation: 'global',
      declaration: 'EventSender Object',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 35,
      kind: 'class',
      owner: '',
      name: 'LogicComponent',
      documentation: '',
      invocation: 'global',
      declaration: 'LogicComponent : Component',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 36,
      kind: 'value',
      owner: '',
      name: 'LogicComponent',
      documentation: '',
      invocation: 'global',
      declaration: 'LogicComponent = {}',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 38,
      kind: 'alias',
      owner: '',
      name: 'Algorithm',
      documentation: '',
      invocation: 'global',
      declaration: 'Algorithm integer',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 40,
      kind: 'class',
      owner: '',
      name: 'JSONArray',
      documentation: '',
      invocation: 'global',
      declaration: 'JSONArray',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 41,
      kind: 'value',
      owner: '',
      name: 'JSONArray',
      documentation: '',
      invocation: 'global',
      declaration: 'JSONArray = {}',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 43,
      kind: 'class',
      owner: '',
      name: 'JSONObject',
      documentation: '',
      invocation: 'global',
      declaration: 'JSONObject',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 44,
      kind: 'value',
      owner: '',
      name: 'JSONObject',
      documentation: '',
      invocation: 'global',
      declaration: 'JSONObject = {}',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 46,
      kind: 'class',
      owner: '',
      name: 'LuaFile',
      documentation: '',
      invocation: 'global',
      declaration: 'LuaFile : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 47,
      kind: 'value',
      owner: '',
      name: 'LuaFile',
      documentation: '',
      invocation: 'global',
      declaration: 'LuaFile = {}',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 49,
      kind: 'class',
      owner: '',
      name: 'SceneResolver',
      documentation: '',
      invocation: 'global',
      declaration: 'SceneResolver',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 50,
      kind: 'value',
      owner: '',
      name: 'SceneResolver',
      documentation: '',
      invocation: 'global',
      declaration: 'SceneResolver = {}',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 52,
      kind: 'alias',
      owner: '',
      name: 'StringVector',
      documentation: '',
      invocation: 'global',
      declaration: 'StringVector string[]',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 54,
      kind: 'alias',
      owner: '',
      name: 'VariantVector',
      documentation: '',
      invocation: 'global',
      declaration: 'VariantVector Variant[]',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 56,
      kind: 'alias',
      owner: '',
      name: 'SharedPtr<T>',
      documentation: '',
      invocation: 'global',
      declaration: 'SharedPtr<T> T',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 58,
      kind: 'class',
      owner: '',
      name: 'ModelMorph',
      documentation: '',
      invocation: 'global',
      declaration: 'ModelMorph',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 59,
      kind: 'value',
      owner: '',
      name: 'ModelMorph',
      documentation: '',
      invocation: 'global',
      declaration: 'ModelMorph = {}',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 61,
      kind: 'alias',
      owner: '',
      name: 'DragAndDropMode',
      documentation: '',
      invocation: 'global',
      declaration: 'DragAndDropMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 64,
      kind: 'class',
      owner: '',
      name: 'tolua',
      documentation: 'tolua++ library global object',
      invocation: 'global',
      declaration: 'tolua',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 65,
      kind: 'value',
      owner: '',
      name: 'tolua',
      documentation: '',
      invocation: 'global',
      declaration: 'tolua = {}',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 71,
      kind: 'function',
      owner: 'tolua',
      name: 'cast',
      documentation: 'Cast an object to a specific type',
      invocation: 'static',
      declaration: 'tolua.cast(object, typeName) end',
      annotations: ['@param object any', '@param typeName string', '@return any'],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 76,
      kind: 'function',
      owner: 'tolua',
      name: 'type',
      documentation: 'Get the type name of an object',
      invocation: 'static',
      declaration: 'tolua.type(object) end',
      annotations: ['@param object any', '@return string'],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 83,
      kind: 'class',
      owner: '',
      name: 'coroutine',
      documentation: '',
      invocation: 'global',
      declaration: 'coroutine : table',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 84,
      kind: 'field',
      owner: 'coroutine',
      name: 'start',
      documentation: '',
      invocation: 'instance',
      declaration: 'start fun(func: function): boolean, any',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 85,
      kind: 'field',
      owner: 'coroutine',
      name: 'sleep',
      documentation: '',
      invocation: 'instance',
      declaration: 'sleep fun(time: number): any',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 86,
      kind: 'field',
      owner: 'coroutine',
      name: 'update',
      documentation: '',
      invocation: 'instance',
      declaration: 'update fun(steptime: number)',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 87,
      kind: 'field',
      owner: 'coroutine',
      name: 'waitevent',
      documentation: '',
      invocation: 'instance',
      declaration: 'waitevent fun(event: string): any',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 88,
      kind: 'field',
      owner: 'coroutine',
      name: 'sendevent',
      documentation: '',
      invocation: 'instance',
      declaration: 'sendevent fun(event: string)',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 89,
      kind: 'value',
      owner: '',
      name: 'coroutine',
      documentation: '',
      invocation: 'global',
      declaration: 'coroutine = {}',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 94,
      kind: 'function',
      owner: 'coroutine',
      name: 'start',
      documentation: 'Start a new coroutine immediately',
      invocation: 'static',
      declaration: 'coroutine.start(func) end',
      annotations: [
        '@param func function # The function to run in the coroutine',
        '@return boolean success, any ... # Returns the result of coroutine.resume()',
      ],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 99,
      kind: 'function',
      owner: 'coroutine',
      name: 'sleep',
      documentation: 'Suspend the current coroutine for a specified time',
      invocation: 'static',
      declaration: 'coroutine.sleep(time) end',
      annotations: [
        '@param time number # Time to sleep in seconds',
        '@return any ... # Returns when the coroutine is resumed after the specified time',
      ],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 103,
      kind: 'function',
      owner: 'coroutine',
      name: 'update',
      documentation: 'Update all sleeping coroutines (internal use, called by the engine)',
      invocation: 'static',
      declaration: 'coroutine.update(steptime) end',
      annotations: ['@param steptime number # Time step in seconds'],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 108,
      kind: 'function',
      owner: 'coroutine',
      name: 'waitevent',
      documentation: 'Wait for a specific event in the current coroutine',
      invocation: 'static',
      declaration: 'coroutine.waitevent(event) end',
      annotations: [
        '@param event string # The event name to wait for',
        '@return any ... # Returns when the event is sent via coroutine.sendevent()',
      ],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 112,
      kind: 'function',
      owner: 'coroutine',
      name: 'sendevent',
      documentation: 'Send an event to wake up all coroutines waiting for it',
      invocation: 'static',
      declaration: 'coroutine.sendevent(event) end',
      annotations: ['@param event string # The event name to send'],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 118,
      kind: 'class',
      owner: '',
      name: 'Model',
      documentation: '',
      invocation: 'global',
      declaration: 'Model',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 119,
      kind: 'field',
      owner: 'Model',
      name: 'SetVertexBuffers',
      documentation: '',
      invocation: 'instance',
      declaration:
        'SetVertexBuffers fun(self: Model, buffers: VertexBuffer[], morphRangeStarts: integer[], morphRangeCounts: integer[]): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 126,
      kind: 'function',
      owner: 'Model',
      name: 'SetVertexBuffers',
      documentation: 'Set vertex buffers with morph range data',
      invocation: 'instance',
      declaration: 'Model:SetVertexBuffers(buffers, morphRangeStarts, morphRangeCounts) end',
      annotations: [
        '@param buffers VertexBuffer[] # Array of vertex buffers',
        '@param morphRangeStarts integer[] # Starting indices for morph ranges',
        '@param morphRangeCounts integer[] # Counts for morph ranges',
        '@return boolean # True if successful',
      ],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 132,
      kind: 'class',
      owner: '',
      name: 'TileMap2D',
      documentation: '',
      invocation: 'global',
      declaration: 'TileMap2D',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 140,
      kind: 'function',
      owner: 'TileMap2D',
      name: 'PositionToTileIndex',
      documentation:
        'Convert world position to tile index (returns 3 values: success, x, y)\nNote: In Lua, output parameters (int*) become additional return values',
      invocation: 'instance',
      declaration: 'TileMap2D:PositionToTileIndex(position) end',
      annotations: [
        '@param position Vector2 # World position',
        '@return boolean # True if position is within map bounds',
        '@return integer # Tile x index (0 if out of bounds)',
        '@return integer # Tile y index (0 if out of bounds)',
      ],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 148,
      kind: 'class',
      owner: '',
      name: 'View',
      documentation:
        'Internal rendering view class (not directly usable in Lua)\nReferenced in graphics events: BeginViewUpdate, EndViewUpdate, etc.',
      invocation: 'global',
      declaration: 'View',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 149,
      kind: 'value',
      owner: '',
      name: 'View',
      documentation: '',
      invocation: 'global',
      declaration: 'View = {}',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 153,
      kind: 'class',
      owner: '',
      name: 'SDL_Event',
      documentation:
        'SDL event structure (from SDL library, opaque in Lua)\nReferenced in SDLRawInputEvent',
      invocation: 'global',
      declaration: 'SDL_Event',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 154,
      kind: 'value',
      owner: '',
      name: 'SDL_Event',
      documentation: '',
      invocation: 'global',
      declaration: 'SDL_Event = {}',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 160,
      kind: 'class',
      owner: '',
      name: 'common',
      documentation: '',
      invocation: 'global',
      declaration: 'common Common utility module for cloud services',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 161,
      kind: 'value',
      owner: '',
      name: 'common',
      documentation: '',
      invocation: 'global',
      declaration: 'common = {}',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 165,
      kind: 'function',
      owner: 'common',
      name: 'get_map_name',
      documentation: 'Get the current map/game name',
      invocation: 'static',
      declaration: 'common.get_map_name() end',
      annotations: ['@return string mapName The current map/game identifier'],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 169,
      kind: 'function',
      owner: 'common',
      name: 'get_user_id',
      documentation: "Get the current user's ID",
      invocation: 'static',
      declaration: 'common.get_user_id() end',
      annotations: ["@return integer userId The current player's user ID (int64)"],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 173,
      kind: 'function',
      owner: 'common',
      name: 'get_env_extra',
      documentation: 'Get the opaque JSON payload supplied by the host runtime environment',
      invocation: 'static',
      declaration: 'common.get_env_extra() end',
      annotations: [
        '@return string extraJson The original JSON string, or an empty string when the host did not provide one',
      ],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 175,
      kind: 'class',
      owner: '',
      name: 'LaunchReferrerInfo',
      documentation: '',
      invocation: 'global',
      declaration: 'LaunchReferrerInfo',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 176,
      kind: 'field',
      owner: 'LaunchReferrerInfo',
      name: 'appId',
      documentation: '',
      invocation: 'instance',
      declaration: 'appId string|nil Mini game id of the game that opened this one',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 177,
      kind: 'field',
      owner: 'LaunchReferrerInfo',
      name: 'extraData',
      documentation: '',
      invocation: 'instance',
      declaration:
        'extraData table|nil extraData passed to navigateToMiniProgram / navigateBackMiniProgram',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 179,
      kind: 'class',
      owner: '',
      name: 'LaunchOptions',
      documentation: '',
      invocation: 'global',
      declaration: 'LaunchOptions',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 180,
      kind: 'field',
      owner: 'LaunchOptions',
      name: 'query',
      documentation: '',
      invocation: 'instance',
      declaration: 'query table<string, string>|nil Launch query, e.g. query.sceneParam',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 181,
      kind: 'field',
      owner: 'LaunchOptions',
      name: 'referrerInfo',
      documentation: '',
      invocation: 'instance',
      declaration:
        'referrerInfo LaunchReferrerInfo|nil Present only when another game opened this one',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 186,
      kind: 'function',
      owner: 'common',
      name: 'get_launch_options',
      documentation:
        'Get the current entry options from the host (cold start, or the latest hot start).\nFields may be missing; new host fields appear as extra keys.',
      invocation: 'static',
      declaration: 'common.get_launch_options() end',
      annotations: ['@return LaunchOptions options An empty table when the host provides nothing'],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 188,
      kind: 'class',
      owner: '',
      name: 'ProjectLaunchOptions',
      documentation: '',
      invocation: 'global',
      declaration: 'ProjectLaunchOptions',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 189,
      kind: 'field',
      owner: 'ProjectLaunchOptions',
      name: 'project_id',
      documentation: '',
      invocation: 'instance',
      declaration:
        'project_id string Target project ID. Both fields accept ASCII letters, digits, and -._~+@ as a single path segment.',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 190,
      kind: 'field',
      owner: 'ProjectLaunchOptions',
      name: 'version?',
      documentation: '',
      invocation: 'instance',
      declaration:
        "version? string Target version. An omitted or empty version selects the target project's latest tag.",
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 199,
      kind: 'function',
      owner: 'common',
      name: 'launch_project',
      documentation:
        'Queue a client Runtime restart into a CDN project. The current script stops before the new bootstrap starts.\nThe project address, version selection, and the `game` / `project_id` identity follow the target, so cloud\nvariables, leaderboards, and login use the target project. Other host launch arguments, including container\nidentity such as `miniapp_id`, are preserved. Unknown option fields are ignored.',
      invocation: 'static',
      declaration: 'common.launch_project(options) end',
      annotations: [
        '@param options ProjectLaunchOptions',
        '@return boolean accepted Whether the launch was queued',
        '@return string? reason One of invalid_options, invalid_project_id, invalid_version, or busy on rejection',
      ],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 203,
      kind: 'function',
      owner: 'sdk',
      name: 'IsAvailable',
      documentation: 'Check whether an SDK instance is available; this does not guarantee login.',
      invocation: 'instance',
      declaration: 'sdk:IsAvailable() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 208,
      kind: 'function',
      owner: 'common',
      name: 'get_server_time',
      documentation:
        'Authoritative server Unix time in seconds (UTC); 0 until the server time is known.\nChanging the device clock does not affect it.',
      invocation: 'static',
      declaration: 'common.get_server_time() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 210,
      kind: 'class',
      owner: '',
      name: 'DeviceOrientationRequest',
      documentation: '',
      invocation: 'global',
      declaration: 'DeviceOrientationRequest',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 211,
      kind: 'field',
      owner: 'DeviceOrientationRequest',
      name: 'value',
      documentation: '',
      invocation: 'instance',
      declaration: 'value "portrait"|"landscape"',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 212,
      kind: 'field',
      owner: 'DeviceOrientationRequest',
      name: 'onSuccess?',
      documentation: '',
      invocation: 'instance',
      declaration: 'onSuccess? fun()',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 213,
      kind: 'field',
      owner: 'DeviceOrientationRequest',
      name: 'onError?',
      documentation: '',
      invocation: 'instance',
      declaration: 'onError? fun(err: { errMsg: string })',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 215,
      kind: 'class',
      owner: '',
      name: 'DeviceOrientationChangeResult',
      documentation: '',
      invocation: 'global',
      declaration: 'DeviceOrientationChangeResult',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 216,
      kind: 'field',
      owner: 'DeviceOrientationChangeResult',
      name: 'value',
      documentation: '',
      invocation: 'instance',
      declaration:
        'value "portrait"|"landscape"|"landscapeReverse" landscapeReverse is reported when the display is flipped; not a set target',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 222,
      kind: 'function',
      owner: 'common',
      name: 'setDeviceOrientation',
      documentation:
        "Request a host orientation change. onSuccess means the request was accepted, not that the backbuffer has swapped.\nLandscape allows both landscape sides on iOS and Android and respects the user's rotation lock.",
      invocation: 'static',
      declaration: 'common.setDeviceOrientation(options) end',
      annotations: ['@param options DeviceOrientationRequest', '@return nil'],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 227,
      kind: 'function',
      owner: 'common',
      name: 'onDeviceOrientationChange',
      documentation:
        'Listen for device orientation changes. A new listener replaces the previous one; pass nil to clear it.',
      invocation: 'static',
      declaration: 'common.onDeviceOrientationChange(listener) end',
      annotations: ['@param listener fun(res: DeviceOrientationChangeResult)|nil', '@return nil'],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 233,
      kind: 'alias',
      owner: '',
      name: 'UserNicknameId',
      documentation: '',
      invocation: 'global',
      declaration: 'UserNicknameId integer|string',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 235,
      kind: 'class',
      owner: '',
      name: 'UserNicknameInfo',
      documentation: '',
      invocation: 'global',
      declaration: 'UserNicknameInfo',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 236,
      kind: 'field',
      owner: 'UserNicknameInfo',
      name: 'userId',
      documentation: '',
      invocation: 'instance',
      declaration: 'userId integer',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 237,
      kind: 'field',
      owner: 'UserNicknameInfo',
      name: 'nickname',
      documentation: '',
      invocation: 'instance',
      declaration: 'nickname string',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 239,
      kind: 'class',
      owner: '',
      name: 'GetUserNicknameOptions',
      documentation: '',
      invocation: 'global',
      declaration: 'GetUserNicknameOptions',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 240,
      kind: 'field',
      owner: 'GetUserNicknameOptions',
      name: 'userIds',
      documentation: '',
      invocation: 'instance',
      declaration: 'userIds UserNicknameId[] User IDs to query',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 241,
      kind: 'field',
      owner: 'GetUserNicknameOptions',
      name: 'onSuccess?',
      documentation: '',
      invocation: 'instance',
      declaration:
        'onSuccess? fun(nicknames: UserNicknameInfo[]) Called with results after a successful query',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 242,
      kind: 'field',
      owner: 'GetUserNicknameOptions',
      name: 'onError?',
      documentation: '',
      invocation: 'instance',
      declaration: 'onError? fun(errorCode: integer) Called when the query fails',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 246,
      kind: 'function',
      owner: '',
      name: 'IsNetworkMode',
      documentation: 'Check whether the application is running in network mode.',
      invocation: 'global',
      declaration: 'IsNetworkMode() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 251,
      kind: 'function',
      owner: '',
      name: 'GetUserId',
      documentation:
        'Current user ID on the client; same value as clientCloud.userId, 0 when no user is logged in.\nThe server does not register this function.',
      invocation: 'global',
      declaration: 'GetUserId() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 256,
      kind: 'function',
      owner: '',
      name: 'GetUserNickname',
      documentation: 'Query TapTap nicknames for one or more users.',
      invocation: 'global',
      declaration: 'GetUserNickname(options) end',
      annotations: ['@param options GetUserNicknameOptions', '@return nil'],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 263,
      kind: 'function',
      owner: '',
      name: 'CheckText',
      documentation:
        'Check player text before publishing it. Call inside coroutine.start.\nUses the current login automatically; only a final pass returns true.',
      invocation: 'global',
      declaration: 'CheckText(text) end',
      annotations: [
        '@param text string',
        '@return boolean allowed',
        '@return string reason # pass, reject, review, or an error code',
      ],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 269,
      kind: 'class',
      owner: '',
      name: 'cjson',
      documentation: '',
      invocation: 'global',
      declaration: 'cjson',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 270,
      kind: 'field',
      owner: 'cjson',
      name: '_NAME',
      documentation: '',
      invocation: 'instance',
      declaration: '_NAME string # Module name ("cjson")',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 271,
      kind: 'field',
      owner: 'cjson',
      name: '_VERSION',
      documentation: '',
      invocation: 'instance',
      declaration: '_VERSION string # Module version ("1.1.0")',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 272,
      kind: 'value',
      owner: '',
      name: 'cjson',
      documentation: '',
      invocation: 'global',
      declaration: 'cjson = {}',
      annotations: [],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 280,
      kind: 'function',
      owner: 'cjson',
      name: 'encode',
      documentation:
        'Encode a Lua value to a JSON string.\nTables with consecutive integer keys (1..n) are encoded as JSON arrays;\ntables with string keys are encoded as JSON objects.\nMaximum nesting depth: 64.',
      invocation: 'static',
      declaration: 'cjson.encode(value) end',
      annotations: [
        '@param value any # The Lua value to encode (table, string, number, boolean, or nil)',
        '@return string # The JSON string',
      ],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 287,
      kind: 'function',
      owner: 'cjson',
      name: 'decode',
      documentation:
        'Decode a JSON string into a Lua value.\nJSON objects become Lua tables with string keys;\nJSON arrays become Lua tables with integer keys starting from 1.',
      invocation: 'static',
      declaration: 'cjson.decode(json) end',
      annotations: [
        '@param json string # The JSON string to decode',
        '@return any # The decoded Lua value',
      ],
    },
    {
      source: '.emmylua/__manual_types.d.lua',
      line: 291,
      kind: 'function',
      owner: 'cjson',
      name: 'null',
      documentation: 'Return a JSON null sentinel value (currently returns nil).',
      invocation: 'static',
      declaration: 'cjson.null() end',
      annotations: ['@return nil'],
    },
  ]
}
