import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/MathDefs
// --- Intersection enum values
// ---@alias Intersection integer
// ---@type Intersection
// ---@type Intersection
// ---@type Intersection
// -- Global functions
// ---@param lhs number
// ---@param rhs number
// ---@return boolean
// ---@param value number
// ---@return boolean
// ---@param lhs number
// ---@param rhs number
// ---@param t number
// ---@return number
// ---@param lhs number
// ---@param rhs number
// ---@param x number
// ---@return number
// ---@param lhs number
// ---@param rhs number
// ---@return number
// ---@param lhs number
// ---@param rhs number
// ---@return number
// ---@param value number
// ---@return number
// ---@param value number
// ---@return number
// ---@param value number
// ---@param min number
// ---@param max number
// ---@return number
// ---@param lhs number
// ---@param rhs number
// ---@param t number
// ---@return number
// ---@param angle number
// ---@return number
// ---@param angle number
// ---@return number
// ---@param angle number
// ---@return number
// ---@param x number
// ---@return number
// ---@param x number
// ---@return number
// ---@param x number
// ---@return number
// ---@param y number
// ---@param x number
// ---@return number
// ---@param x number
// ---@return number
// ---@param x number
// ---@param y number
// ---@return number
// ---@param x number
// ---@return number
// ---@param x number
// ---@param y number
// ---@return number
// ---@param x number
// ---@return number
// ---@param x number
// ---@return number
// ---@param x number
// ---@return number
// ---@param x number
// ---@return number
// ---@param x number
// ---@return integer
// ---@param x number
// ---@return integer
// ---@param x number
// ---@return integer
// ---@param lhs integer
// ---@param rhs integer
// ---@return integer
// ---@param lhs integer
// ---@param rhs integer
// ---@return integer
// ---@param value integer
// ---@return integer
// ---@param value integer
// ---@param min integer
// ---@param max integer
// ---@return integer
// ---@param value integer
// ---@return boolean
// ---@param value integer
// ---@return integer
// ---@param value integer
// ---@return integer
// ---@param value integer
// ---@return integer
// ---@param hash integer
// ---@param c number -- unsigned char
// ---@return integer
// ---@return number
// ---@param range number
// ---@return number
// ---@param min number
// ---@param max number
// ---@return number
// ---@param range integer
// ---@return integer
// ---@param min integer
// ---@param max integer
// ---@return integer
// ---@param meanValue number
// ---@param variance number
// ---@return number
// -- Global variables
// ---@type number
// ---@type number
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type number
// ---@type number
// ---@type number
// ---@type number
// ---@type number
// ---@type number
// ---@type number
// ---@type number
// ---@type number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'Intersection',
      documentation: 'Intersection enum values',
      invocation: 'global',
      declaration: 'Intersection integer',
      annotations: [],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'OUTSIDE',
      documentation: '',
      invocation: 'global',
      declaration: 'OUTSIDE = OUTSIDE',
      annotations: ['@type Intersection'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'INTERSECTS',
      documentation: '',
      invocation: 'global',
      declaration: 'INTERSECTS = INTERSECTS',
      annotations: ['@type Intersection'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'INSIDE',
      documentation: '',
      invocation: 'global',
      declaration: 'INSIDE = INSIDE',
      annotations: ['@type Intersection'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 19,
      kind: 'function',
      owner: '',
      name: 'Equals',
      documentation: '',
      invocation: 'global',
      declaration: 'Equals(lhs, rhs) end',
      annotations: ['@param lhs number', '@param rhs number', '@return boolean'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 23,
      kind: 'function',
      owner: '',
      name: 'IsNaN',
      documentation: '',
      invocation: 'global',
      declaration: 'IsNaN(value) end',
      annotations: ['@param value number', '@return boolean'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 29,
      kind: 'function',
      owner: '',
      name: 'Lerp',
      documentation: '',
      invocation: 'global',
      declaration: 'Lerp(lhs, rhs, t) end',
      annotations: ['@param lhs number', '@param rhs number', '@param t number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 35,
      kind: 'function',
      owner: '',
      name: 'InverseLerp',
      documentation: '',
      invocation: 'global',
      declaration: 'InverseLerp(lhs, rhs, x) end',
      annotations: ['@param lhs number', '@param rhs number', '@param x number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 40,
      kind: 'function',
      owner: '',
      name: 'Min',
      documentation: '',
      invocation: 'global',
      declaration: 'Min(lhs, rhs) end',
      annotations: ['@param lhs number', '@param rhs number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 45,
      kind: 'function',
      owner: '',
      name: 'Max',
      documentation: '',
      invocation: 'global',
      declaration: 'Max(lhs, rhs) end',
      annotations: ['@param lhs number', '@param rhs number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 49,
      kind: 'function',
      owner: '',
      name: 'Abs',
      documentation: '',
      invocation: 'global',
      declaration: 'Abs(value) end',
      annotations: ['@param value number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 53,
      kind: 'function',
      owner: '',
      name: 'Sign',
      documentation: '',
      invocation: 'global',
      declaration: 'Sign(value) end',
      annotations: ['@param value number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 59,
      kind: 'function',
      owner: '',
      name: 'Clamp',
      documentation: '',
      invocation: 'global',
      declaration: 'Clamp(value, min, max) end',
      annotations: [
        '@param value number',
        '@param min number',
        '@param max number',
        '@return number',
      ],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 65,
      kind: 'function',
      owner: '',
      name: 'SmoothStep',
      documentation: '',
      invocation: 'global',
      declaration: 'SmoothStep(lhs, rhs, t) end',
      annotations: ['@param lhs number', '@param rhs number', '@param t number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 69,
      kind: 'function',
      owner: '',
      name: 'Sin',
      documentation: '',
      invocation: 'global',
      declaration: 'Sin(angle) end',
      annotations: ['@param angle number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 73,
      kind: 'function',
      owner: '',
      name: 'Cos',
      documentation: '',
      invocation: 'global',
      declaration: 'Cos(angle) end',
      annotations: ['@param angle number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 77,
      kind: 'function',
      owner: '',
      name: 'Tan',
      documentation: '',
      invocation: 'global',
      declaration: 'Tan(angle) end',
      annotations: ['@param angle number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 81,
      kind: 'function',
      owner: '',
      name: 'Asin',
      documentation: '',
      invocation: 'global',
      declaration: 'Asin(x) end',
      annotations: ['@param x number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 85,
      kind: 'function',
      owner: '',
      name: 'Acos',
      documentation: '',
      invocation: 'global',
      declaration: 'Acos(x) end',
      annotations: ['@param x number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 89,
      kind: 'function',
      owner: '',
      name: 'Atan',
      documentation: '',
      invocation: 'global',
      declaration: 'Atan(x) end',
      annotations: ['@param x number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 94,
      kind: 'function',
      owner: '',
      name: 'Atan2',
      documentation: '',
      invocation: 'global',
      declaration: 'Atan2(y, x) end',
      annotations: ['@param y number', '@param x number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 98,
      kind: 'function',
      owner: '',
      name: 'Sqrt',
      documentation: '',
      invocation: 'global',
      declaration: 'Sqrt(x) end',
      annotations: ['@param x number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 103,
      kind: 'function',
      owner: '',
      name: 'Pow',
      documentation: '',
      invocation: 'global',
      declaration: 'Pow(x, y) end',
      annotations: ['@param x number', '@param y number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 107,
      kind: 'function',
      owner: '',
      name: 'Ln',
      documentation: '',
      invocation: 'global',
      declaration: 'Ln(x) end',
      annotations: ['@param x number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 112,
      kind: 'function',
      owner: '',
      name: 'Mod',
      documentation: '',
      invocation: 'global',
      declaration: 'Mod(x, y) end',
      annotations: ['@param x number', '@param y number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 116,
      kind: 'function',
      owner: '',
      name: 'Fract',
      documentation: '',
      invocation: 'global',
      declaration: 'Fract(x) end',
      annotations: ['@param x number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 120,
      kind: 'function',
      owner: '',
      name: 'Floor',
      documentation: '',
      invocation: 'global',
      declaration: 'Floor(x) end',
      annotations: ['@param x number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 124,
      kind: 'function',
      owner: '',
      name: 'Round',
      documentation: '',
      invocation: 'global',
      declaration: 'Round(x) end',
      annotations: ['@param x number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 128,
      kind: 'function',
      owner: '',
      name: 'Ceil',
      documentation: '',
      invocation: 'global',
      declaration: 'Ceil(x) end',
      annotations: ['@param x number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 132,
      kind: 'function',
      owner: '',
      name: 'FloorToInt',
      documentation: '',
      invocation: 'global',
      declaration: 'FloorToInt(x) end',
      annotations: ['@param x number', '@return integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 136,
      kind: 'function',
      owner: '',
      name: 'RoundToInt',
      documentation: '',
      invocation: 'global',
      declaration: 'RoundToInt(x) end',
      annotations: ['@param x number', '@return integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 140,
      kind: 'function',
      owner: '',
      name: 'CeilToInt',
      documentation: '',
      invocation: 'global',
      declaration: 'CeilToInt(x) end',
      annotations: ['@param x number', '@return integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 145,
      kind: 'function',
      owner: '',
      name: 'MinInt',
      documentation: '',
      invocation: 'global',
      declaration: 'MinInt(lhs, rhs) end',
      annotations: ['@param lhs integer', '@param rhs integer', '@return integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 150,
      kind: 'function',
      owner: '',
      name: 'MaxInt',
      documentation: '',
      invocation: 'global',
      declaration: 'MaxInt(lhs, rhs) end',
      annotations: ['@param lhs integer', '@param rhs integer', '@return integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 154,
      kind: 'function',
      owner: '',
      name: 'AbsInt',
      documentation: '',
      invocation: 'global',
      declaration: 'AbsInt(value) end',
      annotations: ['@param value integer', '@return integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 160,
      kind: 'function',
      owner: '',
      name: 'ClampInt',
      documentation: '',
      invocation: 'global',
      declaration: 'ClampInt(value, min, max) end',
      annotations: [
        '@param value integer',
        '@param min integer',
        '@param max integer',
        '@return integer',
      ],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 164,
      kind: 'function',
      owner: '',
      name: 'IsPowerOfTwo',
      documentation: '',
      invocation: 'global',
      declaration: 'IsPowerOfTwo(value) end',
      annotations: ['@param value integer', '@return boolean'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 168,
      kind: 'function',
      owner: '',
      name: 'NextPowerOfTwo',
      documentation: '',
      invocation: 'global',
      declaration: 'NextPowerOfTwo(value) end',
      annotations: ['@param value integer', '@return integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 172,
      kind: 'function',
      owner: '',
      name: 'CountSetBits',
      documentation: '',
      invocation: 'global',
      declaration: 'CountSetBits(value) end',
      annotations: ['@param value integer', '@return integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 176,
      kind: 'function',
      owner: '',
      name: 'LogBaseTwo',
      documentation: '',
      invocation: 'global',
      declaration: 'LogBaseTwo(value) end',
      annotations: ['@param value integer', '@return integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 181,
      kind: 'function',
      owner: '',
      name: 'SDBMHash',
      documentation: '',
      invocation: 'global',
      declaration: 'SDBMHash(hash, c) end',
      annotations: ['@param hash integer', '@param c number -- unsigned char', '@return integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 184,
      kind: 'function',
      owner: '',
      name: 'Random',
      documentation: '',
      invocation: 'global',
      declaration: 'Random() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 188,
      kind: 'function',
      owner: '',
      name: 'Random',
      documentation: '',
      invocation: 'global',
      declaration: 'Random(range) end',
      annotations: ['@param range number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 193,
      kind: 'function',
      owner: '',
      name: 'Random',
      documentation: '',
      invocation: 'global',
      declaration: 'Random(min, max) end',
      annotations: ['@param min number', '@param max number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 197,
      kind: 'function',
      owner: '',
      name: 'RandomInt',
      documentation: '',
      invocation: 'global',
      declaration: 'RandomInt(range) end',
      annotations: ['@param range integer', '@return integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 202,
      kind: 'function',
      owner: '',
      name: 'RandomInt',
      documentation: '',
      invocation: 'global',
      declaration: 'RandomInt(min, max) end',
      annotations: ['@param min integer', '@param max integer', '@return integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 207,
      kind: 'function',
      owner: '',
      name: 'RandomNormal',
      documentation: '',
      invocation: 'global',
      declaration: 'RandomNormal(meanValue, variance) end',
      annotations: ['@param meanValue number', '@param variance number', '@return number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 211,
      kind: 'value',
      owner: '',
      name: 'M_PI',
      documentation: '',
      invocation: 'global',
      declaration: 'M_PI = nil',
      annotations: ['@type number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 213,
      kind: 'value',
      owner: '',
      name: 'M_HALF_PI',
      documentation: '',
      invocation: 'global',
      declaration: 'M_HALF_PI = nil',
      annotations: ['@type number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 215,
      kind: 'value',
      owner: '',
      name: 'M_MIN_INT',
      documentation: '',
      invocation: 'global',
      declaration: 'M_MIN_INT = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 217,
      kind: 'value',
      owner: '',
      name: 'M_MAX_INT',
      documentation: '',
      invocation: 'global',
      declaration: 'M_MAX_INT = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 219,
      kind: 'value',
      owner: '',
      name: 'M_MIN_UNSIGNED',
      documentation: '',
      invocation: 'global',
      declaration: 'M_MIN_UNSIGNED = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 221,
      kind: 'value',
      owner: '',
      name: 'M_MAX_UNSIGNED',
      documentation: '',
      invocation: 'global',
      declaration: 'M_MAX_UNSIGNED = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 223,
      kind: 'value',
      owner: '',
      name: 'M_EPSILON',
      documentation: '',
      invocation: 'global',
      declaration: 'M_EPSILON = nil',
      annotations: ['@type number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 225,
      kind: 'value',
      owner: '',
      name: 'M_LARGE_EPSILON',
      documentation: '',
      invocation: 'global',
      declaration: 'M_LARGE_EPSILON = nil',
      annotations: ['@type number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 227,
      kind: 'value',
      owner: '',
      name: 'M_MIN_NEARCLIP',
      documentation: '',
      invocation: 'global',
      declaration: 'M_MIN_NEARCLIP = nil',
      annotations: ['@type number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 229,
      kind: 'value',
      owner: '',
      name: 'M_MAX_FOV',
      documentation: '',
      invocation: 'global',
      declaration: 'M_MAX_FOV = nil',
      annotations: ['@type number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 231,
      kind: 'value',
      owner: '',
      name: 'M_LARGE_VALUE',
      documentation: '',
      invocation: 'global',
      declaration: 'M_LARGE_VALUE = nil',
      annotations: ['@type number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 233,
      kind: 'value',
      owner: '',
      name: 'M_INFINITY',
      documentation: '',
      invocation: 'global',
      declaration: 'M_INFINITY = nil',
      annotations: ['@type number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 235,
      kind: 'value',
      owner: '',
      name: 'M_DEGTORAD',
      documentation: '',
      invocation: 'global',
      declaration: 'M_DEGTORAD = nil',
      annotations: ['@type number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 237,
      kind: 'value',
      owner: '',
      name: 'M_DEGTORAD_2',
      documentation: '',
      invocation: 'global',
      declaration: 'M_DEGTORAD_2 = nil',
      annotations: ['@type number'],
    },
    {
      source: '.emmylua/MathDefs.d.lua',
      line: 239,
      kind: 'value',
      owner: '',
      name: 'M_RADTODEG',
      documentation: '',
      invocation: 'global',
      declaration: 'M_RADTODEG = nil',
      annotations: ['@type number'],
    },
  ]
}
