/** @noSelf */
declare module 'maker/internal' {
  interface ConstraintPulley2D extends Omit<
    Constraint2D,
    | 'ownerBodyGroundAnchor'
    | 'otherBodyGroundAnchor'
    | 'ownerBodyAnchor'
    | 'otherBodyAnchor'
    | 'ratio'
    | 'SetOwnerBodyGroundAnchor'
    | 'SetOtherBodyGroundAnchor'
    | 'SetOwnerBodyAnchor'
    | 'SetOtherBodyAnchor'
    | 'SetRatio'
    | 'GetOwnerBodyGroundAnchor'
    | 'GetOtherBodyGroundAnchor'
    | 'GetOwnerBodyAnchor'
    | 'GetOtherBodyAnchor'
    | 'GetRatio'
  > {
    ownerBodyGroundAnchor: Vector2
    otherBodyGroundAnchor: Vector2
    ownerBodyAnchor: Vector2
    otherBodyAnchor: Vector2
    ratio: number
    SetOwnerBodyGroundAnchor(groundAnchor: Vector2): LuaMultiReturn<[undefined]>
    SetOtherBodyGroundAnchor(groundAnchor: Vector2): LuaMultiReturn<[undefined]>
    SetOwnerBodyAnchor(anchor: Vector2): LuaMultiReturn<[undefined]>
    SetOtherBodyAnchor(anchor: Vector2): LuaMultiReturn<[undefined]>
    SetRatio(ratio: number): LuaMultiReturn<[undefined]>
    GetOwnerBodyGroundAnchor(): Vector2
    GetOtherBodyGroundAnchor(): Vector2
    GetOwnerBodyAnchor(): Vector2
    GetOtherBodyAnchor(): Vector2
    GetRatio(): number
  }
  const ConstraintPulley2D: {}
}
