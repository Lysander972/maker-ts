import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/ScrollBar
// ---@class ScrollBar : BorderImage
// ---@overload fun(): ScrollBar
// ---@field orientation Orientation
// ---@field range number
// ---@field value number
// ---@field scrollStep number
// ---@field stepFactor number
// ---@field effectiveScrollStep number
// ---@field backButton Button
// ---@field forwardButton Button
// ---@field slider Slider
// ---@return ScrollBar
// ---@param orientation Orientation
// ---@return nil
// ---@param range number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param delta number
// ---@return nil
// ---@param step number
// ---@return nil
// ---@param factor number
// ---@return nil
// ---@return nil
// ---@return nil
// ---@return Orientation
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return Button
// ---@return Button
// ---@return Slider
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'ScrollBar',
      documentation: '',
      invocation: 'global',
      declaration: 'ScrollBar : BorderImage',
      annotations: [],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 7,
      kind: 'field',
      owner: 'ScrollBar',
      name: 'orientation',
      documentation: '',
      invocation: 'instance',
      declaration: 'orientation Orientation',
      annotations: [],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 8,
      kind: 'field',
      owner: 'ScrollBar',
      name: 'range',
      documentation: '',
      invocation: 'instance',
      declaration: 'range number',
      annotations: [],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 9,
      kind: 'field',
      owner: 'ScrollBar',
      name: 'value',
      documentation: '',
      invocation: 'instance',
      declaration: 'value number',
      annotations: [],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 10,
      kind: 'field',
      owner: 'ScrollBar',
      name: 'scrollStep',
      documentation: '',
      invocation: 'instance',
      declaration: 'scrollStep number',
      annotations: [],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 11,
      kind: 'field',
      owner: 'ScrollBar',
      name: 'stepFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'stepFactor number',
      annotations: [],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 12,
      kind: 'field',
      owner: 'ScrollBar',
      name: 'effectiveScrollStep',
      documentation: '',
      invocation: 'instance',
      declaration: 'effectiveScrollStep number',
      annotations: [],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 13,
      kind: 'field',
      owner: 'ScrollBar',
      name: 'backButton',
      documentation: '',
      invocation: 'instance',
      declaration: 'backButton Button',
      annotations: [],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 14,
      kind: 'field',
      owner: 'ScrollBar',
      name: 'forwardButton',
      documentation: '',
      invocation: 'instance',
      declaration: 'forwardButton Button',
      annotations: [],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 15,
      kind: 'field',
      owner: 'ScrollBar',
      name: 'slider',
      documentation: '',
      invocation: 'instance',
      declaration: 'slider Slider',
      annotations: [],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'ScrollBar',
      documentation: '',
      invocation: 'global',
      declaration: 'ScrollBar = {}',
      annotations: ['@overload fun(): ScrollBar'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 19,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'ScrollBar.new() end',
      annotations: ['@return ScrollBar'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 23,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'SetOrientation',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:SetOrientation(orientation) end',
      annotations: ['@param orientation Orientation', '@return nil'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 27,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'SetRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:SetRange(range) end',
      annotations: ['@param range number', '@return nil'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 31,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'SetValue',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:SetValue(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 35,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'ChangeValue',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:ChangeValue(delta) end',
      annotations: ['@param delta number', '@return nil'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 39,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'SetScrollStep',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:SetScrollStep(step) end',
      annotations: ['@param step number', '@return nil'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 43,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'SetStepFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:SetStepFactor(factor) end',
      annotations: ['@param factor number', '@return nil'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 46,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'StepBack',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:StepBack() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 49,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'StepForward',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:StepForward() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 52,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'GetOrientation',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:GetOrientation() end',
      annotations: ['@return Orientation'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 55,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'GetRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:GetRange() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 58,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'GetValue',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:GetValue() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 61,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'GetScrollStep',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:GetScrollStep() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 64,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'GetStepFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:GetStepFactor() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 67,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'GetEffectiveScrollStep',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:GetEffectiveScrollStep() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 70,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'GetBackButton',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:GetBackButton() end',
      annotations: ['@return Button'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 73,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'GetForwardButton',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:GetForwardButton() end',
      annotations: ['@return Button'],
    },
    {
      source: '.emmylua/ScrollBar.d.lua',
      line: 76,
      kind: 'function',
      owner: 'ScrollBar',
      name: 'GetSlider',
      documentation: '',
      invocation: 'instance',
      declaration: 'ScrollBar:GetSlider() end',
      annotations: ['@return Slider'],
    },
  ]
}
