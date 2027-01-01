/** @noSelf */
declare module 'maker/internal' {
  /** WaterQueryStatus enum values */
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
    /**
     * Return whether this view's actual attachments and backend support the Water pipeline. Water materials are
     * not drawn without an enabled water pass, linear HDR, compute and single sampling or forward 4x MSAA, so scripts
     * can use a fallback material. Graphics must support readable depth at the actual format/sample count.
     * Capability eligibility is independent of backend validation coverage. Frozen once per rendered frame.
     */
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
