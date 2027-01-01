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
    SetAnchor(anchor: Vector2): LuaMultiReturn<[undefined]>
    SetAxis(axis: Vector2): LuaMultiReturn<[undefined]>
    SetEnableMotor(enableMotor: boolean): LuaMultiReturn<[undefined]>
    SetMaxMotorTorque(maxMotorTorque: number): LuaMultiReturn<[undefined]>
    SetMotorSpeed(motorSpeed: number): LuaMultiReturn<[undefined]>
    SetFrequencyHz(frequencyHz: number): LuaMultiReturn<[undefined]>
    SetDampingRatio(dampingRatio: number): LuaMultiReturn<[undefined]>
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
