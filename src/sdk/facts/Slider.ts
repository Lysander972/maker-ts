import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/Slider
// ---@class Slider : BorderImage
// ---@overload fun(): Slider
// ---@field orientation Orientation
// ---@field range number
// ---@field value number
// ---@field knob BorderImage
// ---@field repeatRate number
// ---@return Slider
// ---@param orientation Orientation
// ---@return nil
// ---@param range number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param delta number
// ---@return nil
// ---@param rate number
// ---@return nil
// ---@return Orientation
// ---@return number
// ---@return number
// ---@return BorderImage
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Slider.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Slider',
      documentation: '',
      invocation: 'global',
      declaration: 'Slider : BorderImage',
      annotations: [],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Slider',
      name: 'orientation',
      documentation: '',
      invocation: 'instance',
      declaration: 'orientation Orientation',
      annotations: [],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Slider',
      name: 'range',
      documentation: '',
      invocation: 'instance',
      declaration: 'range number',
      annotations: [],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Slider',
      name: 'value',
      documentation: '',
      invocation: 'instance',
      declaration: 'value number',
      annotations: [],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Slider',
      name: 'knob',
      documentation: '',
      invocation: 'instance',
      declaration: 'knob BorderImage',
      annotations: [],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Slider',
      name: 'repeatRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'repeatRate number',
      annotations: [],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 12,
      kind: 'value',
      owner: '',
      name: 'Slider',
      documentation: '',
      invocation: 'global',
      declaration: 'Slider = {}',
      annotations: ['@overload fun(): Slider'],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 15,
      kind: 'function',
      owner: 'Slider',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Slider.new() end',
      annotations: ['@return Slider'],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 19,
      kind: 'function',
      owner: 'Slider',
      name: 'SetOrientation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Slider:SetOrientation(orientation) end',
      annotations: ['@param orientation Orientation', '@return nil'],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 23,
      kind: 'function',
      owner: 'Slider',
      name: 'SetRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'Slider:SetRange(range) end',
      annotations: ['@param range number', '@return nil'],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 27,
      kind: 'function',
      owner: 'Slider',
      name: 'SetValue',
      documentation: '',
      invocation: 'instance',
      declaration: 'Slider:SetValue(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 31,
      kind: 'function',
      owner: 'Slider',
      name: 'ChangeValue',
      documentation: '',
      invocation: 'instance',
      declaration: 'Slider:ChangeValue(delta) end',
      annotations: ['@param delta number', '@return nil'],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 35,
      kind: 'function',
      owner: 'Slider',
      name: 'SetRepeatRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Slider:SetRepeatRate(rate) end',
      annotations: ['@param rate number', '@return nil'],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 38,
      kind: 'function',
      owner: 'Slider',
      name: 'GetOrientation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Slider:GetOrientation() end',
      annotations: ['@return Orientation'],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 41,
      kind: 'function',
      owner: 'Slider',
      name: 'GetRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'Slider:GetRange() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 44,
      kind: 'function',
      owner: 'Slider',
      name: 'GetValue',
      documentation: '',
      invocation: 'instance',
      declaration: 'Slider:GetValue() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 47,
      kind: 'function',
      owner: 'Slider',
      name: 'GetKnob',
      documentation: '',
      invocation: 'instance',
      declaration: 'Slider:GetKnob() end',
      annotations: ['@return BorderImage'],
    },
    {
      source: '.emmylua/Slider.d.lua',
      line: 50,
      kind: 'function',
      owner: 'Slider',
      name: 'GetRepeatRate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Slider:GetRepeatRate() end',
      annotations: ['@return number'],
    },
  ]
}
