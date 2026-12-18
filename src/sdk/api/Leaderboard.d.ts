/** @noSelf */
declare module 'maker' {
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
    onSuccess?: (data?: Record<string | number, unknown>) => void
    onFailure?: (code: number, message: string) => void
  }
  interface SDK {}
}
