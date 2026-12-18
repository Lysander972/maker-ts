import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/SpriteSheet2D
// ---@class SpriteSheet2D : Resource
// ---@field texture Texture2D
// ---@param texture Texture2D
// ---@return nil
// ---@return Texture2D
// ---@param name string
// ---@return Sprite2D
// ---@param name string
// ---@param rectangle IntRect
// ---@param hotSpot? Vector2
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/SpriteSheet2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'SpriteSheet2D',
      documentation: '',
      invocation: 'global',
      declaration: 'SpriteSheet2D : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/SpriteSheet2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'SpriteSheet2D',
      name: 'texture',
      documentation: '',
      invocation: 'instance',
      declaration: 'texture Texture2D',
      annotations: [],
    },
    {
      source: '.emmylua/SpriteSheet2D.d.lua',
      line: 7,
      kind: 'value',
      owner: '',
      name: 'SpriteSheet2D',
      documentation: '',
      invocation: 'global',
      declaration: 'SpriteSheet2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/SpriteSheet2D.d.lua',
      line: 11,
      kind: 'function',
      owner: 'SpriteSheet2D',
      name: 'SetTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpriteSheet2D:SetTexture(texture) end',
      annotations: ['@param texture Texture2D', '@return nil'],
    },
    {
      source: '.emmylua/SpriteSheet2D.d.lua',
      line: 14,
      kind: 'function',
      owner: 'SpriteSheet2D',
      name: 'GetTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpriteSheet2D:GetTexture() end',
      annotations: ['@return Texture2D'],
    },
    {
      source: '.emmylua/SpriteSheet2D.d.lua',
      line: 18,
      kind: 'function',
      owner: 'SpriteSheet2D',
      name: 'GetSprite',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpriteSheet2D:GetSprite(name) end',
      annotations: ['@param name string', '@return Sprite2D'],
    },
    {
      source: '.emmylua/SpriteSheet2D.d.lua',
      line: 24,
      kind: 'function',
      owner: 'SpriteSheet2D',
      name: 'DefineSprite',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpriteSheet2D:DefineSprite(name, rectangle, hotSpot) end',
      annotations: [
        '@param name string',
        '@param rectangle IntRect',
        '@param hotSpot? Vector2',
        '@return nil',
      ],
    },
  ]
}
