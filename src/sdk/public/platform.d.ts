import { CloudValue, type Connection } from './services.js';
import { Option } from 'static-oop-for-aot';
export type AchievementOperation = 'unlock' | 'increment';
export type AchievementType = 'normal' | 'platinum';
export type LeaderboardCollection = 'public' | 'friends';
export type VibrationStrength = 'light' | 'medium' | 'heavy';
export interface AchievementResult {
    readonly operation: AchievementOperation;
    readonly achievementId: string;
    readonly achievementName: string;
    readonly achievementType: AchievementType;
    readonly currentStep: number;
}
export interface AchievementError {
    readonly achievementId: string;
    readonly message: string;
}
export interface AchievementListener {
    onSuccess(result: AchievementResult): void;
    onFailure(code: number, error: AchievementError): void;
}
export interface RewardVideoAdResult {
    readonly success: boolean;
    readonly code: number;
    readonly message: string;
    readonly extra: string;
}
export interface NativeExitMenuRect {
    readonly left: number;
    readonly top: number;
    readonly right: number;
    readonly bottom: number;
}
export interface LeaderboardScore {
    readonly leaderboardId: string;
    readonly score: number;
}
export interface LeaderboardListener {
    onSuccess(data: Option<LeaderboardData>): void;
    onFailure(code: number, message: string): void;
}
export interface LeaderboardData {
    text(key: string): Option<string>;
    number(key: string): Option<number>;
    flag(key: string): Option<boolean>;
}
export declare class EventProperties {
    private readonly entries;
    text(name: string, value: string): this;
    number(name: string, value: number): this;
    flag(name: string, value: boolean): this;
    send(name: string, ...options: [callback?: LogEventCallback]): boolean;
}
export type LogEventCallback = (this: void, code: number, message: string) => void;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PlatformSdk {
    private constructor();
    static isAvailable(): boolean;
    static setAchievementToastEnabled(enabled: boolean): void;
    static showAchievements(): void;
    static unlockAchievement(achievementId: string): void;
    static incrementAchievement(achievementId: string, steps: number): void;
    static registerAchievementListener(listener: AchievementListener): void;
    static unregisterAchievementListener(): void;
    static showRewardVideoAd(callback: (this: void, result: RewardVideoAdResult) => void): boolean;
    static vibrateShort(...options: [strength?: VibrationStrength]): boolean;
    static vibrateLong(): boolean;
    static nativeExitMenuRect(): Option<NativeExitMenuRect>;
    static logEvent(name: string, callback: LogEventCallback): boolean;
    private static get collections();
    static publicLeaderboard(): LeaderboardCollection;
    static friendsLeaderboard(): LeaderboardCollection;
    static openLeaderboard(id: string, collection: LeaderboardCollection, listener: LeaderboardListener): boolean;
    static submitLeaderboardScores(scores: readonly LeaderboardScore[], listener: LeaderboardListener): boolean;
    static loadLeaderboardScores(id: string, collection: LeaderboardCollection, listener: LeaderboardListener, continuationToken?: string, maxSize?: number, periodToken?: string): boolean;
    static loadCurrentPlayerLeaderboardScore(id: string, collection: LeaderboardCollection, listener: LeaderboardListener, periodToken?: string): boolean;
    static loadPlayerCenteredLeaderboardScores(id: string, collection: LeaderboardCollection, listener: LeaderboardListener, maxCount?: number): boolean;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export interface OrderCursor {
    readonly createdAt: string;
    readonly orderId: string;
}
export interface OrderQuery {
    readonly startTime: Option<number>;
    readonly endTime: Option<number>;
    readonly pageSize: Option<number>;
    readonly cursor: Option<OrderCursor>;
}
export type DeliveryStatus = 'pending_delivery' | 'delivered' | 'retrying' | 'failed';
export interface UserOrder {
    readonly orderId: string;
    readonly productId: string;
    readonly product: Option<CloudValue>;
    readonly amount: string;
    readonly deliveryStatus: Option<DeliveryStatus>;
    readonly createdAt: number;
    readonly deliveredAt: Option<number>;
}
export interface UserOrders {
    readonly ok: boolean;
    readonly totalAmount: Option<string>;
    readonly orderCount: Option<string>;
    readonly currency: Option<string>;
    readonly orders: Option<ReadonlyArray<UserOrder>>;
    readonly nextCursor: Option<OrderCursor>;
    readonly error: Option<string>;
    readonly message: Option<string>;
    readonly httpStatus: Option<number>;
    readonly retryable: Option<boolean>;
}
export interface DeliveryContext {
    readonly orderId: string;
    readonly userId: number;
    readonly productId: string;
    readonly productJson: string;
    readonly connection: Option<Connection>;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Shop {
    private constructor();
    static getUserOrders(userId: number, callback: (this: void, result: UserOrders) => void): void;
    static getUserOrders(userId: number, query: OrderQuery, callback: (this: void, result: UserOrders) => void): void;
    static onDeliver(callback: (this: void, delivery: DeliveryContext) => void): void;
}
export interface NicknameInfo {
    readonly userId: number;
    readonly nickname: string;
}
export interface NicknameListener {
    onSuccess(users: ReadonlyArray<NicknameInfo>): void;
    onError(code: number): void;
}
export declare function GetUserNickname(...args: [userIds: ReadonlyArray<number>, listener: NicknameListener]): void;
export declare function GetUserNickname(...args: [userIds: ReadonlyArray<string>, listener: NicknameListener]): void;
export interface LaunchReferrer {
    readonly appId: Option<string>;
    readonly extraData: Option<CloudValue>;
}
export interface LaunchOptions {
    readonly query: Option<Readonly<Record<string, string>>>;
    readonly referrerInfo: Option<LaunchReferrer>;
}
export interface OrientationListener {
    onSuccess(): void;
    onError(message: string): void;
}
export type Orientation = 'portrait' | 'landscape' | 'landscapeReverse';
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Common {
    private constructor();
    static get_map_name(): string;
    static get_user_id(): number;
    static get_env_extra(): string;
    static get_server_time(): number;
    static get_launch_options(): LaunchOptions;
    static launch_project(projectId: string, version?: string): [boolean, Option<string>];
    static setDeviceOrientation(value: 'portrait' | 'landscape', listener: OrientationListener): void;
    static onDeviceOrientationChange(listener?: (this: void, value: Orientation) => void): void;
}
export declare const common: typeof Common;
