import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Matrix2
// ---@class Matrix2
// ---@overload fun(matrix: Matrix2): Matrix2
// ---@overload fun(v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix2
// ---@overload fun(): Matrix2
// ---@field m00 number
// ---@field m01 number
// ---@field m10 number
// ---@field m11 number
// ---@field ZERO Matrix2
// ---@field IDENTITY Matrix2
// ---@operator eq(Matrix2): boolean
// ---@operator mul(Vector2): Vector2
// ---@operator add(Matrix2): Matrix2
// ---@operator sub(Matrix2): Matrix2
// ---@operator mul(number): Matrix2
// ---@operator mul(Matrix2): Matrix2
// ---@overload fun(self: Matrix2, matrix: Matrix2): Matrix2
// ---@overload fun(matrix: Matrix2): Matrix2
// ---@overload fun(self: Matrix2, v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix2
// ---@overload fun(v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix2
// ---@return Matrix2
// ---@param scale Vector2
// ---@return nil
// ---@param scale number
// ---@return nil
// ---@return Vector2
// ---@return Matrix2
// ---@param scale Vector2
// ---@return Matrix2
// ---@param rhs Matrix2
// ---@return boolean
// ---@return Matrix2
// ---@return string
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Matrix2',
      documentation: '',
      invocation: 'global',
      declaration: 'Matrix2',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Matrix2',
      name: 'm00',
      documentation: '',
      invocation: 'instance',
      declaration: 'm00 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Matrix2',
      name: 'm01',
      documentation: '',
      invocation: 'instance',
      declaration: 'm01 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Matrix2',
      name: 'm10',
      documentation: '',
      invocation: 'instance',
      declaration: 'm10 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Matrix2',
      name: 'm11',
      documentation: '',
      invocation: 'instance',
      declaration: 'm11 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Matrix2',
      name: 'ZERO',
      documentation: '',
      invocation: 'instance',
      declaration: 'ZERO Matrix2',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Matrix2',
      name: 'IDENTITY',
      documentation: '',
      invocation: 'instance',
      declaration: 'IDENTITY Matrix2',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 15,
      kind: 'operator',
      owner: 'Matrix2',
      name: 'eq(Matrix2)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(Matrix2): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 16,
      kind: 'operator',
      owner: 'Matrix2',
      name: 'mul(Vector2)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Vector2): Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 17,
      kind: 'operator',
      owner: 'Matrix2',
      name: 'add(Matrix2)',
      documentation: '',
      invocation: 'instance',
      declaration: 'add(Matrix2): Matrix2',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 18,
      kind: 'operator',
      owner: 'Matrix2',
      name: 'sub(Matrix2)',
      documentation: '',
      invocation: 'instance',
      declaration: 'sub(Matrix2): Matrix2',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 19,
      kind: 'operator',
      owner: 'Matrix2',
      name: 'mul(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(number): Matrix2',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 20,
      kind: 'operator',
      owner: 'Matrix2',
      name: 'mul(Matrix2)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Matrix2): Matrix2',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'Matrix2',
      documentation: '',
      invocation: 'global',
      declaration: 'Matrix2 = {}',
      annotations: [
        '@overload fun(matrix: Matrix2): Matrix2',
        '@overload fun(v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix2',
        '@overload fun(): Matrix2',
      ],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Matrix2',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Matrix2.new() end',
      annotations: [
        '@overload fun(self: Matrix2, matrix: Matrix2): Matrix2',
        '@overload fun(matrix: Matrix2): Matrix2',
        '@overload fun(self: Matrix2, v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix2',
        '@overload fun(v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix2',
        '@return Matrix2',
      ],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 32,
      kind: 'function',
      owner: 'Matrix2',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix2:SetScale(scale) end',
      annotations: ['@param scale Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 36,
      kind: 'function',
      owner: 'Matrix2',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix2:SetScale(scale) end',
      annotations: ['@param scale number', '@return nil'],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 39,
      kind: 'function',
      owner: 'Matrix2',
      name: 'Scale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix2:Scale() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 42,
      kind: 'function',
      owner: 'Matrix2',
      name: 'Transpose',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix2:Transpose() end',
      annotations: ['@return Matrix2'],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 46,
      kind: 'function',
      owner: 'Matrix2',
      name: 'Scaled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix2:Scaled(scale) end',
      annotations: ['@param scale Vector2', '@return Matrix2'],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 50,
      kind: 'function',
      owner: 'Matrix2',
      name: 'Equals',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix2:Equals(rhs) end',
      annotations: ['@param rhs Matrix2', '@return boolean'],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 53,
      kind: 'function',
      owner: 'Matrix2',
      name: 'Inverse',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix2:Inverse() end',
      annotations: ['@return Matrix2'],
    },
    {
      source: '.emmylua/Matrix2.d.lua',
      line: 56,
      kind: 'function',
      owner: 'Matrix2',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix2:ToString() end',
      annotations: ['@return string'],
    },
  ]
}
