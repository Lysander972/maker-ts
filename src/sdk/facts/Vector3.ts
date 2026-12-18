import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Vector3
// ---@class Vector3
// ---@overload fun(vector: Vector3): Vector3
// ---@overload fun(vector: Vector2, z: number): Vector3
// ---@overload fun(vector: Vector2): Vector3
// ---@overload fun(x: number, y: number, z: number): Vector3
// ---@overload fun(x: number, y: number): Vector3
// ---@overload fun(): Vector3
// ---@field x number
// ---@field y number
// ---@field z number
// ---@field length number
// ---@field lengthSquared number
// ---@field normalized Vector3
// ---@field abs Vector3
// ---@field ZERO Vector3
// ---@field LEFT Vector3
// ---@field RIGHT Vector3
// ---@field UP Vector3
// ---@field DOWN Vector3
// ---@field FORWARD Vector3
// ---@field BACK Vector3
// ---@field ONE Vector3
// ---@operator eq(Vector3): boolean
// ---@operator add(number): Vector3
// ---@operator add(Vector3): Vector3
// ---@operator unm: Vector3
// ---@operator sub(Vector3): Vector3
// ---@operator mul(number): Vector3
// ---@operator mul(Vector3): Vector3
// ---@operator div(number): Vector3
// ---@operator div(Vector3): Vector3
// ---@overload fun(self: Vector3, vector: Vector3): Vector3
// ---@overload fun(vector: Vector3): Vector3
// ---@overload fun(self: Vector3, vector: Vector2, z: number): Vector3
// ---@overload fun(vector: Vector2, z: number): Vector3
// ---@overload fun(self: Vector3, vector: Vector2): Vector3
// ---@overload fun(vector: Vector2): Vector3
// ---@overload fun(self: Vector3, x: number, y: number, z: number): Vector3
// ---@overload fun(x: number, y: number, z: number): Vector3
// ---@overload fun(self: Vector3, x: number, y: number): Vector3
// ---@overload fun(x: number, y: number): Vector3
// ---@return Vector3
// ---@return number
// ---@return number
// ---@param rhs Vector3
// ---@return number
// ---@param rhs Vector3
// ---@return number
// ---@param axis Vector3
// ---@return number
// ---@param origin Vector3
// ---@param normal Vector3
// ---@return Vector3
// ---@param from Vector3
// ---@param to Vector3
// ---@param clamped? boolean
// ---@return Vector3
// ---@param point Vector3
// ---@return number
// ---@param origin Vector3
// ---@param normal Vector3
// ---@return number
// ---@param axis Vector3
// ---@return Vector3
// ---@param rhs Vector3
// ---@return Vector3
// ---@return Vector3
// ---@param rhs Vector3
// ---@param t number
// ---@return Vector3
// ---@param rhs Vector3
// ---@return boolean
// ---@return boolean
// ---@param rhs Vector3
// ---@return number
// ---@return Vector3
// ---@return string
// ---@class IntVector3
// ---@overload fun(x: integer, y: integer, z: integer): IntVector3
// ---@overload fun(rhs: IntVector3): IntVector3
// ---@overload fun(): IntVector3
// ---@field x integer
// ---@field y integer
// ---@field z integer
// ---@field ZERO IntVector3
// ---@field LEFT IntVector3
// ---@field RIGHT IntVector3
// ---@field UP IntVector3
// ---@field DOWN IntVector3
// ---@field FORWARD IntVector3
// ---@field BACK IntVector3
// ---@field ONE IntVector3
// ---@operator eq(IntVector3): boolean
// ---@operator add(IntVector3): IntVector3
// ---@operator unm: IntVector3
// ---@operator sub(IntVector3): IntVector3
// ---@operator mul(integer): IntVector3
// ---@operator mul(IntVector3): IntVector3
// ---@operator div(integer): IntVector3
// ---@operator div(IntVector3): IntVector3
// ---@overload fun(self: IntVector3, x: integer, y: integer, z: integer): IntVector3
// ---@overload fun(x: integer, y: integer, z: integer): IntVector3
// ---@overload fun(self: IntVector3, rhs: IntVector3): IntVector3
// ---@overload fun(rhs: IntVector3): IntVector3
// ---@return IntVector3
// ---@return string
// ---@return integer
// ---@return number
// -- Global functions
// ---@param lhs Vector3
// ---@param rhs Vector3
// ---@param t Vector3
// ---@return Vector3
// ---@param lhs Vector3
// ---@param rhs Vector3
// ---@return Vector3
// ---@param lhs Vector3
// ---@param rhs Vector3
// ---@return Vector3
// ---@param vec Vector3
// ---@return Vector3
// ---@param vec Vector3
// ---@return Vector3
// ---@param vec Vector3
// ---@return Vector3
// ---@param vec Vector3
// ---@return IntVector3
// ---@param vec Vector3
// ---@return IntVector3
// ---@param vec Vector3
// ---@return IntVector3
// ---@param lhs IntVector3
// ---@param rhs IntVector3
// ---@return IntVector3
// ---@param lhs IntVector3
// ---@param rhs IntVector3
// ---@return IntVector3
// ---@param seed Vector3
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Vector3.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Vector3',
      documentation: '',
      invocation: 'global',
      declaration: 'Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Vector3',
      name: 'x',
      documentation: '',
      invocation: 'instance',
      declaration: 'x number',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Vector3',
      name: 'y',
      documentation: '',
      invocation: 'instance',
      declaration: 'y number',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Vector3',
      name: 'z',
      documentation: '',
      invocation: 'instance',
      declaration: 'z number',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Vector3',
      name: 'length',
      documentation: '',
      invocation: 'instance',
      declaration: 'length number',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Vector3',
      name: 'lengthSquared',
      documentation: '',
      invocation: 'instance',
      declaration: 'lengthSquared number',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Vector3',
      name: 'normalized',
      documentation: '',
      invocation: 'instance',
      declaration: 'normalized Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Vector3',
      name: 'abs',
      documentation: '',
      invocation: 'instance',
      declaration: 'abs Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Vector3',
      name: 'ZERO',
      documentation: '',
      invocation: 'instance',
      declaration: 'ZERO Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Vector3',
      name: 'LEFT',
      documentation: '',
      invocation: 'instance',
      declaration: 'LEFT Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 21,
      kind: 'field',
      owner: 'Vector3',
      name: 'RIGHT',
      documentation: '',
      invocation: 'instance',
      declaration: 'RIGHT Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 22,
      kind: 'field',
      owner: 'Vector3',
      name: 'UP',
      documentation: '',
      invocation: 'instance',
      declaration: 'UP Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 23,
      kind: 'field',
      owner: 'Vector3',
      name: 'DOWN',
      documentation: '',
      invocation: 'instance',
      declaration: 'DOWN Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 24,
      kind: 'field',
      owner: 'Vector3',
      name: 'FORWARD',
      documentation: '',
      invocation: 'instance',
      declaration: 'FORWARD Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 25,
      kind: 'field',
      owner: 'Vector3',
      name: 'BACK',
      documentation: '',
      invocation: 'instance',
      declaration: 'BACK Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 26,
      kind: 'field',
      owner: 'Vector3',
      name: 'ONE',
      documentation: '',
      invocation: 'instance',
      declaration: 'ONE Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 27,
      kind: 'operator',
      owner: 'Vector3',
      name: 'eq(Vector3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(Vector3): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 28,
      kind: 'operator',
      owner: 'Vector3',
      name: 'add(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'add(number): Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 29,
      kind: 'operator',
      owner: 'Vector3',
      name: 'add(Vector3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'add(Vector3): Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 30,
      kind: 'operator',
      owner: 'Vector3',
      name: 'unm',
      documentation: '',
      invocation: 'instance',
      declaration: 'unm: Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 31,
      kind: 'operator',
      owner: 'Vector3',
      name: 'sub(Vector3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'sub(Vector3): Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 32,
      kind: 'operator',
      owner: 'Vector3',
      name: 'mul(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(number): Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 33,
      kind: 'operator',
      owner: 'Vector3',
      name: 'mul(Vector3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Vector3): Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 34,
      kind: 'operator',
      owner: 'Vector3',
      name: 'div(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'div(number): Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 35,
      kind: 'operator',
      owner: 'Vector3',
      name: 'div(Vector3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'div(Vector3): Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 36,
      kind: 'value',
      owner: '',
      name: 'Vector3',
      documentation: '',
      invocation: 'global',
      declaration: 'Vector3 = {}',
      annotations: [
        '@overload fun(vector: Vector3): Vector3',
        '@overload fun(vector: Vector2, z: number): Vector3',
        '@overload fun(vector: Vector2): Vector3',
        '@overload fun(x: number, y: number, z: number): Vector3',
        '@overload fun(x: number, y: number): Vector3',
        '@overload fun(): Vector3',
      ],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 49,
      kind: 'function',
      owner: 'Vector3',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Vector3.new() end',
      annotations: [
        '@overload fun(self: Vector3, vector: Vector3): Vector3',
        '@overload fun(vector: Vector3): Vector3',
        '@overload fun(self: Vector3, vector: Vector2, z: number): Vector3',
        '@overload fun(vector: Vector2, z: number): Vector3',
        '@overload fun(self: Vector3, vector: Vector2): Vector3',
        '@overload fun(vector: Vector2): Vector3',
        '@overload fun(self: Vector3, x: number, y: number, z: number): Vector3',
        '@overload fun(x: number, y: number, z: number): Vector3',
        '@overload fun(self: Vector3, x: number, y: number): Vector3',
        '@overload fun(x: number, y: number): Vector3',
        '@return Vector3',
      ],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 52,
      kind: 'function',
      owner: 'Vector3',
      name: 'Length',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:Length() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 55,
      kind: 'function',
      owner: 'Vector3',
      name: 'LengthSquared',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:LengthSquared() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 59,
      kind: 'function',
      owner: 'Vector3',
      name: 'DotProduct',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:DotProduct(rhs) end',
      annotations: ['@param rhs Vector3', '@return number'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 63,
      kind: 'function',
      owner: 'Vector3',
      name: 'AbsDotProduct',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:AbsDotProduct(rhs) end',
      annotations: ['@param rhs Vector3', '@return number'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 67,
      kind: 'function',
      owner: 'Vector3',
      name: 'ProjectOntoAxis',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:ProjectOntoAxis(axis) end',
      annotations: ['@param axis Vector3', '@return number'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 72,
      kind: 'function',
      owner: 'Vector3',
      name: 'ProjectOntoPlane',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:ProjectOntoPlane(origin, normal) end',
      annotations: ['@param origin Vector3', '@param normal Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 78,
      kind: 'function',
      owner: 'Vector3',
      name: 'ProjectOntoLine',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:ProjectOntoLine(from, to, clamped) end',
      annotations: [
        '@param from Vector3',
        '@param to Vector3',
        '@param clamped? boolean',
        '@return Vector3',
      ],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 82,
      kind: 'function',
      owner: 'Vector3',
      name: 'DistanceToPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:DistanceToPoint(point) end',
      annotations: ['@param point Vector3', '@return number'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 87,
      kind: 'function',
      owner: 'Vector3',
      name: 'DistanceToPlane',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:DistanceToPlane(origin, normal) end',
      annotations: ['@param origin Vector3', '@param normal Vector3', '@return number'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 91,
      kind: 'function',
      owner: 'Vector3',
      name: 'Orthogonalize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:Orthogonalize(axis) end',
      annotations: ['@param axis Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 95,
      kind: 'function',
      owner: 'Vector3',
      name: 'CrossProduct',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:CrossProduct(rhs) end',
      annotations: ['@param rhs Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 98,
      kind: 'function',
      owner: 'Vector3',
      name: 'Abs',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:Abs() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 103,
      kind: 'function',
      owner: 'Vector3',
      name: 'Lerp',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:Lerp(rhs, t) end',
      annotations: ['@param rhs Vector3', '@param t number', '@return Vector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 107,
      kind: 'function',
      owner: 'Vector3',
      name: 'Equals',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:Equals(rhs) end',
      annotations: ['@param rhs Vector3', '@return boolean'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 110,
      kind: 'function',
      owner: 'Vector3',
      name: 'IsNaN',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:IsNaN() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 114,
      kind: 'function',
      owner: 'Vector3',
      name: 'Angle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:Angle(rhs) end',
      annotations: ['@param rhs Vector3', '@return number'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 117,
      kind: 'function',
      owner: 'Vector3',
      name: 'Normalized',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:Normalized() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 120,
      kind: 'function',
      owner: 'Vector3',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector3:ToString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 123,
      kind: 'class',
      owner: '',
      name: 'IntVector3',
      documentation: '',
      invocation: 'global',
      declaration: 'IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 127,
      kind: 'field',
      owner: 'IntVector3',
      name: 'x',
      documentation: '',
      invocation: 'instance',
      declaration: 'x integer',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 128,
      kind: 'field',
      owner: 'IntVector3',
      name: 'y',
      documentation: '',
      invocation: 'instance',
      declaration: 'y integer',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 129,
      kind: 'field',
      owner: 'IntVector3',
      name: 'z',
      documentation: '',
      invocation: 'instance',
      declaration: 'z integer',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 130,
      kind: 'field',
      owner: 'IntVector3',
      name: 'ZERO',
      documentation: '',
      invocation: 'instance',
      declaration: 'ZERO IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 131,
      kind: 'field',
      owner: 'IntVector3',
      name: 'LEFT',
      documentation: '',
      invocation: 'instance',
      declaration: 'LEFT IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 132,
      kind: 'field',
      owner: 'IntVector3',
      name: 'RIGHT',
      documentation: '',
      invocation: 'instance',
      declaration: 'RIGHT IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 133,
      kind: 'field',
      owner: 'IntVector3',
      name: 'UP',
      documentation: '',
      invocation: 'instance',
      declaration: 'UP IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 134,
      kind: 'field',
      owner: 'IntVector3',
      name: 'DOWN',
      documentation: '',
      invocation: 'instance',
      declaration: 'DOWN IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 135,
      kind: 'field',
      owner: 'IntVector3',
      name: 'FORWARD',
      documentation: '',
      invocation: 'instance',
      declaration: 'FORWARD IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 136,
      kind: 'field',
      owner: 'IntVector3',
      name: 'BACK',
      documentation: '',
      invocation: 'instance',
      declaration: 'BACK IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 137,
      kind: 'field',
      owner: 'IntVector3',
      name: 'ONE',
      documentation: '',
      invocation: 'instance',
      declaration: 'ONE IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 138,
      kind: 'operator',
      owner: 'IntVector3',
      name: 'eq(IntVector3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(IntVector3): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 139,
      kind: 'operator',
      owner: 'IntVector3',
      name: 'add(IntVector3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'add(IntVector3): IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 140,
      kind: 'operator',
      owner: 'IntVector3',
      name: 'unm',
      documentation: '',
      invocation: 'instance',
      declaration: 'unm: IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 141,
      kind: 'operator',
      owner: 'IntVector3',
      name: 'sub(IntVector3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'sub(IntVector3): IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 142,
      kind: 'operator',
      owner: 'IntVector3',
      name: 'mul(integer)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(integer): IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 143,
      kind: 'operator',
      owner: 'IntVector3',
      name: 'mul(IntVector3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(IntVector3): IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 144,
      kind: 'operator',
      owner: 'IntVector3',
      name: 'div(integer)',
      documentation: '',
      invocation: 'instance',
      declaration: 'div(integer): IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 145,
      kind: 'operator',
      owner: 'IntVector3',
      name: 'div(IntVector3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'div(IntVector3): IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 146,
      kind: 'value',
      owner: '',
      name: 'IntVector3',
      documentation: '',
      invocation: 'global',
      declaration: 'IntVector3 = {}',
      annotations: [
        '@overload fun(x: integer, y: integer, z: integer): IntVector3',
        '@overload fun(rhs: IntVector3): IntVector3',
        '@overload fun(): IntVector3',
      ],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 153,
      kind: 'function',
      owner: 'IntVector3',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'IntVector3.new() end',
      annotations: [
        '@overload fun(self: IntVector3, x: integer, y: integer, z: integer): IntVector3',
        '@overload fun(x: integer, y: integer, z: integer): IntVector3',
        '@overload fun(self: IntVector3, rhs: IntVector3): IntVector3',
        '@overload fun(rhs: IntVector3): IntVector3',
        '@return IntVector3',
      ],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 156,
      kind: 'function',
      owner: 'IntVector3',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'IntVector3:ToString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 159,
      kind: 'function',
      owner: 'IntVector3',
      name: 'ToHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'IntVector3:ToHash() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 162,
      kind: 'function',
      owner: 'IntVector3',
      name: 'Length',
      documentation: '',
      invocation: 'instance',
      declaration: 'IntVector3:Length() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 170,
      kind: 'function',
      owner: '',
      name: 'VectorLerp',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorLerp(lhs, rhs, t) end',
      annotations: [
        '@param lhs Vector3',
        '@param rhs Vector3',
        '@param t Vector3',
        '@return Vector3',
      ],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 175,
      kind: 'function',
      owner: '',
      name: 'VectorMin',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorMin(lhs, rhs) end',
      annotations: ['@param lhs Vector3', '@param rhs Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 180,
      kind: 'function',
      owner: '',
      name: 'VectorMax',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorMax(lhs, rhs) end',
      annotations: ['@param lhs Vector3', '@param rhs Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 184,
      kind: 'function',
      owner: '',
      name: 'VectorFloor',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorFloor(vec) end',
      annotations: ['@param vec Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 188,
      kind: 'function',
      owner: '',
      name: 'VectorRound',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorRound(vec) end',
      annotations: ['@param vec Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 192,
      kind: 'function',
      owner: '',
      name: 'VectorCeil',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorCeil(vec) end',
      annotations: ['@param vec Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 196,
      kind: 'function',
      owner: '',
      name: 'VectorFloorToInt',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorFloorToInt(vec) end',
      annotations: ['@param vec Vector3', '@return IntVector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 200,
      kind: 'function',
      owner: '',
      name: 'VectorRoundToInt',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorRoundToInt(vec) end',
      annotations: ['@param vec Vector3', '@return IntVector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 204,
      kind: 'function',
      owner: '',
      name: 'VectorCeilToInt',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorCeilToInt(vec) end',
      annotations: ['@param vec Vector3', '@return IntVector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 209,
      kind: 'function',
      owner: '',
      name: 'VectorMin',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorMin(lhs, rhs) end',
      annotations: ['@param lhs IntVector3', '@param rhs IntVector3', '@return IntVector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 214,
      kind: 'function',
      owner: '',
      name: 'VectorMax',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorMax(lhs, rhs) end',
      annotations: ['@param lhs IntVector3', '@param rhs IntVector3', '@return IntVector3'],
    },
    {
      source: '.emmylua/Vector3.d.lua',
      line: 218,
      kind: 'function',
      owner: '',
      name: 'StableRandom',
      documentation: '',
      invocation: 'global',
      declaration: 'StableRandom(seed) end',
      annotations: ['@param seed Vector3', '@return number'],
    },
  ]
}
