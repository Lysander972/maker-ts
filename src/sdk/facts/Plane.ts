import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Plane
// ---@class Plane
// ---@overload fun(plane: Plane): Plane
// ---@overload fun(v0: Vector3, v1: Vector3, v2: Vector3): Plane
// ---@overload fun(normal: Vector3, point: Vector3): Plane
// ---@overload fun(plane: Vector4): Plane
// ---@overload fun(): Plane
// ---@field normal Vector3
// ---@field absNormal Vector3
// ---@field d number
// ---@field reflectionMatrix Matrix3x4
// ---@field UP Plane
// ---@overload fun(self: Plane, plane: Plane): Plane
// ---@overload fun(plane: Plane): Plane
// ---@overload fun(self: Plane, v0: Vector3, v1: Vector3, v2: Vector3): Plane
// ---@overload fun(v0: Vector3, v1: Vector3, v2: Vector3): Plane
// ---@overload fun(self: Plane, normal: Vector3, point: Vector3): Plane
// ---@overload fun(normal: Vector3, point: Vector3): Plane
// ---@overload fun(self: Plane, plane: Vector4): Plane
// ---@overload fun(plane: Vector4): Plane
// ---@return Plane
// ---@param v0 Vector3
// ---@param v1 Vector3
// ---@param v2 Vector3
// ---@return nil
// ---@param normal Vector3
// ---@param point Vector3
// ---@return nil
// ---@param plane Vector4
// ---@return nil
// ---@param transform Matrix3
// ---@return nil
// ---@param transform Matrix3x4
// ---@return nil
// ---@param transform Matrix4
// ---@return nil
// ---@param point Vector3
// ---@return Vector3
// ---@param point Vector3
// ---@return number
// ---@param direction Vector3
// ---@return Vector3
// ---@return Matrix3x4
// ---@param transform Matrix3
// ---@return Plane
// ---@param transform Matrix3x4
// ---@return Plane
// ---@param transform Matrix4
// ---@return Plane
// ---@return Vector4
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Plane.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Plane',
      documentation: '',
      invocation: 'global',
      declaration: 'Plane',
      annotations: [],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Plane',
      name: 'normal',
      documentation: '',
      invocation: 'instance',
      declaration: 'normal Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Plane',
      name: 'absNormal',
      documentation: '',
      invocation: 'instance',
      declaration: 'absNormal Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Plane',
      name: 'd',
      documentation: '',
      invocation: 'instance',
      declaration: 'd number',
      annotations: [],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Plane',
      name: 'reflectionMatrix',
      documentation: '',
      invocation: 'instance',
      declaration: 'reflectionMatrix Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Plane',
      name: 'UP',
      documentation: '',
      invocation: 'instance',
      declaration: 'UP Plane',
      annotations: [],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'Plane',
      documentation: '',
      invocation: 'global',
      declaration: 'Plane = {}',
      annotations: [
        '@overload fun(plane: Plane): Plane',
        '@overload fun(v0: Vector3, v1: Vector3, v2: Vector3): Plane',
        '@overload fun(normal: Vector3, point: Vector3): Plane',
        '@overload fun(plane: Vector4): Plane',
        '@overload fun(): Plane',
      ],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 27,
      kind: 'function',
      owner: 'Plane',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Plane.new() end',
      annotations: [
        '@overload fun(self: Plane, plane: Plane): Plane',
        '@overload fun(plane: Plane): Plane',
        '@overload fun(self: Plane, v0: Vector3, v1: Vector3, v2: Vector3): Plane',
        '@overload fun(v0: Vector3, v1: Vector3, v2: Vector3): Plane',
        '@overload fun(self: Plane, normal: Vector3, point: Vector3): Plane',
        '@overload fun(normal: Vector3, point: Vector3): Plane',
        '@overload fun(self: Plane, plane: Vector4): Plane',
        '@overload fun(plane: Vector4): Plane',
        '@return Plane',
      ],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 33,
      kind: 'function',
      owner: 'Plane',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Plane:Define(v0, v1, v2) end',
      annotations: ['@param v0 Vector3', '@param v1 Vector3', '@param v2 Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 38,
      kind: 'function',
      owner: 'Plane',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Plane:Define(normal, point) end',
      annotations: ['@param normal Vector3', '@param point Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 42,
      kind: 'function',
      owner: 'Plane',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Plane:Define(plane) end',
      annotations: ['@param plane Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 46,
      kind: 'function',
      owner: 'Plane',
      name: 'Transform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Plane:Transform(transform) end',
      annotations: ['@param transform Matrix3', '@return nil'],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 50,
      kind: 'function',
      owner: 'Plane',
      name: 'Transform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Plane:Transform(transform) end',
      annotations: ['@param transform Matrix3x4', '@return nil'],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 54,
      kind: 'function',
      owner: 'Plane',
      name: 'Transform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Plane:Transform(transform) end',
      annotations: ['@param transform Matrix4', '@return nil'],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 58,
      kind: 'function',
      owner: 'Plane',
      name: 'Project',
      documentation: '',
      invocation: 'instance',
      declaration: 'Plane:Project(point) end',
      annotations: ['@param point Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 62,
      kind: 'function',
      owner: 'Plane',
      name: 'Distance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Plane:Distance(point) end',
      annotations: ['@param point Vector3', '@return number'],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 66,
      kind: 'function',
      owner: 'Plane',
      name: 'Reflect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Plane:Reflect(direction) end',
      annotations: ['@param direction Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 69,
      kind: 'function',
      owner: 'Plane',
      name: 'ReflectionMatrix',
      documentation: '',
      invocation: 'instance',
      declaration: 'Plane:ReflectionMatrix() end',
      annotations: ['@return Matrix3x4'],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 73,
      kind: 'function',
      owner: 'Plane',
      name: 'Transformed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Plane:Transformed(transform) end',
      annotations: ['@param transform Matrix3', '@return Plane'],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 77,
      kind: 'function',
      owner: 'Plane',
      name: 'Transformed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Plane:Transformed(transform) end',
      annotations: ['@param transform Matrix3x4', '@return Plane'],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 81,
      kind: 'function',
      owner: 'Plane',
      name: 'Transformed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Plane:Transformed(transform) end',
      annotations: ['@param transform Matrix4', '@return Plane'],
    },
    {
      source: '.emmylua/Plane.d.lua',
      line: 84,
      kind: 'function',
      owner: 'Plane',
      name: 'ToVector4',
      documentation: '',
      invocation: 'instance',
      declaration: 'Plane:ToVector4() end',
      annotations: ['@return Vector4'],
    },
  ]
}
