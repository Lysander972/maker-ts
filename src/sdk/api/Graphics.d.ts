/** @noSelf */
declare module 'maker/internal' {
  interface Graphics extends Omit<
    Object,
    | 'initialized'
    | 'windowTitle'
    | 'apiName'
    | 'windowPosition'
    | 'width'
    | 'height'
    | 'multiSample'
    | 'size'
    | 'fullscreen'
    | 'resizable'
    | 'borderless'
    | 'vSync'
    | 'refreshRate'
    | 'monitor'
    | 'tripleBuffer'
    | 'sRGB'
    | 'dither'
    | 'flushGPU'
    | 'orientations'
    | 'deviceLost'
    | 'numPrimitives'
    | 'numBatches'
    | 'dummyColorFormat'
    | 'shadowMapFormat'
    | 'hiresShadowMapFormat'
    | 'instancingSupport'
    | 'deferredSupport'
    | 'hardwareShadowSupport'
    | 'readableDepthSupport'
    | 'sRGBSupport'
    | 'sRGBWriteSupport'
    | 'monitorCount'
    | 'shaderCacheDir'
    | 'transparent'
    | 'clickThrough'
    | 'topmost'
    | 'compositionBacked'
    | 'GetComputeShaderSupport'
    | 'SetWindowTitle'
    | 'SetWindowIcon'
    | 'SetWindowPosition'
    | 'SetWindowPosition'
    | 'SetMode'
    | 'SetMode'
    | 'SetTransparent'
    | 'SetClickThrough'
    | 'SetTopmost'
    | 'SetSRGB'
    | 'SetDither'
    | 'SetFlushGPU'
    | 'SetOrientations'
    | 'ToggleFullscreen'
    | 'Maximize'
    | 'Minimize'
    | 'Raise'
    | 'Raise'
    | 'Close'
    | 'TakeScreenShot'
    | 'BeginDumpShaders'
    | 'EndDumpShaders'
    | 'PrecacheShaders'
    | 'PrecacheShaders'
    | 'SetShaderCacheDir'
    | 'ClearShaderCache'
    | 'IsInitialized'
    | 'GetExternalWindow'
    | 'GetWindowTitle'
    | 'GetApiName'
    | 'GetWindowPosition'
    | 'GetWidth'
    | 'GetHeight'
    | 'GetDPR'
    | 'GetMultiSample'
    | 'GetSize'
    | 'GetFullscreen'
    | 'GetResizable'
    | 'GetBorderless'
    | 'IsTransparent'
    | 'IsClickThrough'
    | 'IsTopmost'
    | 'IsCompositionBacked'
    | 'SetVSync'
    | 'GetVSync'
    | 'GetMonitor'
    | 'GetRefreshRate'
    | 'GetTripleBuffer'
    | 'GetSRGB'
    | 'GetDither'
    | 'GetFlushGPU'
    | 'GetOrientations'
    | 'IsDeviceLost'
    | 'GetNumPrimitives'
    | 'GetNumBatches'
    | 'GetDummyColorFormat'
    | 'GetShadowMapFormat'
    | 'GetHiresShadowMapFormat'
    | 'GetInstancingSupport'
    | 'GetDeferredSupport'
    | 'GetHardwareShadowSupport'
    | 'GetReadableDepthSupport'
    | 'GetSRGBSupport'
    | 'GetSRGBWriteSupport'
    | 'SetProfilerEnabled'
    | 'GetGpuTimingStatsString'
    | 'GetMainThreadFrameTime'
    | 'GetDesktopResolution'
    | 'GetMonitorCount'
    | 'GetShaderCacheDir'
    | 'GetCurrentMonitor'
    | 'GetMaximized'
    | 'GetDisplayDPI'
    | 'GetAlphaFormat'
    | 'GetLuminanceFormat'
    | 'GetLuminanceAlphaFormat'
    | 'GetRGBFormat'
    | 'GetRGBAFormat'
    | 'GetRGBA16Format'
    | 'GetRGBAFloat16Format'
    | 'GetRGBAFloat32Format'
    | 'GetRG16Format'
    | 'GetRGFloat16Format'
    | 'GetRGFloat32Format'
    | 'GetFloat16Format'
    | 'GetFloat32Format'
    | 'GetLinearDepthFormat'
    | 'GetDepthStencilFormat'
    | 'GetReadableDepthFormat'
    | 'GetFormat'
    | 'GetMaxBones'
  > {
    initialized: boolean
    windowTitle: string
    apiName: string
    windowPosition: IntVector2
    width: number
    height: number
    multiSample: number
    size: IntVector2
    fullscreen: boolean
    resizable: boolean
    borderless: boolean
    vSync: boolean
    refreshRate: number
    monitor: number
    tripleBuffer: boolean
    sRGB: boolean
    dither: boolean
    flushGPU: boolean
    orientations: string
    deviceLost: boolean
    numPrimitives: number
    numBatches: number
    dummyColorFormat: number
    shadowMapFormat: number
    hiresShadowMapFormat: number
    instancingSupport: boolean
    deferredSupport: boolean
    hardwareShadowSupport: boolean
    readableDepthSupport: boolean
    sRGBSupport: boolean
    sRGBWriteSupport: boolean
    monitorCount: number
    shaderCacheDir: string
    transparent: boolean
    clickThrough: boolean
    topmost: boolean
    compositionBacked: boolean
    GetComputeShaderSupport(): boolean
    SetWindowTitle(windowTitle: string): undefined
    SetWindowIcon(windowIcon: Image): undefined
    SetWindowPosition(position: IntVector2): undefined
    SetWindowPosition(x: number, y: number): undefined
    SetMode(
      width: number,
      height: number,
      fullscreen: boolean,
      borderless: boolean,
      resizable: boolean,
      highDPI: boolean,
      vsync: boolean,
      tripleBuffer: boolean,
      multiSample: number,
      monitor: number,
      refreshRate: number,
    ): boolean
    SetMode(width: number, height: number): boolean
    SetTransparent(enable: boolean): undefined
    SetClickThrough(enable: boolean): undefined
    SetTopmost(enable: boolean): undefined
    SetSRGB(enable: boolean): undefined
    SetDither(enable: boolean): undefined
    SetFlushGPU(enable: boolean): undefined
    SetOrientations(orientations: string): undefined
    ToggleFullscreen(): boolean
    Maximize(): undefined
    Minimize(): undefined
    Raise(): undefined
    Raise(): undefined
    Close(): undefined
    TakeScreenShot(destImage: Image): boolean
    BeginDumpShaders(fileName: string): undefined
    EndDumpShaders(): undefined
    PrecacheShaders(source: Deserializer): undefined
    PrecacheShaders(fileName: string): undefined
    SetShaderCacheDir(path: string): undefined
    ClearShaderCache(): boolean
    IsInitialized(): boolean
    GetExternalWindow(): unknown
    GetWindowTitle(): string
    GetApiName(): string
    GetWindowPosition(): IntVector2
    GetWidth(): number
    GetHeight(): number
    GetDPR(): number
    GetMultiSample(): number
    GetSize(): IntVector2
    GetFullscreen(): boolean
    GetResizable(): boolean
    GetBorderless(): boolean
    IsTransparent(): boolean
    IsClickThrough(): boolean
    IsTopmost(): boolean
    IsCompositionBacked(): boolean
    SetVSync(enable: boolean): undefined
    GetVSync(): boolean
    GetMonitor(): number
    GetRefreshRate(): number
    GetTripleBuffer(): boolean
    GetSRGB(): boolean
    GetDither(): boolean
    GetFlushGPU(): boolean
    GetOrientations(): string
    IsDeviceLost(): boolean
    GetNumPrimitives(): number
    GetNumBatches(): number
    GetDummyColorFormat(): number
    GetShadowMapFormat(): number
    GetHiresShadowMapFormat(): number
    GetInstancingSupport(): boolean
    GetDeferredSupport(): boolean
    GetHardwareShadowSupport(): boolean
    GetReadableDepthSupport(): boolean
    GetSRGBSupport(): boolean
    GetSRGBWriteSupport(): boolean
    SetProfilerEnabled(profilerEnabled: boolean): undefined
    GetGpuTimingStatsString(): string
    GetMainThreadFrameTime(): number
    GetDesktopResolution(monitor: number): IntVector2
    GetMonitorCount(): number
    GetShaderCacheDir(): string
    GetCurrentMonitor(): number
    GetMaximized(): boolean
    GetDisplayDPI(monitor?: number): Vector3
    GetAlphaFormat(): number
    GetLuminanceFormat(): number
    GetLuminanceAlphaFormat(): number
    GetRGBFormat(): number
    GetRGBAFormat(): number
    GetRGBA16Format(): number
    GetRGBAFloat16Format(): number
    GetRGBAFloat32Format(): number
    GetRG16Format(): number
    GetRGFloat16Format(): number
    GetRGFloat32Format(): number
    GetFloat16Format(): number
    GetFloat32Format(): number
    GetLinearDepthFormat(): number
    GetDepthStencilFormat(): number
    GetReadableDepthFormat(): number
    GetFormat(formatName: string): number
    GetMaxBones(): number
  }
  const Graphics: {}
  function GetGraphics(): Graphics
  const graphics: Graphics
}
