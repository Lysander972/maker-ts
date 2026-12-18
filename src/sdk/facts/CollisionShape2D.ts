import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/CollisionShape2D
// ---@class CollisionShape2D : Component
// ---@field trigger boolean
// ---@field categoryBits integer
// ---@field maskBits integer
// ---@field groupIndex integer
// ---@field density number
// ---@field friction number
// ---@field restitution number
// ---@field mass number
// ---@field inertia number
// ---@field massCenter Vector2
// ---@param trigger boolean
// ---@return nil
// ---@param categoryBits integer
// ---@return nil
// ---@param maskBits integer
// ---@return nil
// ---@param groupIndex integer
// ---@return nil
// ---@param density number
// ---@return nil
// ---@param friction number
// ---@return nil
// ---@param restitution number
// ---@return nil
// ---@return boolean
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return Vector2
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'CollisionShape2D',
      documentation: '',
      invocation: 'global',
      declaration: 'CollisionShape2D : Component',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'CollisionShape2D',
      name: 'trigger',
      documentation: '',
      invocation: 'instance',
      declaration: 'trigger boolean',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'CollisionShape2D',
      name: 'categoryBits',
      documentation: '',
      invocation: 'instance',
      declaration: 'categoryBits integer',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 8,
      kind: 'field',
      owner: 'CollisionShape2D',
      name: 'maskBits',
      documentation: '',
      invocation: 'instance',
      declaration: 'maskBits integer',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 9,
      kind: 'field',
      owner: 'CollisionShape2D',
      name: 'groupIndex',
      documentation: '',
      invocation: 'instance',
      declaration: 'groupIndex integer',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 10,
      kind: 'field',
      owner: 'CollisionShape2D',
      name: 'density',
      documentation: '',
      invocation: 'instance',
      declaration: 'density number',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 11,
      kind: 'field',
      owner: 'CollisionShape2D',
      name: 'friction',
      documentation: '',
      invocation: 'instance',
      declaration: 'friction number',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 12,
      kind: 'field',
      owner: 'CollisionShape2D',
      name: 'restitution',
      documentation: '',
      invocation: 'instance',
      declaration: 'restitution number',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 13,
      kind: 'field',
      owner: 'CollisionShape2D',
      name: 'mass',
      documentation: '',
      invocation: 'instance',
      declaration: 'mass number',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 14,
      kind: 'field',
      owner: 'CollisionShape2D',
      name: 'inertia',
      documentation: '',
      invocation: 'instance',
      declaration: 'inertia number',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 15,
      kind: 'field',
      owner: 'CollisionShape2D',
      name: 'massCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'massCenter Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'CollisionShape2D',
      documentation: '',
      invocation: 'global',
      declaration: 'CollisionShape2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 20,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'SetTrigger',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:SetTrigger(trigger) end',
      annotations: ['@param trigger boolean', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 24,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'SetCategoryBits',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:SetCategoryBits(categoryBits) end',
      annotations: ['@param categoryBits integer', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 28,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'SetMaskBits',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:SetMaskBits(maskBits) end',
      annotations: ['@param maskBits integer', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 32,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'SetGroupIndex',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:SetGroupIndex(groupIndex) end',
      annotations: ['@param groupIndex integer', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 36,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'SetDensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:SetDensity(density) end',
      annotations: ['@param density number', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 40,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'SetFriction',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:SetFriction(friction) end',
      annotations: ['@param friction number', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 44,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'SetRestitution',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:SetRestitution(restitution) end',
      annotations: ['@param restitution number', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 47,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'IsTrigger',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:IsTrigger() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 50,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'GetCategoryBits',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:GetCategoryBits() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 53,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'GetMaskBits',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:GetMaskBits() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 56,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'GetGroupIndex',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:GetGroupIndex() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 59,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'GetDensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:GetDensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 62,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'GetFriction',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:GetFriction() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 65,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'GetRestitution',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:GetRestitution() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 68,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'GetMass',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:GetMass() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 71,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'GetInertia',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:GetInertia() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/CollisionShape2D.d.lua',
      line: 74,
      kind: 'function',
      owner: 'CollisionShape2D',
      name: 'GetMassCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape2D:GetMassCenter() end',
      annotations: ['@return Vector2'],
    },
  ]
}
