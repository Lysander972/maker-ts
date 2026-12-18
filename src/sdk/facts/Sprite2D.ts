import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/Sprite2D
// ---@class Sprite2D : Resource
// ---@field texture Texture2D
// ---@field rectangle IntRect
// ---@field hotSpot Vector2
// ---@field offset IntVector2
// ---@field textureEdgeOffset number
// ---@field spriteSheet SpriteSheet2D
// ---@param texture Texture2D
// ---@return nil
// ---@param rectangle IntRect
// ---@return nil
// ---@param hotSpot Vector2
// ---@return nil
// ---@param offset IntVector2
// ---@return nil
// ---@param offset number
// ---@return nil
// ---@param spriteSheet SpriteSheet2D
// ---@return nil
// ---@return Texture2D
// ---@return IntRect
// ---@return Vector2
// ---@return IntVector2
// ---@return number
// ---@return SpriteSheet2D
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Sprite2D',
      documentation: '',
      invocation: 'global',
      declaration: 'Sprite2D : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Sprite2D',
      name: 'texture',
      documentation: '',
      invocation: 'instance',
      declaration: 'texture Texture2D',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Sprite2D',
      name: 'rectangle',
      documentation: '',
      invocation: 'instance',
      declaration: 'rectangle IntRect',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Sprite2D',
      name: 'hotSpot',
      documentation: '',
      invocation: 'instance',
      declaration: 'hotSpot Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Sprite2D',
      name: 'offset',
      documentation: '',
      invocation: 'instance',
      declaration: 'offset IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Sprite2D',
      name: 'textureEdgeOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'textureEdgeOffset number',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Sprite2D',
      name: 'spriteSheet',
      documentation: '',
      invocation: 'instance',
      declaration: 'spriteSheet SpriteSheet2D',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 12,
      kind: 'value',
      owner: '',
      name: 'Sprite2D',
      documentation: '',
      invocation: 'global',
      declaration: 'Sprite2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 16,
      kind: 'function',
      owner: 'Sprite2D',
      name: 'SetTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite2D:SetTexture(texture) end',
      annotations: ['@param texture Texture2D', '@return nil'],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 20,
      kind: 'function',
      owner: 'Sprite2D',
      name: 'SetRectangle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite2D:SetRectangle(rectangle) end',
      annotations: ['@param rectangle IntRect', '@return nil'],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 24,
      kind: 'function',
      owner: 'Sprite2D',
      name: 'SetHotSpot',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite2D:SetHotSpot(hotSpot) end',
      annotations: ['@param hotSpot Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Sprite2D',
      name: 'SetOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite2D:SetOffset(offset) end',
      annotations: ['@param offset IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 32,
      kind: 'function',
      owner: 'Sprite2D',
      name: 'SetTextureEdgeOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite2D:SetTextureEdgeOffset(offset) end',
      annotations: ['@param offset number', '@return nil'],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 36,
      kind: 'function',
      owner: 'Sprite2D',
      name: 'SetSpriteSheet',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite2D:SetSpriteSheet(spriteSheet) end',
      annotations: ['@param spriteSheet SpriteSheet2D', '@return nil'],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 39,
      kind: 'function',
      owner: 'Sprite2D',
      name: 'GetTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite2D:GetTexture() end',
      annotations: ['@return Texture2D'],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 42,
      kind: 'function',
      owner: 'Sprite2D',
      name: 'GetRectangle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite2D:GetRectangle() end',
      annotations: ['@return IntRect'],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 45,
      kind: 'function',
      owner: 'Sprite2D',
      name: 'GetHotSpot',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite2D:GetHotSpot() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 48,
      kind: 'function',
      owner: 'Sprite2D',
      name: 'GetOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite2D:GetOffset() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 51,
      kind: 'function',
      owner: 'Sprite2D',
      name: 'GetTextureEdgeOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite2D:GetTextureEdgeOffset() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Sprite2D.d.lua',
      line: 54,
      kind: 'function',
      owner: 'Sprite2D',
      name: 'GetSpriteSheet',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite2D:GetSpriteSheet() end',
      annotations: ['@return SpriteSheet2D'],
    },
  ]
}
