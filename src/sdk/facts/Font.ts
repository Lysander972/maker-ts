import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/Font
// --- FontType enum values
// ---@alias FontType integer
// ---@type FontType
// ---@type FontType
// ---@type FontType
// ---@type FontType
// ---@class Font : Resource
// ---@field absoluteGlyphOffset IntVector2
// ---@field scaledGlyphOffset Vector2
// ---@field fontType FontType
// ---@param offset IntVector2
// ---@return nil
// ---@param offset Vector2
// ---@return nil
// ---@return IntVector2
// ---@return Vector2
// ---@param pointSize number
// ---@return IntVector2
// ---@return FontType
// ---@return boolean
// ---@class FontManager : Object
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Font.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'FontType',
      documentation: 'FontType enum values',
      invocation: 'global',
      declaration: 'FontType integer',
      annotations: [],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'FONT_NONE',
      documentation: '',
      invocation: 'global',
      declaration: 'FONT_NONE = 0',
      annotations: ['@type FontType'],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'FONT_FREETYPE',
      documentation: '',
      invocation: 'global',
      declaration: 'FONT_FREETYPE = FONT_FREETYPE',
      annotations: ['@type FontType'],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'FONT_BITMAP',
      documentation: '',
      invocation: 'global',
      declaration: 'FONT_BITMAP = FONT_BITMAP',
      annotations: ['@type FontType'],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'MAX_FONT_TYPES',
      documentation: '',
      invocation: 'global',
      declaration: 'MAX_FONT_TYPES = MAX_FONT_TYPES',
      annotations: ['@type FontType'],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 17,
      kind: 'class',
      owner: '',
      name: 'Font',
      documentation: '',
      invocation: 'global',
      declaration: 'Font : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Font',
      name: 'absoluteGlyphOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'absoluteGlyphOffset IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Font',
      name: 'scaledGlyphOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'scaledGlyphOffset Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Font',
      name: 'fontType',
      documentation: '',
      invocation: 'instance',
      declaration: 'fontType FontType',
      annotations: [],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'Font',
      documentation: '',
      invocation: 'global',
      declaration: 'Font = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 25,
      kind: 'function',
      owner: 'Font',
      name: 'SetAbsoluteGlyphOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Font:SetAbsoluteGlyphOffset(offset) end',
      annotations: ['@param offset IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 29,
      kind: 'function',
      owner: 'Font',
      name: 'SetScaledGlyphOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Font:SetScaledGlyphOffset(offset) end',
      annotations: ['@param offset Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 32,
      kind: 'function',
      owner: 'Font',
      name: 'GetAbsoluteGlyphOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Font:GetAbsoluteGlyphOffset() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 35,
      kind: 'function',
      owner: 'Font',
      name: 'GetScaledGlyphOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Font:GetScaledGlyphOffset() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 39,
      kind: 'function',
      owner: 'Font',
      name: 'GetTotalGlyphOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Font:GetTotalGlyphOffset(pointSize) end',
      annotations: ['@param pointSize number', '@return IntVector2'],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 42,
      kind: 'function',
      owner: 'Font',
      name: 'GetFontType',
      documentation: '',
      invocation: 'instance',
      declaration: 'Font:GetFontType() end',
      annotations: ['@return FontType'],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 45,
      kind: 'function',
      owner: 'Font',
      name: 'IsSDFFont',
      documentation: '',
      invocation: 'instance',
      declaration: 'Font:IsSDFFont() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 48,
      kind: 'class',
      owner: '',
      name: 'FontManager',
      documentation: '',
      invocation: 'global',
      declaration: 'FontManager : Object',
      annotations: [],
    },
    {
      source: '.emmylua/Font.d.lua',
      line: 49,
      kind: 'value',
      owner: '',
      name: 'FontManager',
      documentation: '',
      invocation: 'global',
      declaration: 'FontManager = {}',
      annotations: [],
    },
  ]
}
