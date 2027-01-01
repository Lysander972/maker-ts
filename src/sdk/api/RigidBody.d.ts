/** @noSelf */
declare module 'maker/internal' {
  /** CollisionEventMode enum values */
  type CollisionEventMode = number
  const COLLISION_NEVER: CollisionEventMode
  const COLLISION_ACTIVE: CollisionEventMode
  const COLLISION_ALWAYS: CollisionEventMode
  interface RigidBody extends Omit<
    Component,
    | 'physicsWorld'
    | 'mass'
    | 'position'
    | 'rotation'
    | 'linearVelocity'
    | 'linearFactor'
    | 'linearRestThreshold'
    | 'linearDamping'
    | 'angularVelocity'
    | 'angularFactor'
    | 'angularRestThreshold'
    | 'angularDamping'
    | 'friction'
    | 'anisotropicFriction'
    | 'rollingFriction'
    | 'restitution'
    | 'contactProcessingThreshold'
    | 'ccdRadius'
    | 'ccdMotionThreshold'
    | 'useGravity'
    | 'gravityOverride'
    | 'centerOfMass'
    | 'kinematic'
    | 'trigger'
    | 'active'
    | 'collisionLayer'
    | 'collisionMask'
    | 'collisionEventMode'
    | 'SetMass'
    | 'SetPosition'
    | 'SetRotation'
    | 'SetTransform'
    | 'SetLinearVelocity'
    | 'SetLinearFactor'
    | 'SetLinearRestThreshold'
    | 'SetLinearDamping'
    | 'SetAngularVelocity'
    | 'SetAngularFactor'
    | 'SetAngularRestThreshold'
    | 'SetAngularDamping'
    | 'SetFriction'
    | 'SetAnisotropicFriction'
    | 'SetRollingFriction'
    | 'SetRestitution'
    | 'SetContactProcessingThreshold'
    | 'SetCcdRadius'
    | 'SetCcdMotionThreshold'
    | 'SetUseGravity'
    | 'SetGravityOverride'
    | 'SetKinematic'
    | 'SetTrigger'
    | 'SetCollisionLayer'
    | 'SetCollisionMask'
    | 'SetCollisionLayerAndMask'
    | 'SetCollisionEventMode'
    | 'DisableMassUpdate'
    | 'EnableMassUpdate'
    | 'ApplyForce'
    | 'ApplyForce'
    | 'ApplyTorque'
    | 'ApplyImpulse'
    | 'ApplyImpulse'
    | 'ApplyTorqueImpulse'
    | 'ResetForces'
    | 'Activate'
    | 'ReAddBodyToWorld'
    | 'GetPhysicsWorld'
    | 'GetMass'
    | 'GetPosition'
    | 'GetRotation'
    | 'GetLinearVelocity'
    | 'GetLinearFactor'
    | 'GetVelocityAtPoint'
    | 'GetLinearRestThreshold'
    | 'GetLinearDamping'
    | 'GetAngularVelocity'
    | 'GetAngularFactor'
    | 'GetAngularRestThreshold'
    | 'GetAngularDamping'
    | 'GetFriction'
    | 'GetAnisotropicFriction'
    | 'GetRollingFriction'
    | 'GetRestitution'
    | 'GetContactProcessingThreshold'
    | 'GetCcdRadius'
    | 'GetCcdMotionThreshold'
    | 'GetUseGravity'
    | 'GetGravityOverride'
    | 'GetCenterOfMass'
    | 'IsKinematic'
    | 'IsTrigger'
    | 'IsActive'
    | 'GetCollisionLayer'
    | 'GetCollisionMask'
    | 'GetCollisionEventMode'
  > {
    physicsWorld: PhysicsWorld
    mass: number
    position: Vector3
    rotation: Quaternion
    linearVelocity: Vector3
    linearFactor: Vector3
    linearRestThreshold: number
    linearDamping: number
    angularVelocity: Vector3
    angularFactor: Vector3
    angularRestThreshold: number
    angularDamping: number
    friction: number
    anisotropicFriction: Vector3
    rollingFriction: number
    restitution: number
    contactProcessingThreshold: number
    ccdRadius: number
    ccdMotionThreshold: number
    useGravity: boolean
    gravityOverride: Vector3
    centerOfMass: Vector3
    kinematic: boolean
    trigger: boolean
    active: boolean
    collisionLayer: number
    collisionMask: number
    collisionEventMode: CollisionEventMode
    SetMass(mass: number): LuaMultiReturn<[undefined]>
    SetPosition(position: Vector3): LuaMultiReturn<[undefined]>
    SetRotation(rotation: Quaternion): LuaMultiReturn<[undefined]>
    SetTransform(position: Vector3, rotation: Quaternion): LuaMultiReturn<[undefined]>
    SetLinearVelocity(velocity: Vector3): LuaMultiReturn<[undefined]>
    SetLinearFactor(factor: Vector3): LuaMultiReturn<[undefined]>
    SetLinearRestThreshold(threshold: number): LuaMultiReturn<[undefined]>
    SetLinearDamping(damping: number): LuaMultiReturn<[undefined]>
    SetAngularVelocity(angularVelocity: Vector3): LuaMultiReturn<[undefined]>
    SetAngularFactor(factor: Vector3): LuaMultiReturn<[undefined]>
    SetAngularRestThreshold(threshold: number): LuaMultiReturn<[undefined]>
    SetAngularDamping(factor: number): LuaMultiReturn<[undefined]>
    SetFriction(friction: number): LuaMultiReturn<[undefined]>
    SetAnisotropicFriction(friction: Vector3): LuaMultiReturn<[undefined]>
    SetRollingFriction(friction: number): LuaMultiReturn<[undefined]>
    SetRestitution(restitution: number): LuaMultiReturn<[undefined]>
    SetContactProcessingThreshold(threshold: number): LuaMultiReturn<[undefined]>
    SetCcdRadius(radius: number): LuaMultiReturn<[undefined]>
    SetCcdMotionThreshold(threshold: number): LuaMultiReturn<[undefined]>
    SetUseGravity(enable: boolean): LuaMultiReturn<[undefined]>
    SetGravityOverride(gravity: Vector3): LuaMultiReturn<[undefined]>
    SetKinematic(enable: boolean): LuaMultiReturn<[undefined]>
    SetTrigger(enable: boolean): LuaMultiReturn<[undefined]>
    SetCollisionLayer(layer: number): LuaMultiReturn<[undefined]>
    SetCollisionMask(mask: number): LuaMultiReturn<[undefined]>
    SetCollisionLayerAndMask(layer: number, mask: number): LuaMultiReturn<[undefined]>
    SetCollisionEventMode(mode: CollisionEventMode): LuaMultiReturn<[undefined]>
    DisableMassUpdate(): LuaMultiReturn<[undefined]>
    EnableMassUpdate(): LuaMultiReturn<[undefined]>
    ApplyForce(force: Vector3): LuaMultiReturn<[undefined]>
    ApplyForce(force: Vector3, position: Vector3): LuaMultiReturn<[undefined]>
    ApplyTorque(torque: Vector3): LuaMultiReturn<[undefined]>
    ApplyImpulse(impulse: Vector3): LuaMultiReturn<[undefined]>
    ApplyImpulse(impulse: Vector3, position: Vector3): LuaMultiReturn<[undefined]>
    ApplyTorqueImpulse(torque: Vector3): LuaMultiReturn<[undefined]>
    ResetForces(): LuaMultiReturn<[undefined]>
    Activate(): LuaMultiReturn<[undefined]>
    ReAddBodyToWorld(): LuaMultiReturn<[undefined]>
    GetPhysicsWorld(): PhysicsWorld
    GetMass(): number
    GetPosition(): Vector3
    GetRotation(): Quaternion
    GetLinearVelocity(): Vector3
    GetLinearFactor(): Vector3
    GetVelocityAtPoint(position: Vector3): Vector3
    GetLinearRestThreshold(): number
    GetLinearDamping(): number
    GetAngularVelocity(): Vector3
    GetAngularFactor(): Vector3
    GetAngularRestThreshold(): number
    GetAngularDamping(): number
    GetFriction(): number
    GetAnisotropicFriction(): Vector3
    GetRollingFriction(): number
    GetRestitution(): number
    GetContactProcessingThreshold(): number
    GetCcdRadius(): number
    GetCcdMotionThreshold(): number
    GetUseGravity(): boolean
    GetGravityOverride(): Vector3
    GetCenterOfMass(): Vector3
    IsKinematic(): boolean
    IsTrigger(): boolean
    IsActive(): boolean
    GetCollisionLayer(): number
    GetCollisionMask(): number
    GetCollisionEventMode(): CollisionEventMode
  }
  const RigidBody: {
    (): RigidBody
    /** @noSelf */
    'new'(): RigidBody
  }
}
