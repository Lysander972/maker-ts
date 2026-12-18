import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Physics/PhysicsWorld
// ---@class PhysicsRaycastResult
// ---@overload fun(): PhysicsRaycastResult
// ---@field position Vector3
// ---@field normal Vector3
// ---@field distance number
// ---@field hitFraction number
// ---@field body RigidBody
// ---@return PhysicsRaycastResult
// ---@class PhysicsWorld : Component
// ---@overload fun(): PhysicsWorld
// ---@field gravity Vector3
// ---@field maxSubSteps integer
// ---@field numIterations integer
// ---@field updateEnabled boolean
// ---@field interpolation boolean
// ---@field internalEdge boolean
// ---@field splitImpulse boolean
// ---@field fps integer
// ---@field maxNetworkAngularVelocity number
// ---@return PhysicsWorld
// ---@param timeStep number
// ---@return nil
// ---@return nil
// ---@param fps integer
// ---@return nil
// ---@param gravity Vector3
// ---@return nil
// ---@param num integer
// ---@return nil
// ---@param num integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param velocity number
// ---@return nil
// ---@param ray Ray
// ---@param maxDistance number
// ---@param collisionMask? integer
// ---@return PhysicsRaycastResult[]
// ---@param ray Ray
// ---@param maxDistance number
// ---@param collisionMask? integer
// ---@return PhysicsRaycastResult
// ---@param ray Ray
// ---@param maxDistance number
// ---@param segmentDistance number
// ---@param collisionMask? integer
// ---@param overlapDistance? number
// ---@return PhysicsRaycastResult
// ---@param ray Ray
// ---@param radius number
// ---@param maxDistance number
// ---@param collisionMask? integer
// ---@return PhysicsRaycastResult
// ---@param shape CollisionShape
// ---@param startPos Vector3
// ---@param startRot Quaternion
// ---@param endPos Vector3
// ---@param endRot Quaternion
// ---@param collisionMask? integer
// ---@return PhysicsRaycastResult
// ---@param sphere Sphere
// ---@param collisionMask? integer
// ---@return RigidBody[]
// ---@param box BoundingBox
// ---@param collisionMask? integer
// ---@return RigidBody[]
// ---@param body RigidBody
// ---@return RigidBody[]
// ---@param body RigidBody
// ---@return RigidBody[]
// ---@param depthTest boolean
// ---@return nil
// ---@param model Model
// ---@return nil
// ---@return Vector3
// ---@return integer
// ---@return integer
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return integer
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'PhysicsRaycastResult',
      documentation: '',
      invocation: 'global',
      declaration: 'PhysicsRaycastResult',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 7,
      kind: 'field',
      owner: 'PhysicsRaycastResult',
      name: 'position',
      documentation: '',
      invocation: 'instance',
      declaration: 'position Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 8,
      kind: 'field',
      owner: 'PhysicsRaycastResult',
      name: 'normal',
      documentation: '',
      invocation: 'instance',
      declaration: 'normal Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 9,
      kind: 'field',
      owner: 'PhysicsRaycastResult',
      name: 'distance',
      documentation: '',
      invocation: 'instance',
      declaration: 'distance number',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 10,
      kind: 'field',
      owner: 'PhysicsRaycastResult',
      name: 'hitFraction',
      documentation: '',
      invocation: 'instance',
      declaration: 'hitFraction number',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 11,
      kind: 'field',
      owner: 'PhysicsRaycastResult',
      name: 'body',
      documentation: '',
      invocation: 'instance',
      declaration: 'body RigidBody',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 12,
      kind: 'value',
      owner: '',
      name: 'PhysicsRaycastResult',
      documentation: '',
      invocation: 'global',
      declaration: 'PhysicsRaycastResult = {}',
      annotations: ['@overload fun(): PhysicsRaycastResult'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 15,
      kind: 'function',
      owner: 'PhysicsRaycastResult',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'PhysicsRaycastResult.new() end',
      annotations: ['@return PhysicsRaycastResult'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 18,
      kind: 'class',
      owner: '',
      name: 'PhysicsWorld',
      documentation: '',
      invocation: 'global',
      declaration: 'PhysicsWorld : Component',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 20,
      kind: 'field',
      owner: 'PhysicsWorld',
      name: 'gravity',
      documentation: '',
      invocation: 'instance',
      declaration: 'gravity Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 21,
      kind: 'field',
      owner: 'PhysicsWorld',
      name: 'maxSubSteps',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxSubSteps integer',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 22,
      kind: 'field',
      owner: 'PhysicsWorld',
      name: 'numIterations',
      documentation: '',
      invocation: 'instance',
      declaration: 'numIterations integer',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 23,
      kind: 'field',
      owner: 'PhysicsWorld',
      name: 'updateEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'updateEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 24,
      kind: 'field',
      owner: 'PhysicsWorld',
      name: 'interpolation',
      documentation: '',
      invocation: 'instance',
      declaration: 'interpolation boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 25,
      kind: 'field',
      owner: 'PhysicsWorld',
      name: 'internalEdge',
      documentation: '',
      invocation: 'instance',
      declaration: 'internalEdge boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 26,
      kind: 'field',
      owner: 'PhysicsWorld',
      name: 'splitImpulse',
      documentation: '',
      invocation: 'instance',
      declaration: 'splitImpulse boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 27,
      kind: 'field',
      owner: 'PhysicsWorld',
      name: 'fps',
      documentation: '',
      invocation: 'instance',
      declaration: 'fps integer',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 28,
      kind: 'field',
      owner: 'PhysicsWorld',
      name: 'maxNetworkAngularVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxNetworkAngularVelocity number',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 29,
      kind: 'value',
      owner: '',
      name: 'PhysicsWorld',
      documentation: '',
      invocation: 'global',
      declaration: 'PhysicsWorld = {}',
      annotations: ['@overload fun(): PhysicsWorld'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 32,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'PhysicsWorld.new() end',
      annotations: ['@return PhysicsWorld'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 36,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'Update',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:Update(timeStep) end',
      annotations: ['@param timeStep number', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 39,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'UpdateCollisions',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:UpdateCollisions() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 43,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'SetFps',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:SetFps(fps) end',
      annotations: ['@param fps integer', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 47,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'SetGravity',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:SetGravity(gravity) end',
      annotations: ['@param gravity Vector3', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 51,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'SetMaxSubSteps',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:SetMaxSubSteps(num) end',
      annotations: ['@param num integer', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 55,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'SetNumIterations',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:SetNumIterations(num) end',
      annotations: ['@param num integer', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 59,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'SetUpdateEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:SetUpdateEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 63,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'SetInterpolation',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:SetInterpolation(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 67,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'SetInternalEdge',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:SetInternalEdge(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 71,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'SetSplitImpulse',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:SetSplitImpulse(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 75,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'SetMaxNetworkAngularVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:SetMaxNetworkAngularVelocity(velocity) end',
      annotations: ['@param velocity number', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 81,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'Raycast',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:Raycast(ray, maxDistance, collisionMask) end',
      annotations: [
        '@param ray Ray',
        '@param maxDistance number',
        '@param collisionMask? integer',
        '@return PhysicsRaycastResult[]',
      ],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 87,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'RaycastSingle',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:RaycastSingle(ray, maxDistance, collisionMask) end',
      annotations: [
        '@param ray Ray',
        '@param maxDistance number',
        '@param collisionMask? integer',
        '@return PhysicsRaycastResult',
      ],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 95,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'RaycastSingleSegmented',
      documentation: '',
      invocation: 'instance',
      declaration:
        'PhysicsWorld:RaycastSingleSegmented(ray, maxDistance, segmentDistance, collisionMask, overlapDistance) end',
      annotations: [
        '@param ray Ray',
        '@param maxDistance number',
        '@param segmentDistance number',
        '@param collisionMask? integer',
        '@param overlapDistance? number',
        '@return PhysicsRaycastResult',
      ],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 102,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'SphereCast',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:SphereCast(ray, radius, maxDistance, collisionMask) end',
      annotations: [
        '@param ray Ray',
        '@param radius number',
        '@param maxDistance number',
        '@param collisionMask? integer',
        '@return PhysicsRaycastResult',
      ],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 111,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'ConvexCast',
      documentation: '',
      invocation: 'instance',
      declaration:
        'PhysicsWorld:ConvexCast(shape, startPos, startRot, endPos, endRot, collisionMask) end',
      annotations: [
        '@param shape CollisionShape',
        '@param startPos Vector3',
        '@param startRot Quaternion',
        '@param endPos Vector3',
        '@param endRot Quaternion',
        '@param collisionMask? integer',
        '@return PhysicsRaycastResult',
      ],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 116,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'GetRigidBodies',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:GetRigidBodies(sphere, collisionMask) end',
      annotations: ['@param sphere Sphere', '@param collisionMask? integer', '@return RigidBody[]'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 121,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'GetRigidBodies',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:GetRigidBodies(box, collisionMask) end',
      annotations: [
        '@param box BoundingBox',
        '@param collisionMask? integer',
        '@return RigidBody[]',
      ],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 125,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'GetRigidBodies',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:GetRigidBodies(body) end',
      annotations: ['@param body RigidBody', '@return RigidBody[]'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 129,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'GetCollidingBodies',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:GetCollidingBodies(body) end',
      annotations: ['@param body RigidBody', '@return RigidBody[]'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 133,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'DrawDebugGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:DrawDebugGeometry(depthTest) end',
      annotations: ['@param depthTest boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 137,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'RemoveCachedGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:RemoveCachedGeometry(model) end',
      annotations: ['@param model Model', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 140,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'GetGravity',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:GetGravity() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 143,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'GetMaxSubSteps',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:GetMaxSubSteps() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 146,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'GetNumIterations',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:GetNumIterations() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 149,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'IsUpdateEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:IsUpdateEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 152,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'GetInterpolation',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:GetInterpolation() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 155,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'GetInternalEdge',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:GetInternalEdge() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 158,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'GetSplitImpulse',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:GetSplitImpulse() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 161,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'GetFps',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:GetFps() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/PhysicsWorld.d.lua',
      line: 164,
      kind: 'function',
      owner: 'PhysicsWorld',
      name: 'GetMaxNetworkAngularVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld:GetMaxNetworkAngularVelocity() end',
      annotations: ['@return number'],
    },
  ]
}
