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
    SetAnchor(anchor: Vector2): LuaMultiReturn<[undefined]>
    SetAxis(axis: Vector2): LuaMultiReturn<[undefined]>
    SetEnableLimit(enableLimit: boolean): LuaMultiReturn<[undefined]>
    SetLowerTranslation(lowerTranslation: number): LuaMultiReturn<[undefined]>
    SetUpperTranslation(upperTranslation: number): LuaMultiReturn<[undefined]>
    SetEnableMotor(enableMotor: boolean): LuaMultiReturn<[undefined]>
    SetMaxMotorForce(maxMotorForce: number): LuaMultiReturn<[undefined]>
    SetMotorSpeed(motorSpeed: number): LuaMultiReturn<[undefined]>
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
