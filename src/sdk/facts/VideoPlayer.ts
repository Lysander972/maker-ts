import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/VideoPlayer
// --- VideoState enum values
// ---@alias VideoState integer
// ---@type VideoState
// ---@type VideoState
// ---@type VideoState
// ---@type VideoState
// --- VideoLoadResult enum values
// ---@alias VideoLoadResult integer
// ---@type VideoLoadResult
// --- Loading succeeded
// ---@type VideoLoadResult
// --- Failed to create decoder (platform not supported)
// ---@type VideoLoadResult
// --- Source path could not be resolved
// ---@type VideoLoadResult
// --- Decoder Open() failed (unsupported codec, corrupt file, etc.)
// ---@type VideoLoadResult
// --- Texture initialization failed
// ---@type VideoLoadResult
// --- Loading was cancelled
// ---@class VideoTexture : Texture2D
// ---@overload fun(): VideoTexture
// ---@field videoWidth integer
// ---@field videoHeight integer
// ---@return VideoTexture
// ---@param width integer
// ---@param height integer
// ---@return boolean
// ---@return nil
// ---@return integer
// ---@return integer
// ---@class VideoPlayer : Object
// ---@overload fun(): VideoPlayer
// ---@field asyncLoading boolean
// ---@field volume number
// ---@field playbackRate number
// ---@field muted boolean
// ---@field looping boolean
// ---@field currentTime number
// ---@field duration number
// ---@field state VideoState
// ---@field playing boolean
// ---@field ready boolean
// ---@field texture VideoTexture
// ---@field videoWidth integer
// ---@field videoHeight integer
// ---@return VideoPlayer
// ---@param source string Video source: virtual path (e.g. "videos/intro.mp4"), uuid reference (e.g. "uuid://..."), or https URL
// ---@param width? integer
// ---@param height? integer
// ---@return boolean
// ---@return nil
// ---@return nil
// ---@return nil
// ---@param time number
// ---@return nil
// ---@param volume number
// ---@return nil
// ---@param muted boolean
// ---@return nil
// ---@param loop boolean
// ---@return nil
// ---@param rate number Playback rate (0.25 to 4.0, default 1.0)
// ---@return nil
// ---@return number
// ---@return boolean
// ---@return boolean
// ---@return number
// ---@return number
// ---@return number
// ---@return VideoState
// ---@return boolean
// ---@return boolean
// ---@return VideoTexture
// ---@return integer
// ---@return integer
// ---@return nil
// --- Asynchronously load video from URL/path (non-blocking).
// --- Loading happens on background thread (native) or natively async (WASM).
// ---@param source string Video URL or path
// ---@param width? integer Texture width (default 1920)
// ---@param height? integer Texture height (default 1080)
// ---@param callback? fun(result: integer) Completion callback with VideoLoadResult error code (0=success)
// ---@return boolean # true if async load was successfully started
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'VideoState',
      documentation: 'VideoState enum values',
      invocation: 'global',
      declaration: 'VideoState integer',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'VIDEO_STOPPED',
      documentation: '',
      invocation: 'global',
      declaration: 'VIDEO_STOPPED = 0',
      annotations: ['@type VideoState'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'VIDEO_PLAYING',
      documentation: '',
      invocation: 'global',
      declaration: 'VIDEO_PLAYING = VIDEO_PLAYING',
      annotations: ['@type VideoState'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'VIDEO_PAUSED',
      documentation: '',
      invocation: 'global',
      declaration: 'VIDEO_PAUSED = VIDEO_PAUSED',
      annotations: ['@type VideoState'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'VIDEO_ENDED',
      documentation: '',
      invocation: 'global',
      declaration: 'VIDEO_ENDED = VIDEO_ENDED',
      annotations: ['@type VideoState'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 18,
      kind: 'alias',
      owner: '',
      name: 'VideoLoadResult',
      documentation: 'VideoLoadResult enum values',
      invocation: 'global',
      declaration: 'VideoLoadResult integer',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 22,
      kind: 'value',
      owner: '',
      name: 'VIDEO_LOAD_SUCCESS',
      documentation: 'Loading succeeded',
      invocation: 'global',
      declaration: 'VIDEO_LOAD_SUCCESS = 0',
      annotations: ['@type VideoLoadResult'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 25,
      kind: 'value',
      owner: '',
      name: 'VIDEO_LOAD_ERROR_NO_DECODER',
      documentation: 'Failed to create decoder (platform not supported)',
      invocation: 'global',
      declaration: 'VIDEO_LOAD_ERROR_NO_DECODER = VIDEO_LOAD_ERROR_NO_DECODER',
      annotations: ['@type VideoLoadResult'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 28,
      kind: 'value',
      owner: '',
      name: 'VIDEO_LOAD_ERROR_SOURCE_NOT_FOUND',
      documentation: 'Source path could not be resolved',
      invocation: 'global',
      declaration: 'VIDEO_LOAD_ERROR_SOURCE_NOT_FOUND = VIDEO_LOAD_ERROR_SOURCE_NOT_FOUND',
      annotations: ['@type VideoLoadResult'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 31,
      kind: 'value',
      owner: '',
      name: 'VIDEO_LOAD_ERROR_OPEN_FAILED',
      documentation: 'Decoder Open() failed (unsupported codec, corrupt file, etc.)',
      invocation: 'global',
      declaration: 'VIDEO_LOAD_ERROR_OPEN_FAILED = VIDEO_LOAD_ERROR_OPEN_FAILED',
      annotations: ['@type VideoLoadResult'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 34,
      kind: 'value',
      owner: '',
      name: 'VIDEO_LOAD_ERROR_TEXTURE_FAILED',
      documentation: 'Texture initialization failed',
      invocation: 'global',
      declaration: 'VIDEO_LOAD_ERROR_TEXTURE_FAILED = VIDEO_LOAD_ERROR_TEXTURE_FAILED',
      annotations: ['@type VideoLoadResult'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 37,
      kind: 'value',
      owner: '',
      name: 'VIDEO_LOAD_ERROR_CANCELLED',
      documentation: 'Loading was cancelled',
      invocation: 'global',
      declaration: 'VIDEO_LOAD_ERROR_CANCELLED = VIDEO_LOAD_ERROR_CANCELLED',
      annotations: ['@type VideoLoadResult'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 39,
      kind: 'class',
      owner: '',
      name: 'VideoTexture',
      documentation: '',
      invocation: 'global',
      declaration: 'VideoTexture : Texture2D',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 41,
      kind: 'field',
      owner: 'VideoTexture',
      name: 'videoWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'videoWidth integer',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 42,
      kind: 'field',
      owner: 'VideoTexture',
      name: 'videoHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'videoHeight integer',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 43,
      kind: 'value',
      owner: '',
      name: 'VideoTexture',
      documentation: '',
      invocation: 'global',
      declaration: 'VideoTexture = {}',
      annotations: ['@overload fun(): VideoTexture'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 46,
      kind: 'function',
      owner: 'VideoTexture',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'VideoTexture.new() end',
      annotations: ['@return VideoTexture'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 51,
      kind: 'function',
      owner: 'VideoTexture',
      name: 'Initialize',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoTexture:Initialize(width, height) end',
      annotations: ['@param width integer', '@param height integer', '@return boolean'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 54,
      kind: 'function',
      owner: 'VideoTexture',
      name: 'NotifyUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoTexture:NotifyUpdate() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 57,
      kind: 'function',
      owner: 'VideoTexture',
      name: 'GetVideoWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoTexture:GetVideoWidth() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 60,
      kind: 'function',
      owner: 'VideoTexture',
      name: 'GetVideoHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoTexture:GetVideoHeight() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 63,
      kind: 'class',
      owner: '',
      name: 'VideoPlayer',
      documentation: '',
      invocation: 'global',
      declaration: 'VideoPlayer : Object',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 65,
      kind: 'field',
      owner: 'VideoPlayer',
      name: 'asyncLoading',
      documentation: '',
      invocation: 'instance',
      declaration: 'asyncLoading boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 66,
      kind: 'field',
      owner: 'VideoPlayer',
      name: 'volume',
      documentation: '',
      invocation: 'instance',
      declaration: 'volume number',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 67,
      kind: 'field',
      owner: 'VideoPlayer',
      name: 'playbackRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'playbackRate number',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 68,
      kind: 'field',
      owner: 'VideoPlayer',
      name: 'muted',
      documentation: '',
      invocation: 'instance',
      declaration: 'muted boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 69,
      kind: 'field',
      owner: 'VideoPlayer',
      name: 'looping',
      documentation: '',
      invocation: 'instance',
      declaration: 'looping boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 70,
      kind: 'field',
      owner: 'VideoPlayer',
      name: 'currentTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'currentTime number',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 71,
      kind: 'field',
      owner: 'VideoPlayer',
      name: 'duration',
      documentation: '',
      invocation: 'instance',
      declaration: 'duration number',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 72,
      kind: 'field',
      owner: 'VideoPlayer',
      name: 'state',
      documentation: '',
      invocation: 'instance',
      declaration: 'state VideoState',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 73,
      kind: 'field',
      owner: 'VideoPlayer',
      name: 'playing',
      documentation: '',
      invocation: 'instance',
      declaration: 'playing boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 74,
      kind: 'field',
      owner: 'VideoPlayer',
      name: 'ready',
      documentation: '',
      invocation: 'instance',
      declaration: 'ready boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 75,
      kind: 'field',
      owner: 'VideoPlayer',
      name: 'texture',
      documentation: '',
      invocation: 'instance',
      declaration: 'texture VideoTexture',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 76,
      kind: 'field',
      owner: 'VideoPlayer',
      name: 'videoWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'videoWidth integer',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 77,
      kind: 'field',
      owner: 'VideoPlayer',
      name: 'videoHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'videoHeight integer',
      annotations: [],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 78,
      kind: 'value',
      owner: '',
      name: 'VideoPlayer',
      documentation: '',
      invocation: 'global',
      declaration: 'VideoPlayer = {}',
      annotations: ['@overload fun(): VideoPlayer'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 81,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'VideoPlayer.new() end',
      annotations: ['@return VideoPlayer'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 87,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'Load',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:Load(source, width, height) end',
      annotations: [
        '@param source string Video source: virtual path (e.g. "videos/intro.mp4"), uuid reference (e.g. "uuid://..."), or https URL',
        '@param width? integer',
        '@param height? integer',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 90,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'Play',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:Play() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 93,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'Pause',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:Pause() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 96,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'Stop',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:Stop() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 100,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'Seek',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:Seek(time) end',
      annotations: ['@param time number', '@return nil'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 104,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'SetVolume',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:SetVolume(volume) end',
      annotations: ['@param volume number', '@return nil'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 108,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'SetMuted',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:SetMuted(muted) end',
      annotations: ['@param muted boolean', '@return nil'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 112,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'SetLoop',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:SetLoop(loop) end',
      annotations: ['@param loop boolean', '@return nil'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 116,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'SetPlaybackRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:SetPlaybackRate(rate) end',
      annotations: ['@param rate number Playback rate (0.25 to 4.0, default 1.0)', '@return nil'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 119,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'GetVolume',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:GetVolume() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 122,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'IsMuted',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:IsMuted() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 125,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'IsLooping',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:IsLooping() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 128,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'GetPlaybackRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:GetPlaybackRate() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 131,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'GetCurrentTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:GetCurrentTime() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 134,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'GetDuration',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:GetDuration() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 137,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'GetState',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:GetState() end',
      annotations: ['@return VideoState'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 140,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'IsPlaying',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:IsPlaying() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 143,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'IsReady',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:IsReady() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 146,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'GetTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:GetTexture() end',
      annotations: ['@return VideoTexture'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 149,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'GetVideoWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:GetVideoWidth() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 152,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'GetVideoHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:GetVideoHeight() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 155,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'Update',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:Update() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 164,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'AsyncLoad',
      documentation:
        'Asynchronously load video from URL/path (non-blocking).\nLoading happens on background thread (native) or natively async (WASM).',
      invocation: 'instance',
      declaration: 'VideoPlayer:AsyncLoad(source, width, height, callback) end',
      annotations: [
        '@param source string Video URL or path',
        '@param width? integer Texture width (default 1920)',
        '@param height? integer Texture height (default 1080)',
        '@param callback? fun(result: integer) Completion callback with VideoLoadResult error code (0=success)',
        '@return boolean # true if async load was successfully started',
      ],
    },
    {
      source: '.emmylua/VideoPlayer.d.lua',
      line: 167,
      kind: 'function',
      owner: 'VideoPlayer',
      name: 'IsAsyncLoading',
      documentation: '',
      invocation: 'instance',
      declaration: 'VideoPlayer:IsAsyncLoading() end',
      annotations: ['@return boolean'],
    },
  ]
}
