---@meta

---@alias LeaderboardCollectionName "public"|"friends"

---@class LeaderboardCollectionEnum Leaderboard collection constants
---@field PUBLIC LeaderboardCollectionName Public leaderboard, value "public" (default)
---@field FRIENDS LeaderboardCollectionName Friends leaderboard, value "friends"; triggers the host's friend-relationship authorization

---@class LeaderboardScoreInput One score to submit
---@field leaderboardId string The leaderboard's leaderboardOpenId (not the management ID)
---@field score integer Must be a Lua integer; time-type leaderboards use milliseconds and require a value greater than 0

---@class LeaderboardCallbacks Async leaderboard callbacks; each call fires at most one of them
---@field onSuccess? fun(data?: table) OpenLeaderboard passes no data; other methods pass the decoded host data table, whose fields vary by platform, so nil-check before reading
---@field onFailure? fun(code: integer, message: string) Host error codes are passed through unchanged; engine-local errors use -1

---@class SDK
---@field LeaderboardCollection LeaderboardCollectionEnum Leaderboard collection constants
local SDK = {}

--- Opens the host's native leaderboard panel.
---@param leaderboardId string The leaderboard's leaderboardOpenId
---@param collection? LeaderboardCollectionName Defaults to "public"
---@param callback? LeaderboardCallbacks
---@return boolean submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure
function SDK:OpenLeaderboard(leaderboardId, collection, callback) end

--- Submits scores to one or more leaderboards. Android Embed accepts only 1-5 entries per call.
--- The outer shape of the success data differs by platform: it may be the result array itself or { results = {...} }.
---@param scores LeaderboardScoreInput[]
---@param callback? LeaderboardCallbacks
---@return boolean submitted false when the Lua entry could not start the call (no SDK, unsupported build platform, or scores fail local validation); true only means the call started, the platform may still reject it via onFailure
function SDK:SubmitLeaderboardScores(scores, callback) end

--- Loads a leaderboard page by page.
---@param leaderboardId string The leaderboard's leaderboardOpenId
---@param continuationToken? string nextContinuationToken from the previous page; nil for the first page
---@param maxSize? integer Entries per page, defaults to 20
---@param collection? LeaderboardCollectionName Defaults to "public"
---@param periodToken? string Period identifier of a periodic leaderboard; nil means the platform's default period
---@param callback? LeaderboardCallbacks
---@return boolean submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure
function SDK:LoadLeaderboardScores(leaderboardId, continuationToken, maxSize, collection, periodToken, callback) end

--- Loads the current player's score and rank on a leaderboard.
---@param leaderboardId string The leaderboard's leaderboardOpenId
---@param collection? LeaderboardCollectionName Defaults to "public"
---@param periodToken? string Period identifier of a periodic leaderboard; nil means the platform's default period
---@param callback? LeaderboardCallbacks
---@return boolean submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure
function SDK:LoadCurrentPlayerLeaderboardScore(leaderboardId, collection, periodToken, callback) end

--- Loads a slice of the leaderboard centered on the current player; no pagination.
---@param leaderboardId string The leaderboard's leaderboardOpenId
---@param collection? LeaderboardCollectionName Defaults to "public"
---@param maxCount? integer Number of entries to return, defaults to 20
---@param callback? LeaderboardCallbacks
---@return boolean submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure
function SDK:LoadPlayerCenteredLeaderboardScores(leaderboardId, collection, maxCount, callback) end
