import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/CollisionEdge2D
// ---@class CollisionEdge2D : CollisionShape2D
// ---@field vertex1 Vector2
// ---@field vertex2 Vector2
// ---@param vertex Vector2
// ---@return nil
// ---@param vertex Vector2
// ---@return nil
// ---@param vertex1 Vector2
// ---@param vertex2 Vector2
// ---@return nil
// ---@return Vector2
// ---@return Vector2
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/CollisionEdge2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'CollisionEdge2D',
      documentation: '',
      invocation: 'global',
      declaration: 'CollisionEdge2D : CollisionShape2D',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionEdge2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'CollisionEdge2D',
      name: 'vertex1',
      documentation: '',
      invocation: 'instance',
      declaration: 'vertex1 Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionEdge2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'CollisionEdge2D',
      name: 'vertex2',
      documentation: '',
      invocation: 'instance',
      declaration: 'vertex2 Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionEdge2D.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'CollisionEdge2D',
      documentation: '',
      invocation: 'global',
      declaration: 'CollisionEdge2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionEdge2D.d.lua',
      line: 12,
      kind: 'function',
      owner: 'CollisionEdge2D',
      name: 'SetVertex1',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionEdge2D:SetVertex1(vertex) end',
      annotations: ['@param vertex Vector2', '@return nil'],
    },
    {
      source: '.emmylua/CollisionEdge2D.d.lua',
      line: 16,
      kind: 'function',
      owner: 'CollisionEdge2D',
      name: 'SetVertex2',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionEdge2D:SetVertex2(vertex) end',
      annotations: ['@param vertex Vector2', '@return nil'],
    },
    {
      source: '.emmylua/CollisionEdge2D.d.lua',
      line: 21,
      kind: 'function',
      owner: 'CollisionEdge2D',
      name: 'SetVertices',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionEdge2D:SetVertices(vertex1, vertex2) end',
      annotations: ['@param vertex1 Vector2', '@param vertex2 Vector2', '@return nil'],
    },
    {
      source: '.emmylua/CollisionEdge2D.d.lua',
      line: 24,
      kind: 'function',
      owner: 'CollisionEdge2D',
      name: 'GetVertex1',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionEdge2D:GetVertex1() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/CollisionEdge2D.d.lua',
      line: 27,
      kind: 'function',
      owner: 'CollisionEdge2D',
      name: 'GetVertex2',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionEdge2D:GetVertex2() end',
      annotations: ['@return Vector2'],
    },
  ]
}
