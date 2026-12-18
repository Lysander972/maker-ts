import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Input/Controls
// ---@class Controls
// ---@overload fun(): Controls
// ---@field buttons integer
// ---@field yaw number
// ---@field pitch number
// ---@field extraData VariantMap
// ---@return Controls
// ---@return nil
// ---@param buttons integer
// ---@param down? boolean
// ---@return nil
// ---@param button integer
// ---@return boolean
// ---@param button integer
// ---@param previousControls Controls
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Controls.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Controls',
      documentation: '',
      invocation: 'global',
      declaration: 'Controls',
      annotations: [],
    },
    {
      source: '.emmylua/Controls.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Controls',
      name: 'buttons',
      documentation: '',
      invocation: 'instance',
      declaration: 'buttons integer',
      annotations: [],
    },
    {
      source: '.emmylua/Controls.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Controls',
      name: 'yaw',
      documentation: '',
      invocation: 'instance',
      declaration: 'yaw number',
      annotations: [],
    },
    {
      source: '.emmylua/Controls.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Controls',
      name: 'pitch',
      documentation: '',
      invocation: 'instance',
      declaration: 'pitch number',
      annotations: [],
    },
    {
      source: '.emmylua/Controls.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Controls',
      name: 'extraData',
      documentation: '',
      invocation: 'instance',
      declaration: 'extraData VariantMap',
      annotations: [],
    },
    {
      source: '.emmylua/Controls.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'Controls',
      documentation: '',
      invocation: 'global',
      declaration: 'Controls = {}',
      annotations: ['@overload fun(): Controls'],
    },
    {
      source: '.emmylua/Controls.d.lua',
      line: 14,
      kind: 'function',
      owner: 'Controls',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Controls.new() end',
      annotations: ['@return Controls'],
    },
    {
      source: '.emmylua/Controls.d.lua',
      line: 17,
      kind: 'function',
      owner: 'Controls',
      name: 'Reset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Controls:Reset() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Controls.d.lua',
      line: 22,
      kind: 'function',
      owner: 'Controls',
      name: 'Set',
      documentation: '',
      invocation: 'instance',
      declaration: 'Controls:Set(buttons, down) end',
      annotations: ['@param buttons integer', '@param down? boolean', '@return nil'],
    },
    {
      source: '.emmylua/Controls.d.lua',
      line: 26,
      kind: 'function',
      owner: 'Controls',
      name: 'IsDown',
      documentation: '',
      invocation: 'instance',
      declaration: 'Controls:IsDown(button) end',
      annotations: ['@param button integer', '@return boolean'],
    },
    {
      source: '.emmylua/Controls.d.lua',
      line: 31,
      kind: 'function',
      owner: 'Controls',
      name: 'IsPressed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Controls:IsPressed(button, previousControls) end',
      annotations: ['@param button integer', '@param previousControls Controls', '@return boolean'],
    },
  ]
}
