import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/RigidBody2D
// --- BodyType2D enum values
// ---@alias BodyType2D integer
// ---@type BodyType2D
// BT_STATIC = BT_STATIC  -- Original C++ value: b2_staticBody
// ---@type BodyType2D
// BT_KINEMATIC = BT_KINEMATIC  -- Original C++ value: b2_kinematicBody
// ---@type BodyType2D
// BT_DYNAMIC = BT_DYNAMIC  -- Original C++ value: b2_dynamicBody
// ---@class RigidBody2D : Component
// ---@field bodyType BodyType2D
// ---@field mass number
// ---@field inertia number
// ---@field massCenter Vector2
// ---@field useFixtureMass boolean
// ---@field linearDamping number
// ---@field angularDamping number
// ---@field allowSleep boolean
// ---@field fixedRotation boolean
// ---@field bullet boolean
// ---@field gravityScale number
// ---@field awake boolean
// ---@field linearVelocity Vector2
// ---@field angularVelocity number
// ---@param bodyType BodyType2D
// ---@return nil
// ---@param mass number
// ---@return nil
// ---@param inertia number
// ---@return nil
// ---@param center Vector2
// ---@return nil
// ---@param useFixtureMass boolean
// ---@return nil
// ---@param linearDamping number
// ---@return nil
// ---@param angularDamping number
// ---@return nil
// ---@param allowSleep boolean
// ---@return nil
// ---@param fixedRotation boolean
// ---@return nil
// ---@param bullet boolean
// ---@return nil
// ---@param gravityScale number
// ---@return nil
// ---@param awake boolean
// ---@return nil
// ---@param linearVelocity Vector2
// ---@return nil
// ---@param angularVelocity number
// ---@return nil
// ---@param force Vector2
// ---@param point Vector2
// ---@param wake boolean
// ---@return nil
// ---@param force Vector2
// ---@param wake boolean
// ---@return nil
// ---@param torque number
// ---@param wake boolean
// ---@return nil
// ---@param impulse Vector2
// ---@param point Vector2
// ---@param wake boolean
// ---@return nil
// ---@param impulse Vector2
// ---@param wake boolean
// ---@return nil
// ---@param impulse number
// ---@param wake boolean
// ---@return nil
// ---@return BodyType2D
// ---@return number
// ---@return number
// ---@return Vector2
// ---@return boolean
// ---@return number
// ---@return number
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return number
// ---@return boolean
// ---@return Vector2
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'BodyType2D',
      documentation: 'BodyType2D enum values',
      invocation: 'global',
      declaration: 'BodyType2D integer',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'BT_STATIC',
      documentation: '',
      invocation: 'global',
      declaration: 'BT_STATIC = BT_STATIC  -- Original C++ value: b2_staticBody',
      annotations: ['@type BodyType2D'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'BT_KINEMATIC',
      documentation: '',
      invocation: 'global',
      declaration: 'BT_KINEMATIC = BT_KINEMATIC  -- Original C++ value: b2_kinematicBody',
      annotations: ['@type BodyType2D'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'BT_DYNAMIC',
      documentation: '',
      invocation: 'global',
      declaration: 'BT_DYNAMIC = BT_DYNAMIC  -- Original C++ value: b2_dynamicBody',
      annotations: ['@type BodyType2D'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 15,
      kind: 'class',
      owner: '',
      name: 'RigidBody2D',
      documentation: '',
      invocation: 'global',
      declaration: 'RigidBody2D : Component',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 16,
      kind: 'field',
      owner: 'RigidBody2D',
      name: 'bodyType',
      documentation: '',
      invocation: 'instance',
      declaration: 'bodyType BodyType2D',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 17,
      kind: 'field',
      owner: 'RigidBody2D',
      name: 'mass',
      documentation: '',
      invocation: 'instance',
      declaration: 'mass number',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 18,
      kind: 'field',
      owner: 'RigidBody2D',
      name: 'inertia',
      documentation: '',
      invocation: 'instance',
      declaration: 'inertia number',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 19,
      kind: 'field',
      owner: 'RigidBody2D',
      name: 'massCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'massCenter Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 20,
      kind: 'field',
      owner: 'RigidBody2D',
      name: 'useFixtureMass',
      documentation: '',
      invocation: 'instance',
      declaration: 'useFixtureMass boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 21,
      kind: 'field',
      owner: 'RigidBody2D',
      name: 'linearDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'linearDamping number',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 22,
      kind: 'field',
      owner: 'RigidBody2D',
      name: 'angularDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'angularDamping number',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 23,
      kind: 'field',
      owner: 'RigidBody2D',
      name: 'allowSleep',
      documentation: '',
      invocation: 'instance',
      declaration: 'allowSleep boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 24,
      kind: 'field',
      owner: 'RigidBody2D',
      name: 'fixedRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'fixedRotation boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 25,
      kind: 'field',
      owner: 'RigidBody2D',
      name: 'bullet',
      documentation: '',
      invocation: 'instance',
      declaration: 'bullet boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 26,
      kind: 'field',
      owner: 'RigidBody2D',
      name: 'gravityScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'gravityScale number',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 27,
      kind: 'field',
      owner: 'RigidBody2D',
      name: 'awake',
      documentation: '',
      invocation: 'instance',
      declaration: 'awake boolean',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 28,
      kind: 'field',
      owner: 'RigidBody2D',
      name: 'linearVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'linearVelocity Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 29,
      kind: 'field',
      owner: 'RigidBody2D',
      name: 'angularVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'angularVelocity number',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 30,
      kind: 'value',
      owner: '',
      name: 'RigidBody2D',
      documentation: '',
      invocation: 'global',
      declaration: 'RigidBody2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 34,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'SetBodyType',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:SetBodyType(bodyType) end',
      annotations: ['@param bodyType BodyType2D', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 38,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'SetMass',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:SetMass(mass) end',
      annotations: ['@param mass number', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 42,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'SetInertia',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:SetInertia(inertia) end',
      annotations: ['@param inertia number', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 46,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'SetMassCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:SetMassCenter(center) end',
      annotations: ['@param center Vector2', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 50,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'SetUseFixtureMass',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:SetUseFixtureMass(useFixtureMass) end',
      annotations: ['@param useFixtureMass boolean', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 54,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'SetLinearDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:SetLinearDamping(linearDamping) end',
      annotations: ['@param linearDamping number', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 58,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'SetAngularDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:SetAngularDamping(angularDamping) end',
      annotations: ['@param angularDamping number', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 62,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'SetAllowSleep',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:SetAllowSleep(allowSleep) end',
      annotations: ['@param allowSleep boolean', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 66,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'SetFixedRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:SetFixedRotation(fixedRotation) end',
      annotations: ['@param fixedRotation boolean', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 70,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'SetBullet',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:SetBullet(bullet) end',
      annotations: ['@param bullet boolean', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 74,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'SetGravityScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:SetGravityScale(gravityScale) end',
      annotations: ['@param gravityScale number', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 78,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'SetAwake',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:SetAwake(awake) end',
      annotations: ['@param awake boolean', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 82,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'SetLinearVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:SetLinearVelocity(linearVelocity) end',
      annotations: ['@param linearVelocity Vector2', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 86,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'SetAngularVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:SetAngularVelocity(angularVelocity) end',
      annotations: ['@param angularVelocity number', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 92,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'ApplyForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:ApplyForce(force, point, wake) end',
      annotations: [
        '@param force Vector2',
        '@param point Vector2',
        '@param wake boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 97,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'ApplyForceToCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:ApplyForceToCenter(force, wake) end',
      annotations: ['@param force Vector2', '@param wake boolean', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 102,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'ApplyTorque',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:ApplyTorque(torque, wake) end',
      annotations: ['@param torque number', '@param wake boolean', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 108,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'ApplyLinearImpulse',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:ApplyLinearImpulse(impulse, point, wake) end',
      annotations: [
        '@param impulse Vector2',
        '@param point Vector2',
        '@param wake boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 113,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'ApplyLinearImpulseToCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:ApplyLinearImpulseToCenter(impulse, wake) end',
      annotations: ['@param impulse Vector2', '@param wake boolean', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 118,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'ApplyAngularImpulse',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:ApplyAngularImpulse(impulse, wake) end',
      annotations: ['@param impulse number', '@param wake boolean', '@return nil'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 121,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'GetBodyType',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:GetBodyType() end',
      annotations: ['@return BodyType2D'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 124,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'GetMass',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:GetMass() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 127,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'GetInertia',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:GetInertia() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 130,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'GetMassCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:GetMassCenter() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 133,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'GetUseFixtureMass',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:GetUseFixtureMass() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 136,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'GetLinearDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:GetLinearDamping() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 139,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'GetAngularDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:GetAngularDamping() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 142,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'IsAllowSleep',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:IsAllowSleep() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 145,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'IsFixedRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:IsFixedRotation() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 148,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'IsBullet',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:IsBullet() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 151,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'GetGravityScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:GetGravityScale() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 154,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'IsAwake',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:IsAwake() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 157,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'GetLinearVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:GetLinearVelocity() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/RigidBody2D.d.lua',
      line: 160,
      kind: 'function',
      owner: 'RigidBody2D',
      name: 'GetAngularVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'RigidBody2D:GetAngularVelocity() end',
      annotations: ['@return number'],
    },
  ]
}
