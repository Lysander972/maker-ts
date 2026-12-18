import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/UI
// --- FontHintLevel enum values
// ---@alias FontHintLevel integer
// ---@type FontHintLevel
// ---@type FontHintLevel
// ---@type FontHintLevel
// ---@class UI : Object
// ---@field root UIElement
// ---@field rootModalElement UIElement
// ---@field cursor Cursor
// ---@field cursorPosition IntVector2
// ---@field focusElement UIElement
// ---@field frontElement UIElement
// ---@field clipboardText string
// ---@field doubleClickInterval number
// ---@field dragBeginInterval number
// ---@field dragBeginDistance integer
// ---@field defaultToolTipDelay number
// ---@field maxFontTextureSize integer
// ---@field nonFocusedMouseWheel boolean
// ---@field useSystemClipboard boolean
// ---@field useScreenKeyboard boolean
// ---@field useMutableGlyphs boolean
// ---@field forceAutoHint boolean
// ---@field fontHintLevel FontHintLevel
// ---@field fontSubpixelThreshold number
// ---@field fontOversampling integer
// ---@field modalElement boolean
// ---@field scale Vector2
// ---@field customSize IntVector2
// ---@param cursor Cursor
// ---@return nil
// ---@param element UIElement
// ---@param byKey? boolean
// ---@return nil
// ---@param modalElement UIElement
// ---@param enable boolean
// ---@return boolean
// ---@return nil
// ---@param element UIElement
// ---@return nil
// ---@param source File
// ---@param styleFile? XMLFile
// ---@return UIElement
// ---@param fileName string
// ---@param styleFile? XMLFile
// ---@return UIElement
// ---@param file XMLFile
// ---@param styleFile? XMLFile
// ---@return UIElement
// ---@param dest Serializer
// ---@param element UIElement
// ---@return boolean
// ---@param text string
// ---@return nil
// ---@param interval number
// ---@return nil
// ---@param pixels number
// ---@return nil
// ---@param interval number
// ---@return nil
// ---@param pixels integer
// ---@return nil
// ---@param delay number
// ---@return nil
// ---@param size integer
// ---@return nil
// ---@param nonFocusedMouseWheel boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param level FontHintLevel
// ---@return nil
// ---@param threshold number
// ---@return nil
// ---@param limit integer
// ---@return nil
// ---@param scale Vector2
// ---@return nil
// ---@param width number
// ---@return nil
// ---@param height number
// ---@return nil
// ---@param size IntVector2
// ---@return nil
// ---@param width integer
// ---@param height integer
// ---@return nil
// ---@return UIElement
// ---@return UIElement
// ---@return Cursor
// ---@return IntVector2
// ---@param position IntVector2
// ---@param enabledOnly? boolean
// ---@return UIElement
// ---@param x integer
// ---@param y integer
// ---@param enabledOnly? boolean
// ---@return UIElement
// ---@return UIElement
// ---@return UIElement
// ---@param index integer
// ---@return UIElement
// ---@return string
// ---@return number
// ---@return number
// ---@return number
// ---@return integer
// ---@return number
// ---@return integer
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return FontHintLevel
// ---@return number
// ---@return integer
// ---@return boolean
// ---@return boolean
// ---@return Vector2
// ---@return IntVector2
// -- Global functions
// ---@return UI
// -- Global variables
// ---@type UI
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/UI.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'FontHintLevel',
      documentation: 'FontHintLevel enum values',
      invocation: 'global',
      declaration: 'FontHintLevel integer',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'FONT_HINT_LEVEL_NONE',
      documentation: '',
      invocation: 'global',
      declaration: 'FONT_HINT_LEVEL_NONE = 0',
      annotations: ['@type FontHintLevel'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'FONT_HINT_LEVEL_LIGHT',
      documentation: '',
      invocation: 'global',
      declaration: 'FONT_HINT_LEVEL_LIGHT = FONT_HINT_LEVEL_LIGHT',
      annotations: ['@type FontHintLevel'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'FONT_HINT_LEVEL_NORMAL',
      documentation: '',
      invocation: 'global',
      declaration: 'FONT_HINT_LEVEL_NORMAL = FONT_HINT_LEVEL_NORMAL',
      annotations: ['@type FontHintLevel'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 15,
      kind: 'class',
      owner: '',
      name: 'UI',
      documentation: '',
      invocation: 'global',
      declaration: 'UI : Object',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 16,
      kind: 'field',
      owner: 'UI',
      name: 'root',
      documentation: '',
      invocation: 'instance',
      declaration: 'root UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 17,
      kind: 'field',
      owner: 'UI',
      name: 'rootModalElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'rootModalElement UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 18,
      kind: 'field',
      owner: 'UI',
      name: 'cursor',
      documentation: '',
      invocation: 'instance',
      declaration: 'cursor Cursor',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 19,
      kind: 'field',
      owner: 'UI',
      name: 'cursorPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'cursorPosition IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 20,
      kind: 'field',
      owner: 'UI',
      name: 'focusElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'focusElement UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 21,
      kind: 'field',
      owner: 'UI',
      name: 'frontElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'frontElement UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 22,
      kind: 'field',
      owner: 'UI',
      name: 'clipboardText',
      documentation: '',
      invocation: 'instance',
      declaration: 'clipboardText string',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 23,
      kind: 'field',
      owner: 'UI',
      name: 'doubleClickInterval',
      documentation: '',
      invocation: 'instance',
      declaration: 'doubleClickInterval number',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 24,
      kind: 'field',
      owner: 'UI',
      name: 'dragBeginInterval',
      documentation: '',
      invocation: 'instance',
      declaration: 'dragBeginInterval number',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 25,
      kind: 'field',
      owner: 'UI',
      name: 'dragBeginDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'dragBeginDistance integer',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 26,
      kind: 'field',
      owner: 'UI',
      name: 'defaultToolTipDelay',
      documentation: '',
      invocation: 'instance',
      declaration: 'defaultToolTipDelay number',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 27,
      kind: 'field',
      owner: 'UI',
      name: 'maxFontTextureSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxFontTextureSize integer',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 28,
      kind: 'field',
      owner: 'UI',
      name: 'nonFocusedMouseWheel',
      documentation: '',
      invocation: 'instance',
      declaration: 'nonFocusedMouseWheel boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 29,
      kind: 'field',
      owner: 'UI',
      name: 'useSystemClipboard',
      documentation: '',
      invocation: 'instance',
      declaration: 'useSystemClipboard boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 30,
      kind: 'field',
      owner: 'UI',
      name: 'useScreenKeyboard',
      documentation: '',
      invocation: 'instance',
      declaration: 'useScreenKeyboard boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 31,
      kind: 'field',
      owner: 'UI',
      name: 'useMutableGlyphs',
      documentation: '',
      invocation: 'instance',
      declaration: 'useMutableGlyphs boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 32,
      kind: 'field',
      owner: 'UI',
      name: 'forceAutoHint',
      documentation: '',
      invocation: 'instance',
      declaration: 'forceAutoHint boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 33,
      kind: 'field',
      owner: 'UI',
      name: 'fontHintLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'fontHintLevel FontHintLevel',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 34,
      kind: 'field',
      owner: 'UI',
      name: 'fontSubpixelThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'fontSubpixelThreshold number',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 35,
      kind: 'field',
      owner: 'UI',
      name: 'fontOversampling',
      documentation: '',
      invocation: 'instance',
      declaration: 'fontOversampling integer',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 36,
      kind: 'field',
      owner: 'UI',
      name: 'modalElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'modalElement boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 37,
      kind: 'field',
      owner: 'UI',
      name: 'scale',
      documentation: '',
      invocation: 'instance',
      declaration: 'scale Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 38,
      kind: 'field',
      owner: 'UI',
      name: 'customSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'customSize IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 39,
      kind: 'value',
      owner: '',
      name: 'UI',
      documentation: '',
      invocation: 'global',
      declaration: 'UI = {}',
      annotations: [],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 43,
      kind: 'function',
      owner: 'UI',
      name: 'SetCursor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetCursor(cursor) end',
      annotations: ['@param cursor Cursor', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 48,
      kind: 'function',
      owner: 'UI',
      name: 'SetFocusElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetFocusElement(element, byKey) end',
      annotations: ['@param element UIElement', '@param byKey? boolean', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 53,
      kind: 'function',
      owner: 'UI',
      name: 'SetModalElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetModalElement(modalElement, enable) end',
      annotations: ['@param modalElement UIElement', '@param enable boolean', '@return boolean'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 56,
      kind: 'function',
      owner: 'UI',
      name: 'Clear',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:Clear() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 60,
      kind: 'function',
      owner: 'UI',
      name: 'DebugDraw',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:DebugDraw(element) end',
      annotations: ['@param element UIElement', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 65,
      kind: 'function',
      owner: 'UI',
      name: 'LoadLayout',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:LoadLayout(source, styleFile) end',
      annotations: ['@param source File', '@param styleFile? XMLFile', '@return UIElement'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 70,
      kind: 'function',
      owner: 'UI',
      name: 'LoadLayout',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:LoadLayout(fileName, styleFile) end',
      annotations: ['@param fileName string', '@param styleFile? XMLFile', '@return UIElement'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 75,
      kind: 'function',
      owner: 'UI',
      name: 'LoadLayout',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:LoadLayout(file, styleFile) end',
      annotations: ['@param file XMLFile', '@param styleFile? XMLFile', '@return UIElement'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 80,
      kind: 'function',
      owner: 'UI',
      name: 'SaveLayout',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SaveLayout(dest, element) end',
      annotations: ['@param dest Serializer', '@param element UIElement', '@return boolean'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 84,
      kind: 'function',
      owner: 'UI',
      name: 'SetClipboardText',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetClipboardText(text) end',
      annotations: ['@param text string', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 88,
      kind: 'function',
      owner: 'UI',
      name: 'SetDoubleClickInterval',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetDoubleClickInterval(interval) end',
      annotations: ['@param interval number', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 92,
      kind: 'function',
      owner: 'UI',
      name: 'SetMaxDoubleClickDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetMaxDoubleClickDistance(pixels) end',
      annotations: ['@param pixels number', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 96,
      kind: 'function',
      owner: 'UI',
      name: 'SetDragBeginInterval',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetDragBeginInterval(interval) end',
      annotations: ['@param interval number', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 100,
      kind: 'function',
      owner: 'UI',
      name: 'SetDragBeginDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetDragBeginDistance(pixels) end',
      annotations: ['@param pixels integer', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 104,
      kind: 'function',
      owner: 'UI',
      name: 'SetDefaultToolTipDelay',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetDefaultToolTipDelay(delay) end',
      annotations: ['@param delay number', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 108,
      kind: 'function',
      owner: 'UI',
      name: 'SetMaxFontTextureSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetMaxFontTextureSize(size) end',
      annotations: ['@param size integer', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 112,
      kind: 'function',
      owner: 'UI',
      name: 'SetNonFocusedMouseWheel',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetNonFocusedMouseWheel(nonFocusedMouseWheel) end',
      annotations: ['@param nonFocusedMouseWheel boolean', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 116,
      kind: 'function',
      owner: 'UI',
      name: 'SetUseSystemClipboard',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetUseSystemClipboard(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 120,
      kind: 'function',
      owner: 'UI',
      name: 'SetUseScreenKeyboard',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetUseScreenKeyboard(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 124,
      kind: 'function',
      owner: 'UI',
      name: 'SetUseMutableGlyphs',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetUseMutableGlyphs(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 128,
      kind: 'function',
      owner: 'UI',
      name: 'SetForceAutoHint',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetForceAutoHint(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 132,
      kind: 'function',
      owner: 'UI',
      name: 'SetFontHintLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetFontHintLevel(level) end',
      annotations: ['@param level FontHintLevel', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 136,
      kind: 'function',
      owner: 'UI',
      name: 'SetFontSubpixelThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetFontSubpixelThreshold(threshold) end',
      annotations: ['@param threshold number', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 140,
      kind: 'function',
      owner: 'UI',
      name: 'SetFontOversampling',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetFontOversampling(limit) end',
      annotations: ['@param limit integer', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 144,
      kind: 'function',
      owner: 'UI',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetScale(scale) end',
      annotations: ['@param scale Vector2', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 148,
      kind: 'function',
      owner: 'UI',
      name: 'SetWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetWidth(width) end',
      annotations: ['@param width number', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 152,
      kind: 'function',
      owner: 'UI',
      name: 'SetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetHeight(height) end',
      annotations: ['@param height number', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 156,
      kind: 'function',
      owner: 'UI',
      name: 'SetCustomSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetCustomSize(size) end',
      annotations: ['@param size IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 161,
      kind: 'function',
      owner: 'UI',
      name: 'SetCustomSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:SetCustomSize(width, height) end',
      annotations: ['@param width integer', '@param height integer', '@return nil'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 164,
      kind: 'function',
      owner: 'UI',
      name: 'GetRoot',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetRoot() end',
      annotations: ['@return UIElement'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 167,
      kind: 'function',
      owner: 'UI',
      name: 'GetRootModalElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetRootModalElement() end',
      annotations: ['@return UIElement'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 170,
      kind: 'function',
      owner: 'UI',
      name: 'GetCursor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetCursor() end',
      annotations: ['@return Cursor'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 173,
      kind: 'function',
      owner: 'UI',
      name: 'GetCursorPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetCursorPosition() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 178,
      kind: 'function',
      owner: 'UI',
      name: 'GetElementAt',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetElementAt(position, enabledOnly) end',
      annotations: [
        '@param position IntVector2',
        '@param enabledOnly? boolean',
        '@return UIElement',
      ],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 184,
      kind: 'function',
      owner: 'UI',
      name: 'GetElementAt',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetElementAt(x, y, enabledOnly) end',
      annotations: [
        '@param x integer',
        '@param y integer',
        '@param enabledOnly? boolean',
        '@return UIElement',
      ],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 187,
      kind: 'function',
      owner: 'UI',
      name: 'GetFocusElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetFocusElement() end',
      annotations: ['@return UIElement'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 190,
      kind: 'function',
      owner: 'UI',
      name: 'GetFrontElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetFrontElement() end',
      annotations: ['@return UIElement'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 194,
      kind: 'function',
      owner: 'UI',
      name: 'GetDragElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetDragElement(index) end',
      annotations: ['@param index integer', '@return UIElement'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 197,
      kind: 'function',
      owner: 'UI',
      name: 'GetClipboardText',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetClipboardText() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 200,
      kind: 'function',
      owner: 'UI',
      name: 'GetDoubleClickInterval',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetDoubleClickInterval() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 203,
      kind: 'function',
      owner: 'UI',
      name: 'GetMaxDoubleClickDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetMaxDoubleClickDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 206,
      kind: 'function',
      owner: 'UI',
      name: 'GetDragBeginInterval',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetDragBeginInterval() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 209,
      kind: 'function',
      owner: 'UI',
      name: 'GetDragBeginDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetDragBeginDistance() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 212,
      kind: 'function',
      owner: 'UI',
      name: 'GetDefaultToolTipDelay',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetDefaultToolTipDelay() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 215,
      kind: 'function',
      owner: 'UI',
      name: 'GetMaxFontTextureSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetMaxFontTextureSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 218,
      kind: 'function',
      owner: 'UI',
      name: 'IsNonFocusedMouseWheel',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:IsNonFocusedMouseWheel() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 221,
      kind: 'function',
      owner: 'UI',
      name: 'GetUseSystemClipboard',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetUseSystemClipboard() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 224,
      kind: 'function',
      owner: 'UI',
      name: 'GetUseScreenKeyboard',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetUseScreenKeyboard() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 227,
      kind: 'function',
      owner: 'UI',
      name: 'GetUseMutableGlyphs',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetUseMutableGlyphs() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 230,
      kind: 'function',
      owner: 'UI',
      name: 'GetForceAutoHint',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetForceAutoHint() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 233,
      kind: 'function',
      owner: 'UI',
      name: 'GetFontHintLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetFontHintLevel() end',
      annotations: ['@return FontHintLevel'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 236,
      kind: 'function',
      owner: 'UI',
      name: 'GetFontSubpixelThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetFontSubpixelThreshold() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 239,
      kind: 'function',
      owner: 'UI',
      name: 'GetFontOversampling',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetFontOversampling() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 242,
      kind: 'function',
      owner: 'UI',
      name: 'HasModalElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:HasModalElement() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 245,
      kind: 'function',
      owner: 'UI',
      name: 'IsDragging',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:IsDragging() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 248,
      kind: 'function',
      owner: 'UI',
      name: 'GetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetScale() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 251,
      kind: 'function',
      owner: 'UI',
      name: 'GetCustomSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UI:GetCustomSize() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 256,
      kind: 'function',
      owner: '',
      name: 'GetUI',
      documentation: '',
      invocation: 'global',
      declaration: 'GetUI() end',
      annotations: ['@return UI'],
    },
    {
      source: '.emmylua/UI.d.lua',
      line: 260,
      kind: 'value',
      owner: '',
      name: 'ui',
      documentation: '',
      invocation: 'global',
      declaration: 'ui = nil',
      annotations: ['@type UI'],
    },
  ]
}
