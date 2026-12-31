/** @noSelf */
declare module 'maker/internal' {
  type BodyType2D = number
  const BT_STATIC: BodyType2D
  const BT_KINEMATIC: BodyType2D
  const BT_DYNAMIC: BodyType2D
  interface RigidBody2D extends Omit<
    Component,
    | 'bodyType'
    | 'mass'
    | 'inertia'
    | 'massCenter'
    | 'useFixtureMass'
    | 'linearDamping'
    | 'angularDamping'
    | 'allowSleep'
    | 'fixedRotation'
    | 'bullet'
    | 'gravityScale'
    | 'awake'
    | 'linearVelocity'
    | 'angularVelocity'
    | 'SetBodyType'
    | 'SetMass'
    | 'SetInertia'
    | 'SetMassCenter'
    | 'SetUseFixtureMass'
    | 'SetLinearDamping'
    | 'SetAngularDamping'
    | 'SetAllowSleep'
    | 'SetFixedRotation'
    | 'SetBullet'
    | 'SetGravityScale'
    | 'SetAwake'
    | 'SetLinearVelocity'
    | 'SetAngularVelocity'
    | 'ApplyForce'
    | 'ApplyForceToCenter'
    | 'ApplyTorque'
    | 'ApplyLinearImpulse'
    | 'ApplyLinearImpulseToCenter'
    | 'ApplyAngularImpulse'
    | 'GetBodyType'
    | 'GetMass'
    | 'GetInertia'
    | 'GetMassCenter'
    | 'GetUseFixtureMass'
    | 'GetLinearDamping'
    | 'GetAngularDamping'
    | 'IsAllowSleep'
    | 'IsFixedRotation'
    | 'IsBullet'
    | 'GetGravityScale'
    | 'IsAwake'
    | 'GetLinearVelocity'
    | 'GetAngularVelocity'
  > {
    bodyType: BodyType2D
    mass: number
    inertia: number
    massCenter: Vector2
    useFixtureMass: boolean
    linearDamping: number
    angularDamping: number
    allowSleep: boolean
    fixedRotation: boolean
    bullet: boolean
    gravityScale: number
    awake: boolean
    linearVelocity: Vector2
    angularVelocity: number
    SetBodyType(bodyType: BodyType2D): undefined
    SetMass(mass: number): undefined
    SetInertia(inertia: number): undefined
    SetMassCenter(center: Vector2): undefined
    SetUseFixtureMass(useFixtureMass: boolean): undefined
    SetLinearDamping(linearDamping: number): undefined
    SetAngularDamping(angularDamping: number): undefined
    SetAllowSleep(allowSleep: boolean): undefined
    SetFixedRotation(fixedRotation: boolean): undefined
    SetBullet(bullet: boolean): undefined
    SetGravityScale(gravityScale: number): undefined
    SetAwake(awake: boolean): undefined
    SetLinearVelocity(linearVelocity: Vector2): undefined
    SetAngularVelocity(angularVelocity: number): undefined
    ApplyForce(force: Vector2, point: Vector2, wake: boolean): undefined
    ApplyForceToCenter(force: Vector2, wake: boolean): undefined
    ApplyTorque(torque: number, wake: boolean): undefined
    ApplyLinearImpulse(impulse: Vector2, point: Vector2, wake: boolean): undefined
    ApplyLinearImpulseToCenter(impulse: Vector2, wake: boolean): undefined
    ApplyAngularImpulse(impulse: number, wake: boolean): undefined
    GetBodyType(): BodyType2D
    GetMass(): number
    GetInertia(): number
    GetMassCenter(): Vector2
    GetUseFixtureMass(): boolean
    GetLinearDamping(): number
    GetAngularDamping(): number
    IsAllowSleep(): boolean
    IsFixedRotation(): boolean
    IsBullet(): boolean
    GetGravityScale(): number
    IsAwake(): boolean
    GetLinearVelocity(): Vector2
    GetAngularVelocity(): number
  }
  const RigidBody2D: {}
}
