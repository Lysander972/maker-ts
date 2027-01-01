/** @noSelf */
declare module 'maker/internal' {
  interface CollisionShape2D extends Omit<
    Component,
    | 'trigger'
    | 'categoryBits'
    | 'maskBits'
    | 'groupIndex'
    | 'density'
    | 'friction'
    | 'restitution'
    | 'mass'
    | 'inertia'
    | 'massCenter'
    | 'SetTrigger'
    | 'SetCategoryBits'
    | 'SetMaskBits'
    | 'SetGroupIndex'
    | 'SetDensity'
    | 'SetFriction'
    | 'SetRestitution'
    | 'IsTrigger'
    | 'GetCategoryBits'
    | 'GetMaskBits'
    | 'GetGroupIndex'
    | 'GetDensity'
    | 'GetFriction'
    | 'GetRestitution'
    | 'GetMass'
    | 'GetInertia'
    | 'GetMassCenter'
  > {
    trigger: boolean
    categoryBits: number
    maskBits: number
    groupIndex: number
    density: number
    friction: number
    restitution: number
    mass: number
    inertia: number
    massCenter: Vector2
    SetTrigger(trigger: boolean): LuaMultiReturn<[undefined]>
    SetCategoryBits(categoryBits: number): LuaMultiReturn<[undefined]>
    SetMaskBits(maskBits: number): LuaMultiReturn<[undefined]>
    SetGroupIndex(groupIndex: number): LuaMultiReturn<[undefined]>
    SetDensity(density: number): LuaMultiReturn<[undefined]>
    SetFriction(friction: number): LuaMultiReturn<[undefined]>
    SetRestitution(restitution: number): LuaMultiReturn<[undefined]>
    IsTrigger(): boolean
    GetCategoryBits(): number
    GetMaskBits(): number
    GetGroupIndex(): number
    GetDensity(): number
    GetFriction(): number
    GetRestitution(): number
    GetMass(): number
    GetInertia(): number
    GetMassCenter(): Vector2
  }
  const CollisionShape2D: {}
}
