import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Vector4
// ---@class Vector4
// ---@overload fun(vector: Vector4): Vector4
// ---@overload fun(vector: Vector3, w: number): Vector4
// ---@overload fun(x: number, y: number, z: number, w: number): Vector4
// ---@overload fun(): Vector4
// ---@field x number
// ---@field y number
// ---@field z number
// ---@field w number
// ---@field abs Vector4
// ---@field ZERO Vector4
// ---@field ONE Vector4
// ---@operator eq(Vector4): boolean
// ---@operator add(Vector4): Vector4
// ---@operator unm: Vector4
// ---@operator sub(Vector4): Vector4
// ---@operator mul(number): Vector4
// ---@operator mul(Vector4): Vector4
// ---@operator div(number): Vector4
// ---@operator div(Vector4): Vector4
// ---@operator div(Vector4): Vector4
// ---@overload fun(self: Vector4, vector: Vector4): Vector4
// ---@overload fun(vector: Vector4): Vector4
// ---@overload fun(self: Vector4, vector: Vector3, w: number): Vector4
// ---@overload fun(vector: Vector3, w: number): Vector4
// ---@overload fun(self: Vector4, x: number, y: number, z: number, w: number): Vector4
// ---@overload fun(x: number, y: number, z: number, w: number): Vector4
// ---@return Vector4
// ---@param rhs Vector4
// ---@return number
// ---@param rhs Vector4
// ---@return number
// ---@param axis Vector3
// ---@return number
// ---@return Vector4
// ---@param rhs Vector4
// ---@param t number
// ---@return Vector4
// ---@param rhs Vector4
// ---@return boolean
// ---@return boolean
// ---@return string
// -- Global functions
// ---@param lhs Vector4
// ---@param rhs Vector4
// ---@param t Vector4
// ---@return Vector4
// ---@param lhs Vector4
// ---@param rhs Vector4
// ---@return Vector4
// ---@param lhs Vector4
// ---@param rhs Vector4
// ---@return Vector4
// ---@param vec Vector4
// ---@return Vector4
// ---@param vec Vector4
// ---@return Vector4
// ---@param vec Vector4
// ---@return Vector4
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Vector4.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Vector4',
      documentation: '',
      invocation: 'global',
      declaration: 'Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Vector4',
      name: 'x',
      documentation: '',
      invocation: 'instance',
      declaration: 'x number',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Vector4',
      name: 'y',
      documentation: '',
      invocation: 'instance',
      declaration: 'y number',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Vector4',
      name: 'z',
      documentation: '',
      invocation: 'instance',
      declaration: 'z number',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Vector4',
      name: 'w',
      documentation: '',
      invocation: 'instance',
      declaration: 'w number',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Vector4',
      name: 'abs',
      documentation: '',
      invocation: 'instance',
      declaration: 'abs Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Vector4',
      name: 'ZERO',
      documentation: '',
      invocation: 'instance',
      declaration: 'ZERO Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Vector4',
      name: 'ONE',
      documentation: '',
      invocation: 'instance',
      declaration: 'ONE Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 17,
      kind: 'operator',
      owner: 'Vector4',
      name: 'eq(Vector4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(Vector4): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 18,
      kind: 'operator',
      owner: 'Vector4',
      name: 'add(Vector4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'add(Vector4): Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 19,
      kind: 'operator',
      owner: 'Vector4',
      name: 'unm',
      documentation: '',
      invocation: 'instance',
      declaration: 'unm: Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 20,
      kind: 'operator',
      owner: 'Vector4',
      name: 'sub(Vector4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'sub(Vector4): Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 21,
      kind: 'operator',
      owner: 'Vector4',
      name: 'mul(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(number): Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 22,
      kind: 'operator',
      owner: 'Vector4',
      name: 'mul(Vector4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Vector4): Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 23,
      kind: 'operator',
      owner: 'Vector4',
      name: 'div(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'div(number): Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 24,
      kind: 'operator',
      owner: 'Vector4',
      name: 'div(Vector4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'div(Vector4): Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 25,
      kind: 'operator',
      owner: 'Vector4',
      name: 'div(Vector4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'div(Vector4): Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 26,
      kind: 'value',
      owner: '',
      name: 'Vector4',
      documentation: '',
      invocation: 'global',
      declaration: 'Vector4 = {}',
      annotations: [
        '@overload fun(vector: Vector4): Vector4',
        '@overload fun(vector: Vector3, w: number): Vector4',
        '@overload fun(x: number, y: number, z: number, w: number): Vector4',
        '@overload fun(): Vector4',
      ],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 35,
      kind: 'function',
      owner: 'Vector4',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Vector4.new() end',
      annotations: [
        '@overload fun(self: Vector4, vector: Vector4): Vector4',
        '@overload fun(vector: Vector4): Vector4',
        '@overload fun(self: Vector4, vector: Vector3, w: number): Vector4',
        '@overload fun(vector: Vector3, w: number): Vector4',
        '@overload fun(self: Vector4, x: number, y: number, z: number, w: number): Vector4',
        '@overload fun(x: number, y: number, z: number, w: number): Vector4',
        '@return Vector4',
      ],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 39,
      kind: 'function',
      owner: 'Vector4',
      name: 'DotProduct',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector4:DotProduct(rhs) end',
      annotations: ['@param rhs Vector4', '@return number'],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 43,
      kind: 'function',
      owner: 'Vector4',
      name: 'AbsDotProduct',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector4:AbsDotProduct(rhs) end',
      annotations: ['@param rhs Vector4', '@return number'],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 47,
      kind: 'function',
      owner: 'Vector4',
      name: 'ProjectOntoAxis',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector4:ProjectOntoAxis(axis) end',
      annotations: ['@param axis Vector3', '@return number'],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 50,
      kind: 'function',
      owner: 'Vector4',
      name: 'Abs',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector4:Abs() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 55,
      kind: 'function',
      owner: 'Vector4',
      name: 'Lerp',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector4:Lerp(rhs, t) end',
      annotations: ['@param rhs Vector4', '@param t number', '@return Vector4'],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 59,
      kind: 'function',
      owner: 'Vector4',
      name: 'Equals',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector4:Equals(rhs) end',
      annotations: ['@param rhs Vector4', '@return boolean'],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 62,
      kind: 'function',
      owner: 'Vector4',
      name: 'IsNaN',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector4:IsNaN() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 65,
      kind: 'function',
      owner: 'Vector4',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'Vector4:ToString() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 73,
      kind: 'function',
      owner: '',
      name: 'VectorLerp',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorLerp(lhs, rhs, t) end',
      annotations: [
        '@param lhs Vector4',
        '@param rhs Vector4',
        '@param t Vector4',
        '@return Vector4',
      ],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 78,
      kind: 'function',
      owner: '',
      name: 'VectorMin',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorMin(lhs, rhs) end',
      annotations: ['@param lhs Vector4', '@param rhs Vector4', '@return Vector4'],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 83,
      kind: 'function',
      owner: '',
      name: 'VectorMax',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorMax(lhs, rhs) end',
      annotations: ['@param lhs Vector4', '@param rhs Vector4', '@return Vector4'],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 87,
      kind: 'function',
      owner: '',
      name: 'VectorFloor',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorFloor(vec) end',
      annotations: ['@param vec Vector4', '@return Vector4'],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 91,
      kind: 'function',
      owner: '',
      name: 'VectorRound',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorRound(vec) end',
      annotations: ['@param vec Vector4', '@return Vector4'],
    },
    {
      source: '.emmylua/Vector4.d.lua',
      line: 95,
      kind: 'function',
      owner: '',
      name: 'VectorCeil',
      documentation: '',
      invocation: 'global',
      declaration: 'VectorCeil(vec) end',
      annotations: ['@param vec Vector4', '@return Vector4'],
    },
  ]
}
