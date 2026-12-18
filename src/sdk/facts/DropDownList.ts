import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/DropDownList
// ---@class DropDownList : Menu
// ---@overload fun(): DropDownList
// ---@field numItems integer
// ---@field selection integer
// ---@field selectedItem UIElement
// ---@field listView ListView
// ---@field placeholder UIElement
// ---@field placeholderText string
// ---@field resizePopup boolean
// ---@return DropDownList
// ---@param item UIElement
// ---@return nil
// ---@param index integer
// ---@param item UIElement
// ---@return nil
// ---@param item UIElement
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@param text string
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@return integer
// ---@param index integer
// ---@return UIElement
// ---@return UIElement[]
// ---@return integer
// ---@return UIElement
// ---@return ListView
// ---@return UIElement
// ---@return string
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'DropDownList',
      documentation: '',
      invocation: 'global',
      declaration: 'DropDownList : Menu',
      annotations: [],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 7,
      kind: 'field',
      owner: 'DropDownList',
      name: 'numItems',
      documentation: '',
      invocation: 'instance',
      declaration: 'numItems integer',
      annotations: [],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 8,
      kind: 'field',
      owner: 'DropDownList',
      name: 'selection',
      documentation: '',
      invocation: 'instance',
      declaration: 'selection integer',
      annotations: [],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 9,
      kind: 'field',
      owner: 'DropDownList',
      name: 'selectedItem',
      documentation: '',
      invocation: 'instance',
      declaration: 'selectedItem UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 10,
      kind: 'field',
      owner: 'DropDownList',
      name: 'listView',
      documentation: '',
      invocation: 'instance',
      declaration: 'listView ListView',
      annotations: [],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 11,
      kind: 'field',
      owner: 'DropDownList',
      name: 'placeholder',
      documentation: '',
      invocation: 'instance',
      declaration: 'placeholder UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 12,
      kind: 'field',
      owner: 'DropDownList',
      name: 'placeholderText',
      documentation: '',
      invocation: 'instance',
      declaration: 'placeholderText string',
      annotations: [],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 13,
      kind: 'field',
      owner: 'DropDownList',
      name: 'resizePopup',
      documentation: '',
      invocation: 'instance',
      declaration: 'resizePopup boolean',
      annotations: [],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 14,
      kind: 'value',
      owner: '',
      name: 'DropDownList',
      documentation: '',
      invocation: 'global',
      declaration: 'DropDownList = {}',
      annotations: ['@overload fun(): DropDownList'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 17,
      kind: 'function',
      owner: 'DropDownList',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'DropDownList.new() end',
      annotations: ['@return DropDownList'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 21,
      kind: 'function',
      owner: 'DropDownList',
      name: 'AddItem',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:AddItem(item) end',
      annotations: ['@param item UIElement', '@return nil'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 26,
      kind: 'function',
      owner: 'DropDownList',
      name: 'InsertItem',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:InsertItem(index, item) end',
      annotations: ['@param index integer', '@param item UIElement', '@return nil'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 30,
      kind: 'function',
      owner: 'DropDownList',
      name: 'RemoveItem',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:RemoveItem(item) end',
      annotations: ['@param item UIElement', '@return nil'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 34,
      kind: 'function',
      owner: 'DropDownList',
      name: 'RemoveItem',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:RemoveItem(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 37,
      kind: 'function',
      owner: 'DropDownList',
      name: 'RemoveAllItems',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:RemoveAllItems() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 41,
      kind: 'function',
      owner: 'DropDownList',
      name: 'SetSelection',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:SetSelection(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 45,
      kind: 'function',
      owner: 'DropDownList',
      name: 'SetPlaceholderText',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:SetPlaceholderText(text) end',
      annotations: ['@param text string', '@return nil'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 49,
      kind: 'function',
      owner: 'DropDownList',
      name: 'SetResizePopup',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:SetResizePopup(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 52,
      kind: 'function',
      owner: 'DropDownList',
      name: 'GetNumItems',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:GetNumItems() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 56,
      kind: 'function',
      owner: 'DropDownList',
      name: 'GetItem',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:GetItem(index) end',
      annotations: ['@param index integer', '@return UIElement'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 59,
      kind: 'function',
      owner: 'DropDownList',
      name: 'GetItems',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:GetItems() end',
      annotations: ['@return UIElement[]'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 62,
      kind: 'function',
      owner: 'DropDownList',
      name: 'GetSelection',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:GetSelection() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 65,
      kind: 'function',
      owner: 'DropDownList',
      name: 'GetSelectedItem',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:GetSelectedItem() end',
      annotations: ['@return UIElement'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 68,
      kind: 'function',
      owner: 'DropDownList',
      name: 'GetListView',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:GetListView() end',
      annotations: ['@return ListView'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 71,
      kind: 'function',
      owner: 'DropDownList',
      name: 'GetPlaceholder',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:GetPlaceholder() end',
      annotations: ['@return UIElement'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 74,
      kind: 'function',
      owner: 'DropDownList',
      name: 'GetPlaceholderText',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:GetPlaceholderText() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/DropDownList.d.lua',
      line: 77,
      kind: 'function',
      owner: 'DropDownList',
      name: 'GetResizePopup',
      documentation: '',
      invocation: 'instance',
      declaration: 'DropDownList:GetResizePopup() end',
      annotations: ['@return boolean'],
    },
  ]
}
