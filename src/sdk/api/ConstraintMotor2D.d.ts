/** @noSelf */
declare module 'maker/internal' {
  interface ConstraintMotor2D extends Omit<
    Constraint2D,
    | 'linearOffset'
    | 'angularOffset'
    | 'maxForce'
    | 'maxTorque'
    | 'correctionFactor'
    | 'SetLinearOffset'
    | 'SetAngularOffset'
    | 'SetMaxForce'
    | 'SetMaxTorque'
    | 'SetCorrectionFactor'
    | 'GetLinearOffset'
    | 'GetAngularOffset'
    | 'GetMaxForce'
    | 'GetMaxTorque'
    | 'GetCorrectionFactor'
  > {
    linearOffset: Vector2
    angularOffset: number
    maxForce: number
    maxTorque: number
    correctionFactor: number
    SetLinearOffset(linearOffset: Vector2): LuaMultiReturn<[undefined]>
    SetAngularOffset(angularOffset: number): LuaMultiReturn<[undefined]>
    SetMaxForce(maxForce: number): LuaMultiReturn<[undefined]>
    SetMaxTorque(maxTorque: number): LuaMultiReturn<[undefined]>
    SetCorrectionFactor(correctionFactor: number): LuaMultiReturn<[undefined]>
    GetLinearOffset(): Vector2
    GetAngularOffset(): number
    GetMaxForce(): number
    GetMaxTorque(): number
    GetCorrectionFactor(): number
  }
  const ConstraintMotor2D: {}
}
