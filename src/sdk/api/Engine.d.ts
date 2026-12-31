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
    RunFrame(): undefined
    CreateConsole(): Console
    CreateDebugHud(): DebugHud
    SetMinFps(fps: number): undefined
    SetMaxFps(fps: number): undefined
    SetMaxInactiveFps(fps: number): undefined
    SetTimeStepSmoothing(frames: number): undefined
    SetPauseMinimized(enable: boolean): undefined
    SetAutoExit(enable: boolean): undefined
    Exit(): undefined
    DumpProfiler(): undefined
    DumpResources(dumpFileName?: boolean): undefined
    DumpMemory(): undefined
    BeginLongTask(): undefined
    EndLongTask(): undefined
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
