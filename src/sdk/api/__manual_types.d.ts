/** @noSelf */
declare module 'maker/internal' {
  type ViewOverride = number
  interface CrowdObstacleAvoidanceParams {
    velBias: number
    weightDesVel: number
    weightCurVel: number
    weightSide: number
    weightToi: number
    horizTime: number
    gridSize: number
    adaptiveDivs: number
    adaptiveRings: number
    adaptiveDepth: number
  }
  const CrowdObstacleAvoidanceParams: {}
  interface RefCounted {
    delete(): void
  }
  const RefCounted: {}
  interface EventHandler {}
  const EventHandler: {}
  type EventSender = Object
  interface LogicComponent extends Omit<Component, never> {}
  const LogicComponent: {}
  type Algorithm = number
  interface JSONArray {}
  interface JSONObject {}
  interface LuaFile extends Omit<Resource, never> {}
  const LuaFile: {}
  interface SceneResolver {}
  const SceneResolver: {}
  type StringVector = ReadonlyArray<string>
  type VariantVector = ReadonlyArray<Variant>
  type SharedPtr<T> = T
  interface ModelMorph {}
  type DragAndDropMode = number
  interface tolua {}
  const tolua: {
    /** @noSelf */
    cast(object: unknown, typeName: string): unknown
    /** @noSelf */
    type(object: unknown): string
  }
  interface coroutine {
    start(func: (...args: unknown[]) => unknown): LuaMultiReturn<[boolean, unknown]>
    sleep(time: number): unknown
    update(steptime: number): void
    waitevent(event: string): unknown
    sendevent(event: string): void
  }
  const coroutine: {
    /** @noSelf */
    start(func: (...args: unknown[]) => unknown): boolean
    /** @noSelf */
    sleep(time: number): unknown
    /** @noSelf */
    update(steptime: number): void
    /** @noSelf */
    waitevent(event: string): unknown
    /** @noSelf */
    sendevent(event: string): void
  }
  interface Model {}
  interface TileMap2D {}
  interface View {}
  const View: {}
  interface SDL_Event {}
  const SDL_Event: {}
  interface common {}
  const common: {
    /** @noSelf */
    get_map_name(): string
    /** @noSelf */
    get_user_id(): number
    /** @noSelf */
    get_env_extra(): string
    /** @noSelf */
    get_launch_options(): LaunchOptions
    /** @noSelf */
    launch_project(options: ProjectLaunchOptions): LuaMultiReturn<[boolean, string | undefined]>
    /** @noSelf */
    get_server_time(): number
    /** @noSelf */
    setDeviceOrientation(options: DeviceOrientationRequest): undefined
    /** @noSelf */
    onDeviceOrientationChange(
      listener: ((this: void, res: DeviceOrientationChangeResult) => void) | undefined,
    ): undefined
  }
  interface LaunchReferrerInfo {
    appId: string | undefined
    extraData: Record<string | number, unknown> | undefined
  }
  interface LaunchOptions {
    query: Record<string, string> | undefined
    referrerInfo: LaunchReferrerInfo | undefined
  }
  interface ProjectLaunchOptions {
    project_id: string
    version?: string
  }
  interface DeviceOrientationRequest {
    value: 'portrait' | 'landscape'
    onSuccess?: (this: void) => void
    onError?: (this: void, err: { errMsg: string }) => void
  }
  interface DeviceOrientationChangeResult {
    value: 'portrait' | 'landscape' | 'landscapeReverse'
  }
  type UserNicknameId = number | string
  interface UserNicknameInfo {
    userId: number
    nickname: string
  }
  interface GetUserNicknameOptions {
    userIds: ReadonlyArray<UserNicknameId>
    onSuccess?: (this: void, nicknames: ReadonlyArray<UserNicknameInfo>) => void
    onError?: (this: void, errorCode: number) => void
  }
  function IsNetworkMode(): boolean
  function GetUserId(): number
  function GetUserNickname(options: GetUserNicknameOptions): undefined
  function CheckText(text: string): LuaMultiReturn<[boolean, string]>
  interface cjson {
    _NAME: string
    _VERSION: string
  }
  const cjson: {
    /** @noSelf */
    encode(value: unknown): string
    /** @noSelf */
    decode(json: string): unknown
    /** @noSelf */
    null(): undefined
  }
}
