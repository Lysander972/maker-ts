/** @noSelf */
declare module 'maker/internal' {
  interface Time extends Omit<
    Object,
    | 'frameNumber'
    | 'timeStep'
    | 'timerPeriod'
    | 'elapsedTime'
    | 'GetFrameNumber'
    | 'GetTimeStep'
    | 'GetTimerPeriod'
    | 'GetElapsedTime'
    | 'GetFramesPerSecond'
  > {
    frameNumber: number
    timeStep: number
    timerPeriod: number
    elapsedTime: number
    GetFrameNumber(): number
    GetTimeStep(): number
    GetTimerPeriod(): number
    GetElapsedTime(): number
    GetFramesPerSecond(): number
  }
  const Time: {
    GetSystemTime(): number
    GetTimeSinceEpoch(): number
    GetTimeSinceEpochMs(): number
    GetTimeStamp(): string
    Sleep(mSec: number): LuaMultiReturn<[undefined]>
  }
  function GetTime(): Time
  const time: Time
}
