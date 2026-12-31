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
    ): undefined
    ClearWheels(): undefined
    GetWheelCount(): number
    SetInput(throttle: number, steer: number, brake: number): undefined
    SetMaxDriveForce(force: number): undefined
    GetMaxDriveForce(): number
    SetMaxSteerAngle(degrees: number): undefined
    GetMaxSteerAngle(): number
    SetSteerSpeedFalloff(perMs: number): undefined
    GetSteerSpeedFalloff(): number
    SetMaxSpeed(metersPerSecond: number): undefined
    GetMaxSpeed(): number
    SetGrip(grip: number): undefined
    GetGrip(): number
    SetRollingResistance(perStep: number): undefined
    GetRollingResistance(): number
    GetForwardSpeed(): number
    GetWheelCompression(index: number): number
    IsWheelGrounded(index: number): boolean
    SetSkidSteer(enable: boolean): undefined
    IsSkidSteer(): boolean
    SetWheelSteerFactor(index: number, factor: number): undefined
    GetWheelSteerFactor(index: number): number
    GetWheelContactPoint(index: number): Vector3
    GetWheelSteerAngle(index: number): number
  }
  const VoxelVehicle: {}
}
