import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Rect
// ---@class Rect
// ---@overload fun(rect: Rect): Rect
// ---@overload fun(min: Vector2, max: Vector2): Rect
// ---@overload fun(left: number, top: number, right: number, bottom: number): Rect
// ---@overload fun(vector: Vector4): Rect
// ---@overload fun(): Rect
// ---@field min Vector2
// ---@field max Vector2
// ---@field FULL Rect
// ---@field POSITIVE Rect
// ---@field ZERO Rect
// ---@field center Vector2
// ---@field size Vector2
// ---@field halfSize Vector2
// ---@operator eq(Rect): boolean
// ---@overload fun(self: Rect, rect: Rect): Rect
// ---@overload fun(rect: Rect): Rect
// ---@overload fun(self: Rect, min: Vector2, max: Vector2): Rect
// ---@overload fun(min: Vector2, max: Vector2): Rect
// ---@overload fun(self: Rect, left: number, top: number, right: number, bottom: number): Rect
// ---@overload fun(left: number, top: number, right: number, bottom: number): Rect
// ---@overload fun(self: Rect, vector: Vector4): Rect
// ---@overload fun(vector: Vector4): Rect
// ---@return Rect
// ---@param rect Rect
// ---@return nil
// ---@param min Vector2
// ---@param max Vector2
// ---@return nil
// ---@param point Vector2
// ---@return nil
// ---@param point Vector2
// ---@return nil
// ---@param rect Rect
// ---@return nil
// ---@return nil
// ---@param rect Rect
// ---@return nil
// ---@return boolean
// ---@return Vector2
// ---@return Vector2
// ---@return Vector2
// ---@param rhs Rect
// ---@return boolean
// ---@param point Vector2
// ---@return Intersection
// ---@param rect Rect
// ---@return Intersection
// ---@return Vector4
// ---@return string
// ---@class IntRect
// ---@overload fun(left: integer, top: integer, right: integer, bottom: integer): IntRect
// ---@overload fun(min: IntVector2, max: IntVector2): IntRect
// ---@overload fun(): IntRect
// ---@field left integer
// ---@field top integer
// ---@field right integer
// ---@field bottom integer
// ---@field ZERO IntRect
// ---@field size IntVector2
// ---@field width integer
// ---@field height integer
// ---@operator eq(IntRect): boolean
// ---@overload fun(self: IntRect, left: integer, top: integer, right: integer, bottom: integer): IntRect
// ---@overload fun(left: integer, top: integer, right: integer, bottom: integer): IntRect
// ---@overload fun(self: IntRect, min: IntVector2, max: IntVector2): IntRect
// ---@overload fun(min: IntVector2, max: IntVector2): IntRect
// ---@return IntRect
// ---@return IntVector2
// ---@return integer
// ---@return integer
// ---@param point IntVector2
// ---@return Intersection
// ---@param rect IntRect
// ---@return nil
// ---@param rect IntRect
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Rect.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Rect',
      documentation: '',
      invocation: 'global',
      declaration: 'Rect',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Rect',
      name: 'min',
      documentation: '',
      invocation: 'instance',
      declaration: 'min Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Rect',
      name: 'max',
      documentation: '',
      invocation: 'instance',
      declaration: 'max Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Rect',
      name: 'FULL',
      documentation: '',
      invocation: 'instance',
      declaration: 'FULL Rect',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Rect',
      name: 'POSITIVE',
      documentation: '',
      invocation: 'instance',
      declaration: 'POSITIVE Rect',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Rect',
      name: 'ZERO',
      documentation: '',
      invocation: 'instance',
      declaration: 'ZERO Rect',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Rect',
      name: 'center',
      documentation: '',
      invocation: 'instance',
      declaration: 'center Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Rect',
      name: 'size',
      documentation: '',
      invocation: 'instance',
      declaration: 'size Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Rect',
      name: 'halfSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'halfSize Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 19,
      kind: 'operator',
      owner: 'Rect',
      name: 'eq(Rect)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(Rect): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 20,
      kind: 'value',
      owner: '',
      name: 'Rect',
      documentation: '',
      invocation: 'global',
      declaration: 'Rect = {}',
      annotations: [
        '@overload fun(rect: Rect): Rect',
        '@overload fun(min: Vector2, max: Vector2): Rect',
        '@overload fun(left: number, top: number, right: number, bottom: number): Rect',
        '@overload fun(vector: Vector4): Rect',
        '@overload fun(): Rect',
      ],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 31,
      kind: 'function',
      owner: 'Rect',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Rect.new() end',
      annotations: [
        '@overload fun(self: Rect, rect: Rect): Rect',
        '@overload fun(rect: Rect): Rect',
        '@overload fun(self: Rect, min: Vector2, max: Vector2): Rect',
        '@overload fun(min: Vector2, max: Vector2): Rect',
        '@overload fun(self: Rect, left: number, top: number, right: number, bottom: number): Rect',
        '@overload fun(left: number, top: number, right: number, bottom: number): Rect',
        '@overload fun(self: Rect, vector: Vector4): Rect',
        '@overload fun(vector: Vector4): Rect',
        '@return Rect',
      ],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 35,
      kind: 'function',
      owner: 'Rect',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:Define(rect) end',
      annotations: ['@param rect Rect', '@return nil'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 40,
      kind: 'function',
      owner: 'Rect',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:Define(min, max) end',
      annotations: ['@param min Vector2', '@param max Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 44,
      kind: 'function',
      owner: 'Rect',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:Define(point) end',
      annotations: ['@param point Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 48,
      kind: 'function',
      owner: 'Rect',
      name: 'Merge',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:Merge(point) end',
      annotations: ['@param point Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 52,
      kind: 'function',
      owner: 'Rect',
      name: 'Merge',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:Merge(rect) end',
      annotations: ['@param rect Rect', '@return nil'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 55,
      kind: 'function',
      owner: 'Rect',
      name: 'Clear',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:Clear() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 59,
      kind: 'function',
      owner: 'Rect',
      name: 'Clip',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:Clip(rect) end',
      annotations: ['@param rect Rect', '@return nil'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 62,
      kind: 'function',
      owner: 'Rect',
      name: 'Defined',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:Defined() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 65,
      kind: 'function',
      owner: 'Rect',
      name: 'Center',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:Center() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 68,
      kind: 'function',
      owner: 'Rect',
      name: 'Size',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:Size() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 71,
      kind: 'function',
      owner: 'Rect',
      name: 'HalfSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:HalfSize() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 75,
      kind: 'function',
      owner: 'Rect',
      name: 'Equals',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:Equals(rhs) end',
      annotations: ['@param rhs Rect', '@return boolean'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 79,
      kind: 'function',
      owner: 'Rect',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:IsInside(point) end',
      annotations: ['@param point Vector2', '@return Intersection'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 83,
      kind: 'function',
      owner: 'Rect',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:IsInside(rect) end',
      annotations: ['@param rect Rect', '@return Intersection'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 86,
      kind: 'function',
      owner: 'Rect',
      name: 'ToVector4',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:ToVector4() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 89,
      kind: 'function',
      owner: 'Rect',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'Rect:ToString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 92,
      kind: 'class',
      owner: '',
      name: 'IntRect',
      documentation: '',
      invocation: 'global',
      declaration: 'IntRect',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 96,
      kind: 'field',
      owner: 'IntRect',
      name: 'left',
      documentation: '',
      invocation: 'instance',
      declaration: 'left integer',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 97,
      kind: 'field',
      owner: 'IntRect',
      name: 'top',
      documentation: '',
      invocation: 'instance',
      declaration: 'top integer',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 98,
      kind: 'field',
      owner: 'IntRect',
      name: 'right',
      documentation: '',
      invocation: 'instance',
      declaration: 'right integer',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 99,
      kind: 'field',
      owner: 'IntRect',
      name: 'bottom',
      documentation: '',
      invocation: 'instance',
      declaration: 'bottom integer',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 100,
      kind: 'field',
      owner: 'IntRect',
      name: 'ZERO',
      documentation: '',
      invocation: 'instance',
      declaration: 'ZERO IntRect',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 101,
      kind: 'field',
      owner: 'IntRect',
      name: 'size',
      documentation: '',
      invocation: 'instance',
      declaration: 'size IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 102,
      kind: 'field',
      owner: 'IntRect',
      name: 'width',
      documentation: '',
      invocation: 'instance',
      declaration: 'width integer',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 103,
      kind: 'field',
      owner: 'IntRect',
      name: 'height',
      documentation: '',
      invocation: 'instance',
      declaration: 'height integer',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 104,
      kind: 'operator',
      owner: 'IntRect',
      name: 'eq(IntRect)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(IntRect): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 105,
      kind: 'value',
      owner: '',
      name: 'IntRect',
      documentation: '',
      invocation: 'global',
      declaration: 'IntRect = {}',
      annotations: [
        '@overload fun(left: integer, top: integer, right: integer, bottom: integer): IntRect',
        '@overload fun(min: IntVector2, max: IntVector2): IntRect',
        '@overload fun(): IntRect',
      ],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 112,
      kind: 'function',
      owner: 'IntRect',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'IntRect.new() end',
      annotations: [
        '@overload fun(self: IntRect, left: integer, top: integer, right: integer, bottom: integer): IntRect',
        '@overload fun(left: integer, top: integer, right: integer, bottom: integer): IntRect',
        '@overload fun(self: IntRect, min: IntVector2, max: IntVector2): IntRect',
        '@overload fun(min: IntVector2, max: IntVector2): IntRect',
        '@return IntRect',
      ],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 115,
      kind: 'function',
      owner: 'IntRect',
      name: 'Size',
      documentation: '',
      invocation: 'instance',
      declaration: 'IntRect:Size() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 118,
      kind: 'function',
      owner: 'IntRect',
      name: 'Width',
      documentation: '',
      invocation: 'instance',
      declaration: 'IntRect:Width() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 121,
      kind: 'function',
      owner: 'IntRect',
      name: 'Height',
      documentation: '',
      invocation: 'instance',
      declaration: 'IntRect:Height() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 125,
      kind: 'function',
      owner: 'IntRect',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'IntRect:IsInside(point) end',
      annotations: ['@param point IntVector2', '@return Intersection'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 129,
      kind: 'function',
      owner: 'IntRect',
      name: 'Clip',
      documentation: '',
      invocation: 'instance',
      declaration: 'IntRect:Clip(rect) end',
      annotations: ['@param rect IntRect', '@return nil'],
    },
    {
      source: '.emmylua/Rect.d.lua',
      line: 133,
      kind: 'function',
      owner: 'IntRect',
      name: 'Merge',
      documentation: '',
      invocation: 'instance',
      declaration: 'IntRect:Merge(rect) end',
      annotations: ['@param rect IntRect', '@return nil'],
    },
  ]
}
