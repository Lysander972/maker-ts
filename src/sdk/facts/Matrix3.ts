import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Matrix3
// ---@class Matrix3
// ---@overload fun(matrix: Matrix3): Matrix3
// ---@overload fun(v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix3
// ---@overload fun(): Matrix3
// ---@field m00 number
// ---@field m01 number
// ---@field m02 number
// ---@field m10 number
// ---@field m11 number
// ---@field m12 number
// ---@field m20 number
// ---@field m21 number
// ---@field m22 number
// ---@field scale Vector3
// ---@field transpose Matrix3
// ---@field inverse Matrix3
// ---@field ZERO Matrix3
// ---@field IDENTITY Matrix3
// ---@operator eq(Matrix3): boolean
// ---@operator mul(Vector3): Vector3
// ---@operator add(Matrix3): Matrix3
// ---@operator sub(Matrix3): Matrix3
// ---@operator mul(number): Matrix3
// ---@operator mul(Matrix3): Matrix3
// ---@overload fun(self: Matrix3, matrix: Matrix3): Matrix3
// ---@overload fun(matrix: Matrix3): Matrix3
// ---@overload fun(self: Matrix3, v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix3
// ---@overload fun(v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix3
// ---@return Matrix3
// ---@param scale Vector3
// ---@return nil
// ---@param scale number
// ---@return nil
// ---@return Vector3
// ---@return Matrix3
// ---@param scale Vector3
// ---@return Matrix3
// ---@param rhs Matrix3
// ---@return boolean
// ---@return Matrix3
// ---@return string
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Matrix3',
      documentation: '',
      invocation: 'global',
      declaration: 'Matrix3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Matrix3',
      name: 'm00',
      documentation: '',
      invocation: 'instance',
      declaration: 'm00 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Matrix3',
      name: 'm01',
      documentation: '',
      invocation: 'instance',
      declaration: 'm01 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Matrix3',
      name: 'm02',
      documentation: '',
      invocation: 'instance',
      declaration: 'm02 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Matrix3',
      name: 'm10',
      documentation: '',
      invocation: 'instance',
      declaration: 'm10 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Matrix3',
      name: 'm11',
      documentation: '',
      invocation: 'instance',
      declaration: 'm11 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Matrix3',
      name: 'm12',
      documentation: '',
      invocation: 'instance',
      declaration: 'm12 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Matrix3',
      name: 'm20',
      documentation: '',
      invocation: 'instance',
      declaration: 'm20 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Matrix3',
      name: 'm21',
      documentation: '',
      invocation: 'instance',
      declaration: 'm21 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Matrix3',
      name: 'm22',
      documentation: '',
      invocation: 'instance',
      declaration: 'm22 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Matrix3',
      name: 'scale',
      documentation: '',
      invocation: 'instance',
      declaration: 'scale Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Matrix3',
      name: 'transpose',
      documentation: '',
      invocation: 'instance',
      declaration: 'transpose Matrix3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Matrix3',
      name: 'inverse',
      documentation: '',
      invocation: 'instance',
      declaration: 'inverse Matrix3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 21,
      kind: 'field',
      owner: 'Matrix3',
      name: 'ZERO',
      documentation: '',
      invocation: 'instance',
      declaration: 'ZERO Matrix3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 22,
      kind: 'field',
      owner: 'Matrix3',
      name: 'IDENTITY',
      documentation: '',
      invocation: 'instance',
      declaration: 'IDENTITY Matrix3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 23,
      kind: 'operator',
      owner: 'Matrix3',
      name: 'eq(Matrix3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(Matrix3): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 24,
      kind: 'operator',
      owner: 'Matrix3',
      name: 'mul(Vector3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Vector3): Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 25,
      kind: 'operator',
      owner: 'Matrix3',
      name: 'add(Matrix3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'add(Matrix3): Matrix3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 26,
      kind: 'operator',
      owner: 'Matrix3',
      name: 'sub(Matrix3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'sub(Matrix3): Matrix3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 27,
      kind: 'operator',
      owner: 'Matrix3',
      name: 'mul(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(number): Matrix3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 28,
      kind: 'operator',
      owner: 'Matrix3',
      name: 'mul(Matrix3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Matrix3): Matrix3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 29,
      kind: 'value',
      owner: '',
      name: 'Matrix3',
      documentation: '',
      invocation: 'global',
      declaration: 'Matrix3 = {}',
      annotations: [
        '@overload fun(matrix: Matrix3): Matrix3',
        '@overload fun(v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix3',
        '@overload fun(): Matrix3',
      ],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 36,
      kind: 'function',
      owner: 'Matrix3',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Matrix3.new() end',
      annotations: [
        '@overload fun(self: Matrix3, matrix: Matrix3): Matrix3',
        '@overload fun(matrix: Matrix3): Matrix3',
        '@overload fun(self: Matrix3, v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix3',
        '@overload fun(v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix3',
        '@return Matrix3',
      ],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 40,
      kind: 'function',
      owner: 'Matrix3',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3:SetScale(scale) end',
      annotations: ['@param scale Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 44,
      kind: 'function',
      owner: 'Matrix3',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3:SetScale(scale) end',
      annotations: ['@param scale number', '@return nil'],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 47,
      kind: 'function',
      owner: 'Matrix3',
      name: 'Scale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3:Scale() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 50,
      kind: 'function',
      owner: 'Matrix3',
      name: 'Transpose',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3:Transpose() end',
      annotations: ['@return Matrix3'],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 54,
      kind: 'function',
      owner: 'Matrix3',
      name: 'Scaled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3:Scaled(scale) end',
      annotations: ['@param scale Vector3', '@return Matrix3'],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 58,
      kind: 'function',
      owner: 'Matrix3',
      name: 'Equals',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3:Equals(rhs) end',
      annotations: ['@param rhs Matrix3', '@return boolean'],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 61,
      kind: 'function',
      owner: 'Matrix3',
      name: 'Inverse',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3:Inverse() end',
      annotations: ['@return Matrix3'],
    },
    {
      source: '.emmylua/Matrix3.d.lua',
      line: 64,
      kind: 'function',
      owner: 'Matrix3',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3:ToString() end',
      annotations: ['@return string'],
    },
  ]
}
