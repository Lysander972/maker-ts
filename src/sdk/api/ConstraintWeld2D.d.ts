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
    SetAnchor(anchor: Vector2): LuaMultiReturn<[undefined]>
    SetFrequencyHz(frequencyHz: number): LuaMultiReturn<[undefined]>
    SetDampingRatio(dampingRatio: number): LuaMultiReturn<[undefined]>
    GetAnchor(): Vector2
    GetFrequencyHz(): number
    GetDampingRatio(): number
  }
  const ConstraintWeld2D: {}
}
