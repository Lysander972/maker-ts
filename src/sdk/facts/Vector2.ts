import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Vector2
// ---@class Vector2
// ---@overload fun(vector: Vector2): Vector2
// ---@overload fun(x: number, y: number): Vector2
// ---@overload fun(): Vector2
// ---@field x number
// ---@field y number
// ---@field length number
// ---@field lengthSquared number
// ---@field normalized Vector2
// ---@field abs Vector2
// ---@field ZERO Vector2
// ---@field LEFT Vector2
// ---@field RIGHT Vector2
// ---@field UP Vector2
// ---@field DOWN Vector2
// ---@field ONE Vector2
// ---@operator eq(Vector2): boolean
// ---@operator add(number): Vector2
// ---@operator add(Vector2): Vector2
// ---@operator unm: Vector2
// ---@operator sub(Vector2): Vector2
// ---@operator mul(number): Vector2
// ---@operator mul(Vector2): Vector2
// ---@operator div(number): Vector2
// ---@operator div(Vector2): Vector2
// ---@overload fun(self: Vector2, vector: Vector2): Vector2
// ---@overload fun(vector: Vector2): Vector2
// ---@overload fun(self: Vector2, x: number, y: number): Vector2
// ---@overload fun(x: number, y: number): Vector2
// ---@return Vector2
// ---@return number
// ---@return number
// ---@param rhs Vector2
// ---@return number
// ---@param rhs Vector2
// ---@return number
// ---@param axis Vector2
// ---@return number
// ---@param rhs Vector2
// ---@return number
// ---@return Vector2
// ---@param rhs Vector2
// ---@param t number
// ---@return Vector2
// ---@param rhs Vector2
// ---@return boolean
// ---@return boolean
// ---@return Vector2
// ---@return string
// ---@class IntVector2
// ---@overload fun(x: integer, y: integer): IntVector2
// ---@overload fun(rhs: IntVector2): IntVector2
// ---@overload fun(): IntVector2
// ---@field x integer
// ---@field y integer
// ---@field ZERO IntVector2
// ---@field LEFT IntVector2
// ---@field RIGHT IntVector2
// ---@field UP IntVector2
// ---@field DOWN IntVector2
// ---@field ONE IntVector2
// ---@operator eq(IntVector2): boolean
// ---@operator add(IntVector2): IntVector2
// ---@operator unm: IntVector2
// ---@operator sub(IntVector2): IntVector2
// ---@operator mul(integer): IntVector2
// ---@operator mul(IntVector2): IntVector2
// ---@operator div(integer): IntVector2
// ---@operator div(IntVector2): IntVector2
// ---@overload fun(self: IntVector2, x: integer, y: integer): IntVector2
// ---@overload fun(x: integer, y: integer): IntVector2
// ---@overload fun(self: IntVector2, rhs: IntVector2): IntVector2
// ---@overload fun(rhs: IntVector2): IntVector2
// ---@return IntVector2
// ---@return string
// ---@return integer
// ---@return number
// -- Global functions
// ---@param lhs Vector2
// ---@param rhs Vector2
// ---@param t Vector2
// ---@return Vector2
// ---@param lhs Vector2
// ---@param rhs Vector2
// ---@return Vector2
// ---@param lhs Vector2
// ---@param rhs Vector2
// ---@return Vector2
// ---@param vec Vector2
// ---@return Vector2
// ---@param vec Vector2
// ---@return Vector2
// ---@param vec Vector2
// ---@return Vector2
// ---@param vec Vector2
// ---@return IntVector2
// ---@param vec Vector2
// ---@return IntVector2
// ---@param vec Vector2
// ---@return IntVector2
// ---@param lhs IntVector2
// ---@param rhs IntVector2
// ---@return IntVector2
// ---@param lhs IntVector2
// ---@param rhs IntVector2
// ---@return IntVector2
// ---@param seed Vector2
// ---@return number
// ---@param seed number
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Vector2.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Vector2',
      documentation: '',
      invocation: 'global',
      declaration: 'Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Vector2',
      name: 'x',
      documentation: '',
      invocation: 'instance',
      declaration: 'x number',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Vector2',
      name: 'y',
      documentation: '',
      invocation: 'instance',
      declaration: 'y number',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Vector2',
      name: 'length',
      documentation: '',
      invocation: 'instance',
      declaration: 'length number',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Vector2',
      name: 'lengthSquared',
      documentation: '',
      invocation: 'instance',
      declaration: 'lengthSquared number',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Vector2',
      name: 'normalized',
      documentation: '',
      invocation: 'instance',
      declaration: 'normalized Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Vector2',
      name: 'abs',
      documentation: '',
      invocation: 'instance',
      declaration: 'abs Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Vector2',
      name: 'ZERO',
      documentation: '',
      invocation: 'instance',
      declaration: 'ZERO Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Vector2',
      name: 'LEFT',
      documentation: '',
      invocation: 'instance',
      declaration: 'LEFT Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Vector2',
      name: 'RIGHT',
      documentation: '',
      invocation: 'instance',
      declaration: 'RIGHT Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Vector2',
      name: 'UP',
      documentation: '',
      invocation: 'instance',
      declaration: 'UP Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Vector2',
      name: 'DOWN',
      documentation: '',
      invocation: 'instance',
      declaration: 'DOWN Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Vector2',
      name: 'ONE',
      documentation: '',
      invocation: 'instance',
      declaration: 'ONE Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 21,
      kind: 'operator',
      owner: 'Vector2',
      name: 'eq(Vector2)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(Vector2): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 22,
      kind: 'operator',
      owner: 'Vector2',
      name: 'add(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'add(number): Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 23,
      kind: 'operator',
      owner: 'Vector2',
      name: 'add(Vector2)',
      documentation: '',
      invocation: 'instance',
      declaration: 'add(Vector2): Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 24,
      kind: 'operator',
      owner: 'Vector2',
      name: 'unm',
      documentation: '',
      invocation: 'instance',
      declaration: 'unm: Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 25,
      kind: 'operator',
      owner: 'Vector2',
      name: 'sub(Vector2)',
      documentation: '',
      invocation: 'instance',
      declaration: 'sub(Vector2): Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 26,
      kind: 'operator',
      owner: 'Vector2',
      name: 'mul(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(number): Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 27,
      kind: 'operator',
      owner: 'Vector2',
      name: 'mul(Vector2)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Vector2): Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 28,
      kind: 'operator',
      owner: 'Vector2',
      name: 'div(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'div(number): Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 29,
      kind: 'operator',
      owner: 'Vector2',
      name: 'div(Vector2)',
      documentation: '',
      invocation: 'instance',
      declaration: 'div(Vector2): Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 30,
      kind: 'value',
      owner: '',
      name: 'Vector2',
      documentation: '',
      invocation: 'global',
      declaration: 'Vector2 = {}',
      annotations: [
        '@overload fun(vector: Vector2): Vector2',
        '@overload fun(x: number, y: number): Vector2',
        '@overload fun(): Vector2',
      ],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 37,
      kind: 'function',
      owner: 'Vector2',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Vector2.new() end',
      annotations: [
        '@overload fun(self: Vector2, vector: Vector2): Vector2',
        '@overload fun(vector: Vector2): Vector2',
        '@overload fun(self: Vector2, x: number, y: number): Vector2',
        '@overload fun(x: number, y: number): Vector2',
        '@return Vector2',
      ],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 40,
      kind: 'function',
      owner: 'Vector2',
      name: 'Length',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector2:Length() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 43,
      kind: 'function',
      owner: 'Vector2',
      name: 'LengthSquared',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector2:LengthSquared() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 47,
      kind: 'function',
      owner: 'Vector2',
      name: 'DotProduct',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector2:DotProduct(rhs) end',
      annotations: ['@param rhs Vector2', '@return number'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 51,
      kind: 'function',
      owner: 'Vector2',
      name: 'AbsDotProduct',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector2:AbsDotProduct(rhs) end',
      annotations: ['@param rhs Vector2', '@return number'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 55,
      kind: 'function',
      owner: 'Vector2',
      name: 'ProjectOntoAxis',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector2:ProjectOntoAxis(axis) end',
      annotations: ['@param axis Vector2', '@return number'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 59,
      kind: 'function',
      owner: 'Vector2',
      name: 'Angle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector2:Angle(rhs) end',
      annotations: ['@param rhs Vector2', '@return number'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 62,
      kind: 'function',
      owner: 'Vector2',
      name: 'Abs',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector2:Abs() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 67,
      kind: 'function',
      owner: 'Vector2',
      name: 'Lerp',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector2:Lerp(rhs, t) end',
      annotations: ['@param rhs Vector2', '@param t number', '@return Vector2'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 71,
      kind: 'function',
      owner: 'Vector2',
      name: 'Equals',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector2:Equals(rhs) end',
      annotations: ['@param rhs Vector2', '@return boolean'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 74,
      kind: 'function',
      owner: 'Vector2',
      name: 'IsNaN',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector2:IsNaN() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 77,
      kind: 'function',
      owner: 'Vector2',
      name: 'Normalized',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector2:Normalized() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 80,
      kind: 'function',
      owner: 'Vector2',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector2:ToString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 83,
      kind: 'class',
      owner: '',
      name: 'IntVector2',
      documentation: '',
      invocation: 'global',
      declaration: 'IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 87,
      kind: 'field',
      owner: 'IntVector2',
      name: 'x',
      documentation: '',
      invocation: 'instance',
      declaration: 'x integer',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 88,
      kind: 'field',
      owner: 'IntVector2',
      name: 'y',
      documentation: '',
      invocation: 'instance',
      declaration: 'y integer',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 89,
      kind: 'field',
      owner: 'IntVector2',
      name: 'ZERO',
      documentation: '',
      invocation: 'instance',
      declaration: 'ZERO IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 90,
      kind: 'field',
      owner: 'IntVector2',
      name: 'LEFT',
      documentation: '',
      invocation: 'instance',
      declaration: 'LEFT IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 91,
      kind: 'field',
      owner: 'IntVector2',
      name: 'RIGHT',
      documentation: '',
      invocation: 'instance',
      declaration: 'RIGHT IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 92,
      kind: 'field',
      owner: 'IntVector2',
      name: 'UP',
      documentation: '',
      invocation: 'instance',
      declaration: 'UP IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 93,
      kind: 'field',
      owner: 'IntVector2',
      name: 'DOWN',
      documentation: '',
      invocation: 'instance',
      declaration: 'DOWN IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 94,
      kind: 'field',
      owner: 'IntVector2',
      name: 'ONE',
      documentation: '',
      invocation: 'instance',
      declaration: 'ONE IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 95,
      kind: 'operator',
      owner: 'IntVector2',
      name: 'eq(IntVector2)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(IntVector2): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 96,
      kind: 'operator',
      owner: 'IntVector2',
      name: 'add(IntVector2)',
      documentation: '',
      invocation: 'instance',
      declaration: 'add(IntVector2): IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 97,
      kind: 'operator',
      owner: 'IntVector2',
      name: 'unm',
      documentation: '',
      invocation: 'instance',
      declaration: 'unm: IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 98,
      kind: 'operator',
      owner: 'IntVector2',
      name: 'sub(IntVector2)',
      documentation: '',
      invocation: 'instance',
      declaration: 'sub(IntVector2): IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 99,
      kind: 'operator',
      owner: 'IntVector2',
      name: 'mul(integer)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(integer): IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 100,
      kind: 'operator',
      owner: 'IntVector2',
      name: 'mul(IntVector2)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(IntVector2): IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 101,
      kind: 'operator',
      owner: 'IntVector2',
      name: 'div(integer)',
      documentation: '',
      invocation: 'instance',
      declaration: 'div(integer): IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 102,
      kind: 'operator',
      owner: 'IntVector2',
      name: 'div(IntVector2)',
      documentation: '',
      invocation: 'instance',
      declaration: 'div(IntVector2): IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 103,
      kind: 'value',
      owner: '',
      name: 'IntVector2',
      documentation: '',
      invocation: 'global',
      declaration: 'IntVector2 = {}',
      annotations: [
        '@overload fun(x: integer, y: integer): IntVector2',
        '@overload fun(rhs: IntVector2): IntVector2',
        '@overload fun(): IntVector2',
      ],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 110,
      kind: 'function',
      owner: 'IntVector2',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'IntVector2.new() end',
      annotations: [
        '@overload fun(self: IntVector2, x: integer, y: integer): IntVector2',
        '@overload fun(x: integer, y: integer): IntVector2',
        '@overload fun(self: IntVector2, rhs: IntVector2): IntVector2',
        '@overload fun(rhs: IntVector2): IntVector2',
        '@return IntVector2',
      ],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 113,
      kind: 'function',
      owner: 'IntVector2',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'IntVector2:ToString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 116,
      kind: 'function',
      owner: 'IntVector2',
      name: 'ToHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'IntVector2:ToHash() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 119,
      kind: 'function',
      owner: 'IntVector2',
      name: 'Length',
      documentation: '',
      invocation: 'instance',
      declaration: 'IntVector2:Length() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 127,
      kind: 'function',
      owner: '',
      name: 'VectorLerp',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorLerp(lhs, rhs, t) end',
      annotations: [
        '@param lhs Vector2',
        '@param rhs Vector2',
        '@param t Vector2',
        '@return Vector2',
      ],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 132,
      kind: 'function',
      owner: '',
      name: 'VectorMin',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorMin(lhs, rhs) end',
      annotations: ['@param lhs Vector2', '@param rhs Vector2', '@return Vector2'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 137,
      kind: 'function',
      owner: '',
      name: 'VectorMax',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorMax(lhs, rhs) end',
      annotations: ['@param lhs Vector2', '@param rhs Vector2', '@return Vector2'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 141,
      kind: 'function',
      owner: '',
      name: 'VectorFloor',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorFloor(vec) end',
      annotations: ['@param vec Vector2', '@return Vector2'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 145,
      kind: 'function',
      owner: '',
      name: 'VectorRound',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorRound(vec) end',
      annotations: ['@param vec Vector2', '@return Vector2'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 149,
      kind: 'function',
      owner: '',
      name: 'VectorCeil',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorCeil(vec) end',
      annotations: ['@param vec Vector2', '@return Vector2'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 153,
      kind: 'function',
      owner: '',
      name: 'VectorFloorToInt',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorFloorToInt(vec) end',
      annotations: ['@param vec Vector2', '@return IntVector2'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 157,
      kind: 'function',
      owner: '',
      name: 'VectorRoundToInt',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorRoundToInt(vec) end',
      annotations: ['@param vec Vector2', '@return IntVector2'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 161,
      kind: 'function',
      owner: '',
      name: 'VectorCeilToInt',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorCeilToInt(vec) end',
      annotations: ['@param vec Vector2', '@return IntVector2'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 166,
      kind: 'function',
      owner: '',
      name: 'VectorMin',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorMin(lhs, rhs) end',
      annotations: ['@param lhs IntVector2', '@param rhs IntVector2', '@return IntVector2'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 171,
      kind: 'function',
      owner: '',
      name: 'VectorMax',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorMax(lhs, rhs) end',
      annotations: ['@param lhs IntVector2', '@param rhs IntVector2', '@return IntVector2'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 175,
      kind: 'function',
      owner: '',
      name: 'StableRandom',
      documentation: '',
      invocation: 'global',
      declaration: 'StableRandom(seed) end',
      annotations: ['@param seed Vector2', '@return number'],
    },
    {
      source: '.emmylua/Vector2.d.lua',
      line: 179,
      kind: 'function',
      owner: '',
      name: 'StableRandom',
      documentation: '',
      invocation: 'global',
      declaration: 'StableRandom(seed) end',
      annotations: ['@param seed number', '@return number'],
    },
  ]
}
