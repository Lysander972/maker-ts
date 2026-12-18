import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/CollisionChain2D
// ---@class CollisionChain2D : CollisionShape2D
// ---@field loop boolean
// ---@field vertexCount integer
// ---@param loop boolean
// ---@return nil
// ---@param count integer
// ---@return nil
// ---@param index integer
// ---@param vertex Vector2
// ---@return nil
// ---@param vertices Vector2[]
// ---@return nil
// ---@return boolean
// ---@return integer
// ---@param index integer
// ---@return Vector2
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/CollisionChain2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'CollisionChain2D',
      documentation: '',
      invocation: 'global',
      declaration: 'CollisionChain2D : CollisionShape2D',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionChain2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'CollisionChain2D',
      name: 'loop',
      documentation: '',
      invocation: 'instance',
      declaration: 'loop boolean',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionChain2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'CollisionChain2D',
      name: 'vertexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'vertexCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionChain2D.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'CollisionChain2D',
      documentation: '',
      invocation: 'global',
      declaration: 'CollisionChain2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionChain2D.d.lua',
      line: 12,
      kind: 'function',
      owner: 'CollisionChain2D',
      name: 'SetLoop',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionChain2D:SetLoop(loop) end',
      annotations: ['@param loop boolean', '@return nil'],
    },
    {
      source: '.emmylua/CollisionChain2D.d.lua',
      line: 16,
      kind: 'function',
      owner: 'CollisionChain2D',
      name: 'SetVertexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionChain2D:SetVertexCount(count) end',
      annotations: ['@param count integer', '@return nil'],
    },
    {
      source: '.emmylua/CollisionChain2D.d.lua',
      line: 21,
      kind: 'function',
      owner: 'CollisionChain2D',
      name: 'SetVertex',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionChain2D:SetVertex(index, vertex) end',
      annotations: ['@param index integer', '@param vertex Vector2', '@return nil'],
    },
    {
      source: '.emmylua/CollisionChain2D.d.lua',
      line: 25,
      kind: 'function',
      owner: 'CollisionChain2D',
      name: 'SetVertices',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionChain2D:SetVertices(vertices) end',
      annotations: ['@param vertices Vector2[]', '@return nil'],
    },
    {
      source: '.emmylua/CollisionChain2D.d.lua',
      line: 28,
      kind: 'function',
      owner: 'CollisionChain2D',
      name: 'GetLoop',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionChain2D:GetLoop() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/CollisionChain2D.d.lua',
      line: 31,
      kind: 'function',
      owner: 'CollisionChain2D',
      name: 'GetVertexCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionChain2D:GetVertexCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/CollisionChain2D.d.lua',
      line: 35,
      kind: 'function',
      owner: 'CollisionChain2D',
      name: 'GetVertex',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionChain2D:GetVertex(index) end',
      annotations: ['@param index integer', '@return Vector2'],
    },
  ]
}
