/** @noSelf */
declare module 'maker/internal' {
  interface ConstraintRope2D extends Omit<
    Constraint2D,
    | 'ownerBodyAnchor'
    | 'otherBodyAnchor'
    | 'maxLength'
    | 'SetOwnerBodyAnchor'
    | 'SetOtherBodyAnchor'
    | 'SetMaxLength'
    | 'GetOwnerBodyAnchor'
    | 'GetOtherBodyAnchor'
    | 'GetMaxLength'
  > {
    ownerBodyAnchor: Vector2
    otherBodyAnchor: Vector2
    maxLength: number
    SetOwnerBodyAnchor(anchor: Vector2): LuaMultiReturn<[undefined]>
    SetOtherBodyAnchor(anchor: Vector2): LuaMultiReturn<[undefined]>
    SetMaxLength(maxLength: number): LuaMultiReturn<[undefined]>
    GetOwnerBodyAnchor(): Vector2
    GetOtherBodyAnchor(): Vector2
    GetMaxLength(): number
  }
  const ConstraintRope2D: {}
}
