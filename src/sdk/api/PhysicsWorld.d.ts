/** @noSelf */
declare module 'maker/internal' {
  interface PhysicsRaycastResult {
    position: Vector3
    normal: Vector3
    distance: number
    hitFraction: number
    body: RigidBody
  }
  const PhysicsRaycastResult: {
    (): PhysicsRaycastResult
    /** @noSelf */
    'new'(): PhysicsRaycastResult
  }
  interface PhysicsWorld extends Omit<
    Component,
    | 'gravity'
    | 'maxSubSteps'
    | 'numIterations'
    | 'updateEnabled'
    | 'interpolation'
    | 'internalEdge'
    | 'splitImpulse'
    | 'fps'
    | 'maxNetworkAngularVelocity'
    | 'Update'
    | 'UpdateCollisions'
    | 'SetFps'
    | 'SetGravity'
    | 'SetMaxSubSteps'
    | 'SetNumIterations'
    | 'SetUpdateEnabled'
    | 'SetInterpolation'
    | 'SetInternalEdge'
    | 'SetSplitImpulse'
    | 'SetMaxNetworkAngularVelocity'
    | 'Raycast'
    | 'RaycastSingle'
    | 'RaycastSingleSegmented'
    | 'SphereCast'
    | 'ConvexCast'
    | 'GetRigidBodies'
    | 'GetRigidBodies'
    | 'GetRigidBodies'
    | 'GetCollidingBodies'
    | 'DrawDebugGeometry'
    | 'RemoveCachedGeometry'
    | 'GetGravity'
    | 'GetMaxSubSteps'
    | 'GetNumIterations'
    | 'IsUpdateEnabled'
    | 'GetInterpolation'
    | 'GetInternalEdge'
    | 'GetSplitImpulse'
    | 'GetFps'
    | 'GetMaxNetworkAngularVelocity'
  > {
    gravity: Vector3
    maxSubSteps: number
    numIterations: number
    updateEnabled: boolean
    interpolation: boolean
    internalEdge: boolean
    splitImpulse: boolean
    fps: number
    maxNetworkAngularVelocity: number
    Update(timeStep: number): LuaMultiReturn<[undefined]>
    UpdateCollisions(): LuaMultiReturn<[undefined]>
    SetFps(fps: number): LuaMultiReturn<[undefined]>
    SetGravity(gravity: Vector3): LuaMultiReturn<[undefined]>
    SetMaxSubSteps(num: number): LuaMultiReturn<[undefined]>
    SetNumIterations(num: number): LuaMultiReturn<[undefined]>
    SetUpdateEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetInterpolation(enable: boolean): LuaMultiReturn<[undefined]>
    SetInternalEdge(enable: boolean): LuaMultiReturn<[undefined]>
    SetSplitImpulse(enable: boolean): LuaMultiReturn<[undefined]>
    SetMaxNetworkAngularVelocity(velocity: number): LuaMultiReturn<[undefined]>
    Raycast(
      ray: Ray,
      maxDistance: number,
      collisionMask?: number,
    ): ReadonlyArray<PhysicsRaycastResult>
    RaycastSingle(ray: Ray, maxDistance: number, collisionMask?: number): PhysicsRaycastResult
    RaycastSingleSegmented(
      ray: Ray,
      maxDistance: number,
      segmentDistance: number,
      collisionMask?: number,
      overlapDistance?: number,
    ): PhysicsRaycastResult
    SphereCast(
      ray: Ray,
      radius: number,
      maxDistance: number,
      collisionMask?: number,
    ): PhysicsRaycastResult
    ConvexCast(
      shape: CollisionShape,
      startPos: Vector3,
      startRot: Quaternion,
      endPos: Vector3,
      endRot: Quaternion,
      collisionMask?: number,
    ): PhysicsRaycastResult
    GetRigidBodies(sphere: Sphere, collisionMask?: number): ReadonlyArray<RigidBody>
    GetRigidBodies(box: BoundingBox, collisionMask?: number): ReadonlyArray<RigidBody>
    GetRigidBodies(body: RigidBody): ReadonlyArray<RigidBody>
    GetCollidingBodies(body: RigidBody): ReadonlyArray<RigidBody>
    DrawDebugGeometry(depthTest: boolean): LuaMultiReturn<[undefined]>
    RemoveCachedGeometry(model: Model): LuaMultiReturn<[undefined]>
    GetGravity(): Vector3
    GetMaxSubSteps(): number
    GetNumIterations(): number
    IsUpdateEnabled(): boolean
    GetInterpolation(): boolean
    GetInternalEdge(): boolean
    GetSplitImpulse(): boolean
    GetFps(): number
    GetMaxNetworkAngularVelocity(): number
  }
  const PhysicsWorld: {
    (): PhysicsWorld
    /** @noSelf */
    'new'(): PhysicsWorld
  }
}
