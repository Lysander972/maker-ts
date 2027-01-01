/** @noSelf */
declare module 'maker/internal' {
  /** VideoState enum values */
  type VideoState = number
  const VIDEO_STOPPED: VideoState
  const VIDEO_PLAYING: VideoState
  const VIDEO_PAUSED: VideoState
  const VIDEO_ENDED: VideoState
  /** VideoLoadResult enum values */
  type VideoLoadResult = number
  /** Loading succeeded */
  const VIDEO_LOAD_SUCCESS: VideoLoadResult
  /** Failed to create decoder (platform not supported) */
  const VIDEO_LOAD_ERROR_NO_DECODER: VideoLoadResult
  /** Source path could not be resolved */
  const VIDEO_LOAD_ERROR_SOURCE_NOT_FOUND: VideoLoadResult
  /** Decoder Open() failed (unsupported codec, corrupt file, etc.) */
  const VIDEO_LOAD_ERROR_OPEN_FAILED: VideoLoadResult
  /** Texture initialization failed */
  const VIDEO_LOAD_ERROR_TEXTURE_FAILED: VideoLoadResult
  /** Loading was cancelled */
  const VIDEO_LOAD_ERROR_CANCELLED: VideoLoadResult
  interface VideoTexture extends Omit<
    Texture2D,
    | 'videoWidth'
    | 'videoHeight'
    | 'Initialize'
    | 'NotifyUpdate'
    | 'GetVideoWidth'
    | 'GetVideoHeight'
  > {
    videoWidth: number
    videoHeight: number
    Initialize(width: number, height: number): boolean
    NotifyUpdate(): LuaMultiReturn<[undefined]>
    GetVideoWidth(): number
    GetVideoHeight(): number
  }
  const VideoTexture: {
    (): VideoTexture
    /** @noSelf */
    'new'(): VideoTexture
  }
  interface VideoPlayer extends Omit<
    Object,
    | 'asyncLoading'
    | 'volume'
    | 'playbackRate'
    | 'muted'
    | 'looping'
    | 'currentTime'
    | 'duration'
    | 'state'
    | 'playing'
    | 'ready'
    | 'texture'
    | 'videoWidth'
    | 'videoHeight'
    | 'Load'
    | 'Play'
    | 'Pause'
    | 'Stop'
    | 'Seek'
    | 'SetVolume'
    | 'SetMuted'
    | 'SetLoop'
    | 'SetPlaybackRate'
    | 'GetVolume'
    | 'IsMuted'
    | 'IsLooping'
    | 'GetPlaybackRate'
    | 'GetCurrentTime'
    | 'GetDuration'
    | 'GetState'
    | 'IsPlaying'
    | 'IsReady'
    | 'GetTexture'
    | 'GetVideoWidth'
    | 'GetVideoHeight'
    | 'Update'
    | 'AsyncLoad'
    | 'IsAsyncLoading'
  > {
    asyncLoading: boolean
    volume: number
    playbackRate: number
    muted: boolean
    looping: boolean
    currentTime: number
    duration: number
    state: VideoState
    playing: boolean
    ready: boolean
    texture: VideoTexture
    videoWidth: number
    videoHeight: number
    /** @param source - Video source: virtual path (e.g. "videos/intro.mp4"), uuid reference (e.g. "uuid://..."), or https URL */
    Load(source: string, width?: number, height?: number): boolean
    Play(): LuaMultiReturn<[undefined]>
    Pause(): LuaMultiReturn<[undefined]>
    Stop(): LuaMultiReturn<[undefined]>
    Seek(time: number): LuaMultiReturn<[undefined]>
    SetVolume(volume: number): LuaMultiReturn<[undefined]>
    SetMuted(muted: boolean): LuaMultiReturn<[undefined]>
    SetLoop(loop: boolean): LuaMultiReturn<[undefined]>
    /** @param rate - Playback rate (0.25 to 4.0, default 1.0) */
    SetPlaybackRate(rate: number): LuaMultiReturn<[undefined]>
    GetVolume(): number
    IsMuted(): boolean
    IsLooping(): boolean
    GetPlaybackRate(): number
    GetCurrentTime(): number
    GetDuration(): number
    GetState(): VideoState
    IsPlaying(): boolean
    IsReady(): boolean
    GetTexture(): VideoTexture
    GetVideoWidth(): number
    GetVideoHeight(): number
    Update(): LuaMultiReturn<[undefined]>
    /**
     * Asynchronously load video from URL/path (non-blocking).
     * Loading happens on background thread (native) or natively async (WASM).
     * @param source - Video URL or path
     * @param width - Texture width (default 1920)
     * @param height - Texture height (default 1080)
     * @param callback - Completion callback with VideoLoadResult error code (0=success)
     * @returns true if async load was successfully started
     */
    AsyncLoad(
      source: string,
      width?: number,
      height?: number,
      callback?: (this: void, result: number) => void,
    ): boolean
    IsAsyncLoading(): boolean
  }
  const VideoPlayer: {
    (): VideoPlayer
    /** @noSelf */
    'new'(): VideoPlayer
  }
}
