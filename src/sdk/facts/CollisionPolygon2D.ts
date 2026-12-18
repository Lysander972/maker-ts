import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/CollisionPolygon2D
// ---@class CollisionPolygon2D : CollisionShape2D
// ---@field vertexCount integer
// ---@param count integer
// ---@return nil
// ---@param index integer
// ---@param vertex Vector2
// ---@return nil
// ---@param vertices Vector2[]
// ---@return nil
// ---@return integer
// ---@param index integer
// ---@return Vector2
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/CollisionPolygon2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'CollisionPolygon2D',
      documentation: '',
      invocation: 'global',
      declaration: 'CollisionPolygon2D : CollisionShape2D',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionPolygon2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'CollisionPolygon2D',
      name: 'vertexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'vertexCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionPolygon2D.d.lua',
      line: 7,
      kind: 'value',
      owner: '',
      name: 'CollisionPolygon2D',
      documentation: '',
      invocation: 'global',
      declaration: 'CollisionPolygon2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionPolygon2D.d.lua',
      line: 11,
      kind: 'function',
      owner: 'CollisionPolygon2D',
      name: 'SetVertexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionPolygon2D:SetVertexCount(count) end',
      annotations: ['@param count integer', '@return nil'],
    },
    {
      source: '.emmylua/CollisionPolygon2D.d.lua',
      line: 16,
      kind: 'function',
      owner: 'CollisionPolygon2D',
      name: 'SetVertex',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionPolygon2D:SetVertex(index, vertex) end',
      annotations: ['@param index integer', '@param vertex Vector2', '@return nil'],
    },
    {
      source: '.emmylua/CollisionPolygon2D.d.lua',
      line: 20,
      kind: 'function',
      owner: 'CollisionPolygon2D',
      name: 'SetVertices',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionPolygon2D:SetVertices(vertices) end',
      annotations: ['@param vertices Vector2[]', '@return nil'],
    },
    {
      source: '.emmylua/CollisionPolygon2D.d.lua',
      line: 23,
      kind: 'function',
      owner: 'CollisionPolygon2D',
      name: 'GetVertexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionPolygon2D:GetVertexCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/CollisionPolygon2D.d.lua',
      line: 27,
      kind: 'function',
      owner: 'CollisionPolygon2D',
      name: 'GetVertex',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionPolygon2D:GetVertex(index) end',
      annotations: ['@param index integer', '@return Vector2'],
    },
  ]
}
