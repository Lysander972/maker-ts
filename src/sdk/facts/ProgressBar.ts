import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/ProgressBar
// ---@class ProgressBar : BorderImage
// ---@overload fun(): ProgressBar
// ---@field orientation Orientation
// ---@field range number
// ---@field value number
// ---@field knob BorderImage
// ---@field loadingPercentStyle string
// ---@field showPercentText boolean
// ---@return ProgressBar
// ---@param orientation Orientation
// ---@return nil
// ---@param range number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@param delta number
// ---@return nil
// ---@param style string
// ---@return nil
// ---@param showPercentText boolean
// ---@return nil
// ---@return Orientation
// ---@return number
// ---@return number
// ---@return BorderImage
// ---@return string
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'ProgressBar',
      documentation: '',
      invocation: 'global',
      declaration: 'ProgressBar : BorderImage',
      annotations: [],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 7,
      kind: 'field',
      owner: 'ProgressBar',
      name: 'orientation',
      documentation: '',
      invocation: 'instance',
      declaration: 'orientation Orientation',
      annotations: [],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 8,
      kind: 'field',
      owner: 'ProgressBar',
      name: 'range',
      documentation: '',
      invocation: 'instance',
      declaration: 'range number',
      annotations: [],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 9,
      kind: 'field',
      owner: 'ProgressBar',
      name: 'value',
      documentation: '',
      invocation: 'instance',
      declaration: 'value number',
      annotations: [],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 10,
      kind: 'field',
      owner: 'ProgressBar',
      name: 'knob',
      documentation: '',
      invocation: 'instance',
      declaration: 'knob BorderImage',
      annotations: [],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 11,
      kind: 'field',
      owner: 'ProgressBar',
      name: 'loadingPercentStyle',
      documentation: '',
      invocation: 'instance',
      declaration: 'loadingPercentStyle string',
      annotations: [],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 12,
      kind: 'field',
      owner: 'ProgressBar',
      name: 'showPercentText',
      documentation: '',
      invocation: 'instance',
      declaration: 'showPercentText boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'ProgressBar',
      documentation: '',
      invocation: 'global',
      declaration: 'ProgressBar = {}',
      annotations: ['@overload fun(): ProgressBar'],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 16,
      kind: 'function',
      owner: 'ProgressBar',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'ProgressBar.new() end',
      annotations: ['@return ProgressBar'],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 20,
      kind: 'function',
      owner: 'ProgressBar',
      name: 'SetOrientation',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProgressBar:SetOrientation(orientation) end',
      annotations: ['@param orientation Orientation', '@return nil'],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 24,
      kind: 'function',
      owner: 'ProgressBar',
      name: 'SetRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProgressBar:SetRange(range) end',
      annotations: ['@param range number', '@return nil'],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 28,
      kind: 'function',
      owner: 'ProgressBar',
      name: 'SetValue',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProgressBar:SetValue(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 32,
      kind: 'function',
      owner: 'ProgressBar',
      name: 'ChangeValue',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProgressBar:ChangeValue(delta) end',
      annotations: ['@param delta number', '@return nil'],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 36,
      kind: 'function',
      owner: 'ProgressBar',
      name: 'SetLoadingPercentStyle',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProgressBar:SetLoadingPercentStyle(style) end',
      annotations: ['@param style string', '@return nil'],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 40,
      kind: 'function',
      owner: 'ProgressBar',
      name: 'SetShowPercentText',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProgressBar:SetShowPercentText(showPercentText) end',
      annotations: ['@param showPercentText boolean', '@return nil'],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 43,
      kind: 'function',
      owner: 'ProgressBar',
      name: 'GetOrientation',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProgressBar:GetOrientation() end',
      annotations: ['@return Orientation'],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 46,
      kind: 'function',
      owner: 'ProgressBar',
      name: 'GetRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProgressBar:GetRange() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 49,
      kind: 'function',
      owner: 'ProgressBar',
      name: 'GetValue',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProgressBar:GetValue() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 52,
      kind: 'function',
      owner: 'ProgressBar',
      name: 'GetKnob',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProgressBar:GetKnob() end',
      annotations: ['@return BorderImage'],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 55,
      kind: 'function',
      owner: 'ProgressBar',
      name: 'GetLoadingPercentStyle',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProgressBar:GetLoadingPercentStyle() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/ProgressBar.d.lua',
      line: 58,
      kind: 'function',
      owner: 'ProgressBar',
      name: 'GetShowPercentText',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProgressBar:GetShowPercentText() end',
      annotations: ['@return boolean'],
    },
  ]
}
