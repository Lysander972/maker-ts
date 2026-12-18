import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Quaternion
// ---@class Quaternion
// ---@overload fun(quat: Quaternion): Quaternion
// ---@overload fun(w: number, x: number, y: number, z: number): Quaternion
// ---@overload fun(angle: number, axis: Vector3): Quaternion
// ---@overload fun(angle: number): Quaternion
// ---@overload fun(x: number, y: number, z: number): Quaternion
// ---@overload fun(start: Vector3, end: Vector3): Quaternion
// ---@overload fun(xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): Quaternion
// ---@overload fun(matrix: Matrix3): Quaternion
// ---@overload fun(): Quaternion
// ---@field w number
// ---@field x number
// ---@field y number
// ---@field z number
// ---@field lengthSquared number
// ---@field normalized Quaternion
// ---@field conjugate Quaternion
// ---@field eulerAngles Vector3
// ---@field yawAngle number
// ---@field pitchAngle number
// ---@field rollAngle number
// ---@field axis Vector3
// ---@field angle number
// ---@field rotationMatrix Matrix3
// ---@field IDENTITY Quaternion
// ---@operator eq(Quaternion): boolean
// ---@operator add(Quaternion): Quaternion
// ---@operator unm: Quaternion
// ---@operator sub(Quaternion): Quaternion
// ---@operator mul(number): Quaternion
// ---@operator mul(Quaternion): Quaternion
// ---@operator mul(Vector3): Vector3
// ---@overload fun(self: Quaternion, quat: Quaternion): Quaternion
// ---@overload fun(quat: Quaternion): Quaternion
// ---@overload fun(self: Quaternion, w: number, x: number, y: number, z: number): Quaternion
// ---@overload fun(w: number, x: number, y: number, z: number): Quaternion
// ---@overload fun(self: Quaternion, angle: number, axis: Vector3): Quaternion
// ---@overload fun(angle: number, axis: Vector3): Quaternion
// ---@overload fun(self: Quaternion, angle: number): Quaternion
// ---@overload fun(angle: number): Quaternion
// ---@overload fun(self: Quaternion, x: number, y: number, z: number): Quaternion
// ---@overload fun(x: number, y: number, z: number): Quaternion
// ---@overload fun(self: Quaternion, start: Vector3, end: Vector3): Quaternion
// ---@overload fun(start: Vector3, end: Vector3): Quaternion
// ---@overload fun(self: Quaternion, xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): Quaternion
// ---@overload fun(xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): Quaternion
// ---@overload fun(self: Quaternion, matrix: Matrix3): Quaternion
// ---@overload fun(matrix: Matrix3): Quaternion
// ---@return Quaternion
// ---@param angle number
// ---@param axis Vector3
// ---@return nil
// ---@param x number
// ---@param y number
// ---@param z number
// ---@return nil
// ---@param start Vector3
// ---@param end_ Vector3
// ---@return nil
// ---@param xAxis Vector3
// ---@param yAxis Vector3
// ---@param zAxis Vector3
// ---@return nil
// ---@param matrix Matrix3
// ---@return nil
// ---@param direction Vector3
// ---@param up? Vector3
// ---@return boolean
// ---@return nil
// ---@return Quaternion
// ---@return Quaternion
// ---@return number
// ---@param rhs Quaternion
// ---@return number
// ---@param rhs Quaternion
// ---@return boolean
// ---@return boolean
// ---@return Quaternion
// ---@return Vector3
// ---@return number
// ---@return number
// ---@return number
// ---@return Vector3
// ---@return number
// ---@return Matrix3
// ---@param rhs Quaternion
// ---@param t number
// ---@return Quaternion
// ---@param rhs Quaternion
// ---@param t number
// ---@param shortestPath boolean
// ---@return Quaternion
// ---@return string
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Quaternion',
      documentation: '',
      invocation: 'global',
      declaration: 'Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Quaternion',
      name: 'w',
      documentation: '',
      invocation: 'instance',
      declaration: 'w number',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Quaternion',
      name: 'x',
      documentation: '',
      invocation: 'instance',
      declaration: 'x number',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Quaternion',
      name: 'y',
      documentation: '',
      invocation: 'instance',
      declaration: 'y number',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Quaternion',
      name: 'z',
      documentation: '',
      invocation: 'instance',
      declaration: 'z number',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Quaternion',
      name: 'lengthSquared',
      documentation: '',
      invocation: 'instance',
      declaration: 'lengthSquared number',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Quaternion',
      name: 'normalized',
      documentation: '',
      invocation: 'instance',
      declaration: 'normalized Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 21,
      kind: 'field',
      owner: 'Quaternion',
      name: 'conjugate',
      documentation: '',
      invocation: 'instance',
      declaration: 'conjugate Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 22,
      kind: 'field',
      owner: 'Quaternion',
      name: 'eulerAngles',
      documentation: '',
      invocation: 'instance',
      declaration: 'eulerAngles Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 23,
      kind: 'field',
      owner: 'Quaternion',
      name: 'yawAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'yawAngle number',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 24,
      kind: 'field',
      owner: 'Quaternion',
      name: 'pitchAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'pitchAngle number',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 25,
      kind: 'field',
      owner: 'Quaternion',
      name: 'rollAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'rollAngle number',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 26,
      kind: 'field',
      owner: 'Quaternion',
      name: 'axis',
      documentation: '',
      invocation: 'instance',
      declaration: 'axis Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 27,
      kind: 'field',
      owner: 'Quaternion',
      name: 'angle',
      documentation: '',
      invocation: 'instance',
      declaration: 'angle number',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 28,
      kind: 'field',
      owner: 'Quaternion',
      name: 'rotationMatrix',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotationMatrix Matrix3',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 29,
      kind: 'field',
      owner: 'Quaternion',
      name: 'IDENTITY',
      documentation: '',
      invocation: 'instance',
      declaration: 'IDENTITY Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 30,
      kind: 'operator',
      owner: 'Quaternion',
      name: 'eq(Quaternion)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(Quaternion): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 31,
      kind: 'operator',
      owner: 'Quaternion',
      name: 'add(Quaternion)',
      documentation: '',
      invocation: 'instance',
      declaration: 'add(Quaternion): Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 32,
      kind: 'operator',
      owner: 'Quaternion',
      name: 'unm',
      documentation: '',
      invocation: 'instance',
      declaration: 'unm: Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 33,
      kind: 'operator',
      owner: 'Quaternion',
      name: 'sub(Quaternion)',
      documentation: '',
      invocation: 'instance',
      declaration: 'sub(Quaternion): Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 34,
      kind: 'operator',
      owner: 'Quaternion',
      name: 'mul(number)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(number): Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 35,
      kind: 'operator',
      owner: 'Quaternion',
      name: 'mul(Quaternion)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Quaternion): Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 36,
      kind: 'operator',
      owner: 'Quaternion',
      name: 'mul(Vector3)',
      documentation: '',
      invocation: 'instance',
      declaration: 'mul(Vector3): Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 37,
      kind: 'value',
      owner: '',
      name: 'Quaternion',
      documentation: '',
      invocation: 'global',
      declaration: 'Quaternion = {}',
      annotations: [
        '@overload fun(quat: Quaternion): Quaternion',
        '@overload fun(w: number, x: number, y: number, z: number): Quaternion',
        '@overload fun(angle: number, axis: Vector3): Quaternion',
        '@overload fun(angle: number): Quaternion',
        '@overload fun(x: number, y: number, z: number): Quaternion',
        '@overload fun(start: Vector3, end: Vector3): Quaternion',
        '@overload fun(xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): Quaternion',
        '@overload fun(matrix: Matrix3): Quaternion',
        '@overload fun(): Quaternion',
      ],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 56,
      kind: 'function',
      owner: 'Quaternion',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Quaternion.new() end',
      annotations: [
        '@overload fun(self: Quaternion, quat: Quaternion): Quaternion',
        '@overload fun(quat: Quaternion): Quaternion',
        '@overload fun(self: Quaternion, w: number, x: number, y: number, z: number): Quaternion',
        '@overload fun(w: number, x: number, y: number, z: number): Quaternion',
        '@overload fun(self: Quaternion, angle: number, axis: Vector3): Quaternion',
        '@overload fun(angle: number, axis: Vector3): Quaternion',
        '@overload fun(self: Quaternion, angle: number): Quaternion',
        '@overload fun(angle: number): Quaternion',
        '@overload fun(self: Quaternion, x: number, y: number, z: number): Quaternion',
        '@overload fun(x: number, y: number, z: number): Quaternion',
        '@overload fun(self: Quaternion, start: Vector3, end: Vector3): Quaternion',
        '@overload fun(start: Vector3, end: Vector3): Quaternion',
        '@overload fun(self: Quaternion, xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): Quaternion',
        '@overload fun(xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): Quaternion',
        '@overload fun(self: Quaternion, matrix: Matrix3): Quaternion',
        '@overload fun(matrix: Matrix3): Quaternion',
        '@return Quaternion',
      ],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 61,
      kind: 'function',
      owner: 'Quaternion',
      name: 'FromAngleAxis',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:FromAngleAxis(angle, axis) end',
      annotations: ['@param angle number', '@param axis Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 67,
      kind: 'function',
      owner: 'Quaternion',
      name: 'FromEulerAngles',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:FromEulerAngles(x, y, z) end',
      annotations: ['@param x number', '@param y number', '@param z number', '@return nil'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 72,
      kind: 'function',
      owner: 'Quaternion',
      name: 'FromRotationTo',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:FromRotationTo(start, end_) end',
      annotations: ['@param start Vector3', '@param end_ Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 78,
      kind: 'function',
      owner: 'Quaternion',
      name: 'FromAxes',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:FromAxes(xAxis, yAxis, zAxis) end',
      annotations: [
        '@param xAxis Vector3',
        '@param yAxis Vector3',
        '@param zAxis Vector3',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 82,
      kind: 'function',
      owner: 'Quaternion',
      name: 'FromRotationMatrix',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:FromRotationMatrix(matrix) end',
      annotations: ['@param matrix Matrix3', '@return nil'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 87,
      kind: 'function',
      owner: 'Quaternion',
      name: 'FromLookRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:FromLookRotation(direction, up) end',
      annotations: ['@param direction Vector3', '@param up? Vector3', '@return boolean'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 90,
      kind: 'function',
      owner: 'Quaternion',
      name: 'Normalize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:Normalize() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 93,
      kind: 'function',
      owner: 'Quaternion',
      name: 'Normalized',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:Normalized() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 96,
      kind: 'function',
      owner: 'Quaternion',
      name: 'Inverse',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:Inverse() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 99,
      kind: 'function',
      owner: 'Quaternion',
      name: 'LengthSquared',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:LengthSquared() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 103,
      kind: 'function',
      owner: 'Quaternion',
      name: 'DotProduct',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:DotProduct(rhs) end',
      annotations: ['@param rhs Quaternion', '@return number'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 107,
      kind: 'function',
      owner: 'Quaternion',
      name: 'Equals',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:Equals(rhs) end',
      annotations: ['@param rhs Quaternion', '@return boolean'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 110,
      kind: 'function',
      owner: 'Quaternion',
      name: 'IsNaN',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:IsNaN() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 113,
      kind: 'function',
      owner: 'Quaternion',
      name: 'Conjugate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:Conjugate() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 116,
      kind: 'function',
      owner: 'Quaternion',
      name: 'EulerAngles',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:EulerAngles() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 119,
      kind: 'function',
      owner: 'Quaternion',
      name: 'YawAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:YawAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 122,
      kind: 'function',
      owner: 'Quaternion',
      name: 'PitchAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:PitchAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 125,
      kind: 'function',
      owner: 'Quaternion',
      name: 'RollAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:RollAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 128,
      kind: 'function',
      owner: 'Quaternion',
      name: 'Axis',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:Axis() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 131,
      kind: 'function',
      owner: 'Quaternion',
      name: 'Angle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:Angle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 134,
      kind: 'function',
      owner: 'Quaternion',
      name: 'RotationMatrix',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:RotationMatrix() end',
      annotations: ['@return Matrix3'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 139,
      kind: 'function',
      owner: 'Quaternion',
      name: 'Slerp',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:Slerp(rhs, t) end',
      annotations: ['@param rhs Quaternion', '@param t number', '@return Quaternion'],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 145,
      kind: 'function',
      owner: 'Quaternion',
      name: 'Nlerp',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:Nlerp(rhs, t, shortestPath) end',
      annotations: [
        '@param rhs Quaternion',
        '@param t number',
        '@param shortestPath boolean',
        '@return Quaternion',
      ],
    },
    {
      source: '.emmylua/Quaternion.d.lua',
      line: 148,
      kind: 'function',
      owner: 'Quaternion',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'Quaternion:ToString() end',
      annotations: ['@return string'],
    },
  ]
}
