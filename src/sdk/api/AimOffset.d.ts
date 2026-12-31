/** @noSelf */
declare module 'maker/internal' {
  interface AimOffset extends Omit<
    Component,
    | 'numBones'
    | 'targetPitch'
    | 'targetYaw'
    | 'maxPitch'
    | 'maxYaw'
    | 'smoothSpeed'
    | 'yawCompensation'
    | 'stabilize'
    | 'stabilizeParentCount'
    | 'enabled'
    | 'AddBone'
    | 'AddBone'
    | 'RemoveBone'
    | 'ClearBones'
    | 'GetNumBones'
    | 'SetTargetPitch'
    | 'SetTargetYaw'
    | 'SetTargetAngles'
    | 'GetTargetPitch'
    | 'GetTargetYaw'
    | 'SetMaxPitch'
    | 'SetMaxYaw'
    | 'GetMaxPitch'
    | 'GetMaxYaw'
    | 'SetSmoothSpeed'
    | 'GetSmoothSpeed'
    | 'SetYawCompensation'
    | 'GetYawCompensation'
    | 'SetStabilize'
    | 'IsStabilize'
    | 'SetStabilizeParentCount'
    | 'GetStabilizeParentCount'
    | 'SetEnabled'
    | 'IsEnabled'
    | 'DebugPrintBones'
  > {
    numBones: number
    targetPitch: number
    targetYaw: number
    maxPitch: number
    maxYaw: number
    smoothSpeed: number
    yawCompensation: number
    stabilize: boolean
    stabilizeParentCount: number
    enabled: boolean
    AddBone(boneName: string, pitchWeight: number, yawWeight: number): undefined
    AddBone(boneName: string, weight: number): undefined
    RemoveBone(boneName: string): undefined
    ClearBones(): undefined
    GetNumBones(): number
    SetTargetPitch(pitch: number): undefined
    SetTargetYaw(yaw: number): undefined
    SetTargetAngles(pitch: number, yaw: number): undefined
    GetTargetPitch(): number
    GetTargetYaw(): number
    SetMaxPitch(maxPitch: number): undefined
    SetMaxYaw(maxYaw: number): undefined
    GetMaxPitch(): number
    GetMaxYaw(): number
    SetSmoothSpeed(speed: number): undefined
    GetSmoothSpeed(): number
    SetYawCompensation(compensation: number): undefined
    GetYawCompensation(): number
    SetStabilize(stabilize: boolean): undefined
    IsStabilize(): boolean
    SetStabilizeParentCount(count: number): undefined
    GetStabilizeParentCount(): number
    SetEnabled(enabled: boolean): undefined
    IsEnabled(): boolean
    DebugPrintBones(): undefined
  }
  const AimOffset: {}
}
