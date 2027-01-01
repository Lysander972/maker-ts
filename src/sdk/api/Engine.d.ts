/** @noSelf */
declare module 'maker/internal' {
  interface Engine extends Omit<
    Object,
    | 'minFps'
    | 'maxFps'
    | 'maxInactiveFps'
    | 'timeStepSmoothing'
    | 'pauseMinimized'
    | 'autoExit'
    | 'initialized'
    | 'exiting'
    | 'headless'
    | 'RunFrame'
    | 'CreateConsole'
    | 'CreateDebugHud'
    | 'SetMinFps'
    | 'SetMaxFps'
    | 'SetMaxInactiveFps'
    | 'SetTimeStepSmoothing'
    | 'SetPauseMinimized'
    | 'SetAutoExit'
    | 'Exit'
    | 'DumpProfiler'
    | 'DumpResources'
    | 'DumpMemory'
    | 'BeginLongTask'
    | 'EndLongTask'
    | 'GetMinFps'
    | 'GetMaxFps'
    | 'GetMaxInactiveFps'
    | 'GetTimeStepSmoothing'
    | 'GetPauseMinimized'
    | 'GetAutoExit'
    | 'IsInitialized'
    | 'IsExiting'
    | 'IsHeadless'
  > {
    minFps: number
    maxFps: number
    maxInactiveFps: number
    timeStepSmoothing: number
    pauseMinimized: boolean
    autoExit: boolean
    initialized: boolean
    exiting: boolean
    headless: boolean
    RunFrame(): LuaMultiReturn<[undefined]>
    CreateConsole(): Console
    CreateDebugHud(): DebugHud
    SetMinFps(fps: number): LuaMultiReturn<[undefined]>
    SetMaxFps(fps: number): LuaMultiReturn<[undefined]>
    SetMaxInactiveFps(fps: number): LuaMultiReturn<[undefined]>
    SetTimeStepSmoothing(frames: number): LuaMultiReturn<[undefined]>
    SetPauseMinimized(enable: boolean): LuaMultiReturn<[undefined]>
    SetAutoExit(enable: boolean): LuaMultiReturn<[undefined]>
    Exit(): LuaMultiReturn<[undefined]>
    DumpProfiler(): LuaMultiReturn<[undefined]>
    DumpResources(dumpFileName?: boolean): LuaMultiReturn<[undefined]>
    DumpMemory(): LuaMultiReturn<[undefined]>
    BeginLongTask(): LuaMultiReturn<[undefined]>
    EndLongTask(): LuaMultiReturn<[undefined]>
    GetMinFps(): number
    GetMaxFps(): number
    GetMaxInactiveFps(): number
    GetTimeStepSmoothing(): number
    GetPauseMinimized(): boolean
    GetAutoExit(): boolean
    IsInitialized(): boolean
    IsExiting(): boolean
    IsHeadless(): boolean
  }
  const Engine: {}
  function GetEngine(): Engine
  const engine: Engine
}
