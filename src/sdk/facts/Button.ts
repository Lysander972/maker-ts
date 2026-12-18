import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/Button
// ---@class Button : BorderImage
// ---@overload fun(): Button
// ---@field pressedOffset IntVector2
// ---@field disabledOffset IntVector2
// ---@field pressedChildOffset IntVector2
// ---@field repeatDelay number
// ---@field repeatRate number
// ---@field pressed boolean
// ---@field text string
// ---@field showText boolean
// ---@field textElement Text
// ---@return Button
// ---@param offset IntVector2
// ---@return nil
// ---@param x integer
// ---@param y integer
// ---@return nil
// ---@param offset IntVector2
// ---@return nil
// ---@param x integer
// ---@param y integer
// ---@return nil
// ---@param offset IntVector2
// ---@return nil
// ---@param x integer
// ---@param y integer
// ---@return nil
// ---@param delay number
// ---@param rate number
// ---@return nil
// ---@param delay number
// ---@return nil
// ---@param rate number
// ---@return nil
// ---@param text string
// ---@return nil
// ---@return string
// ---@return Text
// ---@param enable boolean
// ---@return nil
// ---@return boolean
// ---@return IntVector2
// ---@return IntVector2
// ---@return IntVector2
// ---@return number
// ---@return number
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Button.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Button',
      documentation: '',
      invocation: 'global',
      declaration: 'Button : BorderImage',
      annotations: [],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Button',
      name: 'pressedOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'pressedOffset IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Button',
      name: 'disabledOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'disabledOffset IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Button',
      name: 'pressedChildOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'pressedChildOffset IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Button',
      name: 'repeatDelay',
      documentation: '',
      invocation: 'instance',
      declaration: 'repeatDelay number',
      annotations: [],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Button',
      name: 'repeatRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'repeatRate number',
      annotations: [],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Button',
      name: 'pressed',
      documentation: '',
      invocation: 'instance',
      declaration: 'pressed boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Button',
      name: 'text',
      documentation: '',
      invocation: 'instance',
      declaration: 'text string',
      annotations: [],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Button',
      name: 'showText',
      documentation: '',
      invocation: 'instance',
      declaration: 'showText boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Button',
      name: 'textElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'textElement Text',
      annotations: [],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'Button',
      documentation: '',
      invocation: 'global',
      declaration: 'Button = {}',
      annotations: ['@overload fun(): Button'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 19,
      kind: 'function',
      owner: 'Button',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Button.new() end',
      annotations: ['@return Button'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 23,
      kind: 'function',
      owner: 'Button',
      name: 'SetPressedOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:SetPressedOffset(offset) end',
      annotations: ['@param offset IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Button',
      name: 'SetPressedOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:SetPressedOffset(x, y) end',
      annotations: ['@param x integer', '@param y integer', '@return nil'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 32,
      kind: 'function',
      owner: 'Button',
      name: 'SetDisabledOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:SetDisabledOffset(offset) end',
      annotations: ['@param offset IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 37,
      kind: 'function',
      owner: 'Button',
      name: 'SetDisabledOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:SetDisabledOffset(x, y) end',
      annotations: ['@param x integer', '@param y integer', '@return nil'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 41,
      kind: 'function',
      owner: 'Button',
      name: 'SetPressedChildOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:SetPressedChildOffset(offset) end',
      annotations: ['@param offset IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 46,
      kind: 'function',
      owner: 'Button',
      name: 'SetPressedChildOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:SetPressedChildOffset(x, y) end',
      annotations: ['@param x integer', '@param y integer', '@return nil'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 51,
      kind: 'function',
      owner: 'Button',
      name: 'SetRepeat',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:SetRepeat(delay, rate) end',
      annotations: ['@param delay number', '@param rate number', '@return nil'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 55,
      kind: 'function',
      owner: 'Button',
      name: 'SetRepeatDelay',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:SetRepeatDelay(delay) end',
      annotations: ['@param delay number', '@return nil'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 59,
      kind: 'function',
      owner: 'Button',
      name: 'SetRepeatRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:SetRepeatRate(rate) end',
      annotations: ['@param rate number', '@return nil'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 63,
      kind: 'function',
      owner: 'Button',
      name: 'SetText',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:SetText(text) end',
      annotations: ['@param text string', '@return nil'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 66,
      kind: 'function',
      owner: 'Button',
      name: 'GetText',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:GetText() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 69,
      kind: 'function',
      owner: 'Button',
      name: 'GetTextElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:GetTextElement() end',
      annotations: ['@return Text'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 73,
      kind: 'function',
      owner: 'Button',
      name: 'SetShowText',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:SetShowText(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 76,
      kind: 'function',
      owner: 'Button',
      name: 'GetShowText',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:GetShowText() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 79,
      kind: 'function',
      owner: 'Button',
      name: 'GetPressedOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:GetPressedOffset() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 82,
      kind: 'function',
      owner: 'Button',
      name: 'GetDisabledOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:GetDisabledOffset() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 85,
      kind: 'function',
      owner: 'Button',
      name: 'GetPressedChildOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:GetPressedChildOffset() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 88,
      kind: 'function',
      owner: 'Button',
      name: 'GetRepeatDelay',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:GetRepeatDelay() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 91,
      kind: 'function',
      owner: 'Button',
      name: 'GetRepeatRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:GetRepeatRate() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Button.d.lua',
      line: 94,
      kind: 'function',
      owner: 'Button',
      name: 'IsPressed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Button:IsPressed() end',
      annotations: ['@return boolean'],
    },
  ]
}
