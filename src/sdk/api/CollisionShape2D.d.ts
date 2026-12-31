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
    SetTrigger(trigger: boolean): undefined
    SetCategoryBits(categoryBits: number): undefined
    SetMaskBits(maskBits: number): undefined
    SetGroupIndex(groupIndex: number): undefined
    SetDensity(density: number): undefined
    SetFriction(friction: number): undefined
    SetRestitution(restitution: number): undefined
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
