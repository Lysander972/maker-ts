import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Frustum
// --- FrustumPlane enum values
// ---@alias FrustumPlane integer
// ---@type FrustumPlane
// ---@type FrustumPlane
// ---@type FrustumPlane
// ---@type FrustumPlane
// ---@type FrustumPlane
// ---@type FrustumPlane
// ---@class Frustum
// ---@overload fun(frustum: Frustum): Frustum
// ---@overload fun(): Frustum
// ---@overload fun(self: Frustum, frustum: Frustum): Frustum
// ---@overload fun(frustum: Frustum): Frustum
// ---@return Frustum
// ---@param fov number
// ---@param aspectRatio number
// ---@param zoom number
// ---@param nearZ number
// ---@param farZ number
// ---@param transform? Matrix3x4
// ---@return nil
// ---@param near Vector3
// ---@param far Vector3
// ---@param transform? Matrix3x4
// ---@return nil
// ---@param box BoundingBox
// ---@param transform? Matrix3x4
// ---@return nil
// ---@param projection Matrix4
// ---@return nil
// ---@param orthoSize number
// ---@param aspectRatio number
// ---@param zoom number
// ---@param nearZ number
// ---@param farZ number
// ---@param transform? Matrix3x4
// ---@return nil
// ---@param projection Matrix4
// ---@param near number
// ---@param far number
// ---@return nil
// ---@param transform Matrix3
// ---@return nil
// ---@param transform Matrix3x4
// ---@return nil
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
// ---@param transform Matrix3
// ---@return Frustum
// ---@param transform Matrix3x4
// ---@return Frustum
// ---@param transform Matrix4
// ---@return Rect
// ---@return nil
// -- Global variables
// ---@type integer
// ---@type integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Frustum.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'FrustumPlane',
      documentation: 'FrustumPlane enum values',
      invocation: 'global',
      declaration: 'FrustumPlane integer',
      annotations: [],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'PLANE_NEAR',
      documentation: '',
      invocation: 'global',
      declaration: 'PLANE_NEAR = 0',
      annotations: ['@type FrustumPlane'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'PLANE_LEFT',
      documentation: '',
      invocation: 'global',
      declaration: 'PLANE_LEFT = PLANE_LEFT',
      annotations: ['@type FrustumPlane'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'PLANE_RIGHT',
      documentation: '',
      invocation: 'global',
      declaration: 'PLANE_RIGHT = PLANE_RIGHT',
      annotations: ['@type FrustumPlane'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'PLANE_UP',
      documentation: '',
      invocation: 'global',
      declaration: 'PLANE_UP = PLANE_UP',
      annotations: ['@type FrustumPlane'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'PLANE_DOWN',
      documentation: '',
      invocation: 'global',
      declaration: 'PLANE_DOWN = PLANE_DOWN',
      annotations: ['@type FrustumPlane'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'PLANE_FAR',
      documentation: '',
      invocation: 'global',
      declaration: 'PLANE_FAR = PLANE_FAR',
      annotations: ['@type FrustumPlane'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 21,
      kind: 'class',
      owner: '',
      name: 'Frustum',
      documentation: '',
      invocation: 'global',
      declaration: 'Frustum',
      annotations: [],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 24,
      kind: 'value',
      owner: '',
      name: 'Frustum',
      documentation: '',
      invocation: 'global',
      declaration: 'Frustum = {}',
      annotations: ['@overload fun(frustum: Frustum): Frustum', '@overload fun(): Frustum'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 29,
      kind: 'function',
      owner: 'Frustum',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Frustum.new() end',
      annotations: [
        '@overload fun(self: Frustum, frustum: Frustum): Frustum',
        '@overload fun(frustum: Frustum): Frustum',
        '@return Frustum',
      ],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 38,
      kind: 'function',
      owner: 'Frustum',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:Define(fov, aspectRatio, zoom, nearZ, farZ, transform) end',
      annotations: [
        '@param fov number',
        '@param aspectRatio number',
        '@param zoom number',
        '@param nearZ number',
        '@param farZ number',
        '@param transform? Matrix3x4',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 44,
      kind: 'function',
      owner: 'Frustum',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:Define(near, far, transform) end',
      annotations: [
        '@param near Vector3',
        '@param far Vector3',
        '@param transform? Matrix3x4',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 49,
      kind: 'function',
      owner: 'Frustum',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:Define(box, transform) end',
      annotations: ['@param box BoundingBox', '@param transform? Matrix3x4', '@return nil'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 53,
      kind: 'function',
      owner: 'Frustum',
      name: 'Define',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:Define(projection) end',
      annotations: ['@param projection Matrix4', '@return nil'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 62,
      kind: 'function',
      owner: 'Frustum',
      name: 'DefineOrtho',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:DefineOrtho(orthoSize, aspectRatio, zoom, nearZ, farZ, transform) end',
      annotations: [
        '@param orthoSize number',
        '@param aspectRatio number',
        '@param zoom number',
        '@param nearZ number',
        '@param farZ number',
        '@param transform? Matrix3x4',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 68,
      kind: 'function',
      owner: 'Frustum',
      name: 'DefineSplit',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:DefineSplit(projection, near, far) end',
      annotations: [
        '@param projection Matrix4',
        '@param near number',
        '@param far number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 72,
      kind: 'function',
      owner: 'Frustum',
      name: 'Transform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:Transform(transform) end',
      annotations: ['@param transform Matrix3', '@return nil'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 76,
      kind: 'function',
      owner: 'Frustum',
      name: 'Transform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:Transform(transform) end',
      annotations: ['@param transform Matrix3x4', '@return nil'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 80,
      kind: 'function',
      owner: 'Frustum',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:IsInside(point) end',
      annotations: ['@param point Vector3', '@return Intersection'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 84,
      kind: 'function',
      owner: 'Frustum',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:IsInside(sphere) end',
      annotations: ['@param sphere Sphere', '@return Intersection'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 88,
      kind: 'function',
      owner: 'Frustum',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:IsInside(box) end',
      annotations: ['@param box BoundingBox', '@return Intersection'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 92,
      kind: 'function',
      owner: 'Frustum',
      name: 'IsInsideFast',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:IsInsideFast(sphere) end',
      annotations: ['@param sphere Sphere', '@return Intersection'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 96,
      kind: 'function',
      owner: 'Frustum',
      name: 'IsInsideFast',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:IsInsideFast(box) end',
      annotations: ['@param box BoundingBox', '@return Intersection'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 100,
      kind: 'function',
      owner: 'Frustum',
      name: 'Distance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:Distance(point) end',
      annotations: ['@param point Vector3', '@return number'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 104,
      kind: 'function',
      owner: 'Frustum',
      name: 'Transformed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:Transformed(transform) end',
      annotations: ['@param transform Matrix3', '@return Frustum'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 108,
      kind: 'function',
      owner: 'Frustum',
      name: 'Transformed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:Transformed(transform) end',
      annotations: ['@param transform Matrix3x4', '@return Frustum'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 112,
      kind: 'function',
      owner: 'Frustum',
      name: 'Projected',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:Projected(transform) end',
      annotations: ['@param transform Matrix4', '@return Rect'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 115,
      kind: 'function',
      owner: 'Frustum',
      name: 'UpdatePlanes',
      documentation: '',
      invocation: 'instance',
      declaration: 'Frustum:UpdatePlanes() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 120,
      kind: 'value',
      owner: '',
      name: 'NUM_FRUSTUM_PLANES',
      documentation: '',
      invocation: 'global',
      declaration: 'NUM_FRUSTUM_PLANES = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Frustum.d.lua',
      line: 122,
      kind: 'value',
      owner: '',
      name: 'NUM_FRUSTUM_VERTICES',
      documentation: '',
      invocation: 'global',
      declaration: 'NUM_FRUSTUM_VERTICES = nil',
      annotations: ['@type integer'],
    },
  ]
}
