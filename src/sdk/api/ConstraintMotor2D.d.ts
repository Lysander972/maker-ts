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
    SetLinearOffset(linearOffset: Vector2): undefined
    SetAngularOffset(angularOffset: number): undefined
    SetMaxForce(maxForce: number): undefined
    SetMaxTorque(maxTorque: number): undefined
    SetCorrectionFactor(correctionFactor: number): undefined
    GetLinearOffset(): Vector2
    GetAngularOffset(): number
    GetMaxForce(): number
    GetMaxTorque(): number
    GetCorrectionFactor(): number
  }
  const ConstraintMotor2D: {}
}
