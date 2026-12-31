/** @noSelf */
declare module 'maker/internal' {
  interface ConstraintMouse2D extends Omit<
    Constraint2D,
    | 'target'
    | 'maxForce'
    | 'frequencyHz'
    | 'dampingRatio'
    | 'SetTarget'
    | 'SetMaxForce'
    | 'SetFrequencyHz'
    | 'SetDampingRatio'
    | 'GetTarget'
    | 'GetMaxForce'
    | 'GetFrequencyHz'
    | 'GetDampingRatio'
  > {
    target: Vector2
    maxForce: number
    frequencyHz: number
    dampingRatio: number
    SetTarget(target: Vector2): undefined
    SetMaxForce(maxForce: number): undefined
    SetFrequencyHz(frequencyHz: number): undefined
    SetDampingRatio(dampingRatio: number): undefined
    GetTarget(): Vector2
    GetMaxForce(): number
    GetFrequencyHz(): number
    GetDampingRatio(): number
  }
  const ConstraintMouse2D: {}
}
