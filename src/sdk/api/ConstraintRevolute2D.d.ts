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
    SetAnchor(anchor: Vector2): LuaMultiReturn<[undefined]>
    SetEnableLimit(enableLimit: boolean): LuaMultiReturn<[undefined]>
    SetLowerAngle(lowerAngle: number): LuaMultiReturn<[undefined]>
    SetUpperAngle(upperAngle: number): LuaMultiReturn<[undefined]>
    SetEnableMotor(enableMotor: boolean): LuaMultiReturn<[undefined]>
    SetMotorSpeed(motorSpeed: number): LuaMultiReturn<[undefined]>
    SetMaxMotorTorque(maxMotorTorque: number): LuaMultiReturn<[undefined]>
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
