import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Skeleton
// ---@class Bone
// ---@overload fun(): Bone
// ---@field name string
// ---@field nameHash StringHash|string
// ---@field parentIndex integer
// ---@field initialPosition Vector3
// ---@field initialRotation Quaternion
// ---@field initialScale Vector3
// ---@field offsetMatrix Matrix3x4
// ---@field animated boolean
// ---@field collisionMask number -- unsigned char
// ---@field radius number
// ---@field boundingBox BoundingBox
// ---@field node Node
// ---@return Bone
// ---@return Matrix3x4
// ---@class Skeleton
// ---@overload fun(): Skeleton
// ---@field numBones integer
// ---@field rootBone Bone
// ---@return Skeleton
// --- Build a skeleton in one call, for example to pass to ProceduralGeometry:ToModel(): one entry per bone, parents
// --- before their children, each { name, parent = name of an earlier entry (none for a root bone), position,
// --- rotation, scale } with the initial transform relative to the parent (defaults: origin, no rotation, scale 1).
// --- Bone indices follow the list from 0. Names must be non-empty and unique; a bad entry or an unknown key raises
// --- an error naming the entry. Lua cannot add bones to a skeleton afterwards.
// ---@param bones { name: string, parent?: string, position?: Vector3, rotation?: Quaternion, scale?: Vector3 }[]
// ---@return Skeleton
// ---@return integer
// ---@return Bone
// ---@param name string
// ---@return Bone
// ---@param index integer
// ---@return Bone
// ---@param boneName string
// ---@return integer
// ---@param bone Bone
// ---@return integer
// ---@param bone Bone
// ---@return Bone
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Bone',
      documentation: '',
      invocation: 'global',
      declaration: 'Bone',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Bone',
      name: 'name',
      documentation: '',
      invocation: 'instance',
      declaration: 'name string',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Bone',
      name: 'nameHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'nameHash StringHash|string',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Bone',
      name: 'parentIndex',
      documentation: '',
      invocation: 'instance',
      declaration: 'parentIndex integer',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Bone',
      name: 'initialPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'initialPosition Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Bone',
      name: 'initialRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'initialRotation Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Bone',
      name: 'initialScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'initialScale Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Bone',
      name: 'offsetMatrix',
      documentation: '',
      invocation: 'instance',
      declaration: 'offsetMatrix Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Bone',
      name: 'animated',
      documentation: '',
      invocation: 'instance',
      declaration: 'animated boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Bone',
      name: 'collisionMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'collisionMask number -- unsigned char',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Bone',
      name: 'radius',
      documentation: '',
      invocation: 'instance',
      declaration: 'radius number',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Bone',
      name: 'boundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'boundingBox BoundingBox',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Bone',
      name: 'node',
      documentation: '',
      invocation: 'instance',
      declaration: 'node Node',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'Bone',
      documentation: '',
      invocation: 'global',
      declaration: 'Bone = {}',
      annotations: ['@overload fun(): Bone'],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 22,
      kind: 'function',
      owner: 'Bone',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Bone.new() end',
      annotations: ['@return Bone'],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 25,
      kind: 'function',
      owner: 'Bone',
      name: 'GetFinalWorldTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Bone:GetFinalWorldTransform() end',
      annotations: ['@return Matrix3x4'],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 28,
      kind: 'class',
      owner: '',
      name: 'Skeleton',
      documentation: '',
      invocation: 'global',
      declaration: 'Skeleton',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 30,
      kind: 'field',
      owner: 'Skeleton',
      name: 'numBones',
      documentation: '',
      invocation: 'instance',
      declaration: 'numBones integer',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 31,
      kind: 'field',
      owner: 'Skeleton',
      name: 'rootBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'rootBone Bone',
      annotations: [],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 32,
      kind: 'value',
      owner: '',
      name: 'Skeleton',
      documentation: '',
      invocation: 'global',
      declaration: 'Skeleton = {}',
      annotations: ['@overload fun(): Skeleton'],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 35,
      kind: 'function',
      owner: 'Skeleton',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Skeleton.new() end',
      annotations: ['@return Skeleton'],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 44,
      kind: 'function',
      owner: 'Skeleton',
      name: 'FromBones',
      documentation:
        'Build a skeleton in one call, for example to pass to ProceduralGeometry:ToModel(): one entry per bone, parents\nbefore their children, each { name, parent = name of an earlier entry (none for a root bone), position,\nrotation, scale } with the initial transform relative to the parent (defaults: origin, no rotation, scale 1).\nBone indices follow the list from 0. Names must be non-empty and unique; a bad entry or an unknown key raises\nan error naming the entry. Lua cannot add bones to a skeleton afterwards.',
      invocation: 'instance',
      declaration: 'Skeleton:FromBones(bones) end',
      annotations: [
        '@param bones { name: string, parent?: string, position?: Vector3, rotation?: Quaternion, scale?: Vector3 }[]',
        '@return Skeleton',
      ],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 47,
      kind: 'function',
      owner: 'Skeleton',
      name: 'GetNumBones',
      documentation: '',
      invocation: 'instance',
      declaration: 'Skeleton:GetNumBones() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 50,
      kind: 'function',
      owner: 'Skeleton',
      name: 'GetRootBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'Skeleton:GetRootBone() end',
      annotations: ['@return Bone'],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 54,
      kind: 'function',
      owner: 'Skeleton',
      name: 'GetBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'Skeleton:GetBone(name) end',
      annotations: ['@param name string', '@return Bone'],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 58,
      kind: 'function',
      owner: 'Skeleton',
      name: 'GetBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'Skeleton:GetBone(index) end',
      annotations: ['@param index integer', '@return Bone'],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 62,
      kind: 'function',
      owner: 'Skeleton',
      name: 'GetBoneIndex',
      documentation: '',
      invocation: 'instance',
      declaration: 'Skeleton:GetBoneIndex(boneName) end',
      annotations: ['@param boneName string', '@return integer'],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 66,
      kind: 'function',
      owner: 'Skeleton',
      name: 'GetBoneIndex',
      documentation: '',
      invocation: 'instance',
      declaration: 'Skeleton:GetBoneIndex(bone) end',
      annotations: ['@param bone Bone', '@return integer'],
    },
    {
      source: '.emmylua/Skeleton.d.lua',
      line: 70,
      kind: 'function',
      owner: 'Skeleton',
      name: 'GetBoneParent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Skeleton:GetBoneParent(bone) end',
      annotations: ['@param bone Bone', '@return Bone'],
    },
  ]
}
