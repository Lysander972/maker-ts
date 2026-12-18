import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/BoundingBox
// ---@class BoundingBox
// ---@overload fun(box: BoundingBox): BoundingBox
// ---@overload fun(rect: Rect): BoundingBox
// ---@overload fun(min: Vector3, max: Vector3): BoundingBox
// ---@overload fun(min: number, max: number): BoundingBox
// ---@overload fun(frustum: Frustum): BoundingBox
// ---@overload fun(poly: Polyhedron): BoundingBox
// ---@overload fun(sphere: Sphere): BoundingBox
// ---@overload fun(): BoundingBox
// ---@field min Vector3
// ---@field max Vector3
// ---@field center Vector3
// ---@field size Vector3
// ---@field halfSize Vector3
// ---@operator eq(BoundingBox): boolean
// ---@overload fun(self: BoundingBox, box: BoundingBox): BoundingBox
// ---@overload fun(box: BoundingBox): BoundingBox
// ---@overload fun(self: BoundingBox, rect: Rect): BoundingBox
// ---@overload fun(rect: Rect): BoundingBox
// ---@overload fun(self: BoundingBox, min: Vector3, max: Vector3): BoundingBox
// ---@overload fun(min: Vector3, max: Vector3): BoundingBox
// ---@overload fun(self: BoundingBox, min: number, max: number): BoundingBox
// ---@overload fun(min: number, max: number): BoundingBox
// ---@overload fun(self: BoundingBox, frustum: Frustum): BoundingBox
// ---@overload fun(frustum: Frustum): BoundingBox
// ---@overload fun(self: BoundingBox, poly: Polyhedron): BoundingBox
// ---@overload fun(poly: Polyhedron): BoundingBox
// ---@overload fun(self: BoundingBox, sphere: Sphere): BoundingBox
// ---@overload fun(sphere: Sphere): BoundingBox
// ---@return BoundingBox
// ---@param box BoundingBox
// ---@return nil
// ---@param rect Rect
// ---@return nil
// ---@param min Vector3
// ---@param max Vector3
// ---@return nil
// ---@param min number
// ---@param max number
// ---@return nil
// ---@param point Vector3
// ---@return nil
// ---@param frustum Frustum
// ---@return nil
// ---@param poly Polyhedron
// ---@return nil
// ---@param sphere Sphere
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
// ---@param box BoundingBox
// ---@return nil
// ---@param transform Matrix3
// ---@return nil
// ---@param transform Matrix3x4
// ---@return nil
// ---@return nil
// ---@return boolean
// ---@return Vector3
// ---@return Vector3
// ---@return Vector3
// ---@param transform Matrix3
// ---@return BoundingBox
// ---@param transform Matrix3x4
// ---@return BoundingBox
// ---@param projection Matrix4
// ---@return Rect
// ---@param point Vector3
// ---@return number
// ---@param point Vector3
// ---@return Intersection
// ---@param box BoundingBox
// ---@return Intersection
// ---@param sphere Sphere
// ---@return Intersection
// ---@param box BoundingBox
// ---@return Intersection
// ---@param sphere Sphere
// ---@return Intersection
// ---@return string
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'BoundingBox',
      documentation: '',
      invocation: 'global',
      declaration: 'BoundingBox',
      annotations: [],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 14,
      kind: 'field',
      owner: 'BoundingBox',
      name: 'min',
      documentation: '',
      invocation: 'instance',
      declaration: 'min Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 15,
      kind: 'field',
      owner: 'BoundingBox',
      name: 'max',
      documentation: '',
      invocation: 'instance',
      declaration: 'max Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 16,
      kind: 'field',
      owner: 'BoundingBox',
      name: 'center',
      documentation: '',
      invocation: 'instance',
      declaration: 'center Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 17,
      kind: 'field',
      owner: 'BoundingBox',
      name: 'size',
      documentation: '',
      invocation: 'instance',
      declaration: 'size Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 18,
      kind: 'field',
      owner: 'BoundingBox',
      name: 'halfSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'halfSize Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 19,
      kind: 'operator',
      owner: 'BoundingBox',
      name: 'eq(BoundingBox)',
      documentation: '',
      invocation: 'instance',
      declaration: 'eq(BoundingBox): boolean',
      annotations: [],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 20,
      kind: 'value',
      owner: '',
      name: 'BoundingBox',
      documentation: '',
      invocation: 'global',
      declaration: 'BoundingBox = {}',
      annotations: [
        '@overload fun(box: BoundingBox): BoundingBox',
        '@overload fun(rect: Rect): BoundingBox',
        '@overload fun(min: Vector3, max: Vector3): BoundingBox',
        '@overload fun(min: number, max: number): BoundingBox',
        '@overload fun(frustum: Frustum): BoundingBox',
        '@overload fun(poly: Polyhedron): BoundingBox',
        '@overload fun(sphere: Sphere): BoundingBox',
        '@overload fun(): BoundingBox',
      ],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 37,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'BoundingBox.new() end',
      annotations: [
        '@overload fun(self: BoundingBox, box: BoundingBox): BoundingBox',
        '@overload fun(box: BoundingBox): BoundingBox',
        '@overload fun(self: BoundingBox, rect: Rect): BoundingBox',
        '@overload fun(rect: Rect): BoundingBox',
        '@overload fun(self: BoundingBox, min: Vector3, max: Vector3): BoundingBox',
        '@overload fun(min: Vector3, max: Vector3): BoundingBox',
        '@overload fun(self: BoundingBox, min: number, max: number): BoundingBox',
        '@overload fun(min: number, max: number): BoundingBox',
        '@overload fun(self: BoundingBox, frustum: Frustum): BoundingBox',
        '@overload fun(frustum: Frustum): BoundingBox',
        '@overload fun(self: BoundingBox, poly: Polyhedron): BoundingBox',
        '@overload fun(poly: Polyhedron): BoundingBox',
        '@overload fun(self: BoundingBox, sphere: Sphere): BoundingBox',
        '@overload fun(sphere: Sphere): BoundingBox',
        '@return BoundingBox',
      ],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 41,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Define(box) end',
      annotations: ['@param box BoundingBox', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 45,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Define(rect) end',
      annotations: ['@param rect Rect', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 50,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Define(min, max) end',
      annotations: ['@param min Vector3', '@param max Vector3', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 55,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Define(min, max) end',
      annotations: ['@param min number', '@param max number', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 59,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Define(point) end',
      annotations: ['@param point Vector3', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 63,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Define(frustum) end',
      annotations: ['@param frustum Frustum', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 67,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Define(poly) end',
      annotations: ['@param poly Polyhedron', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 71,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Define(sphere) end',
      annotations: ['@param sphere Sphere', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 75,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Merge',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Merge(point) end',
      annotations: ['@param point Vector3', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 79,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Merge',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Merge(box) end',
      annotations: ['@param box BoundingBox', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 83,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Merge',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Merge(frustum) end',
      annotations: ['@param frustum Frustum', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 87,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Merge',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Merge(poly) end',
      annotations: ['@param poly Polyhedron', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 91,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Merge',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Merge(sphere) end',
      annotations: ['@param sphere Sphere', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 95,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Clip',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Clip(box) end',
      annotations: ['@param box BoundingBox', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 99,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Transform',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Transform(transform) end',
      annotations: ['@param transform Matrix3', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 103,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Transform',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Transform(transform) end',
      annotations: ['@param transform Matrix3x4', '@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 106,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Clear',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Clear() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 109,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Defined',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Defined() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 112,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Center',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Center() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 115,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Size',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Size() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 118,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'HalfSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:HalfSize() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 122,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Transformed',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Transformed(transform) end',
      annotations: ['@param transform Matrix3', '@return BoundingBox'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 126,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Transformed',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Transformed(transform) end',
      annotations: ['@param transform Matrix3x4', '@return BoundingBox'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 130,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'Projected',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:Projected(projection) end',
      annotations: ['@param projection Matrix4', '@return Rect'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 134,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'DistanceToPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:DistanceToPoint(point) end',
      annotations: ['@param point Vector3', '@return number'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 138,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:IsInside(point) end',
      annotations: ['@param point Vector3', '@return Intersection'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 142,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:IsInside(box) end',
      annotations: ['@param box BoundingBox', '@return Intersection'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 146,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:IsInside(sphere) end',
      annotations: ['@param sphere Sphere', '@return Intersection'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 150,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'IsInsideFast',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:IsInsideFast(box) end',
      annotations: ['@param box BoundingBox', '@return Intersection'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 154,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'IsInsideFast',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:IsInsideFast(sphere) end',
      annotations: ['@param sphere Sphere', '@return Intersection'],
    },
    {
      source: '.emmylua/BoundingBox.d.lua',
      line: 157,
      kind: 'function',
      owner: 'BoundingBox',
      name: 'ToString',
      documentation: '',
      invocation: 'instance',
      declaration: 'BoundingBox:ToString() end',
      annotations: ['@return string'],
    },
  ]
}
