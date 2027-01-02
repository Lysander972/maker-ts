/** @noSelf */
declare module 'maker/internal' {
  type ViewOverride = number
  /** Crowd obstacle avoidance parameters (from Detour library) */
  interface CrowdObstacleAvoidanceParams {
    /** Velocity bias */
    velBias: number
    /** Desired velocity weight */
    weightDesVel: number
    /** Current velocity weight */
    weightCurVel: number
    /** Side bias weight */
    weightSide: number
    /** Time of impact weight */
    weightToi: number
    /** Horizon time */
    horizTime: number
    /** Grid size */
    gridSize: number
    /** Adaptive divisions */
    adaptiveDivs: number
    /** Adaptive rings */
    adaptiveRings: number
    /** Adaptive depth */
    adaptiveDepth: number
  }
  const CrowdObstacleAvoidanceParams: {}
  interface RefCounted {
    /**
     * Manually delete the C++ object (tolua++ method)
     * This is needed for objects returned from functions that transfer ownership to Lua
     */
    delete(): void
  }
  const RefCounted: {}
  /** Internal event handler class (not directly used in Lua scripting) */
  interface EventHandler {}
  const EventHandler: {}
  /** Event sender type alias */
  type EventSender = Object
  interface LogicComponent extends Omit<Component, never> {}
  const LogicComponent: {}
  type Algorithm = number
  interface JSONArray {}
  const JSONArray: {}
  interface JSONObject {}
  const JSONObject: {}
  interface LuaFile extends Omit<Resource, never> {}
  const LuaFile: {}
  interface SceneResolver {}
  const SceneResolver: {}
  type StringVector = ReadonlyArray<string>
  type VariantVector = ReadonlyArray<Variant>
  type SharedPtr<T> = T
  interface ModelMorph {
    /** Morph channel name. Instance weights are controlled through AnimatedModel. */
    name: string
    /** Hash of the morph channel name. */
    nameHash: StringHash | string
  }
  const ModelMorph: {}
  type DragAndDropMode = number
  /** tolua++ library global object */
  interface tolua {}
  const tolua: tolua & {
    /**
     * Cast an object to a specific type
     * @noSelf
     */
    cast(object: unknown, typeName: string): unknown
    /**
     * Get the type name of an object
     * @noSelf
     */
    type(object: unknown): string
  }
  interface coroutine {}
  const coroutine: coroutine & {
    /**
     * Start a new coroutine immediately
     * @param func - The function to run in the coroutine
     * @returns success, any ... # Returns the result of coroutine.resume()
     * @noSelf
     */
    start(func: (this: void, ...args: unknown[]) => unknown): LuaMultiReturn<[boolean, unknown]>
    /**
     * Suspend the current coroutine for a specified time
     * @param time - Time to sleep in seconds
     * @returns ... # Returns when the coroutine is resumed after the specified time
     * @noSelf
     */
    sleep(time: number): unknown
    /**
     * Update all sleeping coroutines (internal use, called by the engine)
     * @param steptime - Time step in seconds
     * @noSelf
     */
    update(steptime: number): void
    /**
     * Wait for a specific event in the current coroutine
     * @param event - The event name to wait for
     * @returns ... # Returns when the event is sent via coroutine.sendevent()
     * @noSelf
     */
    waitevent(event: string): unknown
    /**
     * Send an event to wake up all coroutines waiting for it
     * @param event - The event name to send
     * @noSelf
     */
    sendevent(event: string): void
  }
  /**
   * Internal rendering view class (not directly usable in Lua)
   * Referenced in graphics events: BeginViewUpdate, EndViewUpdate, etc.
   */
  interface View {}
  const View: {}
  /**
   * SDL event structure (from SDL library, opaque in Lua)
   * Referenced in SDLRawInputEvent
   */
  interface SDL_Event {}
  const SDL_Event: {}
  /** Common utility module for cloud services */
  interface common {}
  const common: common & {
    /**
     * Get the current map/game name
     * @returns mapName The current map/game identifier
     * @noSelf
     */
    get_map_name(): string
    /**
     * Get the current user's ID
     * @returns userId The current player's user ID (int64)
     * @noSelf
     */
    get_user_id(): number
    /**
     * Get the opaque JSON payload supplied by the host runtime environment
     * @returns extraJson The original JSON string, or an empty string when the host did not provide one
     * @noSelf
     */
    get_env_extra(): string
    /**
     * Get the current entry options from the host (cold start, or the latest hot start).
     * Fields may be missing; new host fields appear as extra keys.
     * @returns options An empty table when the host provides nothing
     * @noSelf
     */
    get_launch_options(): LaunchOptions
    /**
     * Queue a client Runtime restart into a CDN project. The current script stops before the new bootstrap starts.
     * The project address, version selection, and the `game` / `project_id` identity follow the target, so cloud
     * variables, leaderboards, and login use the target project. Other host launch arguments, including container
     * identity such as `miniapp_id`, are preserved. Unknown option fields are ignored.
     * @returns accepted Whether the launch was queued、reason One of invalid_options, invalid_project_id, invalid_version, or busy on rejection
     * @noSelf
     */
    launch_project(options: ProjectLaunchOptions): LuaMultiReturn<[boolean, string | undefined]>
    /**
     * Authoritative server Unix time in seconds (UTC); 0 until the server time is known.
     * Changing the device clock does not affect it.
     * @noSelf
     */
    get_server_time(): number
    /**
     * Request a host orientation change. onSuccess means the request was accepted, not that the backbuffer has swapped.
     * Landscape allows both landscape sides on iOS and Android and respects the user's rotation lock.
     * @noSelf
     */
    setDeviceOrientation(options: DeviceOrientationRequest): LuaMultiReturn<[undefined]>
    /**
     * Listen for device orientation changes. A new listener replaces the previous one; pass nil to clear it.
     * @noSelf
     */
    onDeviceOrientationChange(
      listener: ((this: void, res: DeviceOrientationChangeResult) => void) | undefined,
    ): LuaMultiReturn<[undefined]>
  }
  interface LaunchReferrerInfo {
    /** Mini game id of the game that opened this one */
    appId: string | undefined
    /** extraData passed to navigateToMiniProgram / navigateBackMiniProgram */
    extraData: Record<string | number, unknown> | undefined
  }
  interface LaunchOptions {
    /** Launch query, e.g. query.sceneParam */
    query: Record<string, string> | undefined
    /** Present only when another game opened this one */
    referrerInfo: LaunchReferrerInfo | undefined
  }
  interface ProjectLaunchOptions {
    /** Target project ID. Both fields accept ASCII letters, digits, and -._~+@ as a single path segment. */
    project_id: string
    /** Target version. An omitted or empty version selects the target project's latest tag. */
    version?: string
  }
  interface DeviceOrientationRequest {
    value: 'portrait' | 'landscape'
    onSuccess?: (this: void) => void
    onError?: (this: void, err: { errMsg: string }) => void
  }
  interface DeviceOrientationChangeResult {
    /** landscapeReverse is reported when the display is flipped; not a set target */
    value: 'portrait' | 'landscape' | 'landscapeReverse'
  }
  type UserNicknameId = number | string
  interface UserNicknameInfo {
    userId: number
    nickname: string
  }
  interface GetUserNicknameOptions {
    /** User IDs to query */
    userIds: ReadonlyArray<UserNicknameId>
    /** Called with results after a successful query */
    onSuccess?: (this: void, nicknames: ReadonlyArray<UserNicknameInfo>) => void
    /** Called when the query fails */
    onError?: (this: void, errorCode: number) => void
  }
  /** Check whether the application is running in network mode. */
  function IsNetworkMode(): boolean
  /**
   * Current user ID on the client; same value as clientCloud.userId, 0 when no user is logged in.
   * The server does not register this function.
   */
  function GetUserId(): number
  /** Query TapTap nicknames for one or more users. */
  function GetUserNickname(options: GetUserNicknameOptions): LuaMultiReturn<[undefined]>
  /**
   * Check player text before publishing it. Call inside coroutine.start.
   * Uses the current login automatically; only a final pass returns true.
   * @returns allowed、reason # pass, reject, review, or an error code
   */
  function CheckText(text: string): LuaMultiReturn<[boolean, string]>
  interface cjson {
    /** Module name ("cjson") */
    _NAME: string
    /** Module version ("1.1.0") */
    _VERSION: string
  }
  const cjson: cjson & {
    /**
     * Encode a Lua value to a JSON string.
     * Tables with consecutive integer keys (1..n) are encoded as JSON arrays;
     * tables with string keys are encoded as JSON objects.
     * Maximum nesting depth: 64.
     * @param value - The Lua value to encode (table, string, number, boolean, or nil)
     * @returns The JSON string
     * @noSelf
     */
    encode(value: unknown): string
    /**
     * Decode a JSON string into a Lua value.
     * JSON objects become Lua tables with string keys;
     * JSON arrays become Lua tables with integer keys starting from 1.
     * @param json - The JSON string to decode
     * @returns The decoded Lua value
     * @noSelf
     */
    decode(json: string): unknown
    /**
     * Return a JSON null sentinel value (currently returns nil).
     * @noSelf
     */
    null(): LuaMultiReturn<[undefined]>
  }
}
