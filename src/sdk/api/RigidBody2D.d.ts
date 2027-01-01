/** @noSelf */
declare module 'maker/internal' {
  /** BodyType2D enum values */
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
    SetBodyType(bodyType: BodyType2D): LuaMultiReturn<[undefined]>
    SetMass(mass: number): LuaMultiReturn<[undefined]>
    SetInertia(inertia: number): LuaMultiReturn<[undefined]>
    SetMassCenter(center: Vector2): LuaMultiReturn<[undefined]>
    SetUseFixtureMass(useFixtureMass: boolean): LuaMultiReturn<[undefined]>
    SetLinearDamping(linearDamping: number): LuaMultiReturn<[undefined]>
    SetAngularDamping(angularDamping: number): LuaMultiReturn<[undefined]>
    SetAllowSleep(allowSleep: boolean): LuaMultiReturn<[undefined]>
    SetFixedRotation(fixedRotation: boolean): LuaMultiReturn<[undefined]>
    SetBullet(bullet: boolean): LuaMultiReturn<[undefined]>
    SetGravityScale(gravityScale: number): LuaMultiReturn<[undefined]>
    SetAwake(awake: boolean): LuaMultiReturn<[undefined]>
    SetLinearVelocity(linearVelocity: Vector2): LuaMultiReturn<[undefined]>
    SetAngularVelocity(angularVelocity: number): LuaMultiReturn<[undefined]>
    ApplyForce(force: Vector2, point: Vector2, wake: boolean): LuaMultiReturn<[undefined]>
    ApplyForceToCenter(force: Vector2, wake: boolean): LuaMultiReturn<[undefined]>
    ApplyTorque(torque: number, wake: boolean): LuaMultiReturn<[undefined]>
    ApplyLinearImpulse(impulse: Vector2, point: Vector2, wake: boolean): LuaMultiReturn<[undefined]>
    ApplyLinearImpulseToCenter(impulse: Vector2, wake: boolean): LuaMultiReturn<[undefined]>
    ApplyAngularImpulse(impulse: number, wake: boolean): LuaMultiReturn<[undefined]>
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
