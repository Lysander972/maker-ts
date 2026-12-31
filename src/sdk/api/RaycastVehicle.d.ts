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
    RegisterObject(context: Context): undefined
    ApplyAttributes(): undefined
    AddWheel(
      wheelNode: Node,
      wheelDirection: Vector3,
      wheelAxle: Vector3,
      restLength: number,
      wheelRadius: number,
      frontWheel: boolean,
    ): undefined
    ResetSuspension(): undefined
    UpdateWheelTransform(wheel: number, interpolated: boolean): undefined
    SetSteeringValue(wheel: number, steeringValue: number): undefined
    SetWheelSuspensionStiffness(wheel: number, stiffness: number): undefined
    SetWheelDampingRelaxation(wheel: number, damping: number): undefined
    SetWheelDampingCompression(wheel: number, compression: number): undefined
    SetWheelFrictionSlip(wheel: number, slip: number): undefined
    SetWheelRollInfluence(wheel: number, rollInfluence: number): undefined
    SetEngineForce(wheel: number, force: number): undefined
    SetBrake(wheel: number, force: number): undefined
    SetWheelRadius(wheel: number, wheelRadius: number): undefined
    ResetWheels(): undefined
    SetWheelRestLength(wheel: number, length: number): undefined
    SetWheelSkidInfo(wheel: number, factor: number): undefined
    WheelIsGrounded(wheel: number): boolean
    SetMaxSuspensionTravel(wheel: number, maxSuspensionTravel: number): undefined
    SetWheelDirection(wheel: number, direction: Vector3): undefined
    SetWheelAxle(wheel: number, axle: Vector3): undefined
    SetMaxSideSlipSpeed(speed: number): undefined
    SetWheelSkidInfoCumulative(wheel: number, skid: number): undefined
    SetInAirRPM(rpm: number): undefined
    SetCoordinateSystem(coordinateSystem?: IntVector3): undefined
    Init(): undefined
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
