import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/Menu
// ---@class Menu : Button
// ---@overload fun(): Menu
// ---@field popup UIElement
// ---@field popupOffset IntVector2
// ---@field showPopup boolean
// ---@field acceleratorKey integer
// ---@field acceleratorQualifiers integer
// ---@return Menu
// ---@param element UIElement
// ---@return nil
// ---@param offset IntVector2
// ---@return nil
// ---@param x integer
// ---@param y integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param key integer
// ---@param qualifiers integer
// ---@return nil
// ---@return UIElement
// ---@return IntVector2
// ---@return boolean
// ---@return integer
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Menu.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Menu',
      documentation: '',
      invocation: 'global',
      declaration: 'Menu : Button',
      annotations: [],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Menu',
      name: 'popup',
      documentation: '',
      invocation: 'instance',
      declaration: 'popup UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Menu',
      name: 'popupOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'popupOffset IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Menu',
      name: 'showPopup',
      documentation: '',
      invocation: 'instance',
      declaration: 'showPopup boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Menu',
      name: 'acceleratorKey',
      documentation: '',
      invocation: 'instance',
      declaration: 'acceleratorKey integer',
      annotations: [],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Menu',
      name: 'acceleratorQualifiers',
      documentation: '',
      invocation: 'instance',
      declaration: 'acceleratorQualifiers integer',
      annotations: [],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 12,
      kind: 'value',
      owner: '',
      name: 'Menu',
      documentation: '',
      invocation: 'global',
      declaration: 'Menu = {}',
      annotations: ['@overload fun(): Menu'],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 15,
      kind: 'function',
      owner: 'Menu',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Menu.new() end',
      annotations: ['@return Menu'],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 19,
      kind: 'function',
      owner: 'Menu',
      name: 'SetPopup',
      documentation: '',
      invocation: 'instance',
      declaration: 'Menu:SetPopup(element) end',
      annotations: ['@param element UIElement', '@return nil'],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 23,
      kind: 'function',
      owner: 'Menu',
      name: 'SetPopupOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Menu:SetPopupOffset(offset) end',
      annotations: ['@param offset IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Menu',
      name: 'SetPopupOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Menu:SetPopupOffset(x, y) end',
      annotations: ['@param x integer', '@param y integer', '@return nil'],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 32,
      kind: 'function',
      owner: 'Menu',
      name: 'ShowPopup',
      documentation: '',
      invocation: 'instance',
      declaration: 'Menu:ShowPopup(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 37,
      kind: 'function',
      owner: 'Menu',
      name: 'SetAccelerator',
      documentation: '',
      invocation: 'instance',
      declaration: 'Menu:SetAccelerator(key, qualifiers) end',
      annotations: ['@param key integer', '@param qualifiers integer', '@return nil'],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 40,
      kind: 'function',
      owner: 'Menu',
      name: 'GetPopup',
      documentation: '',
      invocation: 'instance',
      declaration: 'Menu:GetPopup() end',
      annotations: ['@return UIElement'],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 43,
      kind: 'function',
      owner: 'Menu',
      name: 'GetPopupOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'Menu:GetPopupOffset() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 46,
      kind: 'function',
      owner: 'Menu',
      name: 'GetShowPopup',
      documentation: '',
      invocation: 'instance',
      declaration: 'Menu:GetShowPopup() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 49,
      kind: 'function',
      owner: 'Menu',
      name: 'GetAcceleratorKey',
      documentation: '',
      invocation: 'instance',
      declaration: 'Menu:GetAcceleratorKey() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Menu.d.lua',
      line: 52,
      kind: 'function',
      owner: 'Menu',
      name: 'GetAcceleratorQualifiers',
      documentation: '',
      invocation: 'instance',
      declaration: 'Menu:GetAcceleratorQualifiers() end',
      annotations: ['@return integer'],
    },
  ]
}
