import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Color
// ---@class Color
// ---@overload fun(color: Color): Color
// ---@overload fun(color: Color, a: number): Color
// ---@overload fun(r: number, g: number, b: number): Color
// ---@overload fun(r: number, g: number, b: number, a: number): Color
// ---@overload fun(): Color
// ---@field r number
// ---@field g number
// ---@field b number
// ---@field a number
// ---@field sumRGB number
// ---@field average number
// ---@field luma number
// ---@field chroma number
// ---@field hue number
// ---@field saturationHSL number
// ---@field saturationHSV number
// ---@field value number
// ---@field lightness number
// ---@field maxRGB number
// ---@field minRGB number
// ---@field range number
// ---@field abs Color
// ---@field WHITE Color
// ---@field GRAY Color
// ---@field BLACK Color
// ---@field RED Color
// ---@field GREEN Color
// ---@field BLUE Color
// ---@field CYAN Color
// ---@field MAGENTA Color
// ---@field YELLOW Color
// ---@field TRANSPARENT_BLACK Color
// ---@operator eq(Color): boolean
// ---@operator mul(number): Color
// ---@operator add(Color): Color
// ---@operator unm: Color
// ---@operator sub(Color): Color
// ---@overload fun(self: Color, color: Color): Color
// ---@overload fun(color: Color): Color
// ---@overload fun(self: Color, color: Color, a: number): Color
// ---@overload fun(color: Color, a: number): Color
// ---@overload fun(self: Color, r: number, g: number, b: number): Color
// ---@overload fun(r: number, g: number, b: number): Color
// ---@overload fun(self: Color, r: number, g: number, b: number, a: number): Color
// ---@overload fun(r: number, g: number, b: number, a: number): Color
// ---@return Color
// ---@return integer
// ---@return Vector3
// ---@return Vector3
// ---@param color integer
// ---@return nil
// ---@param h number
// ---@param s number
// ---@param l number
// ---@param a number
// ---@return nil
// ---@param h number
// ---@param s number
// ---@param v number
// ---@param a number
// ---@return nil
// ---@return Vector3
// ---@return Vector4
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@param clipAlpha? boolean
// ---@return nil
// ---@param invertAlpha? boolean
// ---@return nil
// ---@param rhs Color
// ---@param t number
// ---@return Color
// ---@return Color
// ---@param rhs Color
// ---@return boolean
// ---@return string
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Color.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Color',
      documentation: '',
      invocation: 'global',
      declaration: 'Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Color',
      name: 'r',
      documentation: '',
      invocation: 'instance',
      declaration: 'r number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Color',
      name: 'g',
      documentation: '',
      invocation: 'instance',
      declaration: 'g number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Color',
      name: 'b',
      documentation: '',
      invocation: 'instance',
      declaration: 'b number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Color',
      name: 'a',
      documentation: '',
      invocation: 'instance',
      declaration: 'a number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Color',
      name: 'sumRGB',
      documentation: '',
      invocation: 'instance',
      declaration: 'sumRGB number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Color',
      name: 'average',
      documentation: '',
      invocation: 'instance',
      declaration: 'average number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Color',
      name: 'luma',
      documentation: '',
      invocation: 'instance',
      declaration: 'luma number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Color',
      name: 'chroma',
      documentation: '',
      invocation: 'instance',
      declaration: 'chroma number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Color',
      name: 'hue',
      documentation: '',
      invocation: 'instance',
      declaration: 'hue number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Color',
      name: 'saturationHSL',
      documentation: '',
      invocation: 'instance',
      declaration: 'saturationHSL number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 21,
      kind: 'field',
      owner: 'Color',
      name: 'saturationHSV',
      documentation: '',
      invocation: 'instance',
      declaration: 'saturationHSV number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 22,
      kind: 'field',
      owner: 'Color',
      name: 'value',
      documentation: '',
      invocation: 'instance',
      declaration: 'value number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 23,
      kind: 'field',
      owner: 'Color',
      name: 'lightness',
      documentation: '',
      invocation: 'instance',
      declaration: 'lightness number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 24,
      kind: 'field',
      owner: 'Color',
      name: 'maxRGB',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxRGB number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 25,
      kind: 'field',
      owner: 'Color',
      name: 'minRGB',
      documentation: '',
      invocation: 'instance',
      declaration: 'minRGB number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 26,
      kind: 'field',
      owner: 'Color',
      name: 'range',
      documentation: '',
      invocation: 'instance',
      declaration: 'range number',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 27,
      kind: 'field',
      owner: 'Color',
      name: 'abs',
      documentation: '',
      invocation: 'instance',
      declaration: 'abs Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 28,
      kind: 'field',
      owner: 'Color',
      name: 'WHITE',
      documentation: '',
      invocation: 'instance',
      declaration: 'WHITE Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 29,
      kind: 'field',
      owner: 'Color',
      name: 'GRAY',
      documentation: '',
      invocation: 'instance',
      declaration: 'GRAY Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 30,
      kind: 'field',
      owner: 'Color',
      name: 'BLACK',
      documentation: '',
      invocation: 'instance',
      declaration: 'BLACK Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 31,
      kind: 'field',
      owner: 'Color',
      name: 'RED',
      documentation: '',
      invocation: 'instance',
      declaration: 'RED Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 32,
      kind: 'field',
      owner: 'Color',
      name: 'GREEN',
      documentation: '',
      invocation: 'instance',
      declaration: 'GREEN Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 33,
      kind: 'field',
      owner: 'Color',
      name: 'BLUE',
      documentation: '',
      invocation: 'instance',
      declaration: 'BLUE Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 34,
      kind: 'field',
      owner: 'Color',
      name: 'CYAN',
      documentation: '',
      invocation: 'instance',
      declaration: 'CYAN Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 35,
      kind: 'field',
      owner: 'Color',
      name: 'MAGENTA',
      documentation: '',
      invocation: 'instance',
      declaration: 'MAGENTA Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 36,
      kind: 'field',
      owner: 'Color',
      name: 'YELLOW',
      documentation: '',
      invocation: 'instance',
      declaration: 'YELLOW Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 37,
      kind: 'field',
      owner: 'Color',
      name: 'TRANSPARENT_BLACK',
      documentation: '',
      invocation: 'instance',
      declaration: 'TRANSPARENT_BLACK Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 38,
      kind: 'operator',
      owner: 'Color',
      name: 'eq(Color)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(Color): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 39,
      kind: 'operator',
      owner: 'Color',
      name: 'mul(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(number): Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 40,
      kind: 'operator',
      owner: 'Color',
      name: 'add(Color)',
      documentation: '',
      invocation: 'instance',
      declaration: 'add(Color): Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 41,
      kind: 'operator',
      owner: 'Color',
      name: 'unm',
      documentation: '',
      invocation: 'instance',
      declaration: 'unm: Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 42,
      kind: 'operator',
      owner: 'Color',
      name: 'sub(Color)',
      documentation: '',
      invocation: 'instance',
      declaration: 'sub(Color): Color',
      annotations: [],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 43,
      kind: 'value',
      owner: '',
      name: 'Color',
      documentation: '',
      invocation: 'global',
      declaration: 'Color = {}',
      annotations: [
        '@overload fun(color: Color): Color',
        '@overload fun(color: Color, a: number): Color',
        '@overload fun(r: number, g: number, b: number): Color',
        '@overload fun(r: number, g: number, b: number, a: number): Color',
        '@overload fun(): Color',
      ],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 54,
      kind: 'function',
      owner: 'Color',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Color.new() end',
      annotations: [
        '@overload fun(self: Color, color: Color): Color',
        '@overload fun(color: Color): Color',
        '@overload fun(self: Color, color: Color, a: number): Color',
        '@overload fun(color: Color, a: number): Color',
        '@overload fun(self: Color, r: number, g: number, b: number): Color',
        '@overload fun(r: number, g: number, b: number): Color',
        '@overload fun(self: Color, r: number, g: number, b: number, a: number): Color',
        '@overload fun(r: number, g: number, b: number, a: number): Color',
        '@return Color',
      ],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 57,
      kind: 'function',
      owner: 'Color',
      name: 'ToUInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:ToUInt() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 60,
      kind: 'function',
      owner: 'Color',
      name: 'ToHSL',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:ToHSL() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 63,
      kind: 'function',
      owner: 'Color',
      name: 'ToHSV',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:ToHSV() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 67,
      kind: 'function',
      owner: 'Color',
      name: 'FromUInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:FromUInt(color) end',
      annotations: ['@param color integer', '@return nil'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 74,
      kind: 'function',
      owner: 'Color',
      name: 'FromHSL',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:FromHSL(h, s, l, a) end',
      annotations: [
        '@param h number',
        '@param s number',
        '@param l number',
        '@param a number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 81,
      kind: 'function',
      owner: 'Color',
      name: 'FromHSV',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:FromHSV(h, s, v, a) end',
      annotations: [
        '@param h number',
        '@param s number',
        '@param v number',
        '@param a number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 84,
      kind: 'function',
      owner: 'Color',
      name: 'ToVector3',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:ToVector3() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 87,
      kind: 'function',
      owner: 'Color',
      name: 'ToVector4',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:ToVector4() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 90,
      kind: 'function',
      owner: 'Color',
      name: 'SumRGB',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:SumRGB() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 93,
      kind: 'function',
      owner: 'Color',
      name: 'Average',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:Average() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 96,
      kind: 'function',
      owner: 'Color',
      name: 'Luma',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:Luma() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 99,
      kind: 'function',
      owner: 'Color',
      name: 'Chroma',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:Chroma() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 102,
      kind: 'function',
      owner: 'Color',
      name: 'Hue',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:Hue() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 105,
      kind: 'function',
      owner: 'Color',
      name: 'SaturationHSL',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:SaturationHSL() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 108,
      kind: 'function',
      owner: 'Color',
      name: 'SaturationHSV',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:SaturationHSV() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 111,
      kind: 'function',
      owner: 'Color',
      name: 'Value',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:Value() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 114,
      kind: 'function',
      owner: 'Color',
      name: 'Lightness',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:Lightness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 117,
      kind: 'function',
      owner: 'Color',
      name: 'MaxRGB',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:MaxRGB() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 120,
      kind: 'function',
      owner: 'Color',
      name: 'MinRGB',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:MinRGB() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 123,
      kind: 'function',
      owner: 'Color',
      name: 'Range',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:Range() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 127,
      kind: 'function',
      owner: 'Color',
      name: 'Clip',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:Clip(clipAlpha) end',
      annotations: ['@param clipAlpha? boolean', '@return nil'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 131,
      kind: 'function',
      owner: 'Color',
      name: 'Invert',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:Invert(invertAlpha) end',
      annotations: ['@param invertAlpha? boolean', '@return nil'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 136,
      kind: 'function',
      owner: 'Color',
      name: 'Lerp',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:Lerp(rhs, t) end',
      annotations: ['@param rhs Color', '@param t number', '@return Color'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 139,
      kind: 'function',
      owner: 'Color',
      name: 'Abs',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:Abs() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 143,
      kind: 'function',
      owner: 'Color',
      name: 'Equals',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:Equals(rhs) end',
      annotations: ['@param rhs Color', '@return boolean'],
    },
    {
      source: '.emmylua/Color.d.lua',
      line: 146,
      kind: 'function',
      owner: 'Color',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'Color:ToString() end',
      annotations: ['@return string'],
    },
  ]
}
