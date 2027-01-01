/** @noSelf */
declare module 'maker/internal' {
  interface VoxelVehicle extends Omit<
    Component,
    | 'maxDriveForce'
    | 'maxSteerAngle'
    | 'steerSpeedFalloff'
    | 'maxSpeed'
    | 'grip'
    | 'rollingResistance'
    | 'skidSteer'
    | 'forwardSpeed'
    | 'wheelCount'
    | 'AddWheel'
    | 'ClearWheels'
    | 'GetWheelCount'
    | 'SetInput'
    | 'SetMaxDriveForce'
    | 'GetMaxDriveForce'
    | 'SetMaxSteerAngle'
    | 'GetMaxSteerAngle'
    | 'SetSteerSpeedFalloff'
    | 'GetSteerSpeedFalloff'
    | 'SetMaxSpeed'
    | 'GetMaxSpeed'
    | 'SetGrip'
    | 'GetGrip'
    | 'SetRollingResistance'
    | 'GetRollingResistance'
    | 'GetForwardSpeed'
    | 'GetWheelCompression'
    | 'IsWheelGrounded'
    | 'SetSkidSteer'
    | 'IsSkidSteer'
    | 'SetWheelSteerFactor'
    | 'GetWheelSteerFactor'
    | 'GetWheelContactPoint'
    | 'GetWheelSteerAngle'
  > {
    maxDriveForce: number
    maxSteerAngle: number
    steerSpeedFalloff: number
    maxSpeed: number
    grip: number
    rollingResistance: number
    skidSteer: boolean
    forwardSpeed: number
    wheelCount: number
    AddWheel(
      attachLocal: Vector3,
      radius: number,
      restLength: number,
      stiffness: number,
      damping: number,
      steers: boolean,
      drives: boolean,
    ): LuaMultiReturn<[undefined]>
    ClearWheels(): LuaMultiReturn<[undefined]>
    GetWheelCount(): number
    SetInput(throttle: number, steer: number, brake: number): LuaMultiReturn<[undefined]>
    SetMaxDriveForce(force: number): LuaMultiReturn<[undefined]>
    GetMaxDriveForce(): number
    SetMaxSteerAngle(degrees: number): LuaMultiReturn<[undefined]>
    GetMaxSteerAngle(): number
    SetSteerSpeedFalloff(perMs: number): LuaMultiReturn<[undefined]>
    GetSteerSpeedFalloff(): number
    SetMaxSpeed(metersPerSecond: number): LuaMultiReturn<[undefined]>
    GetMaxSpeed(): number
    SetGrip(grip: number): LuaMultiReturn<[undefined]>
    GetGrip(): number
    SetRollingResistance(perStep: number): LuaMultiReturn<[undefined]>
    GetRollingResistance(): number
    GetForwardSpeed(): number
    GetWheelCompression(index: number): number
    IsWheelGrounded(index: number): boolean
    SetSkidSteer(enable: boolean): LuaMultiReturn<[undefined]>
    IsSkidSteer(): boolean
    SetWheelSteerFactor(index: number, factor: number): LuaMultiReturn<[undefined]>
    GetWheelSteerFactor(index: number): number
    GetWheelContactPoint(index: number): Vector3
    GetWheelSteerAngle(index: number): number
  }
  const VoxelVehicle: {}
}
