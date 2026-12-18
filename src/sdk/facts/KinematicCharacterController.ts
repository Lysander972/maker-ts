import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Physics/KinematicCharacterController
// ---@class KinematicCharacterController : Component
// ---@overload fun(): KinematicCharacterController
// ---@field collisionLayer integer
// ---@field collisionMask integer
// ---@field gravityFactor number
// ---@field stepHeight number
// ---@field maxJumpHeight number
// ---@field jumpSpeed number
// ---@field fallSpeed number
// ---@field maxSlope number
// ---@field linearDamping number
// ---@field angularDamping number
// ---@field gravity Vector3
// ---@field physicsWorld PhysicsWorld
// ---@return KinematicCharacterController
// ---@param layer integer
// ---@return nil
// ---@param mask integer
// ---@return nil
// ---@param layer integer
// ---@param mask integer
// ---@return nil
// ---@param gravity Vector3
// ---@return nil
// ---@param factor number
// ---@return nil
// ---@return number
// ---@param damping number
// ---@return nil
// ---@return number
// ---@param angularDamping number
// ---@return nil
// ---@return number
// ---@param stepHeight number
// ---@return nil
// ---@return number
// ---@param maxJumpHeight number
// ---@return nil
// ---@return number
// ---@param fallSpeed number
// ---@return nil
// ---@return number
// ---@param jumpSpeed number
// ---@return nil
// ---@return number
// ---@param maxSlope number
// ---@return nil
// ---@return number
// ---@param walkDir Vector3
// ---@return nil
// ---@return boolean
// ---@param jump? Vector3
// ---@return nil
// ---@param impulse Vector3
// ---@return nil
// ---@return boolean
// ---@param velocity Vector3
// ---@return nil
// ---@return Vector3
// ---@param velocity Vector3
// ---@return nil
// ---@return Vector3
// ---@param position Vector3
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'KinematicCharacterController',
      documentation: '',
      invocation: 'global',
      declaration: 'KinematicCharacterController : Component',
      annotations: [],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 7,
      kind: 'field',
      owner: 'KinematicCharacterController',
      name: 'collisionLayer',
      documentation: '',
      invocation: 'instance',
      declaration: 'collisionLayer integer',
      annotations: [],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 8,
      kind: 'field',
      owner: 'KinematicCharacterController',
      name: 'collisionMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'collisionMask integer',
      annotations: [],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 9,
      kind: 'field',
      owner: 'KinematicCharacterController',
      name: 'gravityFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'gravityFactor number',
      annotations: [],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 10,
      kind: 'field',
      owner: 'KinematicCharacterController',
      name: 'stepHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'stepHeight number',
      annotations: [],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 11,
      kind: 'field',
      owner: 'KinematicCharacterController',
      name: 'maxJumpHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxJumpHeight number',
      annotations: [],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 12,
      kind: 'field',
      owner: 'KinematicCharacterController',
      name: 'jumpSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'jumpSpeed number',
      annotations: [],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 13,
      kind: 'field',
      owner: 'KinematicCharacterController',
      name: 'fallSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'fallSpeed number',
      annotations: [],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 14,
      kind: 'field',
      owner: 'KinematicCharacterController',
      name: 'maxSlope',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxSlope number',
      annotations: [],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 15,
      kind: 'field',
      owner: 'KinematicCharacterController',
      name: 'linearDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'linearDamping number',
      annotations: [],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 16,
      kind: 'field',
      owner: 'KinematicCharacterController',
      name: 'angularDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'angularDamping number',
      annotations: [],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 17,
      kind: 'field',
      owner: 'KinematicCharacterController',
      name: 'gravity',
      documentation: '',
      invocation: 'instance',
      declaration: 'gravity Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 18,
      kind: 'field',
      owner: 'KinematicCharacterController',
      name: 'physicsWorld',
      documentation: '',
      invocation: 'instance',
      declaration: 'physicsWorld PhysicsWorld',
      annotations: [],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'KinematicCharacterController',
      documentation: '',
      invocation: 'global',
      declaration: 'KinematicCharacterController = {}',
      annotations: ['@overload fun(): KinematicCharacterController'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 22,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'KinematicCharacterController.new() end',
      annotations: ['@return KinematicCharacterController'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 26,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'SetCollisionLayer',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:SetCollisionLayer(layer) end',
      annotations: ['@param layer integer', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 30,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'SetCollisionMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:SetCollisionMask(mask) end',
      annotations: ['@param mask integer', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 35,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'SetCollisionLayerAndMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:SetCollisionLayerAndMask(layer, mask) end',
      annotations: ['@param layer integer', '@param mask integer', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 39,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'SetGravity',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:SetGravity(gravity) end',
      annotations: ['@param gravity Vector3', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 43,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'SetGravityFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:SetGravityFactor(factor) end',
      annotations: ['@param factor number', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 46,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'GetGravityFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:GetGravityFactor() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 50,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'SetLinearDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:SetLinearDamping(damping) end',
      annotations: ['@param damping number', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 53,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'GetLinearDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:GetLinearDamping() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 57,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'SetAngularDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:SetAngularDamping(angularDamping) end',
      annotations: ['@param angularDamping number', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 60,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'GetAngularDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:GetAngularDamping() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 64,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'SetStepHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:SetStepHeight(stepHeight) end',
      annotations: ['@param stepHeight number', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 67,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'GetStepHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:GetStepHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 71,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'SetMaxJumpHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:SetMaxJumpHeight(maxJumpHeight) end',
      annotations: ['@param maxJumpHeight number', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 74,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'GetMaxJumpHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:GetMaxJumpHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 78,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'SetFallSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:SetFallSpeed(fallSpeed) end',
      annotations: ['@param fallSpeed number', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 81,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'GetFallSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:GetFallSpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 85,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'SetJumpSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:SetJumpSpeed(jumpSpeed) end',
      annotations: ['@param jumpSpeed number', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 88,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'GetJumpSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:GetJumpSpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 92,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'SetMaxSlope',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:SetMaxSlope(maxSlope) end',
      annotations: ['@param maxSlope number', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 95,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'GetMaxSlope',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:GetMaxSlope() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 99,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'SetWalkDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:SetWalkDirection(walkDir) end',
      annotations: ['@param walkDir Vector3', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 102,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'OnGround',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:OnGround() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 106,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'Jump',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:Jump(jump) end',
      annotations: ['@param jump? Vector3', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 110,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'ApplyImpulse',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:ApplyImpulse(impulse) end',
      annotations: ['@param impulse Vector3', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 113,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'CanJump',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:CanJump() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 117,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'SetAngularVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:SetAngularVelocity(velocity) end',
      annotations: ['@param velocity Vector3', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 120,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'GetAngularVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:GetAngularVelocity() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 124,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'SetLinearVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:SetLinearVelocity(velocity) end',
      annotations: ['@param velocity Vector3', '@return nil'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 127,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'GetLinearVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:GetLinearVelocity() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/KinematicCharacterController.d.lua',
      line: 131,
      kind: 'function',
      owner: 'KinematicCharacterController',
      name: 'Warp',
      documentation: '',
      invocation: 'instance',
      declaration: 'KinematicCharacterController:Warp(position) end',
      annotations: ['@param position Vector3', '@return nil'],
    },
  ]
}
