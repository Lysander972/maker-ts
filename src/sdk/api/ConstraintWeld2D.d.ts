/** @noSelf */
declare module 'maker/internal' {
  interface ConstraintWeld2D extends Omit<
    Constraint2D,
    | 'anchor'
    | 'frequencyHz'
    | 'dampingRatio'
    | 'SetAnchor'
    | 'SetFrequencyHz'
    | 'SetDampingRatio'
    | 'GetAnchor'
    | 'GetFrequencyHz'
    | 'GetDampingRatio'
  > {
    anchor: Vector2
    frequencyHz: number
    dampingRatio: number
    SetAnchor(anchor: Vector2): undefined
    SetFrequencyHz(frequencyHz: number): undefined
    SetDampingRatio(dampingRatio: number): undefined
    GetAnchor(): Vector2
    GetFrequencyHz(): number
    GetDampingRatio(): number
  }
  const ConstraintWeld2D: {}
}
