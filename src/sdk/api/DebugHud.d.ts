/** @noSelf */
declare module 'maker/internal' {
  interface DebugHud extends Omit<
    Object,
    | 'defaultStyle'
    | 'statsText'
    | 'modeText'
    | 'profilerText'
    | 'mode'
    | 'profilerMaxDepth'
    | 'profilerInterval'
    | 'useRendererStats'
    | 'Update'
    | 'SetDefaultStyle'
    | 'SetMode'
    | 'SetProfilerMaxDepth'
    | 'SetProfilerInterval'
    | 'SetUseRendererStats'
    | 'Toggle'
    | 'ToggleAll'
    | 'GetDefaultStyle'
    | 'GetStatsText'
    | 'GetModeText'
    | 'GetProfilerText'
    | 'GetMode'
    | 'GetProfilerMaxDepth'
    | 'GetProfilerInterval'
    | 'GetUseRendererStats'
    | 'SetAppStats'
    | 'SetAppStats'
    | 'ResetAppStats'
    | 'ClearAppStats'
  > {
    defaultStyle: XMLFile
    statsText: Text
    modeText: Text
    profilerText: Text
    mode: number
    profilerMaxDepth: number
    profilerInterval: number
    useRendererStats: boolean
    Update(): undefined
    SetDefaultStyle(style: XMLFile): undefined
    SetMode(mode: number): undefined
    SetProfilerMaxDepth(depth: number): undefined
    SetProfilerInterval(interval: number): undefined
    SetUseRendererStats(enable: boolean): undefined
    Toggle(mode: number): undefined
    ToggleAll(): undefined
    GetDefaultStyle(): XMLFile
    GetStatsText(): Text
    GetModeText(): Text
    GetProfilerText(): Text
    GetMode(): number
    GetProfilerMaxDepth(): number
    GetProfilerInterval(): number
    GetUseRendererStats(): boolean
    SetAppStats(label: string, stats: VariantInput): undefined
    SetAppStats(label: string, stats: string): undefined
    ResetAppStats(label: string): boolean
    ClearAppStats(): undefined
  }
  const DebugHud: {}
  function GetDebugHud(): DebugHud
  const DEBUGHUD_SHOW_NONE: number
  const DEBUGHUD_SHOW_STATS: number
  const DEBUGHUD_SHOW_MODE: number
  const DEBUGHUD_SHOW_PROFILER: number
  const DEBUGHUD_SHOW_MEMORY: number
  const DEBUGHUD_SHOW_EVENTPROFILER: number
  const DEBUGHUD_SHOW_ALL: number
  const debugHud: DebugHud
}
