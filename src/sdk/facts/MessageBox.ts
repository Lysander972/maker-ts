import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/MessageBox
// ---@class MessageBox : Object
// ---@overload fun(messageString?: string, titleString?: string, layoutFile?: XMLFile, styleFile?: XMLFile): MessageBox
// ---@overload fun(): MessageBox
// ---@field title string
// ---@field message string
// ---@field window UIElement
// ---@overload fun(self: MessageBox, messageString?: string, titleString?: string, layoutFile?: XMLFile, styleFile?: XMLFile): MessageBox
// ---@overload fun(messageString?: string, titleString?: string, layoutFile?: XMLFile, styleFile?: XMLFile): MessageBox
// ---@return MessageBox
// ---@param text string
// ---@return nil
// ---@param text string
// ---@return nil
// ---@return string
// ---@return string
// ---@return UIElement
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/MessageBox.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'MessageBox',
      documentation: '',
      invocation: 'global',
      declaration: 'MessageBox : Object',
      annotations: [],
    },
    {
      source: '.emmylua/MessageBox.d.lua',
      line: 8,
      kind: 'field',
      owner: 'MessageBox',
      name: 'title',
      documentation: '',
      invocation: 'instance',
      declaration: 'title string',
      annotations: [],
    },
    {
      source: '.emmylua/MessageBox.d.lua',
      line: 9,
      kind: 'field',
      owner: 'MessageBox',
      name: 'message',
      documentation: '',
      invocation: 'instance',
      declaration: 'message string',
      annotations: [],
    },
    {
      source: '.emmylua/MessageBox.d.lua',
      line: 10,
      kind: 'field',
      owner: 'MessageBox',
      name: 'window',
      documentation: '',
      invocation: 'instance',
      declaration: 'window UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/MessageBox.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'MessageBox',
      documentation: '',
      invocation: 'global',
      declaration: 'MessageBox = {}',
      annotations: [
        '@overload fun(messageString?: string, titleString?: string, layoutFile?: XMLFile, styleFile?: XMLFile): MessageBox',
        '@overload fun(): MessageBox',
      ],
    },
    {
      source: '.emmylua/MessageBox.d.lua',
      line: 16,
      kind: 'function',
      owner: 'MessageBox',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'MessageBox.new() end',
      annotations: [
        '@overload fun(self: MessageBox, messageString?: string, titleString?: string, layoutFile?: XMLFile, styleFile?: XMLFile): MessageBox',
        '@overload fun(messageString?: string, titleString?: string, layoutFile?: XMLFile, styleFile?: XMLFile): MessageBox',
        '@return MessageBox',
      ],
    },
    {
      source: '.emmylua/MessageBox.d.lua',
      line: 20,
      kind: 'function',
      owner: 'MessageBox',
      name: 'SetTitle',
      documentation: '',
      invocation: 'instance',
      declaration: 'MessageBox:SetTitle(text) end',
      annotations: ['@param text string', '@return nil'],
    },
    {
      source: '.emmylua/MessageBox.d.lua',
      line: 24,
      kind: 'function',
      owner: 'MessageBox',
      name: 'SetMessage',
      documentation: '',
      invocation: 'instance',
      declaration: 'MessageBox:SetMessage(text) end',
      annotations: ['@param text string', '@return nil'],
    },
    {
      source: '.emmylua/MessageBox.d.lua',
      line: 27,
      kind: 'function',
      owner: 'MessageBox',
      name: 'GetTitle',
      documentation: '',
      invocation: 'instance',
      declaration: 'MessageBox:GetTitle() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/MessageBox.d.lua',
      line: 30,
      kind: 'function',
      owner: 'MessageBox',
      name: 'GetMessage',
      documentation: '',
      invocation: 'instance',
      declaration: 'MessageBox:GetMessage() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/MessageBox.d.lua',
      line: 33,
      kind: 'function',
      owner: 'MessageBox',
      name: 'GetWindow',
      documentation: '',
      invocation: 'instance',
      declaration: 'MessageBox:GetWindow() end',
      annotations: ['@return UIElement'],
    },
  ]
}
