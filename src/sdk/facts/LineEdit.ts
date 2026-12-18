import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/LineEdit
// ---@class LineEdit : BorderImage
// ---@overload fun(): LineEdit
// ---@field text string
// ---@field cursorPosition integer
// ---@field cursorBlinkRate number
// ---@field maxLength integer
// ---@field echoCharacter integer
// ---@field cursorMovable boolean
// ---@field textSelectable boolean
// ---@field textCopyable boolean
// ---@field textElement Text
// ---@field cursor BorderImage
// ---@return LineEdit
// ---@param text string
// ---@return nil
// ---@param position integer
// ---@return nil
// ---@param rate number
// ---@return nil
// ---@param length integer
// ---@return nil
// ---@param c integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@return string
// ---@return integer
// ---@return number
// ---@return integer
// ---@return integer
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return Text
// ---@return BorderImage
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'LineEdit',
      documentation: '',
      invocation: 'global',
      declaration: 'LineEdit : BorderImage',
      annotations: [],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 7,
      kind: 'field',
      owner: 'LineEdit',
      name: 'text',
      documentation: '',
      invocation: 'instance',
      declaration: 'text string',
      annotations: [],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 8,
      kind: 'field',
      owner: 'LineEdit',
      name: 'cursorPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'cursorPosition integer',
      annotations: [],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 9,
      kind: 'field',
      owner: 'LineEdit',
      name: 'cursorBlinkRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'cursorBlinkRate number',
      annotations: [],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 10,
      kind: 'field',
      owner: 'LineEdit',
      name: 'maxLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxLength integer',
      annotations: [],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 11,
      kind: 'field',
      owner: 'LineEdit',
      name: 'echoCharacter',
      documentation: '',
      invocation: 'instance',
      declaration: 'echoCharacter integer',
      annotations: [],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 12,
      kind: 'field',
      owner: 'LineEdit',
      name: 'cursorMovable',
      documentation: '',
      invocation: 'instance',
      declaration: 'cursorMovable boolean',
      annotations: [],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 13,
      kind: 'field',
      owner: 'LineEdit',
      name: 'textSelectable',
      documentation: '',
      invocation: 'instance',
      declaration: 'textSelectable boolean',
      annotations: [],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 14,
      kind: 'field',
      owner: 'LineEdit',
      name: 'textCopyable',
      documentation: '',
      invocation: 'instance',
      declaration: 'textCopyable boolean',
      annotations: [],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 15,
      kind: 'field',
      owner: 'LineEdit',
      name: 'textElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'textElement Text',
      annotations: [],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 16,
      kind: 'field',
      owner: 'LineEdit',
      name: 'cursor',
      documentation: '',
      invocation: 'instance',
      declaration: 'cursor BorderImage',
      annotations: [],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'LineEdit',
      documentation: '',
      invocation: 'global',
      declaration: 'LineEdit = {}',
      annotations: ['@overload fun(): LineEdit'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 20,
      kind: 'function',
      owner: 'LineEdit',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'LineEdit.new() end',
      annotations: ['@return LineEdit'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 24,
      kind: 'function',
      owner: 'LineEdit',
      name: 'SetText',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:SetText(text) end',
      annotations: ['@param text string', '@return nil'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 28,
      kind: 'function',
      owner: 'LineEdit',
      name: 'SetCursorPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:SetCursorPosition(position) end',
      annotations: ['@param position integer', '@return nil'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 32,
      kind: 'function',
      owner: 'LineEdit',
      name: 'SetCursorBlinkRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:SetCursorBlinkRate(rate) end',
      annotations: ['@param rate number', '@return nil'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 36,
      kind: 'function',
      owner: 'LineEdit',
      name: 'SetMaxLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:SetMaxLength(length) end',
      annotations: ['@param length integer', '@return nil'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 40,
      kind: 'function',
      owner: 'LineEdit',
      name: 'SetEchoCharacter',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:SetEchoCharacter(c) end',
      annotations: ['@param c integer', '@return nil'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 44,
      kind: 'function',
      owner: 'LineEdit',
      name: 'SetCursorMovable',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:SetCursorMovable(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 48,
      kind: 'function',
      owner: 'LineEdit',
      name: 'SetTextSelectable',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:SetTextSelectable(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 52,
      kind: 'function',
      owner: 'LineEdit',
      name: 'SetTextCopyable',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:SetTextCopyable(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 55,
      kind: 'function',
      owner: 'LineEdit',
      name: 'GetText',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:GetText() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 58,
      kind: 'function',
      owner: 'LineEdit',
      name: 'GetCursorPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:GetCursorPosition() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 61,
      kind: 'function',
      owner: 'LineEdit',
      name: 'GetCursorBlinkRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:GetCursorBlinkRate() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 64,
      kind: 'function',
      owner: 'LineEdit',
      name: 'GetMaxLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:GetMaxLength() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 67,
      kind: 'function',
      owner: 'LineEdit',
      name: 'GetEchoCharacter',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:GetEchoCharacter() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 70,
      kind: 'function',
      owner: 'LineEdit',
      name: 'IsCursorMovable',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:IsCursorMovable() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 73,
      kind: 'function',
      owner: 'LineEdit',
      name: 'IsTextSelectable',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:IsTextSelectable() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 76,
      kind: 'function',
      owner: 'LineEdit',
      name: 'IsTextCopyable',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:IsTextCopyable() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 79,
      kind: 'function',
      owner: 'LineEdit',
      name: 'GetTextElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:GetTextElement() end',
      annotations: ['@return Text'],
    },
    {
      source: '.emmylua/LineEdit.d.lua',
      line: 82,
      kind: 'function',
      owner: 'LineEdit',
      name: 'GetCursor',
      documentation: '',
      invocation: 'instance',
      declaration: 'LineEdit:GetCursor() end',
      annotations: ['@return BorderImage'],
    },
  ]
}
