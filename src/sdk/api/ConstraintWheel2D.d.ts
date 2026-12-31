/** @noSelf */
declare module 'maker/internal' {
  interface ConstraintWheel2D extends Omit<
    Constraint2D,
    | 'anchor'
    | 'axis'
    | 'enableMotor'
    | 'maxMotorTorque'
    | 'motorSpeed'
    | 'frequencyHz'
    | 'dampingRatio'
    | 'SetAnchor'
    | 'SetAxis'
    | 'SetEnableMotor'
    | 'SetMaxMotorTorque'
    | 'SetMotorSpeed'
    | 'SetFrequencyHz'
    | 'SetDampingRatio'
    | 'GetAnchor'
    | 'GetAxis'
    | 'GetEnableMotor'
    | 'GetMaxMotorTorque'
    | 'GetMotorSpeed'
    | 'GetFrequencyHz'
    | 'GetDampingRatio'
  > {
    anchor: Vector2
    axis: Vector2
    enableMotor: boolean
    maxMotorTorque: number
    motorSpeed: number
    frequencyHz: number
    dampingRatio: number
    SetAnchor(anchor: Vector2): undefined
    SetAxis(axis: Vector2): undefined
    SetEnableMotor(enableMotor: boolean): undefined
    SetMaxMotorTorque(maxMotorTorque: number): undefined
    SetMotorSpeed(motorSpeed: number): undefined
    SetFrequencyHz(frequencyHz: number): undefined
    SetDampingRatio(dampingRatio: number): undefined
    GetAnchor(): Vector2
    GetAxis(): Vector2
    GetEnableMotor(): boolean
    GetMaxMotorTorque(): number
    GetMotorSpeed(): number
    GetFrequencyHz(): number
    GetDampingRatio(): number
  }
  const ConstraintWheel2D: {}
}
