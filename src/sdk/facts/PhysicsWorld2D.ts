import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/PhysicsWorld2D
// ---@class PhysicsRaycastResult2D
// ---@overload fun(): PhysicsRaycastResult2D
// ---@field position Vector2
// ---@field normal Vector2
// ---@field distance number
// ---@field body RigidBody2D
// ---@return PhysicsRaycastResult2D
// ---@class PhysicsWorld2D : Component
// ---@field updateEnabled boolean
// ---@field drawShape boolean
// ---@field drawJoint boolean
// ---@field drawAabb boolean
// ---@field drawPair boolean
// ---@field drawCenterOfMass boolean
// ---@field allowSleeping boolean
// ---@field warmStarting boolean
// ---@field continuousPhysics boolean
// ---@field subStepping boolean
// ---@field autoClearForces boolean
// ---@field gravity Vector2
// ---@field velocityIterations integer
// ---@field positionIterations integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param drawShape boolean
// ---@return nil
// ---@param drawJoint boolean
// ---@return nil
// ---@param drawAabb boolean
// ---@return nil
// ---@param drawPair boolean
// ---@return nil
// ---@param drawCenterOfMass boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param gravity Vector2
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param velocityIterations integer
// ---@return nil
// ---@param positionIterations integer
// ---@return nil
// ---@param startPoint Vector2
// ---@param endPoint Vector2
// ---@param collisionMask? integer
// ---@return PhysicsRaycastResult2D[]
// ---@param startPoint Vector2
// ---@param endPoint Vector2
// ---@param collisionMask? integer
// ---@return PhysicsRaycastResult2D
// ---@param point Vector2
// ---@param collisionMask? integer
// ---@return RigidBody2D
// ---@param screenX integer
// ---@param screenY integer
// ---@param collisionMask? integer
// ---@return RigidBody2D
// ---@param aabb Rect
// ---@param collisionMask? integer
// ---@return RigidBody2D[]
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return Vector2
// ---@return integer
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'PhysicsRaycastResult2D',
      documentation: '',
      invocation: 'global',
      declaration: 'PhysicsRaycastResult2D',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'PhysicsRaycastResult2D',
      name: 'position',
      documentation: '',
      invocation: 'instance',
      declaration: 'position Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 8,
      kind: 'field',
      owner: 'PhysicsRaycastResult2D',
      name: 'normal',
      documentation: '',
      invocation: 'instance',
      declaration: 'normal Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 9,
      kind: 'field',
      owner: 'PhysicsRaycastResult2D',
      name: 'distance',
      documentation: '',
      invocation: 'instance',
      declaration: 'distance number',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 10,
      kind: 'field',
      owner: 'PhysicsRaycastResult2D',
      name: 'body',
      documentation: '',
      invocation: 'instance',
      declaration: 'body RigidBody2D',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'PhysicsRaycastResult2D',
      documentation: '',
      invocation: 'global',
      declaration: 'PhysicsRaycastResult2D = {}',
      annotations: ['@overload fun(): PhysicsRaycastResult2D'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 14,
      kind: 'function',
      owner: 'PhysicsRaycastResult2D',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'PhysicsRaycastResult2D.new() end',
      annotations: ['@return PhysicsRaycastResult2D'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 17,
      kind: 'class',
      owner: '',
      name: 'PhysicsWorld2D',
      documentation: '',
      invocation: 'global',
      declaration: 'PhysicsWorld2D : Component',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 18,
      kind: 'field',
      owner: 'PhysicsWorld2D',
      name: 'updateEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'updateEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 19,
      kind: 'field',
      owner: 'PhysicsWorld2D',
      name: 'drawShape',
      documentation: '',
      invocation: 'instance',
      declaration: 'drawShape boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 20,
      kind: 'field',
      owner: 'PhysicsWorld2D',
      name: 'drawJoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'drawJoint boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 21,
      kind: 'field',
      owner: 'PhysicsWorld2D',
      name: 'drawAabb',
      documentation: '',
      invocation: 'instance',
      declaration: 'drawAabb boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 22,
      kind: 'field',
      owner: 'PhysicsWorld2D',
      name: 'drawPair',
      documentation: '',
      invocation: 'instance',
      declaration: 'drawPair boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 23,
      kind: 'field',
      owner: 'PhysicsWorld2D',
      name: 'drawCenterOfMass',
      documentation: '',
      invocation: 'instance',
      declaration: 'drawCenterOfMass boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 24,
      kind: 'field',
      owner: 'PhysicsWorld2D',
      name: 'allowSleeping',
      documentation: '',
      invocation: 'instance',
      declaration: 'allowSleeping boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 25,
      kind: 'field',
      owner: 'PhysicsWorld2D',
      name: 'warmStarting',
      documentation: '',
      invocation: 'instance',
      declaration: 'warmStarting boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 26,
      kind: 'field',
      owner: 'PhysicsWorld2D',
      name: 'continuousPhysics',
      documentation: '',
      invocation: 'instance',
      declaration: 'continuousPhysics boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 27,
      kind: 'field',
      owner: 'PhysicsWorld2D',
      name: 'subStepping',
      documentation: '',
      invocation: 'instance',
      declaration: 'subStepping boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 28,
      kind: 'field',
      owner: 'PhysicsWorld2D',
      name: 'autoClearForces',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoClearForces boolean',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 29,
      kind: 'field',
      owner: 'PhysicsWorld2D',
      name: 'gravity',
      documentation: '',
      invocation: 'instance',
      declaration: 'gravity Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 30,
      kind: 'field',
      owner: 'PhysicsWorld2D',
      name: 'velocityIterations',
      documentation: '',
      invocation: 'instance',
      declaration: 'velocityIterations integer',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 31,
      kind: 'field',
      owner: 'PhysicsWorld2D',
      name: 'positionIterations',
      documentation: '',
      invocation: 'instance',
      declaration: 'positionIterations integer',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 32,
      kind: 'value',
      owner: '',
      name: 'PhysicsWorld2D',
      documentation: '',
      invocation: 'global',
      declaration: 'PhysicsWorld2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 35,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'DrawDebugGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:DrawDebugGeometry() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 39,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'SetUpdateEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:SetUpdateEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 43,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'SetDrawShape',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:SetDrawShape(drawShape) end',
      annotations: ['@param drawShape boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 47,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'SetDrawJoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:SetDrawJoint(drawJoint) end',
      annotations: ['@param drawJoint boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 51,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'SetDrawAabb',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:SetDrawAabb(drawAabb) end',
      annotations: ['@param drawAabb boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 55,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'SetDrawPair',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:SetDrawPair(drawPair) end',
      annotations: ['@param drawPair boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 59,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'SetDrawCenterOfMass',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:SetDrawCenterOfMass(drawCenterOfMass) end',
      annotations: ['@param drawCenterOfMass boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 63,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'SetAllowSleeping',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:SetAllowSleeping(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 67,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'SetWarmStarting',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:SetWarmStarting(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 71,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'SetContinuousPhysics',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:SetContinuousPhysics(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 75,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'SetSubStepping',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:SetSubStepping(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 79,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'SetGravity',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:SetGravity(gravity) end',
      annotations: ['@param gravity Vector2', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 83,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'SetAutoClearForces',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:SetAutoClearForces(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 87,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'SetVelocityIterations',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:SetVelocityIterations(velocityIterations) end',
      annotations: ['@param velocityIterations integer', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 91,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'SetPositionIterations',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:SetPositionIterations(positionIterations) end',
      annotations: ['@param positionIterations integer', '@return nil'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 97,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'Raycast',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:Raycast(startPoint, endPoint, collisionMask) end',
      annotations: [
        '@param startPoint Vector2',
        '@param endPoint Vector2',
        '@param collisionMask? integer',
        '@return PhysicsRaycastResult2D[]',
      ],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 103,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'RaycastSingle',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:RaycastSingle(startPoint, endPoint, collisionMask) end',
      annotations: [
        '@param startPoint Vector2',
        '@param endPoint Vector2',
        '@param collisionMask? integer',
        '@return PhysicsRaycastResult2D',
      ],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 108,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetRigidBody',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetRigidBody(point, collisionMask) end',
      annotations: ['@param point Vector2', '@param collisionMask? integer', '@return RigidBody2D'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 114,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetRigidBody',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetRigidBody(screenX, screenY, collisionMask) end',
      annotations: [
        '@param screenX integer',
        '@param screenY integer',
        '@param collisionMask? integer',
        '@return RigidBody2D',
      ],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 119,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetRigidBodies',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetRigidBodies(aabb, collisionMask) end',
      annotations: ['@param aabb Rect', '@param collisionMask? integer', '@return RigidBody2D[]'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 122,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'IsUpdateEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:IsUpdateEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 125,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetDrawShape',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetDrawShape() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 128,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetDrawJoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetDrawJoint() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 131,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetDrawAabb',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetDrawAabb() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 134,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetDrawPair',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetDrawPair() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 137,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetDrawCenterOfMass',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetDrawCenterOfMass() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 140,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetAllowSleeping',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetAllowSleeping() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 143,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetWarmStarting',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetWarmStarting() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 146,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetContinuousPhysics',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetContinuousPhysics() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 149,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetSubStepping',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetSubStepping() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 152,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetAutoClearForces',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetAutoClearForces() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 155,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetGravity',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetGravity() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 158,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetVelocityIterations',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetVelocityIterations() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/PhysicsWorld2D.d.lua',
      line: 161,
      kind: 'function',
      owner: 'PhysicsWorld2D',
      name: 'GetPositionIterations',
      documentation: '',
      invocation: 'instance',
      declaration: 'PhysicsWorld2D:GetPositionIterations() end',
      annotations: ['@return integer'],
    },
  ]
}
