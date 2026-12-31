/** @noSelf */
declare module 'maker/internal' {
  type WaterQueryStatus = number
  const WATER_NO_DOMAIN: WaterQueryStatus
  const WATER_QUERY_UNKNOWN: WaterQueryStatus
  const WATER_ABOVE: WaterQueryStatus
  const WATER_UNDERWATER: WaterQueryStatus
  interface WaterViewState extends Omit<
    Object,
    | 'IsSupported'
    | 'GetStatus'
    | 'IsValid'
    | 'IsUnderwater'
    | 'IsWaterlineActive'
    | 'GetBody'
    | 'GetImmersionDepth'
    | 'GetQueryPosition'
    | 'GetQueryTime'
    | 'GetLatencyFrames'
    | 'GetLatencyMSec'
    | 'GetLastError'
  > {
    IsSupported(): boolean
    GetStatus(): WaterQueryStatus
    IsValid(): boolean
    IsUnderwater(): boolean
    IsWaterlineActive(): boolean
    GetBody(): WaterBody
    GetImmersionDepth(): number
    GetQueryPosition(): Vector3
    GetQueryTime(): number
    GetLatencyFrames(): number
    GetLatencyMSec(): number
    GetLastError(): string
  }
  const WaterViewState: {}
}
