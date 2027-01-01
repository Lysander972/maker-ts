/** @noSelf */
declare module 'maker/internal' {
  interface ConstraintGear2D extends Omit<
    Constraint2D,
    | 'ownerConstraint'
    | 'otherConstraint'
    | 'ratio'
    | 'SetOwnerConstraint'
    | 'SetOtherConstraint'
    | 'SetRatio'
    | 'GetOwnerConstraint'
    | 'GetOtherConstraint'
    | 'GetRatio'
  > {
    ownerConstraint: Constraint2D
    otherConstraint: Constraint2D
    ratio: number
    SetOwnerConstraint(constraint: Constraint2D): LuaMultiReturn<[undefined]>
    SetOtherConstraint(constraint: Constraint2D): LuaMultiReturn<[undefined]>
    SetRatio(ratio: number): LuaMultiReturn<[undefined]>
    GetOwnerConstraint(): Constraint2D
    GetOtherConstraint(): Constraint2D
    GetRatio(): number
  }
  const ConstraintGear2D: {}
}
