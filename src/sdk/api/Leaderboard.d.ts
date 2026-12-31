/** @noSelf */
declare module 'maker/internal' {
  type LeaderboardCollectionName = 'public' | 'friends'
  interface LeaderboardCollectionEnum {
    PUBLIC: LeaderboardCollectionName
    FRIENDS: LeaderboardCollectionName
  }
  interface LeaderboardScoreInput {
    leaderboardId: string
    score: number
  }
  interface LeaderboardCallbacks {
    onSuccess?: (this: void, data?: Record<string | number, unknown>) => void
    onFailure?: (this: void, code: number, message: string) => void
  }
  interface SDK {}
}
