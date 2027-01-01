/** @noSelf */
declare module 'maker/internal' {
  interface KinematicCharacterController extends Omit<
    Component,
    | 'collisionLayer'
    | 'collisionMask'
    | 'gravityFactor'
    | 'stepHeight'
    | 'maxJumpHeight'
    | 'jumpSpeed'
    | 'fallSpeed'
    | 'maxSlope'
    | 'linearDamping'
    | 'angularDamping'
    | 'gravity'
    | 'physicsWorld'
    | 'SetCollisionLayer'
    | 'SetCollisionMask'
    | 'SetCollisionLayerAndMask'
    | 'SetGravity'
    | 'SetGravityFactor'
    | 'GetGravityFactor'
    | 'SetLinearDamping'
    | 'GetLinearDamping'
    | 'SetAngularDamping'
    | 'GetAngularDamping'
    | 'SetStepHeight'
    | 'GetStepHeight'
    | 'SetMaxJumpHeight'
    | 'GetMaxJumpHeight'
    | 'SetFallSpeed'
    | 'GetFallSpeed'
    | 'SetJumpSpeed'
    | 'GetJumpSpeed'
    | 'SetMaxSlope'
    | 'GetMaxSlope'
    | 'SetWalkDirection'
    | 'OnGround'
    | 'Jump'
    | 'ApplyImpulse'
    | 'CanJump'
    | 'SetAngularVelocity'
    | 'GetAngularVelocity'
    | 'SetLinearVelocity'
    | 'GetLinearVelocity'
    | 'Warp'
  > {
    collisionLayer: number
    collisionMask: number
    gravityFactor: number
    stepHeight: number
    maxJumpHeight: number
    jumpSpeed: number
    fallSpeed: number
    maxSlope: number
    linearDamping: number
    angularDamping: number
    gravity: Vector3
    physicsWorld: PhysicsWorld
    SetCollisionLayer(layer: number): LuaMultiReturn<[undefined]>
    SetCollisionMask(mask: number): LuaMultiReturn<[undefined]>
    SetCollisionLayerAndMask(layer: number, mask: number): LuaMultiReturn<[undefined]>
    SetGravity(gravity: Vector3): LuaMultiReturn<[undefined]>
    SetGravityFactor(factor: number): LuaMultiReturn<[undefined]>
    GetGravityFactor(): number
    SetLinearDamping(damping: number): LuaMultiReturn<[undefined]>
    GetLinearDamping(): number
    SetAngularDamping(angularDamping: number): LuaMultiReturn<[undefined]>
    GetAngularDamping(): number
    SetStepHeight(stepHeight: number): LuaMultiReturn<[undefined]>
    GetStepHeight(): number
    SetMaxJumpHeight(maxJumpHeight: number): LuaMultiReturn<[undefined]>
    GetMaxJumpHeight(): number
    SetFallSpeed(fallSpeed: number): LuaMultiReturn<[undefined]>
    GetFallSpeed(): number
    SetJumpSpeed(jumpSpeed: number): LuaMultiReturn<[undefined]>
    GetJumpSpeed(): number
    SetMaxSlope(maxSlope: number): LuaMultiReturn<[undefined]>
    GetMaxSlope(): number
    SetWalkDirection(walkDir: Vector3): LuaMultiReturn<[undefined]>
    OnGround(): boolean
    Jump(jump?: Vector3): LuaMultiReturn<[undefined]>
    ApplyImpulse(impulse: Vector3): LuaMultiReturn<[undefined]>
    CanJump(): boolean
    SetAngularVelocity(velocity: Vector3): LuaMultiReturn<[undefined]>
    GetAngularVelocity(): Vector3
    SetLinearVelocity(velocity: Vector3): LuaMultiReturn<[undefined]>
    GetLinearVelocity(): Vector3
    Warp(position: Vector3): LuaMultiReturn<[undefined]>
  }
  const KinematicCharacterController: {
    (): KinematicCharacterController
    /** @noSelf */
    'new'(): KinematicCharacterController
  }
}
