/** @noSelf */
declare module 'maker/internal' {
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
    SetMass(mass: number): undefined
    SetPosition(position: Vector3): undefined
    SetRotation(rotation: Quaternion): undefined
    SetTransform(position: Vector3, rotation: Quaternion): undefined
    SetLinearVelocity(velocity: Vector3): undefined
    SetLinearFactor(factor: Vector3): undefined
    SetLinearRestThreshold(threshold: number): undefined
    SetLinearDamping(damping: number): undefined
    SetAngularVelocity(angularVelocity: Vector3): undefined
    SetAngularFactor(factor: Vector3): undefined
    SetAngularRestThreshold(threshold: number): undefined
    SetAngularDamping(factor: number): undefined
    SetFriction(friction: number): undefined
    SetAnisotropicFriction(friction: Vector3): undefined
    SetRollingFriction(friction: number): undefined
    SetRestitution(restitution: number): undefined
    SetContactProcessingThreshold(threshold: number): undefined
    SetCcdRadius(radius: number): undefined
    SetCcdMotionThreshold(threshold: number): undefined
    SetUseGravity(enable: boolean): undefined
    SetGravityOverride(gravity: Vector3): undefined
    SetKinematic(enable: boolean): undefined
    SetTrigger(enable: boolean): undefined
    SetCollisionLayer(layer: number): undefined
    SetCollisionMask(mask: number): undefined
    SetCollisionLayerAndMask(layer: number, mask: number): undefined
    SetCollisionEventMode(mode: CollisionEventMode): undefined
    DisableMassUpdate(): undefined
    EnableMassUpdate(): undefined
    ApplyForce(force: Vector3): undefined
    ApplyForce(force: Vector3, position: Vector3): undefined
    ApplyTorque(torque: Vector3): undefined
    ApplyImpulse(impulse: Vector3): undefined
    ApplyImpulse(impulse: Vector3, position: Vector3): undefined
    ApplyTorqueImpulse(torque: Vector3): undefined
    ResetForces(): undefined
    Activate(): undefined
    ReAddBodyToWorld(): undefined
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
