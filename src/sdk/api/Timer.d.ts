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
    | 'GetSystemTime'
    | 'GetTimeSinceEpoch'
    | 'GetTimeSinceEpochMs'
    | 'GetTimeStamp'
    | 'Sleep'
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
    GetSystemTime(): number
    GetTimeSinceEpoch(): number
    GetTimeSinceEpochMs(): number
    GetTimeStamp(): string
    Sleep(mSec: number): LuaMultiReturn<[undefined]>
  }
  const Time: Pick<Time, 'GetTimeSinceEpochMs'>
  function GetTime(): Time
  const time: Time
}
