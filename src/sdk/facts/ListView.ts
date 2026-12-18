import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/ListView
// --- HighlightMode enum values
// ---@alias HighlightMode integer
// ---@type HighlightMode
// ---@type HighlightMode
// ---@type HighlightMode
// ---@class HierarchyContainer : UIElement
// ---@class ListView : ScrollView
// ---@overload fun(): ListView
// ---@field numItems integer
// ---@field selection integer
// ---@field selectedItem UIElement
// ---@field highlightMode HighlightMode
// ---@field multiselect boolean
// ---@field clearSelectionOnDefocus boolean
// ---@field selectOnClickEnd boolean
// ---@field hierarchyMode boolean
// ---@field baseIndent integer
// ---@return ListView
// ---@return nil
// ---@return nil
// ---@return nil
// ---@param item UIElement
// ---@return nil
// ---@param index integer
// ---@param item UIElement
// ---@param parentItem? UIElement
// ---@return nil
// ---@param item UIElement
// ---@param index? integer
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@param indices integer[]
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@param delta integer
// ---@param additive? boolean
// ---@return nil
// ---@return nil
// ---@param mode HighlightMode
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param baseIndent integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param index integer
// ---@param enable boolean
// ---@param recursive? boolean
// ---@return nil
// ---@param index integer
// ---@param recursive? boolean
// ---@return nil
// ---@return integer
// ---@param index integer
// ---@return UIElement
// ---@return UIElement[]
// ---@param item UIElement
// ---@return integer
// ---@return integer
// ---@return integer[]
// ---@return nil
// ---@return UIElement
// ---@return UIElement[]
// ---@param index integer
// ---@return boolean
// ---@param index integer
// ---@return boolean
// ---@return HighlightMode
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ListView.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'HighlightMode',
      documentation: 'HighlightMode enum values',
      invocation: 'global',
      declaration: 'HighlightMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'HM_NEVER',
      documentation: '',
      invocation: 'global',
      declaration: 'HM_NEVER = HM_NEVER',
      annotations: ['@type HighlightMode'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'HM_FOCUS',
      documentation: '',
      invocation: 'global',
      declaration: 'HM_FOCUS = HM_FOCUS',
      annotations: ['@type HighlightMode'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'HM_ALWAYS',
      documentation: '',
      invocation: 'global',
      declaration: 'HM_ALWAYS = HM_ALWAYS',
      annotations: ['@type HighlightMode'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 15,
      kind: 'class',
      owner: '',
      name: 'HierarchyContainer',
      documentation: '',
      invocation: 'global',
      declaration: 'HierarchyContainer : UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'HierarchyContainer',
      documentation: '',
      invocation: 'global',
      declaration: 'HierarchyContainer = {}',
      annotations: [],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 19,
      kind: 'class',
      owner: '',
      name: 'ListView',
      documentation: '',
      invocation: 'global',
      declaration: 'ListView : ScrollView',
      annotations: [],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 21,
      kind: 'field',
      owner: 'ListView',
      name: 'numItems',
      documentation: '',
      invocation: 'instance',
      declaration: 'numItems integer',
      annotations: [],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 22,
      kind: 'field',
      owner: 'ListView',
      name: 'selection',
      documentation: '',
      invocation: 'instance',
      declaration: 'selection integer',
      annotations: [],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 23,
      kind: 'field',
      owner: 'ListView',
      name: 'selectedItem',
      documentation: '',
      invocation: 'instance',
      declaration: 'selectedItem UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 24,
      kind: 'field',
      owner: 'ListView',
      name: 'highlightMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'highlightMode HighlightMode',
      annotations: [],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 25,
      kind: 'field',
      owner: 'ListView',
      name: 'multiselect',
      documentation: '',
      invocation: 'instance',
      declaration: 'multiselect boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 26,
      kind: 'field',
      owner: 'ListView',
      name: 'clearSelectionOnDefocus',
      documentation: '',
      invocation: 'instance',
      declaration: 'clearSelectionOnDefocus boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 27,
      kind: 'field',
      owner: 'ListView',
      name: 'selectOnClickEnd',
      documentation: '',
      invocation: 'instance',
      declaration: 'selectOnClickEnd boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 28,
      kind: 'field',
      owner: 'ListView',
      name: 'hierarchyMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'hierarchyMode boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 29,
      kind: 'field',
      owner: 'ListView',
      name: 'baseIndent',
      documentation: '',
      invocation: 'instance',
      declaration: 'baseIndent integer',
      annotations: [],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 30,
      kind: 'value',
      owner: '',
      name: 'ListView',
      documentation: '',
      invocation: 'global',
      declaration: 'ListView = {}',
      annotations: ['@overload fun(): ListView'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 33,
      kind: 'function',
      owner: 'ListView',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'ListView.new() end',
      annotations: ['@return ListView'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 36,
      kind: 'function',
      owner: 'ListView',
      name: 'UpdateInternalLayout',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:UpdateInternalLayout() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 39,
      kind: 'function',
      owner: 'ListView',
      name: 'DisableInternalLayoutUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:DisableInternalLayoutUpdate() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 42,
      kind: 'function',
      owner: 'ListView',
      name: 'EnableInternalLayoutUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:EnableInternalLayoutUpdate() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 46,
      kind: 'function',
      owner: 'ListView',
      name: 'AddItem',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:AddItem(item) end',
      annotations: ['@param item UIElement', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 52,
      kind: 'function',
      owner: 'ListView',
      name: 'InsertItem',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:InsertItem(index, item, parentItem) end',
      annotations: [
        '@param index integer',
        '@param item UIElement',
        '@param parentItem? UIElement',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 57,
      kind: 'function',
      owner: 'ListView',
      name: 'RemoveItem',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:RemoveItem(item, index) end',
      annotations: ['@param item UIElement', '@param index? integer', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 61,
      kind: 'function',
      owner: 'ListView',
      name: 'RemoveItem',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:RemoveItem(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 64,
      kind: 'function',
      owner: 'ListView',
      name: 'RemoveAllItems',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:RemoveAllItems() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 68,
      kind: 'function',
      owner: 'ListView',
      name: 'SetSelection',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:SetSelection(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 72,
      kind: 'function',
      owner: 'ListView',
      name: 'SetSelections',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:SetSelections(indices) end',
      annotations: ['@param indices integer[]', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 76,
      kind: 'function',
      owner: 'ListView',
      name: 'AddSelection',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:AddSelection(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 80,
      kind: 'function',
      owner: 'ListView',
      name: 'RemoveSelection',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:RemoveSelection(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 84,
      kind: 'function',
      owner: 'ListView',
      name: 'ToggleSelection',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:ToggleSelection(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 89,
      kind: 'function',
      owner: 'ListView',
      name: 'ChangeSelection',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:ChangeSelection(delta, additive) end',
      annotations: ['@param delta integer', '@param additive? boolean', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 92,
      kind: 'function',
      owner: 'ListView',
      name: 'ClearSelection',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:ClearSelection() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 96,
      kind: 'function',
      owner: 'ListView',
      name: 'SetHighlightMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:SetHighlightMode(mode) end',
      annotations: ['@param mode HighlightMode', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 100,
      kind: 'function',
      owner: 'ListView',
      name: 'SetMultiselect',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:SetMultiselect(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 104,
      kind: 'function',
      owner: 'ListView',
      name: 'SetHierarchyMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:SetHierarchyMode(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 108,
      kind: 'function',
      owner: 'ListView',
      name: 'SetBaseIndent',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:SetBaseIndent(baseIndent) end',
      annotations: ['@param baseIndent integer', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 112,
      kind: 'function',
      owner: 'ListView',
      name: 'SetClearSelectionOnDefocus',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:SetClearSelectionOnDefocus(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 116,
      kind: 'function',
      owner: 'ListView',
      name: 'SetSelectOnClickEnd',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:SetSelectOnClickEnd(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 122,
      kind: 'function',
      owner: 'ListView',
      name: 'Expand',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:Expand(index, enable, recursive) end',
      annotations: [
        '@param index integer',
        '@param enable boolean',
        '@param recursive? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 127,
      kind: 'function',
      owner: 'ListView',
      name: 'ToggleExpand',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:ToggleExpand(index, recursive) end',
      annotations: ['@param index integer', '@param recursive? boolean', '@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 130,
      kind: 'function',
      owner: 'ListView',
      name: 'GetNumItems',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:GetNumItems() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 134,
      kind: 'function',
      owner: 'ListView',
      name: 'GetItem',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:GetItem(index) end',
      annotations: ['@param index integer', '@return UIElement'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 137,
      kind: 'function',
      owner: 'ListView',
      name: 'GetItems',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:GetItems() end',
      annotations: ['@return UIElement[]'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 141,
      kind: 'function',
      owner: 'ListView',
      name: 'FindItem',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:FindItem(item) end',
      annotations: ['@param item UIElement', '@return integer'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 144,
      kind: 'function',
      owner: 'ListView',
      name: 'GetSelection',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:GetSelection() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 147,
      kind: 'function',
      owner: 'ListView',
      name: 'GetSelections',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:GetSelections() end',
      annotations: ['@return integer[]'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 150,
      kind: 'function',
      owner: 'ListView',
      name: 'CopySelectedItemsToClipboard',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:CopySelectedItemsToClipboard() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 153,
      kind: 'function',
      owner: 'ListView',
      name: 'GetSelectedItem',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:GetSelectedItem() end',
      annotations: ['@return UIElement'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 156,
      kind: 'function',
      owner: 'ListView',
      name: 'GetSelectedItems',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:GetSelectedItems() end',
      annotations: ['@return UIElement[]'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 160,
      kind: 'function',
      owner: 'ListView',
      name: 'IsSelected',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:IsSelected(index) end',
      annotations: ['@param index integer', '@return boolean'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 164,
      kind: 'function',
      owner: 'ListView',
      name: 'IsExpanded',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:IsExpanded(index) end',
      annotations: ['@param index integer', '@return boolean'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 167,
      kind: 'function',
      owner: 'ListView',
      name: 'GetHighlightMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:GetHighlightMode() end',
      annotations: ['@return HighlightMode'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 170,
      kind: 'function',
      owner: 'ListView',
      name: 'GetMultiselect',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:GetMultiselect() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 173,
      kind: 'function',
      owner: 'ListView',
      name: 'GetClearSelectionOnDefocus',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:GetClearSelectionOnDefocus() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 176,
      kind: 'function',
      owner: 'ListView',
      name: 'GetSelectOnClickEnd',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:GetSelectOnClickEnd() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 179,
      kind: 'function',
      owner: 'ListView',
      name: 'GetHierarchyMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:GetHierarchyMode() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ListView.d.lua',
      line: 182,
      kind: 'function',
      owner: 'ListView',
      name: 'GetBaseIndent',
      documentation: '',
      invocation: 'instance',
      declaration: 'ListView:GetBaseIndent() end',
      annotations: ['@return integer'],
    },
  ]
}
