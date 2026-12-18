import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Sphere
// ---@class Sphere
// ---@overload fun(sphere: Sphere): Sphere
// ---@overload fun(center: Vector3, radius: number): Sphere
// ---@overload fun(box: BoundingBox): Sphere
// ---@overload fun(frustum: Frustum): Sphere
// ---@overload fun(poly: Polyhedron): Sphere
// ---@overload fun(): Sphere
// ---@field center Vector3
// ---@field radius number
// ---@operator eq(Sphere): boolean
// ---@overload fun(self: Sphere, sphere: Sphere): Sphere
// ---@overload fun(sphere: Sphere): Sphere
// ---@overload fun(self: Sphere, center: Vector3, radius: number): Sphere
// ---@overload fun(center: Vector3, radius: number): Sphere
// ---@overload fun(self: Sphere, box: BoundingBox): Sphere
// ---@overload fun(box: BoundingBox): Sphere
// ---@overload fun(self: Sphere, frustum: Frustum): Sphere
// ---@overload fun(frustum: Frustum): Sphere
// ---@overload fun(self: Sphere, poly: Polyhedron): Sphere
// ---@overload fun(poly: Polyhedron): Sphere
// ---@return Sphere
// ---@param sphere Sphere
// ---@return nil
// ---@param center Vector3
// ---@param radius number
// ---@return nil
// ---@param box BoundingBox
// ---@return nil
// ---@param frustum Frustum
// ---@return nil
// ---@param poly Polyhedron
// ---@return nil
// ---@param point Vector3
// ---@return nil
// ---@param box BoundingBox
// ---@return nil
// ---@param frustum Frustum
// ---@return nil
// ---@param poly Polyhedron
// ---@return nil
// ---@param sphere Sphere
// ---@return nil
// ---@return nil
// ---@return boolean
// ---@param point Vector3
// ---@return Intersection
// ---@param sphere Sphere
// ---@return Intersection
// ---@param box BoundingBox
// ---@return Intersection
// ---@param sphere Sphere
// ---@return Intersection
// ---@param box BoundingBox
// ---@return Intersection
// ---@param point Vector3
// ---@return number
// ---@param theta number
// ---@param phi number
// ---@return Vector3
// ---@param theta number
// ---@param phi number
// ---@return Vector3
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Sphere.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Sphere',
      documentation: '',
      invocation: 'global',
      declaration: 'Sphere',
      annotations: [],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Sphere',
      name: 'center',
      documentation: '',
      invocation: 'instance',
      declaration: 'center Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Sphere',
      name: 'radius',
      documentation: '',
      invocation: 'instance',
      declaration: 'radius number',
      annotations: [],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 14,
      kind: 'operator',
      owner: 'Sphere',
      name: 'eq(Sphere)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(Sphere): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'Sphere',
      documentation: '',
      invocation: 'global',
      declaration: 'Sphere = {}',
      annotations: [
        '@overload fun(sphere: Sphere): Sphere',
        '@overload fun(center: Vector3, radius: number): Sphere',
        '@overload fun(box: BoundingBox): Sphere',
        '@overload fun(frustum: Frustum): Sphere',
        '@overload fun(poly: Polyhedron): Sphere',
        '@overload fun(): Sphere',
      ],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Sphere',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Sphere.new() end',
      annotations: [
        '@overload fun(self: Sphere, sphere: Sphere): Sphere',
        '@overload fun(sphere: Sphere): Sphere',
        '@overload fun(self: Sphere, center: Vector3, radius: number): Sphere',
        '@overload fun(center: Vector3, radius: number): Sphere',
        '@overload fun(self: Sphere, box: BoundingBox): Sphere',
        '@overload fun(box: BoundingBox): Sphere',
        '@overload fun(self: Sphere, frustum: Frustum): Sphere',
        '@overload fun(frustum: Frustum): Sphere',
        '@overload fun(self: Sphere, poly: Polyhedron): Sphere',
        '@overload fun(poly: Polyhedron): Sphere',
        '@return Sphere',
      ],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 32,
      kind: 'function',
      owner: 'Sphere',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:Define(sphere) end',
      annotations: ['@param sphere Sphere', '@return nil'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 37,
      kind: 'function',
      owner: 'Sphere',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:Define(center, radius) end',
      annotations: ['@param center Vector3', '@param radius number', '@return nil'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 41,
      kind: 'function',
      owner: 'Sphere',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:Define(box) end',
      annotations: ['@param box BoundingBox', '@return nil'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 45,
      kind: 'function',
      owner: 'Sphere',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:Define(frustum) end',
      annotations: ['@param frustum Frustum', '@return nil'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 49,
      kind: 'function',
      owner: 'Sphere',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:Define(poly) end',
      annotations: ['@param poly Polyhedron', '@return nil'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 53,
      kind: 'function',
      owner: 'Sphere',
      name: 'Merge',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:Merge(point) end',
      annotations: ['@param point Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 57,
      kind: 'function',
      owner: 'Sphere',
      name: 'Merge',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:Merge(box) end',
      annotations: ['@param box BoundingBox', '@return nil'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 61,
      kind: 'function',
      owner: 'Sphere',
      name: 'Merge',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:Merge(frustum) end',
      annotations: ['@param frustum Frustum', '@return nil'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 65,
      kind: 'function',
      owner: 'Sphere',
      name: 'Merge',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:Merge(poly) end',
      annotations: ['@param poly Polyhedron', '@return nil'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 69,
      kind: 'function',
      owner: 'Sphere',
      name: 'Merge',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:Merge(sphere) end',
      annotations: ['@param sphere Sphere', '@return nil'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 72,
      kind: 'function',
      owner: 'Sphere',
      name: 'Clear',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:Clear() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 75,
      kind: 'function',
      owner: 'Sphere',
      name: 'Defined',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:Defined() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 79,
      kind: 'function',
      owner: 'Sphere',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:IsInside(point) end',
      annotations: ['@param point Vector3', '@return Intersection'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 83,
      kind: 'function',
      owner: 'Sphere',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:IsInside(sphere) end',
      annotations: ['@param sphere Sphere', '@return Intersection'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 87,
      kind: 'function',
      owner: 'Sphere',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:IsInside(box) end',
      annotations: ['@param box BoundingBox', '@return Intersection'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 91,
      kind: 'function',
      owner: 'Sphere',
      name: 'IsInsideFast',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:IsInsideFast(sphere) end',
      annotations: ['@param sphere Sphere', '@return Intersection'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 95,
      kind: 'function',
      owner: 'Sphere',
      name: 'IsInsideFast',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:IsInsideFast(box) end',
      annotations: ['@param box BoundingBox', '@return Intersection'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 99,
      kind: 'function',
      owner: 'Sphere',
      name: 'Distance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:Distance(point) end',
      annotations: ['@param point Vector3', '@return number'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 104,
      kind: 'function',
      owner: 'Sphere',
      name: 'GetLocalPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:GetLocalPoint(theta, phi) end',
      annotations: ['@param theta number', '@param phi number', '@return Vector3'],
    },
    {
      source: '.emmylua/Sphere.d.lua',
      line: 109,
      kind: 'function',
      owner: 'Sphere',
      name: 'GetPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'Sphere:GetPoint(theta, phi) end',
      annotations: ['@param theta number', '@param phi number', '@return Vector3'],
    },
  ]
}
