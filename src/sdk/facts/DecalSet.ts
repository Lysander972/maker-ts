import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/DecalSet
// ---@class DecalSet : Drawable
// ---@field material Material
// ---@field numDecals integer
// ---@field numVertices integer
// ---@field numIndices integer
// ---@field maxVertices integer
// ---@field maxIndices integer
// ---@field optimizeBufferSize boolean
// ---@param material Material
// ---@return nil
// ---@param num integer
// ---@return nil
// ---@param num integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param target Drawable
// ---@param worldPosition Vector3
// ---@param worldRotation Quaternion
// ---@param size number
// ---@param aspectRatio number
// ---@param depth number
// ---@param topLeftUV Vector2
// ---@param bottomRightUV Vector2
// ---@param timeToLive? number
// ---@param normalCutoff? number
// ---@param subGeometry? integer
// ---@return boolean
// ---@param num integer
// ---@return nil
// ---@return nil
// ---@return Material
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'DecalSet',
      documentation: '',
      invocation: 'global',
      declaration: 'DecalSet : Drawable',
      annotations: [],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 6,
      kind: 'field',
      owner: 'DecalSet',
      name: 'material',
      documentation: '',
      invocation: 'instance',
      declaration: 'material Material',
      annotations: [],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 7,
      kind: 'field',
      owner: 'DecalSet',
      name: 'numDecals',
      documentation: '',
      invocation: 'instance',
      declaration: 'numDecals integer',
      annotations: [],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 8,
      kind: 'field',
      owner: 'DecalSet',
      name: 'numVertices',
      documentation: '',
      invocation: 'instance',
      declaration: 'numVertices integer',
      annotations: [],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 9,
      kind: 'field',
      owner: 'DecalSet',
      name: 'numIndices',
      documentation: '',
      invocation: 'instance',
      declaration: 'numIndices integer',
      annotations: [],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 10,
      kind: 'field',
      owner: 'DecalSet',
      name: 'maxVertices',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxVertices integer',
      annotations: [],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 11,
      kind: 'field',
      owner: 'DecalSet',
      name: 'maxIndices',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxIndices integer',
      annotations: [],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 12,
      kind: 'field',
      owner: 'DecalSet',
      name: 'optimizeBufferSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'optimizeBufferSize boolean',
      annotations: [],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'DecalSet',
      documentation: '',
      invocation: 'global',
      declaration: 'DecalSet = {}',
      annotations: [],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 17,
      kind: 'function',
      owner: 'DecalSet',
      name: 'SetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'DecalSet:SetMaterial(material) end',
      annotations: ['@param material Material', '@return nil'],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 21,
      kind: 'function',
      owner: 'DecalSet',
      name: 'SetMaxVertices',
      documentation: '',
      invocation: 'instance',
      declaration: 'DecalSet:SetMaxVertices(num) end',
      annotations: ['@param num integer', '@return nil'],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 25,
      kind: 'function',
      owner: 'DecalSet',
      name: 'SetMaxIndices',
      documentation: '',
      invocation: 'instance',
      declaration: 'DecalSet:SetMaxIndices(num) end',
      annotations: ['@param num integer', '@return nil'],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 29,
      kind: 'function',
      owner: 'DecalSet',
      name: 'SetOptimizeBufferSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'DecalSet:SetOptimizeBufferSize(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 43,
      kind: 'function',
      owner: 'DecalSet',
      name: 'AddDecal',
      documentation: '',
      invocation: 'instance',
      declaration:
        'DecalSet:AddDecal(target, worldPosition, worldRotation, size, aspectRatio, depth, topLeftUV, bottomRightUV, timeToLive, normalCutoff, subGeometry) end',
      annotations: [
        '@param target Drawable',
        '@param worldPosition Vector3',
        '@param worldRotation Quaternion',
        '@param size number',
        '@param aspectRatio number',
        '@param depth number',
        '@param topLeftUV Vector2',
        '@param bottomRightUV Vector2',
        '@param timeToLive? number',
        '@param normalCutoff? number',
        '@param subGeometry? integer',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 47,
      kind: 'function',
      owner: 'DecalSet',
      name: 'RemoveDecals',
      documentation: '',
      invocation: 'instance',
      declaration: 'DecalSet:RemoveDecals(num) end',
      annotations: ['@param num integer', '@return nil'],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 50,
      kind: 'function',
      owner: 'DecalSet',
      name: 'RemoveAllDecals',
      documentation: '',
      invocation: 'instance',
      declaration: 'DecalSet:RemoveAllDecals() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 53,
      kind: 'function',
      owner: 'DecalSet',
      name: 'GetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'DecalSet:GetMaterial() end',
      annotations: ['@return Material'],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 56,
      kind: 'function',
      owner: 'DecalSet',
      name: 'GetNumDecals',
      documentation: '',
      invocation: 'instance',
      declaration: 'DecalSet:GetNumDecals() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 59,
      kind: 'function',
      owner: 'DecalSet',
      name: 'GetNumVertices',
      documentation: '',
      invocation: 'instance',
      declaration: 'DecalSet:GetNumVertices() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 62,
      kind: 'function',
      owner: 'DecalSet',
      name: 'GetNumIndices',
      documentation: '',
      invocation: 'instance',
      declaration: 'DecalSet:GetNumIndices() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 65,
      kind: 'function',
      owner: 'DecalSet',
      name: 'GetMaxVertices',
      documentation: '',
      invocation: 'instance',
      declaration: 'DecalSet:GetMaxVertices() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 68,
      kind: 'function',
      owner: 'DecalSet',
      name: 'GetMaxIndices',
      documentation: '',
      invocation: 'instance',
      declaration: 'DecalSet:GetMaxIndices() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DecalSet.d.lua',
      line: 71,
      kind: 'function',
      owner: 'DecalSet',
      name: 'GetOptimizeBufferSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'DecalSet:GetOptimizeBufferSize() end',
      annotations: ['@return boolean'],
    },
  ]
}
