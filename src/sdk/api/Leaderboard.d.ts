/** @noSelf */
declare module 'maker/internal' {
  type LeaderboardCollectionName = 'public' | 'friends'
  /** Leaderboard collection constants */
  interface LeaderboardCollectionEnum {
    /** Public leaderboard, value "public" (default) */
    PUBLIC: LeaderboardCollectionName
    /** Friends leaderboard, value "friends"; triggers the host's friend-relationship authorization */
    FRIENDS: LeaderboardCollectionName
  }
  /** One score to submit */
  interface LeaderboardScoreInput {
    /** The leaderboard's leaderboardOpenId (not the management ID) */
    leaderboardId: string
    /** Must be a Lua integer; time-type leaderboards use milliseconds and require a value greater than 0 */
    score: number
  }
  /** Async leaderboard callbacks; each call fires at most one of them */
  interface LeaderboardCallbacks {
    /** OpenLeaderboard passes no data; other methods pass the decoded host data table, whose fields vary by platform, so nil-check before reading */
    onSuccess?: (this: void, data?: Record<string | number, unknown>) => void
    /** Host error codes are passed through unchanged; engine-local errors use -1 */
    onFailure?: (this: void, code: number, message: string) => void
  }
}
