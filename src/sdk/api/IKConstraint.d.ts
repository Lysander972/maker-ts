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
    SetStiffness(stiffness: number): LuaMultiReturn<[undefined]>
    GetStretchiness(): number
    SetStretchiness(stretchiness: number): LuaMultiReturn<[undefined]>
    GetLengthConstraints(): Vector2
    SetLengthConstraints(lengthConstraints: Vector2): LuaMultiReturn<[undefined]>
  }
  const IKConstraint: {}
}
