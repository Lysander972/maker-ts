/** @noSelf */
declare module 'maker/internal' {
  interface VoxelRollingContact extends Omit<
    Component,
    | 'volume'
    | 'active'
    | 'sidewallFriction'
    | 'nonSupportFriction'
    | 'rollingResistance'
    | 'supportContactCount'
    | 'nonSupportContactCount'
    | 'sidewallContactCount'
    | 'normalLoad'
    | 'longitudinalSlipRatio'
    | 'lateralSlipAngle'
    | 'longitudinalForce'
    | 'lateralForce'
    | 'combinedGripUsage'
    | 'supportNormalDot'
    | 'GetVolume'
    | 'IsActive'
    | 'SetLongitudinalGrip'
    | 'GetLongitudinalPeakSlipRatio'
    | 'GetLongitudinalPeakFriction'
    | 'GetLongitudinalSlideSlipRatio'
    | 'GetLongitudinalSlideFriction'
    | 'SetLateralGrip'
    | 'GetLateralPeakSlipAngle'
    | 'GetLateralPeakFriction'
    | 'GetLateralSlideSlipAngle'
    | 'GetLateralSlideFriction'
    | 'SetSidewallFriction'
    | 'ResetSidewallFriction'
    | 'GetSidewallFriction'
    | 'SetNonSupportFriction'
    | 'ResetNonSupportFriction'
    | 'GetNonSupportFriction'
    | 'SetSupportRange'
    | 'GetNoGripDot'
    | 'GetFullGripDot'
    | 'SetRollingResistance'
    | 'GetRollingResistance'
    | 'HasSupport'
    | 'GetSupportContactCount'
    | 'GetNonSupportContactCount'
    | 'GetSidewallContactCount'
    | 'GetNormalLoad'
    | 'GetLongitudinalSlipRatio'
    | 'GetLateralSlipAngle'
    | 'GetLongitudinalForce'
    | 'GetLateralForce'
    | 'GetCombinedGripUsage'
    | 'GetSupportNormalDot'
  > {
    volume: VoxelVolume
    active: boolean
    sidewallFriction: number
    nonSupportFriction: number
    rollingResistance: number
    supportContactCount: number
    nonSupportContactCount: number
    sidewallContactCount: number
    normalLoad: number
    longitudinalSlipRatio: number
    lateralSlipAngle: number
    longitudinalForce: number
    lateralForce: number
    combinedGripUsage: number
    supportNormalDot: number
    GetVolume(): VoxelVolume
    IsActive(): boolean
    SetLongitudinalGrip(
      peakSlipRatio: number,
      peakFriction: number,
      slideSlipRatio: number,
      slideFriction: number,
    ): undefined
    GetLongitudinalPeakSlipRatio(): number
    GetLongitudinalPeakFriction(): number
    GetLongitudinalSlideSlipRatio(): number
    GetLongitudinalSlideFriction(): number
    SetLateralGrip(
      peakSlipAngleDegrees: number,
      peakFriction: number,
      slideSlipAngleDegrees: number,
      slideFriction: number,
    ): undefined
    GetLateralPeakSlipAngle(): number
    GetLateralPeakFriction(): number
    GetLateralSlideSlipAngle(): number
    GetLateralSlideFriction(): number
    SetSidewallFriction(friction: number): undefined
    ResetSidewallFriction(): undefined
    GetSidewallFriction(): number
    SetNonSupportFriction(friction: number): undefined
    ResetNonSupportFriction(): undefined
    GetNonSupportFriction(): number
    SetSupportRange(noGripDot: number, fullGripDot: number): undefined
    GetNoGripDot(): number
    GetFullGripDot(): number
    SetRollingResistance(coefficient: number): undefined
    GetRollingResistance(): number
    HasSupport(): boolean
    GetSupportContactCount(): number
    GetNonSupportContactCount(): number
    GetSidewallContactCount(): number
    GetNormalLoad(): number
    GetLongitudinalSlipRatio(): number
    GetLateralSlipAngle(): number
    GetLongitudinalForce(): number
    GetLateralForce(): number
    GetCombinedGripUsage(): number
    GetSupportNormalDot(): number
  }
  const VoxelRollingContact: {}
}
