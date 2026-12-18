import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/Text
// --- TextEffect enum values
// ---@alias TextEffect integer
// ---@type TextEffect
// ---@type TextEffect
// ---@type TextEffect
// ---@class Text : UISelectable
// ---@overload fun(): Text
// ---@field font Font
// ---@field fontSize number
// ---@field text string
// ---@field textAlignment HorizontalAlignment
// ---@field rowSpacing number
// ---@field wordwrap boolean
// ---@field autoLocalizable boolean
// ---@field selectionStart integer
// ---@field selectionLength integer
// ---@field textEffect TextEffect
// ---@field effectShadowOffset IntVector2
// ---@field effectStrokeThickness integer
// ---@field effectRoundStroke boolean
// ---@field effectColor Color
// ---@field rowHeight number
// ---@field numRows integer
// ---@field numChars integer
// ---@return Text
// ---@param fontName string
// ---@param size? number
// ---@return boolean
// ---@param font Font
// ---@param size? number
// ---@return boolean
// ---@param size number
// ---@return boolean
// ---@param text string
// ---@return nil
// ---@param align HorizontalAlignment
// ---@return nil
// ---@param spacing number
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param start integer
// ---@param length? integer
// ---@return nil
// ---@return nil
// ---@param textEffect TextEffect
// ---@return nil
// ---@param offset IntVector2
// ---@return nil
// ---@param thickness integer
// ---@return nil
// ---@param roundStroke boolean
// ---@return nil
// ---@param effectColor Color
// ---@return nil
// ---@return boolean
// ---@param enable boolean
// ---@return nil
// ---@return Font
// ---@return number
// ---@return string
// ---@return HorizontalAlignment
// ---@return number
// ---@return boolean
// ---@return integer
// ---@return integer
// ---@return TextEffect
// ---@return IntVector2
// ---@return integer
// ---@return boolean
// ---@return Color
// ---@return number
// ---@return integer
// ---@return integer
// ---@param index integer
// ---@return number
// ---@param index integer
// ---@return Vector2
// ---@param index integer
// ---@return Vector2
// ---@param bias number
// ---@return nil
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Text.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'TextEffect',
      documentation: 'TextEffect enum values',
      invocation: 'global',
      declaration: 'TextEffect integer',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'TE_NONE',
      documentation: '',
      invocation: 'global',
      declaration: 'TE_NONE = 0',
      annotations: ['@type TextEffect'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'TE_SHADOW',
      documentation: '',
      invocation: 'global',
      declaration: 'TE_SHADOW = TE_SHADOW',
      annotations: ['@type TextEffect'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'TE_STROKE',
      documentation: '',
      invocation: 'global',
      declaration: 'TE_STROKE = TE_STROKE',
      annotations: ['@type TextEffect'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 15,
      kind: 'class',
      owner: '',
      name: 'Text',
      documentation: '',
      invocation: 'global',
      declaration: 'Text : UISelectable',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Text',
      name: 'font',
      documentation: '',
      invocation: 'instance',
      declaration: 'font Font',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Text',
      name: 'fontSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'fontSize number',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Text',
      name: 'text',
      documentation: '',
      invocation: 'instance',
      declaration: 'text string',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Text',
      name: 'textAlignment',
      documentation: '',
      invocation: 'instance',
      declaration: 'textAlignment HorizontalAlignment',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 21,
      kind: 'field',
      owner: 'Text',
      name: 'rowSpacing',
      documentation: '',
      invocation: 'instance',
      declaration: 'rowSpacing number',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 22,
      kind: 'field',
      owner: 'Text',
      name: 'wordwrap',
      documentation: '',
      invocation: 'instance',
      declaration: 'wordwrap boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 23,
      kind: 'field',
      owner: 'Text',
      name: 'autoLocalizable',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoLocalizable boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 24,
      kind: 'field',
      owner: 'Text',
      name: 'selectionStart',
      documentation: '',
      invocation: 'instance',
      declaration: 'selectionStart integer',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 25,
      kind: 'field',
      owner: 'Text',
      name: 'selectionLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'selectionLength integer',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 26,
      kind: 'field',
      owner: 'Text',
      name: 'textEffect',
      documentation: '',
      invocation: 'instance',
      declaration: 'textEffect TextEffect',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 27,
      kind: 'field',
      owner: 'Text',
      name: 'effectShadowOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'effectShadowOffset IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 28,
      kind: 'field',
      owner: 'Text',
      name: 'effectStrokeThickness',
      documentation: '',
      invocation: 'instance',
      declaration: 'effectStrokeThickness integer',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 29,
      kind: 'field',
      owner: 'Text',
      name: 'effectRoundStroke',
      documentation: '',
      invocation: 'instance',
      declaration: 'effectRoundStroke boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 30,
      kind: 'field',
      owner: 'Text',
      name: 'effectColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'effectColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 31,
      kind: 'field',
      owner: 'Text',
      name: 'rowHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'rowHeight number',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 32,
      kind: 'field',
      owner: 'Text',
      name: 'numRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'numRows integer',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 33,
      kind: 'field',
      owner: 'Text',
      name: 'numChars',
      documentation: '',
      invocation: 'instance',
      declaration: 'numChars integer',
      annotations: [],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 34,
      kind: 'value',
      owner: '',
      name: 'Text',
      documentation: '',
      invocation: 'global',
      declaration: 'Text = {}',
      annotations: ['@overload fun(): Text'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 37,
      kind: 'function',
      owner: 'Text',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Text.new() end',
      annotations: ['@return Text'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 42,
      kind: 'function',
      owner: 'Text',
      name: 'SetFont',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:SetFont(fontName, size) end',
      annotations: ['@param fontName string', '@param size? number', '@return boolean'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 47,
      kind: 'function',
      owner: 'Text',
      name: 'SetFont',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:SetFont(font, size) end',
      annotations: ['@param font Font', '@param size? number', '@return boolean'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 51,
      kind: 'function',
      owner: 'Text',
      name: 'SetFontSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:SetFontSize(size) end',
      annotations: ['@param size number', '@return boolean'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 55,
      kind: 'function',
      owner: 'Text',
      name: 'SetText',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:SetText(text) end',
      annotations: ['@param text string', '@return nil'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 59,
      kind: 'function',
      owner: 'Text',
      name: 'SetTextAlignment',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:SetTextAlignment(align) end',
      annotations: ['@param align HorizontalAlignment', '@return nil'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 63,
      kind: 'function',
      owner: 'Text',
      name: 'SetRowSpacing',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:SetRowSpacing(spacing) end',
      annotations: ['@param spacing number', '@return nil'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 67,
      kind: 'function',
      owner: 'Text',
      name: 'SetWordwrap',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:SetWordwrap(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 72,
      kind: 'function',
      owner: 'Text',
      name: 'SetSelection',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:SetSelection(start, length) end',
      annotations: ['@param start integer', '@param length? integer', '@return nil'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 75,
      kind: 'function',
      owner: 'Text',
      name: 'ClearSelection',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:ClearSelection() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 79,
      kind: 'function',
      owner: 'Text',
      name: 'SetTextEffect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:SetTextEffect(textEffect) end',
      annotations: ['@param textEffect TextEffect', '@return nil'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 83,
      kind: 'function',
      owner: 'Text',
      name: 'SetEffectShadowOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:SetEffectShadowOffset(offset) end',
      annotations: ['@param offset IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 87,
      kind: 'function',
      owner: 'Text',
      name: 'SetEffectStrokeThickness',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:SetEffectStrokeThickness(thickness) end',
      annotations: ['@param thickness integer', '@return nil'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 91,
      kind: 'function',
      owner: 'Text',
      name: 'SetEffectRoundStroke',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:SetEffectRoundStroke(roundStroke) end',
      annotations: ['@param roundStroke boolean', '@return nil'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 95,
      kind: 'function',
      owner: 'Text',
      name: 'SetEffectColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:SetEffectColor(effectColor) end',
      annotations: ['@param effectColor Color', '@return nil'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 98,
      kind: 'function',
      owner: 'Text',
      name: 'GetAutoLocalizable',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetAutoLocalizable() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 102,
      kind: 'function',
      owner: 'Text',
      name: 'SetAutoLocalizable',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:SetAutoLocalizable(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 105,
      kind: 'function',
      owner: 'Text',
      name: 'GetFont',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetFont() end',
      annotations: ['@return Font'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 108,
      kind: 'function',
      owner: 'Text',
      name: 'GetFontSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetFontSize() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 111,
      kind: 'function',
      owner: 'Text',
      name: 'GetText',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetText() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 114,
      kind: 'function',
      owner: 'Text',
      name: 'GetTextAlignment',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetTextAlignment() end',
      annotations: ['@return HorizontalAlignment'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 117,
      kind: 'function',
      owner: 'Text',
      name: 'GetRowSpacing',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetRowSpacing() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 120,
      kind: 'function',
      owner: 'Text',
      name: 'GetWordwrap',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetWordwrap() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 123,
      kind: 'function',
      owner: 'Text',
      name: 'GetSelectionStart',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetSelectionStart() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 126,
      kind: 'function',
      owner: 'Text',
      name: 'GetSelectionLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetSelectionLength() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 129,
      kind: 'function',
      owner: 'Text',
      name: 'GetTextEffect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetTextEffect() end',
      annotations: ['@return TextEffect'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 132,
      kind: 'function',
      owner: 'Text',
      name: 'GetEffectShadowOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetEffectShadowOffset() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 135,
      kind: 'function',
      owner: 'Text',
      name: 'GetEffectStrokeThickness',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetEffectStrokeThickness() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 138,
      kind: 'function',
      owner: 'Text',
      name: 'GetEffectRoundStroke',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetEffectRoundStroke() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 141,
      kind: 'function',
      owner: 'Text',
      name: 'GetEffectColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetEffectColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 144,
      kind: 'function',
      owner: 'Text',
      name: 'GetRowHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetRowHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 147,
      kind: 'function',
      owner: 'Text',
      name: 'GetNumRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetNumRows() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 150,
      kind: 'function',
      owner: 'Text',
      name: 'GetNumChars',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetNumChars() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 154,
      kind: 'function',
      owner: 'Text',
      name: 'GetRowWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetRowWidth(index) end',
      annotations: ['@param index integer', '@return number'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 158,
      kind: 'function',
      owner: 'Text',
      name: 'GetCharPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetCharPosition(index) end',
      annotations: ['@param index integer', '@return Vector2'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 162,
      kind: 'function',
      owner: 'Text',
      name: 'GetCharSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetCharSize(index) end',
      annotations: ['@param index integer', '@return Vector2'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 166,
      kind: 'function',
      owner: 'Text',
      name: 'SetEffectDepthBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:SetEffectDepthBias(bias) end',
      annotations: ['@param bias number', '@return nil'],
    },
    {
      source: '.emmylua/Text.d.lua',
      line: 169,
      kind: 'function',
      owner: 'Text',
      name: 'GetEffectDepthBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'Text:GetEffectDepthBias() end',
      annotations: ['@return number'],
    },
  ]
}
