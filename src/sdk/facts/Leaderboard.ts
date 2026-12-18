import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// ---@alias LeaderboardCollectionName "public"|"friends"
// ---@class LeaderboardCollectionEnum Leaderboard collection constants
// ---@field PUBLIC LeaderboardCollectionName Public leaderboard, value "public" (default)
// ---@field FRIENDS LeaderboardCollectionName Friends leaderboard, value "friends"; triggers the host's friend-relationship authorization
// ---@class LeaderboardScoreInput One score to submit
// ---@field leaderboardId string The leaderboard's leaderboardOpenId (not the management ID)
// ---@field score integer Must be a Lua integer; time-type leaderboards use milliseconds and require a value greater than 0
// ---@class LeaderboardCallbacks Async leaderboard callbacks; each call fires at most one of them
// ---@field onSuccess? fun(data?: table) OpenLeaderboard passes no data; other methods pass the decoded host data table, whose fields vary by platform, so nil-check before reading
// ---@field onFailure? fun(code: integer, message: string) Host error codes are passed through unchanged; engine-local errors use -1
// ---@class SDK
// ---@field LeaderboardCollection LeaderboardCollectionEnum Leaderboard collection constants
// --- Opens the host's native leaderboard panel.
// ---@param leaderboardId string The leaderboard's leaderboardOpenId
// ---@param collection? LeaderboardCollectionName Defaults to "public"
// ---@param callback? LeaderboardCallbacks
// ---@return boolean submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure
// --- Submits scores to one or more leaderboards. Android Embed accepts only 1-5 entries per call.
// --- The outer shape of the success data differs by platform: it may be the result array itself or { results = {...} }.
// ---@param scores LeaderboardScoreInput[]
// ---@param callback? LeaderboardCallbacks
// ---@return boolean submitted false when the Lua entry could not start the call (no SDK, unsupported build platform, or scores fail local validation); true only means the call started, the platform may still reject it via onFailure
// --- Loads a leaderboard page by page.
// ---@param leaderboardId string The leaderboard's leaderboardOpenId
// ---@param continuationToken? string nextContinuationToken from the previous page; nil for the first page
// ---@param maxSize? integer Entries per page, defaults to 20
// ---@param collection? LeaderboardCollectionName Defaults to "public"
// ---@param periodToken? string Period identifier of a periodic leaderboard; nil means the platform's default period
// ---@param callback? LeaderboardCallbacks
// ---@return boolean submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure
// --- Loads the current player's score and rank on a leaderboard.
// ---@param leaderboardId string The leaderboard's leaderboardOpenId
// ---@param collection? LeaderboardCollectionName Defaults to "public"
// ---@param periodToken? string Period identifier of a periodic leaderboard; nil means the platform's default period
// ---@param callback? LeaderboardCallbacks
// ---@return boolean submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure
// --- Loads a slice of the leaderboard centered on the current player; no pagination.
// ---@param leaderboardId string The leaderboard's leaderboardOpenId
// ---@param collection? LeaderboardCollectionName Defaults to "public"
// ---@param maxCount? integer Number of entries to return, defaults to 20
// ---@param callback? LeaderboardCallbacks
// ---@return boolean submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 3,
      kind: 'alias',
      owner: '',
      name: 'LeaderboardCollectionName',
      documentation: '',
      invocation: 'global',
      declaration: 'LeaderboardCollectionName "public"|"friends"',
      annotations: [],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'LeaderboardCollectionEnum',
      documentation: '',
      invocation: 'global',
      declaration: 'LeaderboardCollectionEnum Leaderboard collection constants',
      annotations: [],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 6,
      kind: 'field',
      owner: 'LeaderboardCollectionEnum',
      name: 'PUBLIC',
      documentation: '',
      invocation: 'instance',
      declaration: 'PUBLIC LeaderboardCollectionName Public leaderboard, value "public" (default)',
      annotations: [],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 7,
      kind: 'field',
      owner: 'LeaderboardCollectionEnum',
      name: 'FRIENDS',
      documentation: '',
      invocation: 'instance',
      declaration:
        'FRIENDS LeaderboardCollectionName Friends leaderboard, value "friends"; triggers the host\'s friend-relationship authorization',
      annotations: [],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 9,
      kind: 'class',
      owner: '',
      name: 'LeaderboardScoreInput',
      documentation: '',
      invocation: 'global',
      declaration: 'LeaderboardScoreInput One score to submit',
      annotations: [],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 10,
      kind: 'field',
      owner: 'LeaderboardScoreInput',
      name: 'leaderboardId',
      documentation: '',
      invocation: 'instance',
      declaration:
        "leaderboardId string The leaderboard's leaderboardOpenId (not the management ID)",
      annotations: [],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 11,
      kind: 'field',
      owner: 'LeaderboardScoreInput',
      name: 'score',
      documentation: '',
      invocation: 'instance',
      declaration:
        'score integer Must be a Lua integer; time-type leaderboards use milliseconds and require a value greater than 0',
      annotations: [],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 13,
      kind: 'class',
      owner: '',
      name: 'LeaderboardCallbacks',
      documentation: '',
      invocation: 'global',
      declaration:
        'LeaderboardCallbacks Async leaderboard callbacks; each call fires at most one of them',
      annotations: [],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 14,
      kind: 'field',
      owner: 'LeaderboardCallbacks',
      name: 'onSuccess?',
      documentation: '',
      invocation: 'instance',
      declaration:
        'onSuccess? fun(data?: table) OpenLeaderboard passes no data; other methods pass the decoded host data table, whose fields vary by platform, so nil-check before reading',
      annotations: [],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 15,
      kind: 'field',
      owner: 'LeaderboardCallbacks',
      name: 'onFailure?',
      documentation: '',
      invocation: 'instance',
      declaration:
        'onFailure? fun(code: integer, message: string) Host error codes are passed through unchanged; engine-local errors use -1',
      annotations: [],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 17,
      kind: 'class',
      owner: '',
      name: 'SDK',
      documentation: '',
      invocation: 'global',
      declaration: 'SDK',
      annotations: [],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 18,
      kind: 'field',
      owner: 'SDK',
      name: 'LeaderboardCollection',
      documentation: '',
      invocation: 'instance',
      declaration:
        'LeaderboardCollection LeaderboardCollectionEnum Leaderboard collection constants',
      annotations: [],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 26,
      kind: 'function',
      owner: 'SDK',
      name: 'OpenLeaderboard',
      documentation: "Opens the host's native leaderboard panel.",
      invocation: 'instance',
      declaration: 'SDK:OpenLeaderboard(leaderboardId, collection, callback) end',
      annotations: [
        "@param leaderboardId string The leaderboard's leaderboardOpenId",
        '@param collection? LeaderboardCollectionName Defaults to "public"',
        '@param callback? LeaderboardCallbacks',
        '@return boolean submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure',
      ],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 33,
      kind: 'function',
      owner: 'SDK',
      name: 'SubmitLeaderboardScores',
      documentation:
        'Submits scores to one or more leaderboards. Android Embed accepts only 1-5 entries per call.\nThe outer shape of the success data differs by platform: it may be the result array itself or { results = {...} }.',
      invocation: 'instance',
      declaration: 'SDK:SubmitLeaderboardScores(scores, callback) end',
      annotations: [
        '@param scores LeaderboardScoreInput[]',
        '@param callback? LeaderboardCallbacks',
        '@return boolean submitted false when the Lua entry could not start the call (no SDK, unsupported build platform, or scores fail local validation); true only means the call started, the platform may still reject it via onFailure',
      ],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 43,
      kind: 'function',
      owner: 'SDK',
      name: 'LoadLeaderboardScores',
      documentation: 'Loads a leaderboard page by page.',
      invocation: 'instance',
      declaration:
        'SDK:LoadLeaderboardScores(leaderboardId, continuationToken, maxSize, collection, periodToken, callback) end',
      annotations: [
        "@param leaderboardId string The leaderboard's leaderboardOpenId",
        '@param continuationToken? string nextContinuationToken from the previous page; nil for the first page',
        '@param maxSize? integer Entries per page, defaults to 20',
        '@param collection? LeaderboardCollectionName Defaults to "public"',
        "@param periodToken? string Period identifier of a periodic leaderboard; nil means the platform's default period",
        '@param callback? LeaderboardCallbacks',
        '@return boolean submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure',
      ],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 51,
      kind: 'function',
      owner: 'SDK',
      name: 'LoadCurrentPlayerLeaderboardScore',
      documentation: "Loads the current player's score and rank on a leaderboard.",
      invocation: 'instance',
      declaration:
        'SDK:LoadCurrentPlayerLeaderboardScore(leaderboardId, collection, periodToken, callback) end',
      annotations: [
        "@param leaderboardId string The leaderboard's leaderboardOpenId",
        '@param collection? LeaderboardCollectionName Defaults to "public"',
        "@param periodToken? string Period identifier of a periodic leaderboard; nil means the platform's default period",
        '@param callback? LeaderboardCallbacks',
        '@return boolean submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure',
      ],
    },
    {
      source: '.emmylua/Leaderboard.d.lua',
      line: 59,
      kind: 'function',
      owner: 'SDK',
      name: 'LoadPlayerCenteredLeaderboardScores',
      documentation:
        'Loads a slice of the leaderboard centered on the current player; no pagination.',
      invocation: 'instance',
      declaration:
        'SDK:LoadPlayerCenteredLeaderboardScores(leaderboardId, collection, maxCount, callback) end',
      annotations: [
        "@param leaderboardId string The leaderboard's leaderboardOpenId",
        '@param collection? LeaderboardCollectionName Defaults to "public"',
        '@param maxCount? integer Number of entries to return, defaults to 20',
        '@param callback? LeaderboardCallbacks',
        '@return boolean submitted false when the Lua entry could not start the call; true only means the call started, the platform may still reject it via onFailure',
      ],
    },
  ]
}
