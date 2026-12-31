/** @noSelf */
declare module 'maker/internal' {
  type VideoState = number
  const VIDEO_STOPPED: VideoState
  const VIDEO_PLAYING: VideoState
  const VIDEO_PAUSED: VideoState
  const VIDEO_ENDED: VideoState
  type VideoLoadResult = number
  const VIDEO_LOAD_SUCCESS: VideoLoadResult
  const VIDEO_LOAD_ERROR_NO_DECODER: VideoLoadResult
  const VIDEO_LOAD_ERROR_SOURCE_NOT_FOUND: VideoLoadResult
  const VIDEO_LOAD_ERROR_OPEN_FAILED: VideoLoadResult
  const VIDEO_LOAD_ERROR_TEXTURE_FAILED: VideoLoadResult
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
    NotifyUpdate(): undefined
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
    Load(source: string, width?: number, height?: number): boolean
    Play(): undefined
    Pause(): undefined
    Stop(): undefined
    Seek(time: number): undefined
    SetVolume(volume: number): undefined
    SetMuted(muted: boolean): undefined
    SetLoop(loop: boolean): undefined
    SetPlaybackRate(rate: number): undefined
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
    Update(): undefined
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
