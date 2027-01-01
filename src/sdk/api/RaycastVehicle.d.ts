/** @noSelf */
declare module 'maker/internal' {
  interface RaycastVehicle extends Omit<
    LogicComponent,
    | 'RIGHT_UP_FORWARD'
    | 'RIGHT_FORWARD_UP'
    | 'UP_FORWARD_RIGHT'
    | 'UP_RIGHT_FORWARD'
    | 'FORWARD_RIGHT_UP'
    | 'FORWARD_UP_RIGHT'
    | 'RegisterObject'
    | 'ApplyAttributes'
    | 'AddWheel'
    | 'ResetSuspension'
    | 'UpdateWheelTransform'
    | 'SetSteeringValue'
    | 'SetWheelSuspensionStiffness'
    | 'SetWheelDampingRelaxation'
    | 'SetWheelDampingCompression'
    | 'SetWheelFrictionSlip'
    | 'SetWheelRollInfluence'
    | 'SetEngineForce'
    | 'SetBrake'
    | 'SetWheelRadius'
    | 'ResetWheels'
    | 'SetWheelRestLength'
    | 'SetWheelSkidInfo'
    | 'WheelIsGrounded'
    | 'SetMaxSuspensionTravel'
    | 'SetWheelDirection'
    | 'SetWheelAxle'
    | 'SetMaxSideSlipSpeed'
    | 'SetWheelSkidInfoCumulative'
    | 'SetInAirRPM'
    | 'SetCoordinateSystem'
    | 'Init'
    | 'GetWheelPosition'
    | 'GetWheelRotation'
    | 'GetWheelConnectionPoint'
    | 'GetNumWheels'
    | 'GetSteeringValue'
    | 'GetWheelSuspensionStiffness'
    | 'GetWheelDampingRelaxation'
    | 'GetWheelDampingCompression'
    | 'GetWheelFrictionSlip'
    | 'GetWheelRollInfluence'
    | 'GetEngineForce'
    | 'GetBrake'
    | 'GetWheelRadius'
    | 'GetWheelRestLength'
    | 'GetWheelSkidInfo'
    | 'GetMaxSuspensionTravel'
    | 'GetWheelSideSlipSpeed'
    | 'GetMaxSideSlipSpeed'
    | 'GetWheelSkidInfoCumulative'
    | 'GetWheelDirection'
    | 'IsFrontWheel'
    | 'GetWheelAxle'
    | 'GetContactPosition'
    | 'GetContactNormal'
    | 'GetInAirRPM'
    | 'GetCoordinateSystem'
  > {
    RIGHT_UP_FORWARD: IntVector3
    RIGHT_FORWARD_UP: IntVector3
    UP_FORWARD_RIGHT: IntVector3
    UP_RIGHT_FORWARD: IntVector3
    FORWARD_RIGHT_UP: IntVector3
    FORWARD_UP_RIGHT: IntVector3
    RegisterObject(context: Context): LuaMultiReturn<[undefined]>
    ApplyAttributes(): LuaMultiReturn<[undefined]>
    AddWheel(
      wheelNode: Node,
      wheelDirection: Vector3,
      wheelAxle: Vector3,
      restLength: number,
      wheelRadius: number,
      frontWheel: boolean,
    ): LuaMultiReturn<[undefined]>
    ResetSuspension(): LuaMultiReturn<[undefined]>
    UpdateWheelTransform(wheel: number, interpolated: boolean): LuaMultiReturn<[undefined]>
    SetSteeringValue(wheel: number, steeringValue: number): LuaMultiReturn<[undefined]>
    SetWheelSuspensionStiffness(wheel: number, stiffness: number): LuaMultiReturn<[undefined]>
    SetWheelDampingRelaxation(wheel: number, damping: number): LuaMultiReturn<[undefined]>
    SetWheelDampingCompression(wheel: number, compression: number): LuaMultiReturn<[undefined]>
    SetWheelFrictionSlip(wheel: number, slip: number): LuaMultiReturn<[undefined]>
    SetWheelRollInfluence(wheel: number, rollInfluence: number): LuaMultiReturn<[undefined]>
    SetEngineForce(wheel: number, force: number): LuaMultiReturn<[undefined]>
    SetBrake(wheel: number, force: number): LuaMultiReturn<[undefined]>
    SetWheelRadius(wheel: number, wheelRadius: number): LuaMultiReturn<[undefined]>
    ResetWheels(): LuaMultiReturn<[undefined]>
    SetWheelRestLength(wheel: number, length: number): LuaMultiReturn<[undefined]>
    SetWheelSkidInfo(wheel: number, factor: number): LuaMultiReturn<[undefined]>
    WheelIsGrounded(wheel: number): boolean
    SetMaxSuspensionTravel(wheel: number, maxSuspensionTravel: number): LuaMultiReturn<[undefined]>
    SetWheelDirection(wheel: number, direction: Vector3): LuaMultiReturn<[undefined]>
    SetWheelAxle(wheel: number, axle: Vector3): LuaMultiReturn<[undefined]>
    SetMaxSideSlipSpeed(speed: number): LuaMultiReturn<[undefined]>
    SetWheelSkidInfoCumulative(wheel: number, skid: number): LuaMultiReturn<[undefined]>
    SetInAirRPM(rpm: number): LuaMultiReturn<[undefined]>
    SetCoordinateSystem(coordinateSystem?: IntVector3): LuaMultiReturn<[undefined]>
    Init(): LuaMultiReturn<[undefined]>
    GetWheelPosition(wheel: number): Vector3
    GetWheelRotation(wheel: number): Quaternion
    GetWheelConnectionPoint(wheel: number): Vector3
    GetNumWheels(): number
    GetSteeringValue(wheel: number): number
    GetWheelSuspensionStiffness(wheel: number): number
    GetWheelDampingRelaxation(wheel: number): number
    GetWheelDampingCompression(wheel: number): number
    GetWheelFrictionSlip(wheel: number): number
    GetWheelRollInfluence(wheel: number): number
    GetEngineForce(wheel: number): number
    GetBrake(wheel: number): number
    GetWheelRadius(wheel: number): number
    GetWheelRestLength(wheel: number): number
    GetWheelSkidInfo(wheel: number): number
    GetMaxSuspensionTravel(wheel: number): number
    GetWheelSideSlipSpeed(wheel: number): number
    GetMaxSideSlipSpeed(): number
    GetWheelSkidInfoCumulative(wheel: number): number
    GetWheelDirection(wheel: number): Vector3
    IsFrontWheel(wheel: number): boolean
    GetWheelAxle(wheel: number): Vector3
    GetContactPosition(wheel: number): Vector3
    GetContactNormal(wheel: number): Vector3
    GetInAirRPM(): number
    GetCoordinateSystem(): IntVector3
  }
  const RaycastVehicle: {
    (): RaycastVehicle
    /** @noSelf */
    'new'(): RaycastVehicle
  }
}
