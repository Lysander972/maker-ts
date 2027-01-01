import { CloudValue, ConnectionInstance, type Connection } from './services.js'
import * as Raw from 'maker/internal'
import { checkSdkReturn } from './checkSdkReturn.js'
import { Option } from 'static-oop-for-aot'

export type AchievementOperation = 'unlock' | 'increment'
export type AchievementType = 'normal' | 'platinum'
export type LeaderboardCollection = 'public' | 'friends'
export type VibrationStrength = 'light' | 'medium' | 'heavy'

export interface AchievementResult {
  readonly operation: AchievementOperation
  readonly achievementId: string
  readonly achievementName: string
  readonly achievementType: AchievementType
  readonly currentStep: number
}
export interface AchievementError {
  readonly achievementId: string
  readonly message: string
}
export interface AchievementListener {
  onSuccess(result: AchievementResult): void
  onFailure(code: number, error: AchievementError): void
}
export interface RewardVideoAdResult {
  readonly success: boolean
  readonly code: number
  readonly message: string
  readonly extra: string
}
export interface NativeExitMenuRect {
  readonly left: number
  readonly top: number
  readonly right: number
  readonly bottom: number
}
export interface LeaderboardScore {
  readonly leaderboardId: string
  readonly score: number
}
export interface LeaderboardListener {
  onSuccess(data: Option<LeaderboardData>): void
  onFailure(code: number, message: string): void
}
export interface LeaderboardData {
  text(key: string): Option<string>
  number(key: string): Option<number>
  flag(key: string): Option<boolean>
}
function leaderboardData(data: Record<string | number, unknown>): LeaderboardData {
  return {
    text(key: string): Option<string> {
      const value = data[key]
      return typeof value === 'string' ? Option.Some(value) : Option.None()
    },
    number(key: string): Option<number> {
      const value = data[key]
      return typeof value === 'number' ? Option.Some(value) : Option.None()
    },
    flag(key: string): Option<boolean> {
      const value = data[key]
      return typeof value === 'boolean' ? Option.Some(value) : Option.None()
    },
  }
}
function leaderboardCallbacks(listener: LeaderboardListener): Raw.LeaderboardCallbacks {
  return {
    onSuccess: (data) => {
      listener.onSuccess(Option.fromUndefined(data).map(leaderboardData))
    },
    onFailure: (code, message) => {
      listener.onFailure(code, message)
    },
  }
}
export class EventProperties {
  private readonly entries: Record<string, string | number | boolean> = {}
  public text(name: string, value: string): this {
    this.entries[name] = value
    return this
  }
  public number(name: string, value: number): this {
    this.entries[name] = value
    return this
  }
  public flag(name: string, value: boolean): this {
    this.entries[name] = value
    return this
  }
  public send(name: string, ...options: [callback?: LogEventCallback]): boolean {
    return checkSdkReturn(
      Raw.sdk.LogEvent(name, this.entries, ...options),
      'SDK:LogEvent .emmylua/Achievement.d.lua:81 #1',
      { kind: 'boolean' },
    )
  }
}
export type LogEventCallback = (this: void, code: number, message: string) => void

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class PlatformSdk {
  private constructor() {}
  public static isAvailable(): boolean {
    return checkSdkReturn(
      Raw.sdk.IsAvailable(),
      'sdk:IsAvailable .emmylua/__manual_types.d.lua:202 #1',
      { kind: 'boolean' },
    )
  }
  public static setAchievementToastEnabled(enabled: boolean): void {
    Raw.sdk.SetAchievementToastEnabled(enabled)
  }
  public static showAchievements(): void {
    Raw.sdk.ShowAchievements()
  }
  public static unlockAchievement(achievementId: string): void {
    Raw.sdk.UnlockAchievement(achievementId)
  }
  public static incrementAchievement(achievementId: string, steps: number): void {
    Raw.sdk.IncrementAchievement(achievementId, steps)
  }
  public static registerAchievementListener(listener: AchievementListener): void {
    Raw.sdk.RegisterAchievementListener({
      onSuccess: (result) => {
        listener.onSuccess({
          operation: result.operation,
          achievementId: result.achievementId,
          achievementName: result.achievementName,
          achievementType: result.achievementType,
          currentStep: result.currentStep,
        })
      },
      onFailure: (code, error) => {
        listener.onFailure(code, { achievementId: error.achievementId, message: error.message })
      },
    })
  }
  public static unregisterAchievementListener(): void {
    Raw.sdk.UnregisterAchievementListener()
  }
  public static showRewardVideoAd(
    callback: (this: void, result: RewardVideoAdResult) => void,
  ): boolean {
    return checkSdkReturn(
      Raw.sdk.ShowRewardVideoAd((result) => {
        callback({
          success: result.success,
          code: result.code,
          message: result.msg,
          extra: result.extra,
        })
      }),
      'SDK:ShowRewardVideoAd .emmylua/Achievement.d.lua:61 #1',
      { kind: 'boolean' },
    )
  }
  public static vibrateShort(...options: [strength?: VibrationStrength]): boolean {
    return checkSdkReturn(
      Raw.sdk.VibrateShort(...options),
      'SDK:VibrateShort .emmylua/Achievement.d.lua:66 #1',
      { kind: 'boolean' },
    )
  }
  public static vibrateLong(): boolean {
    return checkSdkReturn(
      Raw.sdk.VibrateLong(),
      'SDK:VibrateLong .emmylua/Achievement.d.lua:70 #1',
      { kind: 'boolean' },
    )
  }
  public static nativeExitMenuRect(): Option<NativeExitMenuRect> {
    const rect = checkSdkReturn(
      Raw.sdk.GetNativeExitMenuRect(),
      'SDK:GetNativeExitMenuRect .emmylua/Achievement.d.lua:74 #1',
      {
        kind: 'union',
        alternatives: [
          {
            kind: 'NativeExitMenuRect',
            classes: ['NativeExitMenuRect'],
            fields: {
              left: { kind: 'number' },
              top: { kind: 'number' },
              right: { kind: 'number' },
              bottom: { kind: 'number' },
            },
          },
          { kind: 'nil' },
        ],
      },
    )
    return Option.fromUndefined(rect).map((value) => ({
      left: value.left,
      top: value.top,
      right: value.right,
      bottom: value.bottom,
    }))
  }
  public static logEvent(name: string, callback: LogEventCallback): boolean {
    return checkSdkReturn(
      Raw.sdk.LogEvent(name, callback),
      'SDK:LogEvent .emmylua/Achievement.d.lua:82 #1',
      { kind: 'boolean' },
    )
  }
  private static get collections() {
    return Raw.sdk.LeaderboardCollection
  }
  public static publicLeaderboard(): LeaderboardCollection {
    return this.collections.PUBLIC
  }
  public static friendsLeaderboard(): LeaderboardCollection {
    return this.collections.FRIENDS
  }
  public static openLeaderboard(
    id: string,
    collection: LeaderboardCollection,
    listener: LeaderboardListener,
  ): boolean {
    return checkSdkReturn(
      Raw.sdk.OpenLeaderboard(id, collection, leaderboardCallbacks(listener)),
      'SDK:OpenLeaderboard .emmylua/Leaderboard.d.lua:25 #1',
      { kind: 'boolean' },
    )
  }
  public static submitLeaderboardScores(
    scores: readonly LeaderboardScore[],
    listener: LeaderboardListener,
  ): boolean {
    const entries: Raw.LeaderboardScoreInput[] = scores.map((item): Raw.LeaderboardScoreInput => ({
      leaderboardId: item.leaderboardId,
      score: item.score,
    }))
    return checkSdkReturn(
      Raw.sdk.SubmitLeaderboardScores(entries, leaderboardCallbacks(listener)),
      'SDK:SubmitLeaderboardScores .emmylua/Leaderboard.d.lua:32 #1',
      { kind: 'boolean' },
    )
  }
  public static loadLeaderboardScores(
    id: string,
    collection: LeaderboardCollection,
    listener: LeaderboardListener,
    continuationToken?: string,
    maxSize?: number,
    periodToken?: string,
  ): boolean {
    return checkSdkReturn(
      Raw.sdk.LoadLeaderboardScores(
        id,
        continuationToken,
        maxSize,
        collection,
        periodToken,
        leaderboardCallbacks(listener),
      ),
      'SDK:LoadLeaderboardScores .emmylua/Leaderboard.d.lua:42 #1',
      { kind: 'boolean' },
    )
  }
  public static loadCurrentPlayerLeaderboardScore(
    id: string,
    collection: LeaderboardCollection,
    listener: LeaderboardListener,
    periodToken?: string,
  ): boolean {
    return checkSdkReturn(
      Raw.sdk.LoadCurrentPlayerLeaderboardScore(
        id,
        collection,
        periodToken,
        leaderboardCallbacks(listener),
      ),
      'SDK:LoadCurrentPlayerLeaderboardScore .emmylua/Leaderboard.d.lua:50 #1',
      { kind: 'boolean' },
    )
  }
  public static loadPlayerCenteredLeaderboardScores(
    id: string,
    collection: LeaderboardCollection,
    listener: LeaderboardListener,
    maxCount?: number,
  ): boolean {
    return checkSdkReturn(
      Raw.sdk.LoadPlayerCenteredLeaderboardScores(
        id,
        collection,
        maxCount,
        leaderboardCallbacks(listener),
      ),
      'SDK:LoadPlayerCenteredLeaderboardScores .emmylua/Leaderboard.d.lua:58 #1',
      { kind: 'boolean' },
    )
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export interface OrderCursor {
  readonly createdAt: string
  readonly orderId: string
}
export interface OrderQuery {
  readonly startTime: Option<number>
  readonly endTime: Option<number>
  readonly pageSize: Option<number>
  readonly cursor: Option<OrderCursor>
}
export type DeliveryStatus = 'pending_delivery' | 'delivered' | 'retrying' | 'failed'
export interface UserOrder {
  readonly orderId: string
  readonly productId: string
  readonly product: Option<CloudValue>
  readonly amount: string
  readonly deliveryStatus: Option<DeliveryStatus>
  readonly createdAt: number
  readonly deliveredAt: Option<number>
}
export interface UserOrders {
  readonly ok: boolean
  readonly totalAmount: Option<string>
  readonly orderCount: Option<string>
  readonly currency: Option<string>
  readonly orders: Option<ReadonlyArray<UserOrder>>
  readonly nextCursor: Option<OrderCursor>
  readonly error: Option<string>
  readonly message: Option<string>
  readonly httpStatus: Option<number>
  readonly retryable: Option<boolean>
}
export interface DeliveryContext {
  readonly orderId: string
  readonly userId: number
  readonly productId: string
  readonly productJson: string
  readonly connection: Option<Connection>
}
function readOrder(order: Raw.ShopUserOrder): UserOrder {
  return {
    orderId: order.orderId,
    productId: order.productId,
    product: Option.fromUndefined(order.product).map((value) => CloudValue.wrap(value)),
    amount: order.amount,
    deliveryStatus: Option.fromUndefined(order.deliveryStatus),
    createdAt: order.createdAt,
    deliveredAt: Option.fromUndefined(order.deliveredAt),
  }
}
function readOrders(result: Raw.ShopUserOrdersResult): UserOrders {
  return {
    ok: result.ok,
    totalAmount: Option.fromUndefined(result.totalAmount),
    orderCount: Option.fromUndefined(result.orderCount),
    currency: Option.fromUndefined(result.currency),
    orders: Option.fromUndefined(result.orders).map((items) =>
      items.map((item) => readOrder(item)),
    ),
    nextCursor: Option.fromUndefined(result.nextCursor).map((cursor) => ({
      createdAt: cursor.createdAt,
      orderId: cursor.orderId,
    })),
    error: Option.fromUndefined(result.error),
    message: Option.fromUndefined(result.message),
    httpStatus: Option.fromUndefined(result.httpStatus),
    retryable: Option.fromUndefined(result.retryable),
  }
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class Shop {
  private constructor() {}
  public static getUserOrders(
    userId: number,
    callback: (this: void, result: UserOrders) => void,
  ): void
  public static getUserOrders(
    userId: number,
    query: OrderQuery,
    callback: (this: void, result: UserOrders) => void,
  ): void
  public static getUserOrders(
    userId: number,
    ...args:
      | [callback: (this: void, result: UserOrders) => void]
      | [query: OrderQuery, callback: (this: void, result: UserOrders) => void]
  ): void {
    if (args.length === 1) {
      const [callback] = args
      Raw.Shop.getUserOrders(userId, (result) => {
        callback(readOrders(result))
      })
      return
    }
    const [query, callback] = args
    const options: Raw.ShopUserOrdersOptions = {}
    if (query.startTime.isSome()) options.startTime = query.startTime.value
    if (query.endTime.isSome()) options.endTime = query.endTime.value
    if (query.pageSize.isSome()) options.pageSize = query.pageSize.value
    if (query.cursor.isSome())
      options.cursor = {
        createdAt: query.cursor.value.createdAt,
        orderId: query.cursor.value.orderId,
      }
    Raw.Shop.getUserOrders(userId, options, (result) => {
      callback(readOrders(result))
    })
  }
  public static onDeliver(callback: (this: void, delivery: DeliveryContext) => void): void {
    ;(Raw.Shop satisfies Raw.ServerShop).onDeliver((context) => {
      callback({
        orderId: context.orderId,
        userId: context.userId,
        productId: context.productId,
        productJson: context.productJson,
        connection: Option.fromUndefined(context.conn).map((v) => ConnectionInstance.wrap(v)),
      })
    })
  }
}
export interface NicknameInfo {
  readonly userId: number
  readonly nickname: string
}
export interface NicknameListener {
  onSuccess(users: ReadonlyArray<NicknameInfo>): void
  onError(code: number): void
}
export function GetUserNickname(
  ...args: [userIds: ReadonlyArray<number>, listener: NicknameListener]
): void
export function GetUserNickname(
  ...args: [userIds: ReadonlyArray<string>, listener: NicknameListener]
): void
export function GetUserNickname(
  userIds: ReadonlyArray<number | string>,
  listener: NicknameListener,
): void {
  const [result] = Raw.GetUserNickname({
    userIds: userIds satisfies ReadonlyArray<Raw.UserNicknameId>,
    onSuccess: (users) => {
      listener.onSuccess(users.map((user) => ({ userId: user.userId, nickname: user.nickname })))
    },
    onError: (code) => {
      listener.onError(code)
    },
  })
  checkSdkReturn(result, 'GetUserNickname .emmylua/__manual_types.d.lua:255 #1', { kind: 'nil' })
}
export interface LaunchReferrer {
  readonly appId: Option<string>
  readonly extraData: Option<CloudValue>
}
export interface LaunchOptions {
  readonly query: Option<Readonly<Record<string, string>>>
  readonly referrerInfo: Option<LaunchReferrer>
}
export interface OrientationListener {
  onSuccess(): void
  onError(message: string): void
}
export type Orientation = 'portrait' | 'landscape' | 'landscapeReverse'
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */

export class Common {
  private constructor() {}
  public static get_map_name(): string {
    return checkSdkReturn(
      Raw.common.get_map_name(),
      'common.get_map_name .emmylua/__manual_types.d.lua:164 #1',
      { kind: 'string' },
    )
  }
  public static get_user_id(): number {
    return checkSdkReturn(
      Raw.common.get_user_id(),
      'common.get_user_id .emmylua/__manual_types.d.lua:168 #1',
      { kind: 'integer' },
    )
  }
  public static get_env_extra(): string {
    return checkSdkReturn(
      Raw.common.get_env_extra(),
      'common.get_env_extra .emmylua/__manual_types.d.lua:172 #1',
      { kind: 'string' },
    )
  }
  public static get_server_time(): number {
    return checkSdkReturn(
      Raw.common.get_server_time(),
      'common.get_server_time .emmylua/__manual_types.d.lua:207 #1',
      { kind: 'integer' },
    )
  }
  public static get_launch_options(): LaunchOptions {
    const options = checkSdkReturn(
      Raw.common.get_launch_options(),
      'common.get_launch_options .emmylua/__manual_types.d.lua:185 #1',
      {
        kind: 'LaunchOptions',
        classes: ['LaunchOptions'],
        fields: {
          query: {
            kind: 'union',
            alternatives: [
              { kind: 'table', dictionary: { key: { kind: 'string' }, value: { kind: 'string' } } },
              { kind: 'nil' },
            ],
          },
          referrerInfo: {
            kind: 'union',
            alternatives: [
              {
                kind: 'LaunchReferrerInfo',
                classes: ['LaunchReferrerInfo'],
                fields: {
                  appId: { kind: 'union', alternatives: [{ kind: 'string' }, { kind: 'nil' }] },
                  extraData: { kind: 'union', alternatives: [{ kind: 'table' }, { kind: 'nil' }] },
                },
              },
              { kind: 'nil' },
            ],
          },
        },
      },
    )
    return {
      query: Option.fromUndefined(options.query),
      referrerInfo: Option.fromUndefined(options.referrerInfo).map((ref) => ({
        appId: Option.fromUndefined(ref.appId),
        extraData: Option.fromUndefined(ref.extraData).map((data) => CloudValue.wrap(data)),
      })),
    }
  }
  public static launch_project(projectId: string, version?: string): [boolean, Option<string>] {
    const options: Raw.ProjectLaunchOptions = { project_id: projectId }
    if (version !== undefined) options.version = version
    const [ok, error] = Raw.common.launch_project(options)
    return [
      checkSdkReturn(ok, 'common.launch_project .emmylua/__manual_types.d.lua:197 #1', {
        kind: 'boolean',
      }),
      Option.fromUndefined(
        checkSdkReturn(error, 'common.launch_project .emmylua/__manual_types.d.lua:198 #2', {
          kind: 'union',
          alternatives: [{ kind: 'string' }, { kind: 'nil' }],
        }),
      ),
    ]
  }
  public static setDeviceOrientation(
    value: 'portrait' | 'landscape',
    listener: OrientationListener,
  ): void {
    const [result] = Raw.common.setDeviceOrientation({
      value: value,
      onSuccess: () => {
        listener.onSuccess()
      },
      onError: (error) => {
        listener.onError(error.errMsg)
      },
    })
    checkSdkReturn(result, 'common.setDeviceOrientation .emmylua/__manual_types.d.lua:221 #1', {
      kind: 'nil',
    })
  }
  public static onDeviceOrientationChange(
    listener?: (this: void, value: Orientation) => void,
  ): void {
    const [result] = Raw.common.onDeviceOrientationChange(
      listener === undefined
        ? undefined
        : (result) => {
            listener(result.value)
          },
    )
    checkSdkReturn(
      result,
      'common.onDeviceOrientationChange .emmylua/__manual_types.d.lua:226 #1',
      { kind: 'nil' },
    )
  }
}
export const common = Common
