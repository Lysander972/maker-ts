import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Matrix4
// ---@class Matrix4
// ---@overload fun(matrix: Matrix4): Matrix4
// ---@overload fun(matrix: Matrix3): Matrix4
// ---@overload fun(v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number, v30: number, v31: number, v32: number, v33: number): Matrix4
// ---@overload fun(): Matrix4
// ---@field m00 number
// ---@field m01 number
// ---@field m02 number
// ---@field m03 number
// ---@field m10 number
// ---@field m11 number
// ---@field m12 number
// ---@field m13 number
// ---@field m20 number
// ---@field m21 number
// ---@field m22 number
// ---@field m23 number
// ---@field m30 number
// ---@field m31 number
// ---@field m32 number
// ---@field m33 number
// ---@field rotationMatrix Matrix3
// ---@field translation Vector3
// ---@field rotation Quaternion
// ---@field scale Vector3
// ---@field transpose Matrix4
// ---@field inverse Matrix4
// ---@field ZERO Matrix4
// ---@field IDENTITY Matrix4
// ---@operator eq(Matrix4): boolean
// ---@operator mul(Vector3): Vector3
// ---@operator mul(Vector4): Vector4
// ---@operator add(Matrix4): Matrix4
// ---@operator sub(Matrix4): Matrix4
// ---@operator mul(number): Matrix4
// ---@operator mul(Matrix4): Matrix4
// ---@operator mul(Matrix3x4): Matrix4
// ---@overload fun(self: Matrix4, matrix: Matrix4): Matrix4
// ---@overload fun(matrix: Matrix4): Matrix4
// ---@overload fun(self: Matrix4, matrix: Matrix3): Matrix4
// ---@overload fun(matrix: Matrix3): Matrix4
// ---@overload fun(self: Matrix4, v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number, v30: number, v31: number, v32: number, v33: number): Matrix4
// ---@overload fun(v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number, v30: number, v31: number, v32: number, v33: number): Matrix4
// ---@return Matrix4
// ---@param translation Vector3
// ---@return nil
// ---@param rotation Matrix3
// ---@return nil
// ---@param scale Vector3
// ---@return nil
// ---@param scale number
// ---@return nil
// ---@return Matrix3
// ---@return Matrix3
// ---@return Vector3
// ---@return Quaternion
// ---@return Vector3
// ---@return Matrix4
// ---@param rhs Matrix4
// ---@return boolean
// ---@param translation Vector3
// ---@param rotation Quaternion
// ---@param scale Vector3
// ---@return nil
// ---@return Matrix4
// ---@return string
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Matrix4',
      documentation: '',
      invocation: 'global',
      declaration: 'Matrix4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm00',
      documentation: '',
      invocation: 'instance',
      declaration: 'm00 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm01',
      documentation: '',
      invocation: 'instance',
      declaration: 'm01 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm02',
      documentation: '',
      invocation: 'instance',
      declaration: 'm02 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm03',
      documentation: '',
      invocation: 'instance',
      declaration: 'm03 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm10',
      documentation: '',
      invocation: 'instance',
      declaration: 'm10 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm11',
      documentation: '',
      invocation: 'instance',
      declaration: 'm11 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm12',
      documentation: '',
      invocation: 'instance',
      declaration: 'm12 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm13',
      documentation: '',
      invocation: 'instance',
      declaration: 'm13 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm20',
      documentation: '',
      invocation: 'instance',
      declaration: 'm20 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm21',
      documentation: '',
      invocation: 'instance',
      declaration: 'm21 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm22',
      documentation: '',
      invocation: 'instance',
      declaration: 'm22 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 21,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm23',
      documentation: '',
      invocation: 'instance',
      declaration: 'm23 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 22,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm30',
      documentation: '',
      invocation: 'instance',
      declaration: 'm30 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 23,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm31',
      documentation: '',
      invocation: 'instance',
      declaration: 'm31 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 24,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm32',
      documentation: '',
      invocation: 'instance',
      declaration: 'm32 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 25,
      kind: 'field',
      owner: 'Matrix4',
      name: 'm33',
      documentation: '',
      invocation: 'instance',
      declaration: 'm33 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 26,
      kind: 'field',
      owner: 'Matrix4',
      name: 'rotationMatrix',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotationMatrix Matrix3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 27,
      kind: 'field',
      owner: 'Matrix4',
      name: 'translation',
      documentation: '',
      invocation: 'instance',
      declaration: 'translation Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 28,
      kind: 'field',
      owner: 'Matrix4',
      name: 'rotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotation Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 29,
      kind: 'field',
      owner: 'Matrix4',
      name: 'scale',
      documentation: '',
      invocation: 'instance',
      declaration: 'scale Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 30,
      kind: 'field',
      owner: 'Matrix4',
      name: 'transpose',
      documentation: '',
      invocation: 'instance',
      declaration: 'transpose Matrix4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 31,
      kind: 'field',
      owner: 'Matrix4',
      name: 'inverse',
      documentation: '',
      invocation: 'instance',
      declaration: 'inverse Matrix4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 32,
      kind: 'field',
      owner: 'Matrix4',
      name: 'ZERO',
      documentation: '',
      invocation: 'instance',
      declaration: 'ZERO Matrix4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 33,
      kind: 'field',
      owner: 'Matrix4',
      name: 'IDENTITY',
      documentation: '',
      invocation: 'instance',
      declaration: 'IDENTITY Matrix4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 34,
      kind: 'operator',
      owner: 'Matrix4',
      name: 'eq(Matrix4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(Matrix4): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 35,
      kind: 'operator',
      owner: 'Matrix4',
      name: 'mul(Vector3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Vector3): Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 36,
      kind: 'operator',
      owner: 'Matrix4',
      name: 'mul(Vector4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Vector4): Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 37,
      kind: 'operator',
      owner: 'Matrix4',
      name: 'add(Matrix4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'add(Matrix4): Matrix4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 38,
      kind: 'operator',
      owner: 'Matrix4',
      name: 'sub(Matrix4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'sub(Matrix4): Matrix4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 39,
      kind: 'operator',
      owner: 'Matrix4',
      name: 'mul(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(number): Matrix4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 40,
      kind: 'operator',
      owner: 'Matrix4',
      name: 'mul(Matrix4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Matrix4): Matrix4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 41,
      kind: 'operator',
      owner: 'Matrix4',
      name: 'mul(Matrix3x4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Matrix3x4): Matrix4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 42,
      kind: 'value',
      owner: '',
      name: 'Matrix4',
      documentation: '',
      invocation: 'global',
      declaration: 'Matrix4 = {}',
      annotations: [
        '@overload fun(matrix: Matrix4): Matrix4',
        '@overload fun(matrix: Matrix3): Matrix4',
        '@overload fun(v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number, v30: number, v31: number, v32: number, v33: number): Matrix4',
        '@overload fun(): Matrix4',
      ],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 51,
      kind: 'function',
      owner: 'Matrix4',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Matrix4.new() end',
      annotations: [
        '@overload fun(self: Matrix4, matrix: Matrix4): Matrix4',
        '@overload fun(matrix: Matrix4): Matrix4',
        '@overload fun(self: Matrix4, matrix: Matrix3): Matrix4',
        '@overload fun(matrix: Matrix3): Matrix4',
        '@overload fun(self: Matrix4, v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number, v30: number, v31: number, v32: number, v33: number): Matrix4',
        '@overload fun(v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number, v30: number, v31: number, v32: number, v33: number): Matrix4',
        '@return Matrix4',
      ],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 55,
      kind: 'function',
      owner: 'Matrix4',
      name: 'SetTranslation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix4:SetTranslation(translation) end',
      annotations: ['@param translation Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 59,
      kind: 'function',
      owner: 'Matrix4',
      name: 'SetRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix4:SetRotation(rotation) end',
      annotations: ['@param rotation Matrix3', '@return nil'],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 63,
      kind: 'function',
      owner: 'Matrix4',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix4:SetScale(scale) end',
      annotations: ['@param scale Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 67,
      kind: 'function',
      owner: 'Matrix4',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix4:SetScale(scale) end',
      annotations: ['@param scale number', '@return nil'],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 70,
      kind: 'function',
      owner: 'Matrix4',
      name: 'ToMatrix3',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix4:ToMatrix3() end',
      annotations: ['@return Matrix3'],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 73,
      kind: 'function',
      owner: 'Matrix4',
      name: 'RotationMatrix',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix4:RotationMatrix() end',
      annotations: ['@return Matrix3'],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 76,
      kind: 'function',
      owner: 'Matrix4',
      name: 'Translation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix4:Translation() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 79,
      kind: 'function',
      owner: 'Matrix4',
      name: 'Rotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix4:Rotation() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 82,
      kind: 'function',
      owner: 'Matrix4',
      name: 'Scale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix4:Scale() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 85,
      kind: 'function',
      owner: 'Matrix4',
      name: 'Transpose',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix4:Transpose() end',
      annotations: ['@return Matrix4'],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 89,
      kind: 'function',
      owner: 'Matrix4',
      name: 'Equals',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix4:Equals(rhs) end',
      annotations: ['@param rhs Matrix4', '@return boolean'],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 95,
      kind: 'function',
      owner: 'Matrix4',
      name: 'Decompose',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix4:Decompose(translation, rotation, scale) end',
      annotations: [
        '@param translation Vector3',
        '@param rotation Quaternion',
        '@param scale Vector3',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 98,
      kind: 'function',
      owner: 'Matrix4',
      name: 'Inverse',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix4:Inverse() end',
      annotations: ['@return Matrix4'],
    },
    {
      source: '.emmylua/Matrix4.d.lua',
      line: 101,
      kind: 'function',
      owner: 'Matrix4',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix4:ToString() end',
      annotations: ['@return string'],
    },
  ]
}
