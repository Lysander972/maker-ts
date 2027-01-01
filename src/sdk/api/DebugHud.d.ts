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
    Update(): LuaMultiReturn<[undefined]>
    SetDefaultStyle(style: XMLFile): LuaMultiReturn<[undefined]>
    SetMode(mode: number): LuaMultiReturn<[undefined]>
    SetProfilerMaxDepth(depth: number): LuaMultiReturn<[undefined]>
    SetProfilerInterval(interval: number): LuaMultiReturn<[undefined]>
    SetUseRendererStats(enable: boolean): LuaMultiReturn<[undefined]>
    Toggle(mode: number): LuaMultiReturn<[undefined]>
    ToggleAll(): LuaMultiReturn<[undefined]>
    GetDefaultStyle(): XMLFile
    GetStatsText(): Text
    GetModeText(): Text
    GetProfilerText(): Text
    GetMode(): number
    GetProfilerMaxDepth(): number
    GetProfilerInterval(): number
    GetUseRendererStats(): boolean
    SetAppStats(label: string, stats: VariantInput): LuaMultiReturn<[undefined]>
    SetAppStats(label: string, stats: string): LuaMultiReturn<[undefined]>
    ResetAppStats(label: string): boolean
    ClearAppStats(): LuaMultiReturn<[undefined]>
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
