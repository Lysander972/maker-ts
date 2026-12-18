import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/CollisionBox2D
// ---@class CollisionBox2D : CollisionShape2D
// ---@field size Vector2
// ---@field center Vector2
// ---@field angle number
// ---@param size Vector2
// ---@return nil
// ---@param width number
// ---@param height number
// ---@return nil
// ---@param center Vector2
// ---@return nil
// ---@param x number
// ---@param y number
// ---@return nil
// ---@param angle number
// ---@return nil
// ---@return Vector2
// ---@return Vector2
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/CollisionBox2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'CollisionBox2D',
      documentation: '',
      invocation: 'global',
      declaration: 'CollisionBox2D : CollisionShape2D',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionBox2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'CollisionBox2D',
      name: 'size',
      documentation: '',
      invocation: 'instance',
      declaration: 'size Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionBox2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'CollisionBox2D',
      name: 'center',
      documentation: '',
      invocation: 'instance',
      declaration: 'center Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionBox2D.d.lua',
      line: 8,
      kind: 'field',
      owner: 'CollisionBox2D',
      name: 'angle',
      documentation: '',
      invocation: 'instance',
      declaration: 'angle number',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionBox2D.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'CollisionBox2D',
      documentation: '',
      invocation: 'global',
      declaration: 'CollisionBox2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionBox2D.d.lua',
      line: 13,
      kind: 'function',
      owner: 'CollisionBox2D',
      name: 'SetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionBox2D:SetSize(size) end',
      annotations: ['@param size Vector2', '@return nil'],
    },
    {
      source: '.emmylua/CollisionBox2D.d.lua',
      line: 18,
      kind: 'function',
      owner: 'CollisionBox2D',
      name: 'SetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionBox2D:SetSize(width, height) end',
      annotations: ['@param width number', '@param height number', '@return nil'],
    },
    {
      source: '.emmylua/CollisionBox2D.d.lua',
      line: 22,
      kind: 'function',
      owner: 'CollisionBox2D',
      name: 'SetCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionBox2D:SetCenter(center) end',
      annotations: ['@param center Vector2', '@return nil'],
    },
    {
      source: '.emmylua/CollisionBox2D.d.lua',
      line: 27,
      kind: 'function',
      owner: 'CollisionBox2D',
      name: 'SetCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionBox2D:SetCenter(x, y) end',
      annotations: ['@param x number', '@param y number', '@return nil'],
    },
    {
      source: '.emmylua/CollisionBox2D.d.lua',
      line: 31,
      kind: 'function',
      owner: 'CollisionBox2D',
      name: 'SetAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionBox2D:SetAngle(angle) end',
      annotations: ['@param angle number', '@return nil'],
    },
    {
      source: '.emmylua/CollisionBox2D.d.lua',
      line: 34,
      kind: 'function',
      owner: 'CollisionBox2D',
      name: 'GetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionBox2D:GetSize() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/CollisionBox2D.d.lua',
      line: 37,
      kind: 'function',
      owner: 'CollisionBox2D',
      name: 'GetCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionBox2D:GetCenter() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/CollisionBox2D.d.lua',
      line: 40,
      kind: 'function',
      owner: 'CollisionBox2D',
      name: 'GetAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionBox2D:GetAngle() end',
      annotations: ['@return number'],
    },
  ]
}
