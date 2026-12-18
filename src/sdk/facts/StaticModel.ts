import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/StaticModel
// ---@class StaticModel : Drawable
// ---@field model Model
// ---@field material Material
// ---@field boundingBox BoundingBox
// ---@field numGeometries integer
// ---@field occlusionLodLevel integer
// ---@field useInstanceColor boolean Enable the Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel.
// ---@field instanceColor Color Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel.
// ---@field useInstanceCustomData boolean Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel.
// ---@field instanceCustomData Vector4 Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel.
// ---@param model Model
// ---@return nil
// ---@param material Material
// ---@return nil
// ---@param index integer
// ---@param material Material
// ---@return boolean
// ---@param level integer
// ---@return nil
// ---@param fileName? string
// ---@return nil
// ---@return Model
// ---@return integer
// ---@return Material
// ---@param index integer
// ---@return Material
// ---@return integer
// ---@param point Vector3
// ---@return boolean
// ---@param point Vector3
// ---@return boolean
// --- Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel.
// ---@param color Color
// ---@return nil
// --- Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel.
// ---@return Color
// --- Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel.
// ---@param data Vector4
// ---@return nil
// --- Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel.
// ---@return Vector4
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'StaticModel',
      documentation: '',
      invocation: 'global',
      declaration: 'StaticModel : Drawable',
      annotations: [],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 6,
      kind: 'field',
      owner: 'StaticModel',
      name: 'model',
      documentation: '',
      invocation: 'instance',
      declaration: 'model Model',
      annotations: [],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 7,
      kind: 'field',
      owner: 'StaticModel',
      name: 'material',
      documentation: '',
      invocation: 'instance',
      declaration: 'material Material',
      annotations: [],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 8,
      kind: 'field',
      owner: 'StaticModel',
      name: 'boundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'boundingBox BoundingBox',
      annotations: [],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 9,
      kind: 'field',
      owner: 'StaticModel',
      name: 'numGeometries',
      documentation: '',
      invocation: 'instance',
      declaration: 'numGeometries integer',
      annotations: [],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 10,
      kind: 'field',
      owner: 'StaticModel',
      name: 'occlusionLodLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'occlusionLodLevel integer',
      annotations: [],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 11,
      kind: 'field',
      owner: 'StaticModel',
      name: 'useInstanceColor',
      documentation: '',
      invocation: 'instance',
      declaration:
        'useInstanceColor boolean Enable the Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel.',
      annotations: [],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 12,
      kind: 'field',
      owner: 'StaticModel',
      name: 'instanceColor',
      documentation: '',
      invocation: 'instance',
      declaration:
        'instanceColor Color Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel.',
      annotations: [],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 13,
      kind: 'field',
      owner: 'StaticModel',
      name: 'useInstanceCustomData',
      documentation: '',
      invocation: 'instance',
      declaration:
        'useInstanceCustomData boolean Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel.',
      annotations: [],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 14,
      kind: 'field',
      owner: 'StaticModel',
      name: 'instanceCustomData',
      documentation: '',
      invocation: 'instance',
      declaration:
        'instanceCustomData Vector4 Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel.',
      annotations: [],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'StaticModel',
      documentation: '',
      invocation: 'global',
      declaration: 'StaticModel = {}',
      annotations: [],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 19,
      kind: 'function',
      owner: 'StaticModel',
      name: 'SetModel',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModel:SetModel(model) end',
      annotations: ['@param model Model', '@return nil'],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 23,
      kind: 'function',
      owner: 'StaticModel',
      name: 'SetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModel:SetMaterial(material) end',
      annotations: ['@param material Material', '@return nil'],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 28,
      kind: 'function',
      owner: 'StaticModel',
      name: 'SetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModel:SetMaterial(index, material) end',
      annotations: ['@param index integer', '@param material Material', '@return boolean'],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 32,
      kind: 'function',
      owner: 'StaticModel',
      name: 'SetOcclusionLodLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModel:SetOcclusionLodLevel(level) end',
      annotations: ['@param level integer', '@return nil'],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 36,
      kind: 'function',
      owner: 'StaticModel',
      name: 'ApplyMaterialList',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModel:ApplyMaterialList(fileName) end',
      annotations: ['@param fileName? string', '@return nil'],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 39,
      kind: 'function',
      owner: 'StaticModel',
      name: 'GetModel',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModel:GetModel() end',
      annotations: ['@return Model'],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 42,
      kind: 'function',
      owner: 'StaticModel',
      name: 'GetNumGeometries',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModel:GetNumGeometries() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 45,
      kind: 'function',
      owner: 'StaticModel',
      name: 'GetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModel:GetMaterial() end',
      annotations: ['@return Material'],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 49,
      kind: 'function',
      owner: 'StaticModel',
      name: 'GetMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModel:GetMaterial(index) end',
      annotations: ['@param index integer', '@return Material'],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 52,
      kind: 'function',
      owner: 'StaticModel',
      name: 'GetOcclusionLodLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModel:GetOcclusionLodLevel() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 56,
      kind: 'function',
      owner: 'StaticModel',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModel:IsInside(point) end',
      annotations: ['@param point Vector3', '@return boolean'],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 60,
      kind: 'function',
      owner: 'StaticModel',
      name: 'IsInsideLocal',
      documentation: '',
      invocation: 'instance',
      declaration: 'StaticModel:IsInsideLocal(point) end',
      annotations: ['@param point Vector3', '@return boolean'],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 65,
      kind: 'function',
      owner: 'StaticModel',
      name: 'SetInstanceColor',
      documentation: 'Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel.',
      invocation: 'instance',
      declaration: 'StaticModel:SetInstanceColor(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 69,
      kind: 'function',
      owner: 'StaticModel',
      name: 'GetInstanceColor',
      documentation: 'Surface Shader INSTANCE_COLOR input for StaticModel and AnimatedModel.',
      invocation: 'instance',
      declaration: 'StaticModel:GetInstanceColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 74,
      kind: 'function',
      owner: 'StaticModel',
      name: 'SetInstanceCustomData',
      documentation: 'Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel.',
      invocation: 'instance',
      declaration: 'StaticModel:SetInstanceCustomData(data) end',
      annotations: ['@param data Vector4', '@return nil'],
    },
    {
      source: '.emmylua/StaticModel.d.lua',
      line: 78,
      kind: 'function',
      owner: 'StaticModel',
      name: 'GetInstanceCustomData',
      documentation: 'Surface Shader INSTANCE_CUSTOM data for direct instances of StaticModel.',
      invocation: 'instance',
      declaration: 'StaticModel:GetInstanceCustomData() end',
      annotations: ['@return Vector4'],
    },
  ]
}
