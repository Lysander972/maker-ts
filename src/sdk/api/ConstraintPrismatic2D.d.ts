/** @noSelf */
declare module 'maker/internal' {
  interface ConstraintPrismatic2D extends Omit<
    Constraint2D,
    | 'anchor'
    | 'axis'
    | 'enableLimit'
    | 'lowerTranslation'
    | 'upperTranslation'
    | 'enableMotor'
    | 'maxMotorForce'
    | 'motorSpeed'
    | 'SetAnchor'
    | 'SetAxis'
    | 'SetEnableLimit'
    | 'SetLowerTranslation'
    | 'SetUpperTranslation'
    | 'SetEnableMotor'
    | 'SetMaxMotorForce'
    | 'SetMotorSpeed'
    | 'GetAnchor'
    | 'GetAxis'
    | 'GetEnableLimit'
    | 'GetLowerTranslation'
    | 'GetUpperTranslation'
    | 'GetEnableMotor'
    | 'GetMaxMotorForce'
    | 'GetMotorSpeed'
  > {
    anchor: Vector2
    axis: Vector2
    enableLimit: boolean
    lowerTranslation: number
    upperTranslation: number
    enableMotor: boolean
    maxMotorForce: number
    motorSpeed: number
    SetAnchor(anchor: Vector2): undefined
    SetAxis(axis: Vector2): undefined
    SetEnableLimit(enableLimit: boolean): undefined
    SetLowerTranslation(lowerTranslation: number): undefined
    SetUpperTranslation(upperTranslation: number): undefined
    SetEnableMotor(enableMotor: boolean): undefined
    SetMaxMotorForce(maxMotorForce: number): undefined
    SetMotorSpeed(motorSpeed: number): undefined
    GetAnchor(): Vector2
    GetAxis(): Vector2
    GetEnableLimit(): boolean
    GetLowerTranslation(): number
    GetUpperTranslation(): number
    GetEnableMotor(): boolean
    GetMaxMotorForce(): number
    GetMotorSpeed(): number
  }
  const ConstraintPrismatic2D: {}
}
