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
    AddBone(boneName: string, pitchWeight: number, yawWeight: number): LuaMultiReturn<[undefined]>
    AddBone(boneName: string, weight: number): LuaMultiReturn<[undefined]>
    RemoveBone(boneName: string): LuaMultiReturn<[undefined]>
    ClearBones(): LuaMultiReturn<[undefined]>
    GetNumBones(): number
    SetTargetPitch(pitch: number): LuaMultiReturn<[undefined]>
    SetTargetYaw(yaw: number): LuaMultiReturn<[undefined]>
    SetTargetAngles(pitch: number, yaw: number): LuaMultiReturn<[undefined]>
    GetTargetPitch(): number
    GetTargetYaw(): number
    SetMaxPitch(maxPitch: number): LuaMultiReturn<[undefined]>
    SetMaxYaw(maxYaw: number): LuaMultiReturn<[undefined]>
    GetMaxPitch(): number
    GetMaxYaw(): number
    SetSmoothSpeed(speed: number): LuaMultiReturn<[undefined]>
    GetSmoothSpeed(): number
    SetYawCompensation(compensation: number): LuaMultiReturn<[undefined]>
    GetYawCompensation(): number
    SetStabilize(stabilize: boolean): LuaMultiReturn<[undefined]>
    IsStabilize(): boolean
    SetStabilizeParentCount(count: number): LuaMultiReturn<[undefined]>
    GetStabilizeParentCount(): number
    SetEnabled(enabled: boolean): LuaMultiReturn<[undefined]>
    IsEnabled(): boolean
    DebugPrintBones(): LuaMultiReturn<[undefined]>
  }
  const AimOffset: {}
}
