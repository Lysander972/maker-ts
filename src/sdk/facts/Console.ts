import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Engine/Console
// ---@class Console : Object
// ---@field defaultStyle XMLFile
// ---@field background BorderImage
// ---@field lineEdit LineEdit
// ---@field closeButton Button
// ---@field visible boolean
// ---@field autoVisibleOnError boolean
// ---@field commandInterpreter string
// ---@field numBufferedRows integer
// ---@field numRows integer
// ---@field numHistoryRows integer
// ---@field historyPosition integer
// ---@field focusOnShow boolean
// ---@param style XMLFile
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param interpreter string
// ---@return nil
// ---@param rows integer
// ---@return nil
// ---@param rows integer
// ---@return nil
// ---@param rows integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param option string
// ---@return nil
// ---@param option string
// ---@return nil
// ---@return nil
// ---@return XMLFile
// ---@return BorderImage
// ---@return LineEdit
// ---@return Button
// ---@return boolean
// ---@return boolean
// ---@return string
// ---@return integer
// ---@return integer
// ---@return nil
// ---@return integer
// ---@return integer
// ---@param index integer
// ---@return string
// ---@return boolean
// -- Global functions
// ---@return Console
// -- Global variables
// ---@type Console
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Console.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Console',
      documentation: '',
      invocation: 'global',
      declaration: 'Console : Object',
      annotations: [],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Console',
      name: 'defaultStyle',
      documentation: '',
      invocation: 'instance',
      declaration: 'defaultStyle XMLFile',
      annotations: [],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Console',
      name: 'background',
      documentation: '',
      invocation: 'instance',
      declaration: 'background BorderImage',
      annotations: [],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Console',
      name: 'lineEdit',
      documentation: '',
      invocation: 'instance',
      declaration: 'lineEdit LineEdit',
      annotations: [],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Console',
      name: 'closeButton',
      documentation: '',
      invocation: 'instance',
      declaration: 'closeButton Button',
      annotations: [],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Console',
      name: 'visible',
      documentation: '',
      invocation: 'instance',
      declaration: 'visible boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Console',
      name: 'autoVisibleOnError',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoVisibleOnError boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Console',
      name: 'commandInterpreter',
      documentation: '',
      invocation: 'instance',
      declaration: 'commandInterpreter string',
      annotations: [],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Console',
      name: 'numBufferedRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'numBufferedRows integer',
      annotations: [],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Console',
      name: 'numRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'numRows integer',
      annotations: [],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Console',
      name: 'numHistoryRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'numHistoryRows integer',
      annotations: [],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Console',
      name: 'historyPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'historyPosition integer',
      annotations: [],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Console',
      name: 'focusOnShow',
      documentation: '',
      invocation: 'instance',
      declaration: 'focusOnShow boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 18,
      kind: 'value',
      owner: '',
      name: 'Console',
      documentation: '',
      invocation: 'global',
      declaration: 'Console = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 22,
      kind: 'function',
      owner: 'Console',
      name: 'SetDefaultStyle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:SetDefaultStyle(style) end',
      annotations: ['@param style XMLFile', '@return nil'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 26,
      kind: 'function',
      owner: 'Console',
      name: 'SetVisible',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:SetVisible(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 29,
      kind: 'function',
      owner: 'Console',
      name: 'Toggle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:Toggle() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 33,
      kind: 'function',
      owner: 'Console',
      name: 'SetAutoVisibleOnError',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:SetAutoVisibleOnError(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 37,
      kind: 'function',
      owner: 'Console',
      name: 'SetCommandInterpreter',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:SetCommandInterpreter(interpreter) end',
      annotations: ['@param interpreter string', '@return nil'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 41,
      kind: 'function',
      owner: 'Console',
      name: 'SetNumBufferedRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:SetNumBufferedRows(rows) end',
      annotations: ['@param rows integer', '@return nil'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 45,
      kind: 'function',
      owner: 'Console',
      name: 'SetNumRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:SetNumRows(rows) end',
      annotations: ['@param rows integer', '@return nil'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 49,
      kind: 'function',
      owner: 'Console',
      name: 'SetNumHistoryRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:SetNumHistoryRows(rows) end',
      annotations: ['@param rows integer', '@return nil'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 53,
      kind: 'function',
      owner: 'Console',
      name: 'SetFocusOnShow',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:SetFocusOnShow(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 57,
      kind: 'function',
      owner: 'Console',
      name: 'AddAutoComplete',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:AddAutoComplete(option) end',
      annotations: ['@param option string', '@return nil'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 61,
      kind: 'function',
      owner: 'Console',
      name: 'RemoveAutoComplete',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:RemoveAutoComplete(option) end',
      annotations: ['@param option string', '@return nil'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 64,
      kind: 'function',
      owner: 'Console',
      name: 'UpdateElements',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:UpdateElements() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 67,
      kind: 'function',
      owner: 'Console',
      name: 'GetDefaultStyle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:GetDefaultStyle() end',
      annotations: ['@return XMLFile'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 70,
      kind: 'function',
      owner: 'Console',
      name: 'GetBackground',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:GetBackground() end',
      annotations: ['@return BorderImage'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 73,
      kind: 'function',
      owner: 'Console',
      name: 'GetLineEdit',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:GetLineEdit() end',
      annotations: ['@return LineEdit'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 76,
      kind: 'function',
      owner: 'Console',
      name: 'GetCloseButton',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:GetCloseButton() end',
      annotations: ['@return Button'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 79,
      kind: 'function',
      owner: 'Console',
      name: 'IsVisible',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:IsVisible() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 82,
      kind: 'function',
      owner: 'Console',
      name: 'IsAutoVisibleOnError',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:IsAutoVisibleOnError() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 85,
      kind: 'function',
      owner: 'Console',
      name: 'GetCommandInterpreter',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:GetCommandInterpreter() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 88,
      kind: 'function',
      owner: 'Console',
      name: 'GetNumBufferedRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:GetNumBufferedRows() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 91,
      kind: 'function',
      owner: 'Console',
      name: 'GetNumRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:GetNumRows() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 94,
      kind: 'function',
      owner: 'Console',
      name: 'CopySelectedRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:CopySelectedRows() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 97,
      kind: 'function',
      owner: 'Console',
      name: 'GetNumHistoryRows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:GetNumHistoryRows() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 100,
      kind: 'function',
      owner: 'Console',
      name: 'GetHistoryPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:GetHistoryPosition() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 104,
      kind: 'function',
      owner: 'Console',
      name: 'GetHistoryRow',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:GetHistoryRow(index) end',
      annotations: ['@param index integer', '@return string'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 107,
      kind: 'function',
      owner: 'Console',
      name: 'GetFocusOnShow',
      documentation: '',
      invocation: 'instance',
      declaration: 'Console:GetFocusOnShow() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 112,
      kind: 'function',
      owner: '',
      name: 'GetConsole',
      documentation: '',
      invocation: 'global',
      declaration: 'GetConsole() end',
      annotations: ['@return Console'],
    },
    {
      source: '.emmylua/Console.d.lua',
      line: 116,
      kind: 'value',
      owner: '',
      name: 'console',
      documentation: '',
      invocation: 'global',
      declaration: 'console = nil',
      annotations: ['@type Console'],
    },
  ]
}
