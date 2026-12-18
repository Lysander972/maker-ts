import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Octree
// ---@class Octree : Component
// ---@field numLevels integer
// ---@param box BoundingBox
// ---@param numLevels integer
// ---@return nil
// ---@param drawable Drawable
// ---@return nil
// ---@param drawable Drawable
// ---@return nil
// ---@param point Vector3
// ---@param drawableFlags? number -- unsigned char
// ---@param viewMask? integer
// ---@return OctreeQueryResult[]
// ---@param box BoundingBox
// ---@param drawableFlags? number -- unsigned char
// ---@param viewMask? integer
// ---@return OctreeQueryResult[]
// ---@param frustum Frustum
// ---@param drawableFlags? number -- unsigned char
// ---@param viewMask? integer
// ---@return OctreeQueryResult[]
// ---@param sphere Sphere
// ---@param drawableFlags? number -- unsigned char
// ---@param viewMask? integer
// ---@return OctreeQueryResult[]
// ---@param drawableFlags? number -- unsigned char
// ---@param viewMask? integer
// ---@return OctreeQueryResult[]
// ---@param ray Ray
// ---@param level RayQueryLevel
// ---@param maxDistance number
// ---@param drawableFlags number -- unsigned char
// ---@param viewMask? integer
// ---@return RayQueryResult[]
// ---@param ray Ray
// ---@param level RayQueryLevel
// ---@param maxDistance number
// ---@param drawableFlags number -- unsigned char
// ---@param viewMask? integer
// ---@return RayQueryResult
// ---@return integer
// ---@param drawable Drawable
// ---@return nil
// ---@param depthTest boolean
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Octree.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Octree',
      documentation: '',
      invocation: 'global',
      declaration: 'Octree : Component',
      annotations: [],
    },
    {
      source: '.emmylua/Octree.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Octree',
      name: 'numLevels',
      documentation: '',
      invocation: 'instance',
      declaration: 'numLevels integer',
      annotations: [],
    },
    {
      source: '.emmylua/Octree.d.lua',
      line: 7,
      kind: 'value',
      owner: '',
      name: 'Octree',
      documentation: '',
      invocation: 'global',
      declaration: 'Octree = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Octree.d.lua',
      line: 12,
      kind: 'function',
      owner: 'Octree',
      name: 'SetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Octree:SetSize(box, numLevels) end',
      annotations: ['@param box BoundingBox', '@param numLevels integer', '@return nil'],
    },
    {
      source: '.emmylua/Octree.d.lua',
      line: 16,
      kind: 'function',
      owner: 'Octree',
      name: 'AddManualDrawable',
      documentation: '',
      invocation: 'instance',
      declaration: 'Octree:AddManualDrawable(drawable) end',
      annotations: ['@param drawable Drawable', '@return nil'],
    },
    {
      source: '.emmylua/Octree.d.lua',
      line: 20,
      kind: 'function',
      owner: 'Octree',
      name: 'RemoveManualDrawable',
      documentation: '',
      invocation: 'instance',
      declaration: 'Octree:RemoveManualDrawable(drawable) end',
      annotations: ['@param drawable Drawable', '@return nil'],
    },
    {
      source: '.emmylua/Octree.d.lua',
      line: 26,
      kind: 'function',
      owner: 'Octree',
      name: 'GetDrawables',
      documentation: '',
      invocation: 'instance',
      declaration: 'Octree:GetDrawables(point, drawableFlags, viewMask) end',
      annotations: [
        '@param point Vector3',
        '@param drawableFlags? number -- unsigned char',
        '@param viewMask? integer',
        '@return OctreeQueryResult[]',
      ],
    },
    {
      source: '.emmylua/Octree.d.lua',
      line: 32,
      kind: 'function',
      owner: 'Octree',
      name: 'GetDrawables',
      documentation: '',
      invocation: 'instance',
      declaration: 'Octree:GetDrawables(box, drawableFlags, viewMask) end',
      annotations: [
        '@param box BoundingBox',
        '@param drawableFlags? number -- unsigned char',
        '@param viewMask? integer',
        '@return OctreeQueryResult[]',
      ],
    },
    {
      source: '.emmylua/Octree.d.lua',
      line: 38,
      kind: 'function',
      owner: 'Octree',
      name: 'GetDrawables',
      documentation: '',
      invocation: 'instance',
      declaration: 'Octree:GetDrawables(frustum, drawableFlags, viewMask) end',
      annotations: [
        '@param frustum Frustum',
        '@param drawableFlags? number -- unsigned char',
        '@param viewMask? integer',
        '@return OctreeQueryResult[]',
      ],
    },
    {
      source: '.emmylua/Octree.d.lua',
      line: 44,
      kind: 'function',
      owner: 'Octree',
      name: 'GetDrawables',
      documentation: '',
      invocation: 'instance',
      declaration: 'Octree:GetDrawables(sphere, drawableFlags, viewMask) end',
      annotations: [
        '@param sphere Sphere',
        '@param drawableFlags? number -- unsigned char',
        '@param viewMask? integer',
        '@return OctreeQueryResult[]',
      ],
    },
    {
      source: '.emmylua/Octree.d.lua',
      line: 49,
      kind: 'function',
      owner: 'Octree',
      name: 'GetAllDrawables',
      documentation: '',
      invocation: 'instance',
      declaration: 'Octree:GetAllDrawables(drawableFlags, viewMask) end',
      annotations: [
        '@param drawableFlags? number -- unsigned char',
        '@param viewMask? integer',
        '@return OctreeQueryResult[]',
      ],
    },
    {
      source: '.emmylua/Octree.d.lua',
      line: 57,
      kind: 'function',
      owner: 'Octree',
      name: 'Raycast',
      documentation: '',
      invocation: 'instance',
      declaration: 'Octree:Raycast(ray, level, maxDistance, drawableFlags, viewMask) end',
      annotations: [
        '@param ray Ray',
        '@param level RayQueryLevel',
        '@param maxDistance number',
        '@param drawableFlags number -- unsigned char',
        '@param viewMask? integer',
        '@return RayQueryResult[]',
      ],
    },
    {
      source: '.emmylua/Octree.d.lua',
      line: 65,
      kind: 'function',
      owner: 'Octree',
      name: 'RaycastSingle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Octree:RaycastSingle(ray, level, maxDistance, drawableFlags, viewMask) end',
      annotations: [
        '@param ray Ray',
        '@param level RayQueryLevel',
        '@param maxDistance number',
        '@param drawableFlags number -- unsigned char',
        '@param viewMask? integer',
        '@return RayQueryResult',
      ],
    },
    {
      source: '.emmylua/Octree.d.lua',
      line: 68,
      kind: 'function',
      owner: 'Octree',
      name: 'GetNumLevels',
      documentation: '',
      invocation: 'instance',
      declaration: 'Octree:GetNumLevels() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Octree.d.lua',
      line: 72,
      kind: 'function',
      owner: 'Octree',
      name: 'QueueUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Octree:QueueUpdate(drawable) end',
      annotations: ['@param drawable Drawable', '@return nil'],
    },
    {
      source: '.emmylua/Octree.d.lua',
      line: 76,
      kind: 'function',
      owner: 'Octree',
      name: 'DrawDebugGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'Octree:DrawDebugGeometry(depthTest) end',
      annotations: ['@param depthTest boolean', '@return nil'],
    },
  ]
}
