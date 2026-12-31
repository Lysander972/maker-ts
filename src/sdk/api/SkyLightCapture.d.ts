/** @noSelf */
declare module 'maker/internal' {
  type SkyCaptureUpdateMode = number
  const SKY_CAPTURE_MANUAL: SkyCaptureUpdateMode
  const SKY_CAPTURE_ON_CHANGE: SkyCaptureUpdateMode
  const SKY_CAPTURE_CONTINUOUS: SkyCaptureUpdateMode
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
    SetIncludeClouds(enable: boolean): undefined
    GetIncludeClouds(): boolean
    SetCaptureSource(source: SkyCaptureSource): undefined
    GetCaptureSource(): SkyCaptureSource
    SetSkybox(skybox: Skybox | undefined): undefined
    SetResolution(resolution: number): undefined
    SetTimeSliced(enable: boolean): undefined
    SetUpdateMode(mode: SkyCaptureUpdateMode): undefined
    SetMinCaptureInterval(seconds: number): undefined
    SetViewMask(mask: number): undefined
    RequestCapture(): undefined
    GetSkybox(): Skybox
    GetResolution(): number
    GetTimeSliced(): boolean
    GetUpdateMode(): SkyCaptureUpdateMode
    GetMinCaptureInterval(): number
    GetViewMask(): number
    GetCapturedCubemap(): TextureCube | undefined
    HasCapturedSH(): boolean
    IsReady(): boolean
    IsCapturing(): boolean
    GetCompletedCaptures(): number
    IsSupported(): boolean
  }
  const SkyLightCapture: {}
}
