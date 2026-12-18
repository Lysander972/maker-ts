import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Ray
// ---@class Ray
// ---@overload fun(origin: Vector3, direction: Vector3): Ray
// ---@overload fun(ray: Ray): Ray
// ---@overload fun(): Ray
// ---@field origin Vector3
// ---@field direction Vector3
// ---@operator eq(Ray): boolean
// ---@overload fun(self: Ray, origin: Vector3, direction: Vector3): Ray
// ---@overload fun(origin: Vector3, direction: Vector3): Ray
// ---@overload fun(self: Ray, ray: Ray): Ray
// ---@overload fun(ray: Ray): Ray
// ---@return Ray
// ---@param origin Vector3
// ---@param direction Vector3
// ---@return nil
// ---@param point Vector3
// ---@return Vector3
// ---@param point Vector3
// ---@return number
// ---@param ray Ray
// ---@return Vector3
// ---@param plane Plane
// ---@return number
// ---@param box BoundingBox
// ---@return number
// ---@param frustum Frustum
// ---@param solidInside? boolean
// ---@return number
// ---@param sphere Sphere
// ---@return number
// ---@param v0 Vector3
// ---@param v1 Vector3
// ---@param v2 Vector3
// ---@return number
// ---@param transform Matrix3x4
// ---@return Ray
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Ray.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Ray',
      documentation: '',
      invocation: 'global',
      declaration: 'Ray',
      annotations: [],
    },
    {
      source: '.emmylua/Ray.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Ray',
      name: 'origin',
      documentation: '',
      invocation: 'instance',
      declaration: 'origin Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Ray.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Ray',
      name: 'direction',
      documentation: '',
      invocation: 'instance',
      declaration: 'direction Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Ray.d.lua',
      line: 11,
      kind: 'operator',
      owner: 'Ray',
      name: 'eq(Ray)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(Ray): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Ray.d.lua',
      line: 12,
      kind: 'value',
      owner: '',
      name: 'Ray',
      documentation: '',
      invocation: 'global',
      declaration: 'Ray = {}',
      annotations: [
        '@overload fun(origin: Vector3, direction: Vector3): Ray',
        '@overload fun(ray: Ray): Ray',
        '@overload fun(): Ray',
      ],
    },
    {
      source: '.emmylua/Ray.d.lua',
      line: 19,
      kind: 'function',
      owner: 'Ray',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Ray.new() end',
      annotations: [
        '@overload fun(self: Ray, origin: Vector3, direction: Vector3): Ray',
        '@overload fun(origin: Vector3, direction: Vector3): Ray',
        '@overload fun(self: Ray, ray: Ray): Ray',
        '@overload fun(ray: Ray): Ray',
        '@return Ray',
      ],
    },
    {
      source: '.emmylua/Ray.d.lua',
      line: 24,
      kind: 'function',
      owner: 'Ray',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Ray:Define(origin, direction) end',
      annotations: ['@param origin Vector3', '@param direction Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Ray.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Ray',
      name: 'Project',
      documentation: '',
      invocation: 'instance',
      declaration: 'Ray:Project(point) end',
      annotations: ['@param point Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/Ray.d.lua',
      line: 32,
      kind: 'function',
      owner: 'Ray',
      name: 'Distance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Ray:Distance(point) end',
      annotations: ['@param point Vector3', '@return number'],
    },
    {
      source: '.emmylua/Ray.d.lua',
      line: 36,
      kind: 'function',
      owner: 'Ray',
      name: 'ClosestPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'Ray:ClosestPoint(ray) end',
      annotations: ['@param ray Ray', '@return Vector3'],
    },
    {
      source: '.emmylua/Ray.d.lua',
      line: 40,
      kind: 'function',
      owner: 'Ray',
      name: 'HitDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Ray:HitDistance(plane) end',
      annotations: ['@param plane Plane', '@return number'],
    },
    {
      source: '.emmylua/Ray.d.lua',
      line: 44,
      kind: 'function',
      owner: 'Ray',
      name: 'HitDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Ray:HitDistance(box) end',
      annotations: ['@param box BoundingBox', '@return number'],
    },
    {
      source: '.emmylua/Ray.d.lua',
      line: 49,
      kind: 'function',
      owner: 'Ray',
      name: 'HitDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Ray:HitDistance(frustum, solidInside) end',
      annotations: ['@param frustum Frustum', '@param solidInside? boolean', '@return number'],
    },
    {
      source: '.emmylua/Ray.d.lua',
      line: 53,
      kind: 'function',
      owner: 'Ray',
      name: 'HitDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Ray:HitDistance(sphere) end',
      annotations: ['@param sphere Sphere', '@return number'],
    },
    {
      source: '.emmylua/Ray.d.lua',
      line: 59,
      kind: 'function',
      owner: 'Ray',
      name: 'HitDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Ray:HitDistance(v0, v1, v2) end',
      annotations: [
        '@param v0 Vector3',
        '@param v1 Vector3',
        '@param v2 Vector3',
        '@return number',
      ],
    },
    {
      source: '.emmylua/Ray.d.lua',
      line: 63,
      kind: 'function',
      owner: 'Ray',
      name: 'Transformed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Ray:Transformed(transform) end',
      annotations: ['@param transform Matrix3x4', '@return Ray'],
    },
  ]
}
