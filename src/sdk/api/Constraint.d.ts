/** @noSelf */
declare module 'maker/internal' {
  /** ConstraintType enum values */
  type ConstraintType = number
  const CONSTRAINT_POINT: ConstraintType
  const CONSTRAINT_HINGE: ConstraintType
  const CONSTRAINT_SLIDER: ConstraintType
  const CONSTRAINT_CONETWIST: ConstraintType
  interface Constraint extends Omit<
    Component,
    | 'physicsWorld'
    | 'constraintType'
    | 'ownBody'
    | 'otherBody'
    | 'position'
    | 'rotation'
    | 'axis'
    | 'otherPosition'
    | 'otherRotation'
    | 'otherAxis'
    | 'worldPosition'
    | 'highLimit'
    | 'lowLimit'
    | 'ERP'
    | 'CFM'
    | 'disableCollision'
    | 'SetConstraintType'
    | 'SetOtherBody'
    | 'SetPosition'
    | 'SetRotation'
    | 'SetAxis'
    | 'SetOtherPosition'
    | 'SetOtherRotation'
    | 'SetOtherAxis'
    | 'SetWorldPosition'
    | 'SetHighLimit'
    | 'SetLowLimit'
    | 'SetERP'
    | 'SetCFM'
    | 'SetDisableCollision'
    | 'GetPhysicsWorld'
    | 'GetConstraintType'
    | 'GetOwnBody'
    | 'GetOtherBody'
    | 'GetPosition'
    | 'GetRotation'
    | 'GetOtherPosition'
    | 'GetOtherRotation'
    | 'GetWorldPosition'
    | 'GetHighLimit'
    | 'GetLowLimit'
    | 'GetERP'
    | 'GetCFM'
    | 'GetDisableCollision'
  > {
    physicsWorld: PhysicsWorld
    constraintType: ConstraintType
    ownBody: RigidBody
    otherBody: RigidBody
    position: Vector3
    rotation: Quaternion
    axis: Vector3
    otherPosition: Vector3
    otherRotation: Quaternion
    otherAxis: Vector3
    worldPosition: Vector3
    highLimit: Vector2
    lowLimit: Vector2
    ERP: number
    CFM: number
    disableCollision: boolean
    SetConstraintType(type: ConstraintType): LuaMultiReturn<[undefined]>
    SetOtherBody(body: RigidBody): LuaMultiReturn<[undefined]>
    SetPosition(position: Vector3): LuaMultiReturn<[undefined]>
    SetRotation(rotation: Quaternion): LuaMultiReturn<[undefined]>
    SetAxis(axis: Vector3): LuaMultiReturn<[undefined]>
    SetOtherPosition(position: Vector3): LuaMultiReturn<[undefined]>
    SetOtherRotation(rotation: Quaternion): LuaMultiReturn<[undefined]>
    SetOtherAxis(axis: Vector3): LuaMultiReturn<[undefined]>
    SetWorldPosition(position: Vector3): LuaMultiReturn<[undefined]>
    SetHighLimit(limit: Vector2): LuaMultiReturn<[undefined]>
    SetLowLimit(limit: Vector2): LuaMultiReturn<[undefined]>
    SetERP(erp: number): LuaMultiReturn<[undefined]>
    SetCFM(cfm: number): LuaMultiReturn<[undefined]>
    SetDisableCollision(disable: boolean): LuaMultiReturn<[undefined]>
    GetPhysicsWorld(): PhysicsWorld
    GetConstraintType(): ConstraintType
    GetOwnBody(): RigidBody
    GetOtherBody(): RigidBody
    GetPosition(): Vector3
    GetRotation(): Quaternion
    GetOtherPosition(): Vector3
    GetOtherRotation(): Quaternion
    GetWorldPosition(): Vector3
    GetHighLimit(): Vector2
    GetLowLimit(): Vector2
    GetERP(): number
    GetCFM(): number
    GetDisableCollision(): boolean
  }
  const Constraint: {
    (): Constraint
    /** @noSelf */
    'new'(): Constraint
  }
}
