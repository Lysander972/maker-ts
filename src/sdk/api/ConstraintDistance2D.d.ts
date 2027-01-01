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
    SetOwnerBodyAnchor(anchor: Vector2): LuaMultiReturn<[undefined]>
    SetOtherBodyAnchor(anchor: Vector2): LuaMultiReturn<[undefined]>
    SetFrequencyHz(frequencyHz: number): LuaMultiReturn<[undefined]>
    SetDampingRatio(dampingRatio: number): LuaMultiReturn<[undefined]>
    SetLength(length: number): LuaMultiReturn<[undefined]>
    GetOwnerBodyAnchor(): Vector2
    GetOtherBodyAnchor(): Vector2
    GetFrequencyHz(): number
    GetDampingRatio(): number
    GetLength(): number
  }
  const ConstraintDistance2D: {}
}
