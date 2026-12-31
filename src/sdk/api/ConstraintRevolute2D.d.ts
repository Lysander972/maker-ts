/** @noSelf */
declare module 'maker/internal' {
  interface ConstraintRevolute2D extends Omit<
    Constraint2D,
    | 'anchor'
    | 'enableLimit'
    | 'lowerAngle'
    | 'upperAngle'
    | 'enableMotor'
    | 'motorSpeed'
    | 'maxMotorTorque'
    | 'SetAnchor'
    | 'SetEnableLimit'
    | 'SetLowerAngle'
    | 'SetUpperAngle'
    | 'SetEnableMotor'
    | 'SetMotorSpeed'
    | 'SetMaxMotorTorque'
    | 'GetAnchor'
    | 'GetEnableLimit'
    | 'GetLowerAngle'
    | 'GetUpperAngle'
    | 'GetEnableMotor'
    | 'GetMotorSpeed'
    | 'GetMaxMotorTorque'
  > {
    anchor: Vector2
    enableLimit: boolean
    lowerAngle: number
    upperAngle: number
    enableMotor: boolean
    motorSpeed: number
    maxMotorTorque: number
    SetAnchor(anchor: Vector2): undefined
    SetEnableLimit(enableLimit: boolean): undefined
    SetLowerAngle(lowerAngle: number): undefined
    SetUpperAngle(upperAngle: number): undefined
    SetEnableMotor(enableMotor: boolean): undefined
    SetMotorSpeed(motorSpeed: number): undefined
    SetMaxMotorTorque(maxMotorTorque: number): undefined
    GetAnchor(): Vector2
    GetEnableLimit(): boolean
    GetLowerAngle(): number
    GetUpperAngle(): number
    GetEnableMotor(): boolean
    GetMotorSpeed(): number
    GetMaxMotorTorque(): number
  }
  const ConstraintRevolute2D: {}
}
