import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/UISelectable
// ---@class UISelectable : UIElement
// ---@overload fun(): UISelectable
// ---@field selectionColor Color
// ---@field hoverColor Color
// ---@return UISelectable
// ---@param color Color
// ---@return nil
// ---@param color Color
// ---@return nil
// ---@return Color
// ---@return Color
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/UISelectable.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'UISelectable',
      documentation: '',
      invocation: 'global',
      declaration: 'UISelectable : UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/UISelectable.d.lua',
      line: 7,
      kind: 'field',
      owner: 'UISelectable',
      name: 'selectionColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'selectionColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/UISelectable.d.lua',
      line: 8,
      kind: 'field',
      owner: 'UISelectable',
      name: 'hoverColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'hoverColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/UISelectable.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'UISelectable',
      documentation: '',
      invocation: 'global',
      declaration: 'UISelectable = {}',
      annotations: ['@overload fun(): UISelectable'],
    },
    {
      source: '.emmylua/UISelectable.d.lua',
      line: 12,
      kind: 'function',
      owner: 'UISelectable',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'UISelectable.new() end',
      annotations: ['@return UISelectable'],
    },
    {
      source: '.emmylua/UISelectable.d.lua',
      line: 16,
      kind: 'function',
      owner: 'UISelectable',
      name: 'SetSelectionColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UISelectable:SetSelectionColor(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/UISelectable.d.lua',
      line: 20,
      kind: 'function',
      owner: 'UISelectable',
      name: 'SetHoverColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UISelectable:SetHoverColor(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/UISelectable.d.lua',
      line: 23,
      kind: 'function',
      owner: 'UISelectable',
      name: 'GetSelectionColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UISelectable:GetSelectionColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/UISelectable.d.lua',
      line: 26,
      kind: 'function',
      owner: 'UISelectable',
      name: 'GetHoverColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UISelectable:GetHoverColor() end',
      annotations: ['@return Color'],
    },
  ]
}
