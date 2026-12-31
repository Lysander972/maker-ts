/** @noSelf */
declare module 'maker/internal' {
  interface IKConstraint extends Omit<
    Component,
    | 'GetStiffness'
    | 'SetStiffness'
    | 'GetStretchiness'
    | 'SetStretchiness'
    | 'GetLengthConstraints'
    | 'SetLengthConstraints'
  > {
    GetStiffness(): number
    SetStiffness(stiffness: number): undefined
    GetStretchiness(): number
    SetStretchiness(stretchiness: number): undefined
    GetLengthConstraints(): Vector2
    SetLengthConstraints(lengthConstraints: Vector2): undefined
  }
  const IKConstraint: {}
}
