import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Matrix3x4
// ---@class Matrix3x4
// ---@overload fun(matrix: Matrix3x4): Matrix3x4
// ---@overload fun(matrix: Matrix3): Matrix3x4
// ---@overload fun(matrix: Matrix4): Matrix3x4
// ---@overload fun(v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number): Matrix3x4
// ---@overload fun(translation: Vector3, rotation: Quaternion, scale: number): Matrix3x4
// ---@overload fun(translation: Vector3, rotation: Quaternion, scale: Vector3): Matrix3x4
// ---@overload fun(): Matrix3x4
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
// ---@field rotationMatrix Matrix3
// ---@field translation Vector3
// ---@field rotation Quaternion
// ---@field scale Vector3
// ---@field ZERO Matrix3x4
// ---@field IDENTITY Matrix3x4
// ---@operator eq(Matrix3x4): boolean
// ---@operator mul(Vector3): Vector3
// ---@operator mul(Vector4): Vector3
// ---@operator add(number): Matrix3x4
// ---@operator add(Matrix3x4): Matrix3x4
// ---@operator sub(Matrix3x4): Matrix3x4
// ---@operator mul(number): Matrix3x4
// ---@operator mul(Matrix3x4): Matrix3x4
// ---@operator div(number): Matrix3x4
// ---@operator mul(Matrix4): Matrix4
// ---@overload fun(self: Matrix3x4, matrix: Matrix3x4): Matrix3x4
// ---@overload fun(matrix: Matrix3x4): Matrix3x4
// ---@overload fun(self: Matrix3x4, matrix: Matrix3): Matrix3x4
// ---@overload fun(matrix: Matrix3): Matrix3x4
// ---@overload fun(self: Matrix3x4, matrix: Matrix4): Matrix3x4
// ---@overload fun(matrix: Matrix4): Matrix3x4
// ---@overload fun(self: Matrix3x4, v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number): Matrix3x4
// ---@overload fun(v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number): Matrix3x4
// ---@overload fun(self: Matrix3x4, translation: Vector3, rotation: Quaternion, scale: number): Matrix3x4
// ---@overload fun(translation: Vector3, rotation: Quaternion, scale: number): Matrix3x4
// ---@overload fun(self: Matrix3x4, translation: Vector3, rotation: Quaternion, scale: Vector3): Matrix3x4
// ---@overload fun(translation: Vector3, rotation: Quaternion, scale: Vector3): Matrix3x4
// ---@return Matrix3x4
// ---@param translation Vector3
// ---@return nil
// ---@param rotation Matrix3
// ---@return nil
// ---@param scale Vector3
// ---@return nil
// ---@param scale number
// ---@return nil
// ---@return Matrix3
// ---@return Matrix4
// ---@return Matrix3
// ---@return Vector3
// ---@return Quaternion
// ---@return Vector3
// ---@param rhs Matrix3x4
// ---@return boolean
// ---@param translation Vector3
// ---@param rotation Quaternion
// ---@param scale Vector3
// ---@return nil
// ---@return Matrix3x4
// ---@return string
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Matrix3x4',
      documentation: '',
      invocation: 'global',
      declaration: 'Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'm00',
      documentation: '',
      invocation: 'instance',
      declaration: 'm00 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'm01',
      documentation: '',
      invocation: 'instance',
      declaration: 'm01 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'm02',
      documentation: '',
      invocation: 'instance',
      declaration: 'm02 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'm03',
      documentation: '',
      invocation: 'instance',
      declaration: 'm03 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'm10',
      documentation: '',
      invocation: 'instance',
      declaration: 'm10 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'm11',
      documentation: '',
      invocation: 'instance',
      declaration: 'm11 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'm12',
      documentation: '',
      invocation: 'instance',
      declaration: 'm12 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'm13',
      documentation: '',
      invocation: 'instance',
      declaration: 'm13 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 21,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'm20',
      documentation: '',
      invocation: 'instance',
      declaration: 'm20 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 22,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'm21',
      documentation: '',
      invocation: 'instance',
      declaration: 'm21 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 23,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'm22',
      documentation: '',
      invocation: 'instance',
      declaration: 'm22 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 24,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'm23',
      documentation: '',
      invocation: 'instance',
      declaration: 'm23 number',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 25,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'rotationMatrix',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotationMatrix Matrix3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 26,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'translation',
      documentation: '',
      invocation: 'instance',
      declaration: 'translation Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 27,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'rotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotation Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 28,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'scale',
      documentation: '',
      invocation: 'instance',
      declaration: 'scale Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 29,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'ZERO',
      documentation: '',
      invocation: 'instance',
      declaration: 'ZERO Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 30,
      kind: 'field',
      owner: 'Matrix3x4',
      name: 'IDENTITY',
      documentation: '',
      invocation: 'instance',
      declaration: 'IDENTITY Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 31,
      kind: 'operator',
      owner: 'Matrix3x4',
      name: 'eq(Matrix3x4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(Matrix3x4): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 32,
      kind: 'operator',
      owner: 'Matrix3x4',
      name: 'mul(Vector3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Vector3): Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 33,
      kind: 'operator',
      owner: 'Matrix3x4',
      name: 'mul(Vector4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Vector4): Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 34,
      kind: 'operator',
      owner: 'Matrix3x4',
      name: 'add(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'add(number): Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 35,
      kind: 'operator',
      owner: 'Matrix3x4',
      name: 'add(Matrix3x4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'add(Matrix3x4): Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 36,
      kind: 'operator',
      owner: 'Matrix3x4',
      name: 'sub(Matrix3x4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'sub(Matrix3x4): Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 37,
      kind: 'operator',
      owner: 'Matrix3x4',
      name: 'mul(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(number): Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 38,
      kind: 'operator',
      owner: 'Matrix3x4',
      name: 'mul(Matrix3x4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Matrix3x4): Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 39,
      kind: 'operator',
      owner: 'Matrix3x4',
      name: 'div(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'div(number): Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 40,
      kind: 'operator',
      owner: 'Matrix3x4',
      name: 'mul(Matrix4)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Matrix4): Matrix4',
      annotations: [],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 41,
      kind: 'value',
      owner: '',
      name: 'Matrix3x4',
      documentation: '',
      invocation: 'global',
      declaration: 'Matrix3x4 = {}',
      annotations: [
        '@overload fun(matrix: Matrix3x4): Matrix3x4',
        '@overload fun(matrix: Matrix3): Matrix3x4',
        '@overload fun(matrix: Matrix4): Matrix3x4',
        '@overload fun(v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number): Matrix3x4',
        '@overload fun(translation: Vector3, rotation: Quaternion, scale: number): Matrix3x4',
        '@overload fun(translation: Vector3, rotation: Quaternion, scale: Vector3): Matrix3x4',
        '@overload fun(): Matrix3x4',
      ],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 56,
      kind: 'function',
      owner: 'Matrix3x4',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Matrix3x4.new() end',
      annotations: [
        '@overload fun(self: Matrix3x4, matrix: Matrix3x4): Matrix3x4',
        '@overload fun(matrix: Matrix3x4): Matrix3x4',
        '@overload fun(self: Matrix3x4, matrix: Matrix3): Matrix3x4',
        '@overload fun(matrix: Matrix3): Matrix3x4',
        '@overload fun(self: Matrix3x4, matrix: Matrix4): Matrix3x4',
        '@overload fun(matrix: Matrix4): Matrix3x4',
        '@overload fun(self: Matrix3x4, v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number): Matrix3x4',
        '@overload fun(v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number): Matrix3x4',
        '@overload fun(self: Matrix3x4, translation: Vector3, rotation: Quaternion, scale: number): Matrix3x4',
        '@overload fun(translation: Vector3, rotation: Quaternion, scale: number): Matrix3x4',
        '@overload fun(self: Matrix3x4, translation: Vector3, rotation: Quaternion, scale: Vector3): Matrix3x4',
        '@overload fun(translation: Vector3, rotation: Quaternion, scale: Vector3): Matrix3x4',
        '@return Matrix3x4',
      ],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 60,
      kind: 'function',
      owner: 'Matrix3x4',
      name: 'SetTranslation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3x4:SetTranslation(translation) end',
      annotations: ['@param translation Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 64,
      kind: 'function',
      owner: 'Matrix3x4',
      name: 'SetRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3x4:SetRotation(rotation) end',
      annotations: ['@param rotation Matrix3', '@return nil'],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 68,
      kind: 'function',
      owner: 'Matrix3x4',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3x4:SetScale(scale) end',
      annotations: ['@param scale Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 72,
      kind: 'function',
      owner: 'Matrix3x4',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3x4:SetScale(scale) end',
      annotations: ['@param scale number', '@return nil'],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 75,
      kind: 'function',
      owner: 'Matrix3x4',
      name: 'ToMatrix3',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3x4:ToMatrix3() end',
      annotations: ['@return Matrix3'],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 78,
      kind: 'function',
      owner: 'Matrix3x4',
      name: 'ToMatrix4',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3x4:ToMatrix4() end',
      annotations: ['@return Matrix4'],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 81,
      kind: 'function',
      owner: 'Matrix3x4',
      name: 'RotationMatrix',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3x4:RotationMatrix() end',
      annotations: ['@return Matrix3'],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 84,
      kind: 'function',
      owner: 'Matrix3x4',
      name: 'Translation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3x4:Translation() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 87,
      kind: 'function',
      owner: 'Matrix3x4',
      name: 'Rotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3x4:Rotation() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 90,
      kind: 'function',
      owner: 'Matrix3x4',
      name: 'Scale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3x4:Scale() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 94,
      kind: 'function',
      owner: 'Matrix3x4',
      name: 'Equals',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3x4:Equals(rhs) end',
      annotations: ['@param rhs Matrix3x4', '@return boolean'],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 100,
      kind: 'function',
      owner: 'Matrix3x4',
      name: 'Decompose',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3x4:Decompose(translation, rotation, scale) end',
      annotations: [
        '@param translation Vector3',
        '@param rotation Quaternion',
        '@param scale Vector3',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 103,
      kind: 'function',
      owner: 'Matrix3x4',
      name: 'Inverse',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3x4:Inverse() end',
      annotations: ['@return Matrix3x4'],
    },
    {
      source: '.emmylua/Matrix3x4.d.lua',
      line: 106,
      kind: 'function',
      owner: 'Matrix3x4',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'Matrix3x4:ToString() end',
      annotations: ['@return string'],
    },
  ]
}
