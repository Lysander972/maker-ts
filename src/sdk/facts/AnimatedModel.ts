import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/AnimatedModel
// ---@class AnimatedModel : StaticModel
// ---@field model Model
// ---@field skeleton Skeleton
// ---@field numAnimationStates integer
// ---@field animationLodBias number
// ---@field updateInvisible boolean
// ---@field numMorphs integer
// ---@field master boolean
// ---@param model Model
// ---@return nil
// ---@param animation Animation
// ---@return AnimationState
// ---@param animation Animation
// ---@return nil
// ---@param animationName string
// ---@return nil
// ---@param animationNameHash StringHash|string
// ---@return nil
// ---@param state AnimationState
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@return nil
// ---@param bias number
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param name string
// ---@param weight number
// ---@return nil
// ---@param nameHash StringHash|string
// ---@param weight number
// ---@return nil
// ---@param index integer
// ---@param weight number
// ---@return nil
// ---@return nil
// ---@return Skeleton
// ---@return integer
// ---@param animation Animation
// ---@return AnimationState
// ---@param animationName string
// ---@return AnimationState
// ---@param animationNameHash StringHash|string
// ---@return AnimationState
// ---@param index integer
// ---@return AnimationState
// ---@return number
// ---@return boolean
// ---@return integer
// ---@param name string
// ---@return number
// ---@param nameHash StringHash|string
// ---@return number
// ---@param index integer
// ---@return number
// ---@return boolean
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'AnimatedModel',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimatedModel : StaticModel',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 6,
      kind: 'field',
      owner: 'AnimatedModel',
      name: 'model',
      documentation: '',
      invocation: 'instance',
      declaration: 'model Model',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 7,
      kind: 'field',
      owner: 'AnimatedModel',
      name: 'skeleton',
      documentation: '',
      invocation: 'instance',
      declaration: 'skeleton Skeleton',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 8,
      kind: 'field',
      owner: 'AnimatedModel',
      name: 'numAnimationStates',
      documentation: '',
      invocation: 'instance',
      declaration: 'numAnimationStates integer',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 9,
      kind: 'field',
      owner: 'AnimatedModel',
      name: 'animationLodBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'animationLodBias number',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 10,
      kind: 'field',
      owner: 'AnimatedModel',
      name: 'updateInvisible',
      documentation: '',
      invocation: 'instance',
      declaration: 'updateInvisible boolean',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 11,
      kind: 'field',
      owner: 'AnimatedModel',
      name: 'numMorphs',
      documentation: '',
      invocation: 'instance',
      declaration: 'numMorphs integer',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 12,
      kind: 'field',
      owner: 'AnimatedModel',
      name: 'master',
      documentation: '',
      invocation: 'instance',
      declaration: 'master boolean',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'AnimatedModel',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimatedModel = {}',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 17,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'SetModel',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:SetModel(model) end',
      annotations: ['@param model Model', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 21,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'AddAnimationState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:AddAnimationState(animation) end',
      annotations: ['@param animation Animation', '@return AnimationState'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 25,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'RemoveAnimationState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:RemoveAnimationState(animation) end',
      annotations: ['@param animation Animation', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 29,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'RemoveAnimationState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:RemoveAnimationState(animationName) end',
      annotations: ['@param animationName string', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 33,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'RemoveAnimationState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:RemoveAnimationState(animationNameHash) end',
      annotations: ['@param animationNameHash StringHash|string', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 37,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'RemoveAnimationState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:RemoveAnimationState(state) end',
      annotations: ['@param state AnimationState', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 41,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'RemoveAnimationState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:RemoveAnimationState(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 44,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'RemoveAllAnimationStates',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:RemoveAllAnimationStates() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 48,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'SetAnimationLodBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:SetAnimationLodBias(bias) end',
      annotations: ['@param bias number', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 52,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'SetUpdateInvisible',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:SetUpdateInvisible(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 57,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'SetMorphWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:SetMorphWeight(name, weight) end',
      annotations: ['@param name string', '@param weight number', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 62,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'SetMorphWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:SetMorphWeight(nameHash, weight) end',
      annotations: ['@param nameHash StringHash|string', '@param weight number', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 67,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'SetMorphWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:SetMorphWeight(index, weight) end',
      annotations: ['@param index integer', '@param weight number', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 70,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'ResetMorphWeights',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:ResetMorphWeights() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 73,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'GetSkeleton',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:GetSkeleton() end',
      annotations: ['@return Skeleton'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 76,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'GetNumAnimationStates',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:GetNumAnimationStates() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 80,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'GetAnimationState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:GetAnimationState(animation) end',
      annotations: ['@param animation Animation', '@return AnimationState'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 84,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'GetAnimationState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:GetAnimationState(animationName) end',
      annotations: ['@param animationName string', '@return AnimationState'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 88,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'GetAnimationState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:GetAnimationState(animationNameHash) end',
      annotations: ['@param animationNameHash StringHash|string', '@return AnimationState'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 92,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'GetAnimationState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:GetAnimationState(index) end',
      annotations: ['@param index integer', '@return AnimationState'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 95,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'GetAnimationLodBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:GetAnimationLodBias() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 98,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'GetUpdateInvisible',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:GetUpdateInvisible() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 101,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'GetNumMorphs',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:GetNumMorphs() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 105,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'GetMorphWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:GetMorphWeight(name) end',
      annotations: ['@param name string', '@return number'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 109,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'GetMorphWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:GetMorphWeight(nameHash) end',
      annotations: ['@param nameHash StringHash|string', '@return number'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 113,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'GetMorphWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:GetMorphWeight(index) end',
      annotations: ['@param index integer', '@return number'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 116,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'IsMaster',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:IsMaster() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/AnimatedModel.d.lua',
      line: 119,
      kind: 'function',
      owner: 'AnimatedModel',
      name: 'UpdateBoneBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedModel:UpdateBoneBoundingBox() end',
      annotations: ['@return nil'],
    },
  ]
}
