import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/DebugRenderer
// ---@class DebugRenderer : Component
// ---@field lineAntiAlias boolean
// ---@field view Matrix3x4
// ---@field projection Matrix4
// ---@field frustum Frustum
// ---@param enable boolean
// ---@return nil
// ---@param camera Camera
// ---@return nil
// ---@param start Vector3
// ---@param end_ Vector3
// ---@param color Color
// ---@param depthTest? boolean
// ---@return nil
// ---@param start Vector3
// ---@param end_ Vector3
// ---@param color integer
// ---@param depthTest? boolean
// ---@return nil
// ---@param v1 Vector3
// ---@param v2 Vector3
// ---@param v3 Vector3
// ---@param color Color
// ---@param depthTest? boolean
// ---@return nil
// ---@param v1 Vector3
// ---@param v2 Vector3
// ---@param v3 Vector3
// ---@param color integer
// ---@param depthTest? boolean
// ---@return nil
// ---@param v1 Vector3
// ---@param v2 Vector3
// ---@param v3 Vector3
// ---@param v4 Vector3
// ---@param color Color
// ---@param depthTest? boolean
// ---@return nil
// ---@param v1 Vector3
// ---@param v2 Vector3
// ---@param v3 Vector3
// ---@param v4 Vector3
// ---@param color integer
// ---@param depthTest? boolean
// ---@return nil
// ---@param node Node
// ---@param scale? number
// ---@param depthTest? boolean
// ---@return nil
// ---@param box BoundingBox
// ---@param color Color
// ---@param depthTest? boolean
// ---@param solid? boolean
// ---@return nil
// ---@param box BoundingBox
// ---@param transform Matrix3x4
// ---@param color Color
// ---@param depthTest? boolean
// ---@param solid? boolean
// ---@return nil
// ---@param frustum Frustum
// ---@param color Color
// ---@param depthTest? boolean
// ---@return nil
// ---@param poly Polyhedron
// ---@param color Color
// ---@param depthTest? boolean
// ---@return nil
// ---@param sphere Sphere
// ---@param color Color
// ---@param depthTest? boolean
// ---@return nil
// ---@param sphere Sphere
// ---@param rotation Quaternion
// ---@param angle number
// ---@param drawLines boolean
// ---@param color Color
// ---@param depthTest? boolean
// ---@return nil
// ---@param skeleton Skeleton
// ---@param color Color
// ---@param depthTest? boolean
// ---@return nil
// -- Method AddTriangleMesh is not supported (uses void* pointer)
// -- Method AddTriangleMesh is not supported (uses void* pointer)
// ---@param center Vector3
// ---@param normal Vector3
// ---@param radius number
// ---@param color Color
// ---@param steps? integer
// ---@param depthTest? boolean
// ---@return nil
// ---@param center Vector3
// ---@param size number
// ---@param color Color
// ---@param depthTest? boolean
// ---@return nil
// ---@param center Vector3
// ---@param width number
// ---@param height number
// ---@param color Color
// ---@param depthTest? boolean
// ---@return nil
// ---@return nil
// ---@return boolean
// ---@return Matrix3x4
// ---@return Matrix4
// ---@return Frustum
// ---@param box BoundingBox
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'DebugRenderer',
      documentation: '',
      invocation: 'global',
      declaration: 'DebugRenderer : Component',
      annotations: [],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 6,
      kind: 'field',
      owner: 'DebugRenderer',
      name: 'lineAntiAlias',
      documentation: '',
      invocation: 'instance',
      declaration: 'lineAntiAlias boolean',
      annotations: [],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 7,
      kind: 'field',
      owner: 'DebugRenderer',
      name: 'view',
      documentation: '',
      invocation: 'instance',
      declaration: 'view Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 8,
      kind: 'field',
      owner: 'DebugRenderer',
      name: 'projection',
      documentation: '',
      invocation: 'instance',
      declaration: 'projection Matrix4',
      annotations: [],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 9,
      kind: 'field',
      owner: 'DebugRenderer',
      name: 'frustum',
      documentation: '',
      invocation: 'instance',
      declaration: 'frustum Frustum',
      annotations: [],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'DebugRenderer',
      documentation: '',
      invocation: 'global',
      declaration: 'DebugRenderer = {}',
      annotations: [],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 14,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'SetLineAntiAlias',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:SetLineAntiAlias(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 18,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'SetView',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:SetView(camera) end',
      annotations: ['@param camera Camera', '@return nil'],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 25,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddLine',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddLine(start, end_, color, depthTest) end',
      annotations: [
        '@param start Vector3',
        '@param end_ Vector3',
        '@param color Color',
        '@param depthTest? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 32,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddLine',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddLine(start, end_, color, depthTest) end',
      annotations: [
        '@param start Vector3',
        '@param end_ Vector3',
        '@param color integer',
        '@param depthTest? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 40,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddTriangle',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddTriangle(v1, v2, v3, color, depthTest) end',
      annotations: [
        '@param v1 Vector3',
        '@param v2 Vector3',
        '@param v3 Vector3',
        '@param color Color',
        '@param depthTest? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 48,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddTriangle',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddTriangle(v1, v2, v3, color, depthTest) end',
      annotations: [
        '@param v1 Vector3',
        '@param v2 Vector3',
        '@param v3 Vector3',
        '@param color integer',
        '@param depthTest? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 57,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddPolygon',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddPolygon(v1, v2, v3, v4, color, depthTest) end',
      annotations: [
        '@param v1 Vector3',
        '@param v2 Vector3',
        '@param v3 Vector3',
        '@param v4 Vector3',
        '@param color Color',
        '@param depthTest? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 66,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddPolygon',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddPolygon(v1, v2, v3, v4, color, depthTest) end',
      annotations: [
        '@param v1 Vector3',
        '@param v2 Vector3',
        '@param v3 Vector3',
        '@param v4 Vector3',
        '@param color integer',
        '@param depthTest? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 72,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddNode(node, scale, depthTest) end',
      annotations: [
        '@param node Node',
        '@param scale? number',
        '@param depthTest? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 79,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddBoundingBox(box, color, depthTest, solid) end',
      annotations: [
        '@param box BoundingBox',
        '@param color Color',
        '@param depthTest? boolean',
        '@param solid? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 87,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddBoundingBox(box, transform, color, depthTest, solid) end',
      annotations: [
        '@param box BoundingBox',
        '@param transform Matrix3x4',
        '@param color Color',
        '@param depthTest? boolean',
        '@param solid? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 93,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddFrustum',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddFrustum(frustum, color, depthTest) end',
      annotations: [
        '@param frustum Frustum',
        '@param color Color',
        '@param depthTest? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 99,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddPolyhedron',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddPolyhedron(poly, color, depthTest) end',
      annotations: [
        '@param poly Polyhedron',
        '@param color Color',
        '@param depthTest? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 105,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddSphere',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddSphere(sphere, color, depthTest) end',
      annotations: [
        '@param sphere Sphere',
        '@param color Color',
        '@param depthTest? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 114,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddSphereSector',
      documentation: '',
      invocation: 'instance',
      declaration:
        'DebugRenderer:AddSphereSector(sphere, rotation, angle, drawLines, color, depthTest) end',
      annotations: [
        '@param sphere Sphere',
        '@param rotation Quaternion',
        '@param angle number',
        '@param drawLines boolean',
        '@param color Color',
        '@param depthTest? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 120,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddSkeleton',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddSkeleton(skeleton, color, depthTest) end',
      annotations: [
        '@param skeleton Skeleton',
        '@param color Color',
        '@param depthTest? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 133,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddCircle',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddCircle(center, normal, radius, color, steps, depthTest) end',
      annotations: [
        '@param center Vector3',
        '@param normal Vector3',
        '@param radius number',
        '@param color Color',
        '@param steps? integer',
        '@param depthTest? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 140,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddCross',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddCross(center, size, color, depthTest) end',
      annotations: [
        '@param center Vector3',
        '@param size number',
        '@param color Color',
        '@param depthTest? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 148,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'AddQuad',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:AddQuad(center, width, height, color, depthTest) end',
      annotations: [
        '@param center Vector3',
        '@param width number',
        '@param height number',
        '@param color Color',
        '@param depthTest? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 151,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'Render',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:Render() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 154,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'GetLineAntiAlias',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:GetLineAntiAlias() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 157,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'GetView',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:GetView() end',
      annotations: ['@return Matrix3x4'],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 160,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'GetProjection',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:GetProjection() end',
      annotations: ['@return Matrix4'],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 163,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'GetFrustum',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:GetFrustum() end',
      annotations: ['@return Frustum'],
    },
    {
      source: '.emmylua/DebugRenderer.d.lua',
      line: 167,
      kind: 'function',
      owner: 'DebugRenderer',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'DebugRenderer:IsInside(box) end',
      annotations: ['@param box BoundingBox', '@return boolean'],
    },
  ]
}
