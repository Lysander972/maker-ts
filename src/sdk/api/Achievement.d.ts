/** @noSelf */
declare module 'maker/internal' {
  type AchievementOperation = 'unlock' | 'increment'
  type AchievementType = 'normal' | 'platinum'
  interface AchievementResult {
    operation: AchievementOperation
    achievementId: string
    achievementName: string
    achievementType: AchievementType
    currentStep: number
  }
  interface AchievementError {
    achievementId: string
    message: string
  }
  interface AchievementCallbacks {
    onSuccess?: (this: void, result: AchievementResult) => void
    onFailure?: (this: void, code: number, error: AchievementError) => void
  }
  interface SDK {
    SetAchievementToastEnabled(enabled: boolean): void
    ShowAchievements(): void
    UnlockAchievement(achievementId: string): void
    IncrementAchievement(achievementId: string, steps: number): void
    RegisterAchievementListener(listener: AchievementCallbacks): void
    UnregisterAchievementListener(): void
    ShowRewardVideoAd(callback: (this: void, result: RewardVideoAdResult) => void): boolean
    VibrateShort(type?: 'light' | 'medium' | 'heavy'): boolean
    VibrateLong(): boolean
    GetNativeExitMenuRect(): NativeExitMenuRect | undefined
    LogEvent(name: string, callback: (this: void, code: number, message: string) => void): boolean
    LogEvent(
      name: string,
      properties?: Record<string, string | number | boolean>,
      callback?: (this: void, code: number, message: string) => void,
    ): boolean
    LeaderboardCollection: LeaderboardCollectionEnum
    OpenLeaderboard(
      leaderboardId: string,
      collection?: LeaderboardCollectionName,
      callback?: LeaderboardCallbacks,
    ): boolean
    SubmitLeaderboardScores(
      scores: ReadonlyArray<LeaderboardScoreInput>,
      callback?: LeaderboardCallbacks,
    ): boolean
    LoadLeaderboardScores(
      leaderboardId: string,
      continuationToken?: string,
      maxSize?: number,
      collection?: LeaderboardCollectionName,
      periodToken?: string,
      callback?: LeaderboardCallbacks,
    ): boolean
    LoadCurrentPlayerLeaderboardScore(
      leaderboardId: string,
      collection?: LeaderboardCollectionName,
      periodToken?: string,
      callback?: LeaderboardCallbacks,
    ): boolean
    LoadPlayerCenteredLeaderboardScores(
      leaderboardId: string,
      collection?: LeaderboardCollectionName,
      maxCount?: number,
      callback?: LeaderboardCallbacks,
    ): boolean
  }
  interface RewardVideoAdResult {
    success: boolean
    code: number
    msg: string
    extra: string
  }
  interface NativeExitMenuRect {
    left: number
    top: number
    right: number
    bottom: number
  }
  const sdk: SDK & { IsAvailable(): boolean }
}
