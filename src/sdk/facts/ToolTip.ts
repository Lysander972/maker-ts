import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/ToolTip
// ---@class ToolTip : UIElement
// ---@overload fun(): ToolTip
// ---@field delay number
// ---@return ToolTip
// ---@param delay number
// ---@return nil
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ToolTip.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'ToolTip',
      documentation: '',
      invocation: 'global',
      declaration: 'ToolTip : UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/ToolTip.d.lua',
      line: 7,
      kind: 'field',
      owner: 'ToolTip',
      name: 'delay',
      documentation: '',
      invocation: 'instance',
      declaration: 'delay number',
      annotations: [],
    },
    {
      source: '.emmylua/ToolTip.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'ToolTip',
      documentation: '',
      invocation: 'global',
      declaration: 'ToolTip = {}',
      annotations: ['@overload fun(): ToolTip'],
    },
    {
      source: '.emmylua/ToolTip.d.lua',
      line: 11,
      kind: 'function',
      owner: 'ToolTip',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'ToolTip.new() end',
      annotations: ['@return ToolTip'],
    },
    {
      source: '.emmylua/ToolTip.d.lua',
      line: 15,
      kind: 'function',
      owner: 'ToolTip',
      name: 'SetDelay',
      documentation: '',
      invocation: 'instance',
      declaration: 'ToolTip:SetDelay(delay) end',
      annotations: ['@param delay number', '@return nil'],
    },
    {
      source: '.emmylua/ToolTip.d.lua',
      line: 18,
      kind: 'function',
      owner: 'ToolTip',
      name: 'GetDelay',
      documentation: '',
      invocation: 'instance',
      declaration: 'ToolTip:GetDelay() end',
      annotations: ['@return number'],
    },
  ]
}
