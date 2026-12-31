/** @noSelf */
declare module 'maker/internal' {
  interface PhysicsRaycastResult2D {
    position: Vector2
    normal: Vector2
    distance: number
    body: RigidBody2D
  }
  const PhysicsRaycastResult2D: {
    (): PhysicsRaycastResult2D
    /** @noSelf */
    'new'(): PhysicsRaycastResult2D
  }
  interface PhysicsWorld2D extends Omit<
    Component,
    | 'updateEnabled'
    | 'drawShape'
    | 'drawJoint'
    | 'drawAabb'
    | 'drawPair'
    | 'drawCenterOfMass'
    | 'allowSleeping'
    | 'warmStarting'
    | 'continuousPhysics'
    | 'subStepping'
    | 'autoClearForces'
    | 'gravity'
    | 'velocityIterations'
    | 'positionIterations'
    | 'DrawDebugGeometry'
    | 'SetUpdateEnabled'
    | 'SetDrawShape'
    | 'SetDrawJoint'
    | 'SetDrawAabb'
    | 'SetDrawPair'
    | 'SetDrawCenterOfMass'
    | 'SetAllowSleeping'
    | 'SetWarmStarting'
    | 'SetContinuousPhysics'
    | 'SetSubStepping'
    | 'SetGravity'
    | 'SetAutoClearForces'
    | 'SetVelocityIterations'
    | 'SetPositionIterations'
    | 'Raycast'
    | 'RaycastSingle'
    | 'GetRigidBody'
    | 'GetRigidBody'
    | 'GetRigidBodies'
    | 'IsUpdateEnabled'
    | 'GetDrawShape'
    | 'GetDrawJoint'
    | 'GetDrawAabb'
    | 'GetDrawPair'
    | 'GetDrawCenterOfMass'
    | 'GetAllowSleeping'
    | 'GetWarmStarting'
    | 'GetContinuousPhysics'
    | 'GetSubStepping'
    | 'GetAutoClearForces'
    | 'GetGravity'
    | 'GetVelocityIterations'
    | 'GetPositionIterations'
  > {
    updateEnabled: boolean
    drawShape: boolean
    drawJoint: boolean
    drawAabb: boolean
    drawPair: boolean
    drawCenterOfMass: boolean
    allowSleeping: boolean
    warmStarting: boolean
    continuousPhysics: boolean
    subStepping: boolean
    autoClearForces: boolean
    gravity: Vector2
    velocityIterations: number
    positionIterations: number
    DrawDebugGeometry(): undefined
    SetUpdateEnabled(enable: boolean): undefined
    SetDrawShape(drawShape: boolean): undefined
    SetDrawJoint(drawJoint: boolean): undefined
    SetDrawAabb(drawAabb: boolean): undefined
    SetDrawPair(drawPair: boolean): undefined
    SetDrawCenterOfMass(drawCenterOfMass: boolean): undefined
    SetAllowSleeping(enable: boolean): undefined
    SetWarmStarting(enable: boolean): undefined
    SetContinuousPhysics(enable: boolean): undefined
    SetSubStepping(enable: boolean): undefined
    SetGravity(gravity: Vector2): undefined
    SetAutoClearForces(enable: boolean): undefined
    SetVelocityIterations(velocityIterations: number): undefined
    SetPositionIterations(positionIterations: number): undefined
    Raycast(
      startPoint: Vector2,
      endPoint: Vector2,
      collisionMask?: number,
    ): ReadonlyArray<PhysicsRaycastResult2D>
    RaycastSingle(
      startPoint: Vector2,
      endPoint: Vector2,
      collisionMask?: number,
    ): PhysicsRaycastResult2D
    GetRigidBody(point: Vector2, collisionMask?: number): RigidBody2D
    GetRigidBody(screenX: number, screenY: number, collisionMask?: number): RigidBody2D
    GetRigidBodies(aabb: Rect, collisionMask?: number): ReadonlyArray<RigidBody2D>
    IsUpdateEnabled(): boolean
    GetDrawShape(): boolean
    GetDrawJoint(): boolean
    GetDrawAabb(): boolean
    GetDrawPair(): boolean
    GetDrawCenterOfMass(): boolean
    GetAllowSleeping(): boolean
    GetWarmStarting(): boolean
    GetContinuousPhysics(): boolean
    GetSubStepping(): boolean
    GetAutoClearForces(): boolean
    GetGravity(): Vector2
    GetVelocityIterations(): number
    GetPositionIterations(): number
  }
  const PhysicsWorld2D: {}
}
