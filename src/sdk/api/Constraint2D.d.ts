/** @noSelf */
declare module 'maker/internal' {
  interface Constraint2D extends Omit<
    Component,
    | 'ownerBody'
    | 'otherBody'
    | 'collideConnected'
    | 'SetOtherBody'
    | 'SetCollideConnected'
    | 'GetOwnerBody'
    | 'GetOtherBody'
    | 'GetCollideConnected'
  > {
    ownerBody: RigidBody2D
    otherBody: RigidBody2D
    collideConnected: boolean
    SetOtherBody(body: RigidBody2D): LuaMultiReturn<[undefined]>
    SetCollideConnected(collideConnected: boolean): LuaMultiReturn<[undefined]>
    GetOwnerBody(): RigidBody2D
    GetOtherBody(): RigidBody2D
    GetCollideConnected(): boolean
  }
  const Constraint2D: {}
}
