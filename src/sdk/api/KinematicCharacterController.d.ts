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
    SetCollisionLayer(layer: number): undefined
    SetCollisionMask(mask: number): undefined
    SetCollisionLayerAndMask(layer: number, mask: number): undefined
    SetGravity(gravity: Vector3): undefined
    SetGravityFactor(factor: number): undefined
    GetGravityFactor(): number
    SetLinearDamping(damping: number): undefined
    GetLinearDamping(): number
    SetAngularDamping(angularDamping: number): undefined
    GetAngularDamping(): number
    SetStepHeight(stepHeight: number): undefined
    GetStepHeight(): number
    SetMaxJumpHeight(maxJumpHeight: number): undefined
    GetMaxJumpHeight(): number
    SetFallSpeed(fallSpeed: number): undefined
    GetFallSpeed(): number
    SetJumpSpeed(jumpSpeed: number): undefined
    GetJumpSpeed(): number
    SetMaxSlope(maxSlope: number): undefined
    GetMaxSlope(): number
    SetWalkDirection(walkDir: Vector3): undefined
    OnGround(): boolean
    Jump(jump?: Vector3): undefined
    ApplyImpulse(impulse: Vector3): undefined
    CanJump(): boolean
    SetAngularVelocity(velocity: Vector3): undefined
    GetAngularVelocity(): Vector3
    SetLinearVelocity(velocity: Vector3): undefined
    GetLinearVelocity(): Vector3
    Warp(position: Vector3): undefined
  }
  const KinematicCharacterController: {
    (): KinematicCharacterController
    /** @noSelf */
    'new'(): KinematicCharacterController
  }
}
