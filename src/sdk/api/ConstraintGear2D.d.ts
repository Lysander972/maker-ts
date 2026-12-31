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
    SetOwnerConstraint(constraint: Constraint2D): undefined
    SetOtherConstraint(constraint: Constraint2D): undefined
    SetRatio(ratio: number): undefined
    GetOwnerConstraint(): Constraint2D
    GetOtherConstraint(): Constraint2D
    GetRatio(): number
  }
  const ConstraintGear2D: {}
}
