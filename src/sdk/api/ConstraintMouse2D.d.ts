/** @noSelf */
declare module 'maker/internal' {
  interface ConstraintMouse2D extends Omit<
    Constraint2D,
    | 'target'
    | 'maxForce'
    | 'frequencyHz'
    | 'dampingRatio'
    | 'SetTarget'
    | 'SetMaxForce'
    | 'SetFrequencyHz'
    | 'SetDampingRatio'
    | 'GetTarget'
    | 'GetMaxForce'
    | 'GetFrequencyHz'
    | 'GetDampingRatio'
  > {
    target: Vector2
    maxForce: number
    frequencyHz: number
    dampingRatio: number
    SetTarget(target: Vector2): LuaMultiReturn<[undefined]>
    SetMaxForce(maxForce: number): LuaMultiReturn<[undefined]>
    SetFrequencyHz(frequencyHz: number): LuaMultiReturn<[undefined]>
    SetDampingRatio(dampingRatio: number): LuaMultiReturn<[undefined]>
    GetTarget(): Vector2
    GetMaxForce(): number
    GetFrequencyHz(): number
    GetDampingRatio(): number
  }
  const ConstraintMouse2D: {}
}
