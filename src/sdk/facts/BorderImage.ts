import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/BorderImage
// ---@class BorderImage : UIElement
// ---@overload fun(): BorderImage
// ---@field texture Texture
// ---@field imageRect IntRect
// ---@field border IntRect
// ---@field imageBorder IntRect
// ---@field hoverOffset IntVector2
// ---@field blendMode BlendMode
// ---@field tiled boolean
// ---@return BorderImage
// ---@param texture Texture
// ---@return nil
// ---@param rect IntRect
// ---@return nil
// ---@return nil
// ---@param rect IntRect
// ---@return nil
// ---@param rect IntRect
// ---@return nil
// ---@param offset IntVector2
// ---@return nil
// ---@param x integer
// ---@param y integer
// ---@return nil
// ---@param mode BlendMode
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@return Texture
// ---@return IntRect
// ---@return IntRect
// ---@return IntRect
// ---@return IntVector2
// ---@return BlendMode
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 6,
      kind: 'class',
      owner: '',
      name: 'BorderImage',
      documentation: '',
      invocation: 'global',
      declaration: 'BorderImage : UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 8,
      kind: 'field',
      owner: 'BorderImage',
      name: 'texture',
      documentation: '',
      invocation: 'instance',
      declaration: 'texture Texture',
      annotations: [],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 9,
      kind: 'field',
      owner: 'BorderImage',
      name: 'imageRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'imageRect IntRect',
      annotations: [],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 10,
      kind: 'field',
      owner: 'BorderImage',
      name: 'border',
      documentation: '',
      invocation: 'instance',
      declaration: 'border IntRect',
      annotations: [],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 11,
      kind: 'field',
      owner: 'BorderImage',
      name: 'imageBorder',
      documentation: '',
      invocation: 'instance',
      declaration: 'imageBorder IntRect',
      annotations: [],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 12,
      kind: 'field',
      owner: 'BorderImage',
      name: 'hoverOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'hoverOffset IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 13,
      kind: 'field',
      owner: 'BorderImage',
      name: 'blendMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'blendMode BlendMode',
      annotations: [],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 14,
      kind: 'field',
      owner: 'BorderImage',
      name: 'tiled',
      documentation: '',
      invocation: 'instance',
      declaration: 'tiled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'BorderImage',
      documentation: '',
      invocation: 'global',
      declaration: 'BorderImage = {}',
      annotations: ['@overload fun(): BorderImage'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 18,
      kind: 'function',
      owner: 'BorderImage',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'BorderImage.new() end',
      annotations: ['@return BorderImage'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 22,
      kind: 'function',
      owner: 'BorderImage',
      name: 'SetTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:SetTexture(texture) end',
      annotations: ['@param texture Texture', '@return nil'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 26,
      kind: 'function',
      owner: 'BorderImage',
      name: 'SetImageRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:SetImageRect(rect) end',
      annotations: ['@param rect IntRect', '@return nil'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 29,
      kind: 'function',
      owner: 'BorderImage',
      name: 'SetFullImageRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:SetFullImageRect() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 33,
      kind: 'function',
      owner: 'BorderImage',
      name: 'SetBorder',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:SetBorder(rect) end',
      annotations: ['@param rect IntRect', '@return nil'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 37,
      kind: 'function',
      owner: 'BorderImage',
      name: 'SetImageBorder',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:SetImageBorder(rect) end',
      annotations: ['@param rect IntRect', '@return nil'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 41,
      kind: 'function',
      owner: 'BorderImage',
      name: 'SetHoverOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:SetHoverOffset(offset) end',
      annotations: ['@param offset IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 46,
      kind: 'function',
      owner: 'BorderImage',
      name: 'SetHoverOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:SetHoverOffset(x, y) end',
      annotations: ['@param x integer', '@param y integer', '@return nil'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 50,
      kind: 'function',
      owner: 'BorderImage',
      name: 'SetBlendMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:SetBlendMode(mode) end',
      annotations: ['@param mode BlendMode', '@return nil'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 54,
      kind: 'function',
      owner: 'BorderImage',
      name: 'SetTiled',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:SetTiled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 57,
      kind: 'function',
      owner: 'BorderImage',
      name: 'GetTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:GetTexture() end',
      annotations: ['@return Texture'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 60,
      kind: 'function',
      owner: 'BorderImage',
      name: 'GetImageRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:GetImageRect() end',
      annotations: ['@return IntRect'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 63,
      kind: 'function',
      owner: 'BorderImage',
      name: 'GetBorder',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:GetBorder() end',
      annotations: ['@return IntRect'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 66,
      kind: 'function',
      owner: 'BorderImage',
      name: 'GetImageBorder',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:GetImageBorder() end',
      annotations: ['@return IntRect'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 69,
      kind: 'function',
      owner: 'BorderImage',
      name: 'GetHoverOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:GetHoverOffset() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 72,
      kind: 'function',
      owner: 'BorderImage',
      name: 'GetBlendMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:GetBlendMode() end',
      annotations: ['@return BlendMode'],
    },
    {
      source: '.emmylua/BorderImage.d.lua',
      line: 75,
      kind: 'function',
      owner: 'BorderImage',
      name: 'IsTiled',
      documentation: '',
      invocation: 'instance',
      declaration: 'BorderImage:IsTiled() end',
      annotations: ['@return boolean'],
    },
  ]
}
