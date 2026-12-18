import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/CollisionCircle2D
// ---@class CollisionCircle2D : CollisionShape2D
// ---@field radius number
// ---@field center Vector2
// ---@param radius number
// ---@return nil
// ---@param center Vector2
// ---@return nil
// ---@param x number
// ---@param y number
// ---@return nil
// ---@return number
// ---@return Vector2
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/CollisionCircle2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'CollisionCircle2D',
      documentation: '',
      invocation: 'global',
      declaration: 'CollisionCircle2D : CollisionShape2D',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionCircle2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'CollisionCircle2D',
      name: 'radius',
      documentation: '',
      invocation: 'instance',
      declaration: 'radius number',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionCircle2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'CollisionCircle2D',
      name: 'center',
      documentation: '',
      invocation: 'instance',
      declaration: 'center Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionCircle2D.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'CollisionCircle2D',
      documentation: '',
      invocation: 'global',
      declaration: 'CollisionCircle2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionCircle2D.d.lua',
      line: 12,
      kind: 'function',
      owner: 'CollisionCircle2D',
      name: 'SetRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionCircle2D:SetRadius(radius) end',
      annotations: ['@param radius number', '@return nil'],
    },
    {
      source: '.emmylua/CollisionCircle2D.d.lua',
      line: 16,
      kind: 'function',
      owner: 'CollisionCircle2D',
      name: 'SetCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionCircle2D:SetCenter(center) end',
      annotations: ['@param center Vector2', '@return nil'],
    },
    {
      source: '.emmylua/CollisionCircle2D.d.lua',
      line: 21,
      kind: 'function',
      owner: 'CollisionCircle2D',
      name: 'SetCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionCircle2D:SetCenter(x, y) end',
      annotations: ['@param x number', '@param y number', '@return nil'],
    },
    {
      source: '.emmylua/CollisionCircle2D.d.lua',
      line: 24,
      kind: 'function',
      owner: 'CollisionCircle2D',
      name: 'GetRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionCircle2D:GetRadius() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/CollisionCircle2D.d.lua',
      line: 27,
      kind: 'function',
      owner: 'CollisionCircle2D',
      name: 'GetCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionCircle2D:GetCenter() end',
      annotations: ['@return Vector2'],
    },
  ]
}
