import { CloudValue, type Connection } from './services.js';
import { Option } from 'static-oop-for-aot';
/** 标识成就解锁或进度累加操作。 */
export type AchievementOperation = 'unlock' | 'increment';
/** 区分普通成就和白金成就。 */
export type AchievementType = 'normal' | 'platinum';
/** 排行榜的统计范围，可选公开榜或好友榜。 */
export type LeaderboardCollection = 'public' | 'friends';
/** 短振动的强度，省略时使用 medium。 */
export type VibrationStrength = 'light' | 'medium' | 'heavy';
/** 成就写入成功结果 */
export interface AchievementResult {
    /** 本次完成的操作 */
    readonly operation: AchievementOperation;
    /** 普通成就 achievementId；白金成就透传宿主值，可能为空字符串 */
    readonly achievementId: string;
    /** 成就展示名称 */
    readonly achievementName: string;
    /** 成就类型 */
    readonly achievementType: AchievementType;
    /** 当前累计步数；unlock 固定为 0，increment 为当前累计进度 */
    readonly currentStep: number;
}
/** 成就写入失败信息 */
export interface AchievementError {
    /** 失败请求对应的普通成就 achievementId */
    readonly achievementId: string;
    /** 错误描述 */
    readonly message: string;
}
/** 接收成就写入结果或失败信息。 */
export interface AchievementListener {
    /** 操作成功时接收通知。 */
    onSuccess(result: AchievementResult): void;
    /** 操作失败时接收错误码和失败信息。 */
    onFailure(code: number, error: AchievementError): void;
}
/** 激励视频广告结果 */
export interface RewardVideoAdResult {
    /** 广告是否完整播放 */
    readonly success: boolean;
    /** 结果码：0 完整观看；宿主广告错误码；负数为本地失败，只用于日志 */
    readonly code: number;
    /** 结果消息 */
    readonly message: string;
    /** 广告 SDK 返回的扩展信息 JSON，未返回时为空字符串 */
    readonly extra: string;
}
/** 宿主退出胶囊位置，归一化坐标 (0~1)，左上角为原点 */
export interface NativeExitMenuRect {
    /** 左边界。 */
    readonly left: number;
    /** 上边界。 */
    readonly top: number;
    /** 右边界。 */
    readonly right: number;
    /** 下边界。 */
    readonly bottom: number;
}
/** 向指定排行榜提交的分数。 */
export interface LeaderboardScore {
    /** The leaderboard's leaderboardOpenId (not the management ID) */
    readonly leaderboardId: string;
    /** Must be a Lua integer; time-type leaderboards use milliseconds and require a value greater than 0 */
    readonly score: number;
}
/** 接收排行榜操作的成功结果或错误。 */
export interface LeaderboardListener {
    /** 打开排行榜时 data 为空。查询成功时按平台返回的字段读取数据。 */
    onSuccess(data: Option<LeaderboardData>): void;
    /** Host error codes are passed through unchanged; engine-local errors use -1 */
    onFailure(code: number, message: string): void;
}
/** 按键和预期类型读取平台排行榜的返回数据。 */
export interface LeaderboardData {
    /** 按键读取文本类型的值。 */
    text(key: string): Option<string>;
    /** 按键读取数值类型的值。 */
    number(key: string): Option<number>;
    /** 按键读取布尔类型的值。 */
    flag(key: string): Option<boolean>;
}
/** 累积埋点属性，调用 send 提交事件。 */
export declare class EventProperties {
    private readonly entries;
    /** 添加字符串属性，返回当前对象以便继续添加。 */
    text(name: string, value: string): this;
    /** 添加数值属性，返回当前对象以便继续添加。 */
    number(name: string, value: number): this;
    /** 添加布尔属性，返回当前对象以便继续添加。 */
    flag(name: string, value: boolean): this;
    /**
     * 将已添加的属性随埋点一起提交给宿主，结果通过回调通知。
     * @param name - 事件名，非空 UTF-8 字符串
     * @param options - callback — 最多触发一次；0 表示本地持久化成功
     */
    send(name: string, ...options: [callback?: LogEventCallback]): boolean;
}
/** 埋点交给宿主后的回调，状态码 0 表示本地持久化成功。 */
export type LogEventCallback = (this: void, code: number, message: string) => void;
/**
 * 访问宿主的成就、广告、振动、埋点及排行榜服务。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PlatformSdk {
    private constructor();
    /** 检查宿主 SDK 是否可用。登录状态需单独判断。 */
    static isAvailable(): boolean;
    /** 控制宿主原生成就解锁提示。 */
    static setAchievementToastEnabled(enabled: boolean): void;
    /** 打开当前登录用户的原生成就页面。 */
    static showAchievements(): void;
    /**
     * 解锁一个单步普通成就。
     * @param achievementId - 长度 1..40，仅允许字母、数字、- 和 _
     */
    static unlockAchievement(achievementId: string): void;
    /**
     * 增加普通进度成就的步数。
     * @param achievementId - 长度 1..40，仅允许字母、数字、- 和 _
     * @param steps - 本次增加步数，范围 1..INT_MAX（客户端 Native 接口使用 int）
     */
    static incrementAchievement(achievementId: string, steps: number): void;
    /** 注册当前 Lua 状态的成就 listener；再次注册会替换已有 listener。 */
    static registerAchievementListener(listener: AchievementListener): void;
    /** 移除当前成就 listener。 */
    static unregisterAchievementListener(): void;
    /** 播放激励视频广告。返回 true 只表示请求已受理，是否发奖以回调的 result.success 为准。 */
    static showRewardVideoAd(callback: (this: void, result: RewardVideoAdResult) => void): boolean;
    /** 触发短振动，省略强度时使用 medium。平台不支持时返回 false。 */
    static vibrateShort(...options: [strength?: VibrationStrength]): boolean;
    /** 长震动。不支持的平台返回 false。 */
    static vibrateLong(): boolean;
    /** 返回宿主退出胶囊的归一化矩形，左上角为原点。没有胶囊时返回 Option.None()。 */
    static nativeExitMenuRect(): Option<NativeExitMenuRect>;
    /**
     * 上报 TapDB 埋点，只在手机内嵌宿主有效。返回 true 只表示已转给宿主，结果以回调为准。
     * @param name - 事件名，非空 UTF-8 字符串
     * @param callback - 最多触发一次；0 表示本地持久化成功
     */
    static logEvent(name: string, callback: LogEventCallback): boolean;
    private static get collections();
    /** 返回公开排行榜的范围标识 public。 */
    static publicLeaderboard(): LeaderboardCollection;
    /** 返回好友排行榜的范围标识 friends。 */
    static friendsLeaderboard(): LeaderboardCollection;
    /**
     * Opens the host's native leaderboard panel.
     * @param id - The leaderboard's leaderboardOpenId
     * @param collection - Defaults to "public"
     * @returns true 表示请求已提交。最终结果由监听器通知。
     */
    static openLeaderboard(id: string, collection: LeaderboardCollection, listener: LeaderboardListener): boolean;
    /**
     * Submits scores to one or more leaderboards. Android Embed accepts only 1-5 entries per call.
     * The outer shape of the success data differs by platform: it may be the result array itself or { results = {...} }.
     * @returns true 表示请求已提交。最终结果由监听器通知。
     */
    static submitLeaderboardScores(scores: readonly LeaderboardScore[], listener: LeaderboardListener): boolean;
    /**
     * Loads a leaderboard page by page.
     * @param id - The leaderboard's leaderboardOpenId
     * @param continuationToken - nextContinuationToken from the previous page; None for the first page
     * @param maxSize - Entries per page, defaults to 20
     * @param collection - Defaults to "public"
     * @param periodToken - Period identifier of a periodic leaderboard; None means the platform's default period
     * @returns true 表示请求已提交。最终结果由监听器通知。
     */
    static loadLeaderboardScores(id: string, collection: LeaderboardCollection, listener: LeaderboardListener, continuationToken?: string, maxSize?: number, periodToken?: string): boolean;
    /**
     * Loads the current player's score and rank on a leaderboard.
     * @param id - The leaderboard's leaderboardOpenId
     * @param collection - Defaults to "public"
     * @param periodToken - Period identifier of a periodic leaderboard; None means the platform's default period
     * @returns true 表示请求已提交。最终结果由监听器通知。
     */
    static loadCurrentPlayerLeaderboardScore(id: string, collection: LeaderboardCollection, listener: LeaderboardListener, periodToken?: string): boolean;
    /**
     * Loads a slice of the leaderboard centered on the current player; no pagination.
     * @param id - The leaderboard's leaderboardOpenId
     * @param collection - Defaults to "public"
     * @param maxCount - Number of entries to return, defaults to 20
     * @returns true 表示请求已提交。最终结果由监听器通知。
     */
    static loadPlayerCenteredLeaderboardScores(id: string, collection: LeaderboardCollection, listener: LeaderboardListener, maxCount?: number): boolean;
}
/**
 * 上一页返回的订单游标，翻页时原样传回。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export interface OrderCursor {
    /** Database timestamp returned by the previous page; pass it back unchanged */
    readonly createdAt: string;
    /** Order ID returned by the previous page */
    readonly orderId: string;
}
/** 限定订单时间范围、分页大小和翻页游标。 */
export interface OrderQuery {
    /** Inclusive created-at Unix timestamp in seconds; must be paired with endTime */
    readonly startTime: Option<number>;
    /** Exclusive created-at Unix timestamp in seconds; must be paired with startTime */
    readonly endTime: Option<number>;
    /** Page size from 1 to 100; defaults to 20 */
    readonly pageSize: Option<number>;
    /** Cursor returned by the previous page */
    readonly cursor: Option<OrderCursor>;
}
/** 订单的发货状态，区分待发货、已发货、重试和失败。 */
export type DeliveryStatus = 'pending_delivery' | 'delivered' | 'retrying' | 'failed';
/** 单笔订单的商品、金额和交付记录。 */
export interface UserOrder {
    /** Platform Maker order ID */
    readonly orderId: string;
    /** Merchant SKU ID; use this stable field to identify the product */
    readonly productId: string;
    /** Product snapshot captured when the order was created; its shape follows the historical product configuration and may contain id, name, price, tag, and delivery. Numeric values larger than Lua's exact integer range should be stored as strings by the producer. */
    readonly product: Option<CloudValue>;
    /** Paid amount in CNY yuan, represented as an exact decimal string such as "6.00" */
    readonly amount: string;
    /** Delivery state */
    readonly deliveryStatus: Option<DeliveryStatus>;
    /** Order creation Unix timestamp in seconds */
    readonly createdAt: number;
    /** Delivery completion Unix timestamp in seconds; Option.None() before delivery */
    readonly deliveredAt: Option<number>;
}
/** 订单查询结果。先检查 ok，再读取订单页或错误信息。 */
export interface UserOrders {
    /** Whether the query succeeded */
    readonly ok: boolean;
    /** Total paid amount in CNY yuan for the complete query range */
    readonly totalAmount: Option<string>;
    /** Total verified order count for the complete query range */
    readonly orderCount: Option<string>;
    /** Currency code; currently CNY */
    readonly currency: Option<string>;
    /** Current page of orders */
    readonly orders: Option<ReadonlyArray<UserOrder>>;
    /** Cursor for the next page; Option.None() on the last page */
    readonly nextCursor: Option<OrderCursor>;
    /** Stable error code when ok is false */
    readonly error: Option<string>;
    /** Error description when ok is false */
    readonly message: Option<string>;
    /** Payment-service HTTP status, or 0 for a network error */
    readonly httpStatus: Option<number>;
    /** Whether retrying the query may succeed */
    readonly retryable: Option<boolean>;
}
/** 发货回调收到的订单和当前玩家连接信息。 */
export interface DeliveryContext {
    /** Platform order ID */
    readonly orderId: string;
    /** Maker user ID */
    readonly userId: number;
    /** Merchant SKU ID */
    readonly productId: string;
    /** Product snapshot JSON */
    readonly productJson: string;
    /** 下单玩家当前的连接，离线时为空。 */
    readonly connection: Option<Connection>;
}
/**
 * 服务端订单查询与发货通知。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Shop {
    private constructor();
    /**
     * 按玩家编号查询订单首页，通过回调返回结果。
     * @param userId - Maker user ID
     */
    static getUserOrders(userId: number, callback: (this: void, result: UserOrders) => void): void;
    /**
     * 按时间范围和游标分页查询玩家订单，通过回调返回结果。
     * @param userId - Maker user ID
     */
    static getUserOrders(userId: number, query: OrderQuery, callback: (this: void, result: UserOrders) => void): void;
    /** 注册服务端发货回调，从回调参数读取订单、商品快照和玩家连接。 */
    static onDeliver(callback: (this: void, delivery: DeliveryContext) => void): void;
}
/** 用户编号及其对应的昵称。 */
export interface NicknameInfo {
    /** 用户编号。 */
    readonly userId: number;
    /** The NicknameInfo nickname. */
    readonly nickname: string;
}
/** 接收昵称列表或查询失败的错误码。 */
export interface NicknameListener {
    /** Called with results after a successful query */
    onSuccess(users: ReadonlyArray<NicknameInfo>): void;
    /** Called when the query fails */
    onError(code: number): void;
}
/** 按用户编号列表批量查询昵称，成功时通过 listener 返回用户编号与昵称。 */
export declare function GetUserNickname(...args: [userIds: ReadonlyArray<number>, listener: NicknameListener]): void;
/** 按用户编号列表批量查询昵称，成功时通过 listener 返回用户编号与昵称。 */
export declare function GetUserNickname(...args: [userIds: ReadonlyArray<string>, listener: NicknameListener]): void;
/** 跳转到当前游戏的来源应用及附加数据。 */
export interface LaunchReferrer {
    /** Mini game id of the game that opened this one */
    readonly appId: Option<string>;
    /** extraData passed to navigateToMiniProgram / navigateBackMiniProgram */
    readonly extraData: Option<CloudValue>;
}
/** 本次进入游戏的查询参数和来源应用信息。 */
export interface LaunchOptions {
    /** Launch query, e.g. query.sceneParam */
    readonly query: Option<Readonly<Record<string, string>>>;
    /** Present only when another game opened this one */
    readonly referrerInfo: Option<LaunchReferrer>;
}
/** 接收宿主是否接受方向变更请求的回调。 */
export interface OrientationListener {
    /** 操作成功时接收通知。 */
    onSuccess(): void;
    /** 操作失败时接收错误信息。 */
    onError(message: string): void;
}
/** 设备当前方向。landscapeReverse 只用于报告反向横屏。 */
export type Orientation = 'portrait' | 'landscape' | 'landscapeReverse';
/**
 * Common utility module for cloud services
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Common {
    private constructor();
    /** Get the current map/game name */
    static get_map_name(): string;
    /** Get the current user's ID */
    static get_user_id(): number;
    /** Get the opaque JSON payload supplied by the host runtime environment */
    static get_env_extra(): string;
    /** 返回服务端 UTC 时间戳，单位为秒。尚未收到服务端时间时返回 0。 */
    static get_server_time(): number;
    /** 读取冷启动或最近一次热启动的来源和查询参数，缺失的字段以空 Option 表示。 */
    static get_launch_options(): LaunchOptions;
    /** 请求重启客户端并进入指定项目。返回是否受理及可选错误消息。省略版本时使用目标项目的最新标签。 */
    static launch_project(projectId: string, version?: string): [boolean, Option<string>];
    /** 向宿主请求横屏或竖屏。onSuccess 仅表示已受理，实际变化由方向监听器报告。 */
    static setDeviceOrientation(value: 'portrait' | 'landscape', listener: OrientationListener): void;
    /** 监听设备方向变化。新监听器替换旧监听器，省略参数即可取消监听。 */
    static onDeviceOrientationChange(listener?: (this: void, value: Orientation) => void): void;
}
/** 查询宿主环境、启动参数与设备方向。 */
export declare const common: typeof Common;
