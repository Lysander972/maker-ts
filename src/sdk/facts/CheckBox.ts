import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/CheckBox
// ---@class CheckBox : BorderImage
// ---@overload fun(): CheckBox
// ---@field checked boolean
// ---@field checkedOffset IntVector2
// ---@return CheckBox
// ---@param enable boolean
// ---@return nil
// ---@param rect IntVector2
// ---@return nil
// ---@param x integer
// ---@param y integer
// ---@return nil
// ---@return boolean
// ---@return IntVector2
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/CheckBox.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'CheckBox',
      documentation: '',
      invocation: 'global',
      declaration: 'CheckBox : BorderImage',
      annotations: [],
    },
    {
      source: '.emmylua/CheckBox.d.lua',
      line: 7,
      kind: 'field',
      owner: 'CheckBox',
      name: 'checked',
      documentation: '',
      invocation: 'instance',
      declaration: 'checked boolean',
      annotations: [],
    },
    {
      source: '.emmylua/CheckBox.d.lua',
      line: 8,
      kind: 'field',
      owner: 'CheckBox',
      name: 'checkedOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'checkedOffset IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/CheckBox.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'CheckBox',
      documentation: '',
      invocation: 'global',
      declaration: 'CheckBox = {}',
      annotations: ['@overload fun(): CheckBox'],
    },
    {
      source: '.emmylua/CheckBox.d.lua',
      line: 12,
      kind: 'function',
      owner: 'CheckBox',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'CheckBox.new() end',
      annotations: ['@return CheckBox'],
    },
    {
      source: '.emmylua/CheckBox.d.lua',
      line: 16,
      kind: 'function',
      owner: 'CheckBox',
      name: 'SetChecked',
      documentation: '',
      invocation: 'instance',
      declaration: 'CheckBox:SetChecked(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/CheckBox.d.lua',
      line: 20,
      kind: 'function',
      owner: 'CheckBox',
      name: 'SetCheckedOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'CheckBox:SetCheckedOffset(rect) end',
      annotations: ['@param rect IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/CheckBox.d.lua',
      line: 25,
      kind: 'function',
      owner: 'CheckBox',
      name: 'SetCheckedOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'CheckBox:SetCheckedOffset(x, y) end',
      annotations: ['@param x integer', '@param y integer', '@return nil'],
    },
    {
      source: '.emmylua/CheckBox.d.lua',
      line: 28,
      kind: 'function',
      owner: 'CheckBox',
      name: 'IsChecked',
      documentation: '',
      invocation: 'instance',
      declaration: 'CheckBox:IsChecked() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/CheckBox.d.lua',
      line: 31,
      kind: 'function',
      owner: 'CheckBox',
      name: 'GetCheckedOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'CheckBox:GetCheckedOffset() end',
      annotations: ['@return IntVector2'],
    },
  ]
}
