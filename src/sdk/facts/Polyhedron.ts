import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Polyhedron
// ---@class Polyhedron
// ---@overload fun(polyhedron: Polyhedron): Polyhedron
// ---@overload fun(box: BoundingBox): Polyhedron
// ---@overload fun(frustum: Frustum): Polyhedron
// ---@overload fun(): Polyhedron
// ---@field empty boolean
// ---@overload fun(self: Polyhedron, polyhedron: Polyhedron): Polyhedron
// ---@overload fun(polyhedron: Polyhedron): Polyhedron
// ---@overload fun(self: Polyhedron, box: BoundingBox): Polyhedron
// ---@overload fun(box: BoundingBox): Polyhedron
// ---@overload fun(self: Polyhedron, frustum: Frustum): Polyhedron
// ---@overload fun(frustum: Frustum): Polyhedron
// ---@return Polyhedron
// ---@param box BoundingBox
// ---@return nil
// ---@param frustum Frustum
// ---@return nil
// ---@param v0 Vector3
// ---@param v1 Vector3
// ---@param v2 Vector3
// ---@return nil
// ---@param v0 Vector3
// ---@param v1 Vector3
// ---@param v2 Vector3
// ---@param v3 Vector3
// ---@return nil
// ---@param plane Plane
// ---@return nil
// ---@param box BoundingBox
// ---@return nil
// ---@param box Frustum
// ---@return nil
// ---@return nil
// ---@param transform Matrix3
// ---@return nil
// ---@param transform Matrix3x4
// ---@return nil
// ---@param transform Matrix3
// ---@return Polyhedron
// ---@param transform Matrix3x4
// ---@return Polyhedron
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Polyhedron',
      documentation: '',
      invocation: 'global',
      declaration: 'Polyhedron',
      annotations: [],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Polyhedron',
      name: 'empty',
      documentation: '',
      invocation: 'instance',
      declaration: 'empty boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'Polyhedron',
      documentation: '',
      invocation: 'global',
      declaration: 'Polyhedron = {}',
      annotations: [
        '@overload fun(polyhedron: Polyhedron): Polyhedron',
        '@overload fun(box: BoundingBox): Polyhedron',
        '@overload fun(frustum: Frustum): Polyhedron',
        '@overload fun(): Polyhedron',
      ],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 20,
      kind: 'function',
      owner: 'Polyhedron',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Polyhedron.new() end',
      annotations: [
        '@overload fun(self: Polyhedron, polyhedron: Polyhedron): Polyhedron',
        '@overload fun(polyhedron: Polyhedron): Polyhedron',
        '@overload fun(self: Polyhedron, box: BoundingBox): Polyhedron',
        '@overload fun(box: BoundingBox): Polyhedron',
        '@overload fun(self: Polyhedron, frustum: Frustum): Polyhedron',
        '@overload fun(frustum: Frustum): Polyhedron',
        '@return Polyhedron',
      ],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 24,
      kind: 'function',
      owner: 'Polyhedron',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Polyhedron:Define(box) end',
      annotations: ['@param box BoundingBox', '@return nil'],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Polyhedron',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Polyhedron:Define(frustum) end',
      annotations: ['@param frustum Frustum', '@return nil'],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 34,
      kind: 'function',
      owner: 'Polyhedron',
      name: 'AddFace',
      documentation: '',
      invocation: 'instance',
      declaration: 'Polyhedron:AddFace(v0, v1, v2) end',
      annotations: ['@param v0 Vector3', '@param v1 Vector3', '@param v2 Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 41,
      kind: 'function',
      owner: 'Polyhedron',
      name: 'AddFace',
      documentation: '',
      invocation: 'instance',
      declaration: 'Polyhedron:AddFace(v0, v1, v2, v3) end',
      annotations: [
        '@param v0 Vector3',
        '@param v1 Vector3',
        '@param v2 Vector3',
        '@param v3 Vector3',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 45,
      kind: 'function',
      owner: 'Polyhedron',
      name: 'Clip',
      documentation: '',
      invocation: 'instance',
      declaration: 'Polyhedron:Clip(plane) end',
      annotations: ['@param plane Plane', '@return nil'],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 49,
      kind: 'function',
      owner: 'Polyhedron',
      name: 'Clip',
      documentation: '',
      invocation: 'instance',
      declaration: 'Polyhedron:Clip(box) end',
      annotations: ['@param box BoundingBox', '@return nil'],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 53,
      kind: 'function',
      owner: 'Polyhedron',
      name: 'Clip',
      documentation: '',
      invocation: 'instance',
      declaration: 'Polyhedron:Clip(box) end',
      annotations: ['@param box Frustum', '@return nil'],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 56,
      kind: 'function',
      owner: 'Polyhedron',
      name: 'Clear',
      documentation: '',
      invocation: 'instance',
      declaration: 'Polyhedron:Clear() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 60,
      kind: 'function',
      owner: 'Polyhedron',
      name: 'Transform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Polyhedron:Transform(transform) end',
      annotations: ['@param transform Matrix3', '@return nil'],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 64,
      kind: 'function',
      owner: 'Polyhedron',
      name: 'Transform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Polyhedron:Transform(transform) end',
      annotations: ['@param transform Matrix3x4', '@return nil'],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 68,
      kind: 'function',
      owner: 'Polyhedron',
      name: 'Transformed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Polyhedron:Transformed(transform) end',
      annotations: ['@param transform Matrix3', '@return Polyhedron'],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 72,
      kind: 'function',
      owner: 'Polyhedron',
      name: 'Transformed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Polyhedron:Transformed(transform) end',
      annotations: ['@param transform Matrix3x4', '@return Polyhedron'],
    },
    {
      source: '.emmylua/Polyhedron.d.lua',
      line: 75,
      kind: 'function',
      owner: 'Polyhedron',
      name: 'Empty',
      documentation: '',
      invocation: 'instance',
      declaration: 'Polyhedron:Empty() end',
      annotations: ['@return boolean'],
    },
  ]
}
