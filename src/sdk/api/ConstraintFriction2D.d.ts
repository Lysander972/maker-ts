/** @noSelf */
declare module 'maker/internal' {
  interface ConstraintFriction2D extends Omit<
    Constraint2D,
    | 'anchor'
    | 'maxForce'
    | 'maxTorque'
    | 'SetAnchor'
    | 'SetMaxForce'
    | 'SetMaxTorque'
    | 'GetAnchor'
    | 'GetMaxForce'
    | 'GetMaxTorque'
  > {
    anchor: Vector2
    maxForce: number
    maxTorque: number
    SetAnchor(anchor: Vector2): undefined
    SetMaxForce(maxForce: number): undefined
    SetMaxTorque(maxTorque: number): undefined
    GetAnchor(): Vector2
    GetMaxForce(): number
    GetMaxTorque(): number
  }
  const ConstraintFriction2D: {}
}
