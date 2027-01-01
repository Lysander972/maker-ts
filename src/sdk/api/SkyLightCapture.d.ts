/** @noSelf */
declare module 'maker/internal' {
  /** SkyCaptureUpdateMode enum values */
  type SkyCaptureUpdateMode = number
  const SKY_CAPTURE_MANUAL: SkyCaptureUpdateMode
  const SKY_CAPTURE_ON_CHANGE: SkyCaptureUpdateMode
  const SKY_CAPTURE_CONTINUOUS: SkyCaptureUpdateMode
  /** SkyCaptureSource enum values */
  type SkyCaptureSource = number
  const SKY_CAPTURE_SKYBOX: SkyCaptureSource
  const SKY_CAPTURE_ATMOSPHERE: SkyCaptureSource
  interface SkyLightCapture extends Omit<
    Component,
    | 'includeClouds'
    | 'skybox'
    | 'captureSource'
    | 'resolution'
    | 'timeSliced'
    | 'updateMode'
    | 'minCaptureInterval'
    | 'viewMask'
    | 'capturedCubemap'
    | 'ready'
    | 'capturing'
    | 'completedCaptures'
    | 'supported'
    | 'SetIncludeClouds'
    | 'GetIncludeClouds'
    | 'SetCaptureSource'
    | 'GetCaptureSource'
    | 'SetSkybox'
    | 'SetResolution'
    | 'SetTimeSliced'
    | 'SetUpdateMode'
    | 'SetMinCaptureInterval'
    | 'SetViewMask'
    | 'RequestCapture'
    | 'GetSkybox'
    | 'GetResolution'
    | 'GetTimeSliced'
    | 'GetUpdateMode'
    | 'GetMinCaptureInterval'
    | 'GetViewMask'
    | 'GetCapturedCubemap'
    | 'HasCapturedSH'
    | 'IsReady'
    | 'IsCapturing'
    | 'GetCompletedCaptures'
    | 'IsSupported'
  > {
    includeClouds: boolean
    skybox: Skybox
    captureSource: SkyCaptureSource
    resolution: number
    timeSliced: boolean
    updateMode: SkyCaptureUpdateMode
    minCaptureInterval: number
    viewMask: number
    capturedCubemap: TextureCube
    ready: boolean
    capturing: boolean
    completedCaptures: number
    supported: boolean
    /**
     * Include frozen scene clouds in sky captures; default false. With the Skybox source the clouds are composited
     * over the sky in the frames after it, and need an active SkyAtmosphere (otherwise only the sky is captured).
     */
    SetIncludeClouds(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return whether captures include clouds. */
    GetIncludeClouds(): boolean
    /**
     * Select skybox (default) or active atmosphere. Atmosphere freezes its parameters, lights, LUTs and node
     * position for each capture. It excludes solar disks and local fog; clouds are included only when IncludeClouds is enabled.
     * A Skybox whose sky material reads SkyAtmosphere is evaluated at the node position without light disks; without an
     * active atmosphere nothing is published.
     * A missing source never falls back.
     * @param source - Radiance source
     */
    SetCaptureSource(source: SkyCaptureSource): LuaMultiReturn<[undefined]>
    /** Return the explicit radiance source. */
    GetCaptureSource(): SkyCaptureSource
    /**
     * Set the skybox to capture; nil captures the enabled Skybox in the scene inside the view mask.
     * Keep exactly one enabled skybox inside the view mask: with more, all of them are drawn into the capture,
     * only one (unspecified which) is watched for changes, and a warning is logged.
     * @param skybox - Skybox to capture
     */
    SetSkybox(skybox: Skybox | undefined): LuaMultiReturn<[undefined]>
    /**
     * Set the capture face size: a power of two in 16..256, rounded up and clamped. Default 128 (64 on mobile).
     * @param resolution - Face size in pixels
     */
    SetResolution(resolution: number): LuaMultiReturn<[undefined]>
    /**
     * Spread a capture over several frames (default true) or finish it as soon as the sky has rendered.
     * @param enable - Whether captures are time-sliced
     */
    SetTimeSliced(enable: boolean): LuaMultiReturn<[undefined]>
    /**
     * Set when captures start. Default SKY_CAPTURE_ON_CHANGE: captures when the sky material, its
     * parameters or textures change (skies whose shader reads TIME count as always changing), at most every
     * minCaptureInterval seconds.
     * @param mode - Update mode
     */
    SetUpdateMode(mode: SkyCaptureUpdateMode): LuaMultiReturn<[undefined]>
    /**
     * Set the minimum seconds between capture starts in ON_CHANGE mode (>= 0, default 0.25). Throttles skies
     * that change every frame; changes made while waiting are not lost. 0 recaptures back to back.
     * @param seconds - Minimum interval in seconds
     */
    SetMinCaptureInterval(seconds: number): LuaMultiReturn<[undefined]>
    /**
     * Set the view mask of the capture cameras (default all bits). Only skyboxes whose viewMask intersects it
     * are captured; use the main camera's viewMask to capture the sky that camera sees.
     * @param mask - View mask
     */
    SetViewMask(mask: number): LuaMultiReturn<[undefined]>
    /**
     * Request a capture, e.g. after rewriting a sky texture with SetData. Ignores the minimum interval;
     * starts after a running capture. A failed capture (e.g. a sky shader that does not compile) is not retried
     * automatically until the sky changes; call this to retry.
     */
    RequestCapture(): LuaMultiReturn<[undefined]>
    GetSkybox(): Skybox
    GetResolution(): number
    GetTimeSliced(): boolean
    GetUpdateMode(): SkyCaptureUpdateMode
    GetMinCaptureInterval(): number
    GetViewMask(): number
    /**
     * Latest published prefiltered cubemap, or nil before the first capture completes.
     * @returns cubemap Published cubemap
     */
    GetCapturedCubemap(): TextureCube | undefined
    /** Whether the diffuse SH comes from the capture (false when the device cannot read textures back). */
    HasCapturedSH(): boolean
    IsReady(): boolean
    IsCapturing(): boolean
    GetCompletedCaptures(): number
    IsSupported(): boolean
  }
  const SkyLightCapture: {}
}
