import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/Sprite
// ---@class Sprite : UIElement
// ---@overload fun(): Sprite
// ---@field position Vector2
// ---@field hotSpot IntVector2
// ---@field scale Vector2
// ---@field rotation number
// ---@field texture Texture
// ---@field imageRect IntRect
// ---@field blendMode BlendMode
// ---@field transform Matrix3x4
// ---@return Sprite
// ---@param position Vector2
// ---@return nil
// ---@param x number
// ---@param y number
// ---@return nil
// ---@param hotSpot IntVector2
// ---@return nil
// ---@param x integer
// ---@param y integer
// ---@return nil
// ---@param scale Vector2
// ---@return nil
// ---@param x number
// ---@param y number
// ---@return nil
// ---@param scale number
// ---@return nil
// ---@param angle number
// ---@return nil
// ---@param texture Texture
// ---@return nil
// ---@param rect IntRect
// ---@return nil
// ---@return nil
// ---@param mode BlendMode
// ---@return nil
// ---@return Vector2
// ---@return IntVector2
// ---@return Vector2
// ---@return number
// ---@return Texture
// ---@return IntRect
// ---@return BlendMode
// ---@return Matrix3x4
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Sprite.d.lua',
      line: 6,
      kind: 'class',
      owner: '',
      name: 'Sprite',
      documentation: '',
      invocation: 'global',
      declaration: 'Sprite : UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Sprite',
      name: 'position',
      documentation: '',
      invocation: 'instance',
      declaration: 'position Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Sprite',
      name: 'hotSpot',
      documentation: '',
      invocation: 'instance',
      declaration: 'hotSpot IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Sprite',
      name: 'scale',
      documentation: '',
      invocation: 'instance',
      declaration: 'scale Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Sprite',
      name: 'rotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotation number',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Sprite',
      name: 'texture',
      documentation: '',
      invocation: 'instance',
      declaration: 'texture Texture',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Sprite',
      name: 'imageRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'imageRect IntRect',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Sprite',
      name: 'blendMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'blendMode BlendMode',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Sprite',
      name: 'transform',
      documentation: '',
      invocation: 'instance',
      declaration: 'transform Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'Sprite',
      documentation: '',
      invocation: 'global',
      declaration: 'Sprite = {}',
      annotations: ['@overload fun(): Sprite'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 19,
      kind: 'function',
      owner: 'Sprite',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Sprite.new() end',
      annotations: ['@return Sprite'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 23,
      kind: 'function',
      owner: 'Sprite',
      name: 'SetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:SetPosition(position) end',
      annotations: ['@param position Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Sprite',
      name: 'SetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:SetPosition(x, y) end',
      annotations: ['@param x number', '@param y number', '@return nil'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 32,
      kind: 'function',
      owner: 'Sprite',
      name: 'SetHotSpot',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:SetHotSpot(hotSpot) end',
      annotations: ['@param hotSpot IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 37,
      kind: 'function',
      owner: 'Sprite',
      name: 'SetHotSpot',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:SetHotSpot(x, y) end',
      annotations: ['@param x integer', '@param y integer', '@return nil'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 41,
      kind: 'function',
      owner: 'Sprite',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:SetScale(scale) end',
      annotations: ['@param scale Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 46,
      kind: 'function',
      owner: 'Sprite',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:SetScale(x, y) end',
      annotations: ['@param x number', '@param y number', '@return nil'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 50,
      kind: 'function',
      owner: 'Sprite',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:SetScale(scale) end',
      annotations: ['@param scale number', '@return nil'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 54,
      kind: 'function',
      owner: 'Sprite',
      name: 'SetRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:SetRotation(angle) end',
      annotations: ['@param angle number', '@return nil'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 58,
      kind: 'function',
      owner: 'Sprite',
      name: 'SetTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:SetTexture(texture) end',
      annotations: ['@param texture Texture', '@return nil'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 62,
      kind: 'function',
      owner: 'Sprite',
      name: 'SetImageRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:SetImageRect(rect) end',
      annotations: ['@param rect IntRect', '@return nil'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 65,
      kind: 'function',
      owner: 'Sprite',
      name: 'SetFullImageRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:SetFullImageRect() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 69,
      kind: 'function',
      owner: 'Sprite',
      name: 'SetBlendMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:SetBlendMode(mode) end',
      annotations: ['@param mode BlendMode', '@return nil'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 72,
      kind: 'function',
      owner: 'Sprite',
      name: 'GetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:GetPosition() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 75,
      kind: 'function',
      owner: 'Sprite',
      name: 'GetHotSpot',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:GetHotSpot() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 78,
      kind: 'function',
      owner: 'Sprite',
      name: 'GetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:GetScale() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 81,
      kind: 'function',
      owner: 'Sprite',
      name: 'GetRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:GetRotation() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 84,
      kind: 'function',
      owner: 'Sprite',
      name: 'GetTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:GetTexture() end',
      annotations: ['@return Texture'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 87,
      kind: 'function',
      owner: 'Sprite',
      name: 'GetImageRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:GetImageRect() end',
      annotations: ['@return IntRect'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 90,
      kind: 'function',
      owner: 'Sprite',
      name: 'GetBlendMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:GetBlendMode() end',
      annotations: ['@return BlendMode'],
    },
    {
      source: '.emmylua/Sprite.d.lua',
      line: 93,
      kind: 'function',
      owner: 'Sprite',
      name: 'GetTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sprite:GetTransform() end',
      annotations: ['@return Matrix3x4'],
    },
  ]
}
