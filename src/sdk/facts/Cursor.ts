import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/Cursor
// --- CursorShape enum values
// ---@alias CursorShape integer
// ---@type CursorShape
// ---@type CursorShape
// ---@type CursorShape
// ---@type CursorShape
// ---@type CursorShape
// ---@type CursorShape
// ---@type CursorShape
// ---@type CursorShape
// ---@type CursorShape
// ---@type CursorShape
// ---@type CursorShape
// ---@type CursorShape
// ---@type CursorShape
// ---@class Cursor : BorderImage
// ---@overload fun(): Cursor
// ---@field shape string
// ---@field useSystemShapes boolean
// ---@return Cursor
// ---@param shape string
// ---@param image Image
// ---@param imageRect IntRect
// ---@param hotSpot IntVector2
// ---@return nil
// ---@param shape CursorShape
// ---@param image Image
// ---@param imageRect IntRect
// ---@param hotSpot IntVector2
// ---@return nil
// ---@param shape CursorShape
// ---@return nil
// ---@param shape string
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@return string
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Cursor.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'CursorShape',
      documentation: 'CursorShape enum values',
      invocation: 'global',
      declaration: 'CursorShape integer',
      annotations: [],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'CS_NORMAL',
      documentation: '',
      invocation: 'global',
      declaration: 'CS_NORMAL = 0',
      annotations: ['@type CursorShape'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'CS_IBEAM',
      documentation: '',
      invocation: 'global',
      declaration: 'CS_IBEAM = CS_IBEAM',
      annotations: ['@type CursorShape'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'CS_CROSS',
      documentation: '',
      invocation: 'global',
      declaration: 'CS_CROSS = CS_CROSS',
      annotations: ['@type CursorShape'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'CS_RESIZEVERTICAL',
      documentation: '',
      invocation: 'global',
      declaration: 'CS_RESIZEVERTICAL = CS_RESIZEVERTICAL',
      annotations: ['@type CursorShape'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'CS_RESIZEDIAGONAL_TOPRIGHT',
      documentation: '',
      invocation: 'global',
      declaration: 'CS_RESIZEDIAGONAL_TOPRIGHT = CS_RESIZEDIAGONAL_TOPRIGHT',
      annotations: ['@type CursorShape'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'CS_RESIZEHORIZONTAL',
      documentation: '',
      invocation: 'global',
      declaration: 'CS_RESIZEHORIZONTAL = CS_RESIZEHORIZONTAL',
      annotations: ['@type CursorShape'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'CS_RESIZEDIAGONAL_TOPLEFT',
      documentation: '',
      invocation: 'global',
      declaration: 'CS_RESIZEDIAGONAL_TOPLEFT = CS_RESIZEDIAGONAL_TOPLEFT',
      annotations: ['@type CursorShape'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 23,
      kind: 'value',
      owner: '',
      name: 'CS_RESIZE_ALL',
      documentation: '',
      invocation: 'global',
      declaration: 'CS_RESIZE_ALL = CS_RESIZE_ALL',
      annotations: ['@type CursorShape'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 25,
      kind: 'value',
      owner: '',
      name: 'CS_ACCEPTDROP',
      documentation: '',
      invocation: 'global',
      declaration: 'CS_ACCEPTDROP = CS_ACCEPTDROP',
      annotations: ['@type CursorShape'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 27,
      kind: 'value',
      owner: '',
      name: 'CS_REJECTDROP',
      documentation: '',
      invocation: 'global',
      declaration: 'CS_REJECTDROP = CS_REJECTDROP',
      annotations: ['@type CursorShape'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 29,
      kind: 'value',
      owner: '',
      name: 'CS_BUSY',
      documentation: '',
      invocation: 'global',
      declaration: 'CS_BUSY = CS_BUSY',
      annotations: ['@type CursorShape'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 31,
      kind: 'value',
      owner: '',
      name: 'CS_BUSY_ARROW',
      documentation: '',
      invocation: 'global',
      declaration: 'CS_BUSY_ARROW = CS_BUSY_ARROW',
      annotations: ['@type CursorShape'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 33,
      kind: 'value',
      owner: '',
      name: 'CS_MAX_SHAPES',
      documentation: '',
      invocation: 'global',
      declaration: 'CS_MAX_SHAPES = CS_MAX_SHAPES',
      annotations: ['@type CursorShape'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 35,
      kind: 'class',
      owner: '',
      name: 'Cursor',
      documentation: '',
      invocation: 'global',
      declaration: 'Cursor : BorderImage',
      annotations: [],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 37,
      kind: 'field',
      owner: 'Cursor',
      name: 'shape',
      documentation: '',
      invocation: 'instance',
      declaration: 'shape string',
      annotations: [],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 38,
      kind: 'field',
      owner: 'Cursor',
      name: 'useSystemShapes',
      documentation: '',
      invocation: 'instance',
      declaration: 'useSystemShapes boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 39,
      kind: 'value',
      owner: '',
      name: 'Cursor',
      documentation: '',
      invocation: 'global',
      declaration: 'Cursor = {}',
      annotations: ['@overload fun(): Cursor'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 42,
      kind: 'function',
      owner: 'Cursor',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Cursor.new() end',
      annotations: ['@return Cursor'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 49,
      kind: 'function',
      owner: 'Cursor',
      name: 'DefineShape',
      documentation: '',
      invocation: 'instance',
      declaration: 'Cursor:DefineShape(shape, image, imageRect, hotSpot) end',
      annotations: [
        '@param shape string',
        '@param image Image',
        '@param imageRect IntRect',
        '@param hotSpot IntVector2',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 56,
      kind: 'function',
      owner: 'Cursor',
      name: 'DefineShape',
      documentation: '',
      invocation: 'instance',
      declaration: 'Cursor:DefineShape(shape, image, imageRect, hotSpot) end',
      annotations: [
        '@param shape CursorShape',
        '@param image Image',
        '@param imageRect IntRect',
        '@param hotSpot IntVector2',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 60,
      kind: 'function',
      owner: 'Cursor',
      name: 'SetShape',
      documentation: '',
      invocation: 'instance',
      declaration: 'Cursor:SetShape(shape) end',
      annotations: ['@param shape CursorShape', '@return nil'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 64,
      kind: 'function',
      owner: 'Cursor',
      name: 'SetShape',
      documentation: '',
      invocation: 'instance',
      declaration: 'Cursor:SetShape(shape) end',
      annotations: ['@param shape string', '@return nil'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 68,
      kind: 'function',
      owner: 'Cursor',
      name: 'SetUseSystemShapes',
      documentation: '',
      invocation: 'instance',
      declaration: 'Cursor:SetUseSystemShapes(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 71,
      kind: 'function',
      owner: 'Cursor',
      name: 'GetShape',
      documentation: '',
      invocation: 'instance',
      declaration: 'Cursor:GetShape() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Cursor.d.lua',
      line: 74,
      kind: 'function',
      owner: 'Cursor',
      name: 'GetUseSystemShapes',
      documentation: '',
      invocation: 'instance',
      declaration: 'Cursor:GetUseSystemShapes() end',
      annotations: ['@return boolean'],
    },
  ]
}
