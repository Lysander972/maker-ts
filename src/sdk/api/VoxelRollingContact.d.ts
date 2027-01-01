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
    /** Return the sibling volume whose contacts are decorated. */
    GetVolume(): VoxelVolume
    /** Return true while an enabled component has a live cylindrical volume body. */
    IsActive(): boolean
    /** Set longitudinal grip: static/peak capacity through peak slip, then high-slip plateau. */
    SetLongitudinalGrip(
      peakSlipRatio: number,
      peakFriction: number,
      slideSlipRatio: number,
      slideFriction: number,
    ): LuaMultiReturn<[undefined]>
    GetLongitudinalPeakSlipRatio(): number
    GetLongitudinalPeakFriction(): number
    GetLongitudinalSlideSlipRatio(): number
    GetLongitudinalSlideFriction(): number
    /** Set lateral grip in degrees: static/peak capacity through peak angle, then slide plateau. */
    SetLateralGrip(
      peakSlipAngleDegrees: number,
      peakFriction: number,
      slideSlipAngleDegrees: number,
      slideFriction: number,
    ): LuaMultiReturn<[undefined]>
    GetLateralPeakSlipAngle(): number
    GetLateralPeakFriction(): number
    GetLateralSlideSlipAngle(): number
    GetLateralSlideFriction(): number
    /** Override sidewall friction, or reset it to inherit ordinary volume friction. */
    SetSidewallFriction(friction: number): LuaMultiReturn<[undefined]>
    ResetSidewallFriction(): LuaMultiReturn<[undefined]>
    GetSidewallFriction(): number
    /** Override non-support friction, or reset it to inherit ordinary volume friction. */
    SetNonSupportFriction(friction: number): LuaMultiReturn<[undefined]>
    ResetNonSupportFriction(): LuaMultiReturn<[undefined]>
    GetNonSupportFriction(): number
    /** Set support-normal blend range as dot products against gravity-up. */
    SetSupportRange(noGripDot: number, fullGripDot: number): LuaMultiReturn<[undefined]>
    GetNoGripDot(): number
    GetFullGripDot(): number
    /** Set dimensionless rolling-resistance coefficient. */
    SetRollingResistance(coefficient: number): LuaMultiReturn<[undefined]>
    GetRollingResistance(): number
    /** Previous completed physics-step telemetry. */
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
