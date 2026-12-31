/** @noSelf */
declare module 'maker/internal' {
  interface ConstraintDistance2D extends Omit<
    Constraint2D,
    | 'ownerBodyAnchor'
    | 'otherBodyAnchor'
    | 'frequencyHz'
    | 'dampingRatio'
    | 'length'
    | 'SetOwnerBodyAnchor'
    | 'SetOtherBodyAnchor'
    | 'SetFrequencyHz'
    | 'SetDampingRatio'
    | 'SetLength'
    | 'GetOwnerBodyAnchor'
    | 'GetOtherBodyAnchor'
    | 'GetFrequencyHz'
    | 'GetDampingRatio'
    | 'GetLength'
  > {
    ownerBodyAnchor: Vector2
    otherBodyAnchor: Vector2
    frequencyHz: number
    dampingRatio: number
    length: number
    SetOwnerBodyAnchor(anchor: Vector2): undefined
    SetOtherBodyAnchor(anchor: Vector2): undefined
    SetFrequencyHz(frequencyHz: number): undefined
    SetDampingRatio(dampingRatio: number): undefined
    SetLength(length: number): undefined
    GetOwnerBodyAnchor(): Vector2
    GetOtherBodyAnchor(): Vector2
    GetFrequencyHz(): number
    GetDampingRatio(): number
    GetLength(): number
  }
  const ConstraintDistance2D: {}
}
