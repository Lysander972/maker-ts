import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/AnimationState
// --- AnimationBlendMode enum values
// ---@alias AnimationBlendMode integer
// ---@type AnimationBlendMode
// ---@type AnimationBlendMode
// ---@class AnimationState
// ---@overload fun(model: AnimatedModel, animation: Animation): AnimationState
// ---@overload fun(node: Node, animation: Animation): AnimationState
// ---@overload fun(): AnimationState
// ---@field animation Animation
// ---@field startBone Bone
// ---@field enabled boolean
// ---@field looped boolean
// ---@field weight number
// ---@field time number
// ---@field length number
// ---@field layer number -- unsigned char
// ---@field blendMode AnimationBlendMode
// ---@overload fun(self: AnimationState, model: AnimatedModel, animation: Animation): AnimationState
// ---@overload fun(model: AnimatedModel, animation: Animation): AnimationState
// ---@overload fun(self: AnimationState, node: Node, animation: Animation): AnimationState
// ---@overload fun(node: Node, animation: Animation): AnimationState
// ---@return AnimationState
// ---@param bone Bone
// ---@return nil
// ---@param looped boolean
// ---@return nil
// ---@param weight number
// ---@return nil
// ---@param time number
// ---@return nil
// ---@param name string
// ---@param weight number
// ---@param recursive? boolean
// ---@return nil
// ---@param nameHash StringHash|string
// ---@param weight number
// ---@param recursive? boolean
// ---@return nil
// ---@param index integer
// ---@param weight number
// ---@param recursive? boolean
// ---@return nil
// ---@param delta number
// ---@return nil
// ---@param delta number
// ---@return nil
// ---@param layer number -- unsigned char
// ---@return nil
// ---@param mode AnimationBlendMode
// ---@return nil
// ---@return Animation
// ---@return Bone
// ---@param name string
// ---@return number
// ---@param nameHash StringHash|string
// ---@return number
// ---@param index integer
// ---@return number
// ---@param name string
// ---@return integer
// ---@param nameHash StringHash|string
// ---@return integer
// ---@return boolean
// ---@return boolean
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return AnimationBlendMode
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'AnimationBlendMode',
      documentation: 'AnimationBlendMode enum values',
      invocation: 'global',
      declaration: 'AnimationBlendMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'ABM_LERP',
      documentation: '',
      invocation: 'global',
      declaration: 'ABM_LERP = 0',
      annotations: ['@type AnimationBlendMode'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'ABM_ADDITIVE',
      documentation: '',
      invocation: 'global',
      declaration: 'ABM_ADDITIVE = ABM_ADDITIVE',
      annotations: ['@type AnimationBlendMode'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 13,
      kind: 'class',
      owner: '',
      name: 'AnimationState',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationState',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 17,
      kind: 'field',
      owner: 'AnimationState',
      name: 'animation',
      documentation: '',
      invocation: 'instance',
      declaration: 'animation Animation',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 18,
      kind: 'field',
      owner: 'AnimationState',
      name: 'startBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'startBone Bone',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 19,
      kind: 'field',
      owner: 'AnimationState',
      name: 'enabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'enabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 20,
      kind: 'field',
      owner: 'AnimationState',
      name: 'looped',
      documentation: '',
      invocation: 'instance',
      declaration: 'looped boolean',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 21,
      kind: 'field',
      owner: 'AnimationState',
      name: 'weight',
      documentation: '',
      invocation: 'instance',
      declaration: 'weight number',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 22,
      kind: 'field',
      owner: 'AnimationState',
      name: 'time',
      documentation: '',
      invocation: 'instance',
      declaration: 'time number',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 23,
      kind: 'field',
      owner: 'AnimationState',
      name: 'length',
      documentation: '',
      invocation: 'instance',
      declaration: 'length number',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 24,
      kind: 'field',
      owner: 'AnimationState',
      name: 'layer',
      documentation: '',
      invocation: 'instance',
      declaration: 'layer number -- unsigned char',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 25,
      kind: 'field',
      owner: 'AnimationState',
      name: 'blendMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'blendMode AnimationBlendMode',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 26,
      kind: 'value',
      owner: '',
      name: 'AnimationState',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationState = {}',
      annotations: [
        '@overload fun(model: AnimatedModel, animation: Animation): AnimationState',
        '@overload fun(node: Node, animation: Animation): AnimationState',
        '@overload fun(): AnimationState',
      ],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 33,
      kind: 'function',
      owner: 'AnimationState',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'AnimationState.new() end',
      annotations: [
        '@overload fun(self: AnimationState, model: AnimatedModel, animation: Animation): AnimationState',
        '@overload fun(model: AnimatedModel, animation: Animation): AnimationState',
        '@overload fun(self: AnimationState, node: Node, animation: Animation): AnimationState',
        '@overload fun(node: Node, animation: Animation): AnimationState',
        '@return AnimationState',
      ],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 37,
      kind: 'function',
      owner: 'AnimationState',
      name: 'SetStartBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:SetStartBone(bone) end',
      annotations: ['@param bone Bone', '@return nil'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 41,
      kind: 'function',
      owner: 'AnimationState',
      name: 'SetLooped',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:SetLooped(looped) end',
      annotations: ['@param looped boolean', '@return nil'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 45,
      kind: 'function',
      owner: 'AnimationState',
      name: 'SetWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:SetWeight(weight) end',
      annotations: ['@param weight number', '@return nil'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 49,
      kind: 'function',
      owner: 'AnimationState',
      name: 'SetTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:SetTime(time) end',
      annotations: ['@param time number', '@return nil'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 55,
      kind: 'function',
      owner: 'AnimationState',
      name: 'SetBoneWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:SetBoneWeight(name, weight, recursive) end',
      annotations: [
        '@param name string',
        '@param weight number',
        '@param recursive? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 61,
      kind: 'function',
      owner: 'AnimationState',
      name: 'SetBoneWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:SetBoneWeight(nameHash, weight, recursive) end',
      annotations: [
        '@param nameHash StringHash|string',
        '@param weight number',
        '@param recursive? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 67,
      kind: 'function',
      owner: 'AnimationState',
      name: 'SetBoneWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:SetBoneWeight(index, weight, recursive) end',
      annotations: [
        '@param index integer',
        '@param weight number',
        '@param recursive? boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 71,
      kind: 'function',
      owner: 'AnimationState',
      name: 'AddWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:AddWeight(delta) end',
      annotations: ['@param delta number', '@return nil'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 75,
      kind: 'function',
      owner: 'AnimationState',
      name: 'AddTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:AddTime(delta) end',
      annotations: ['@param delta number', '@return nil'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 79,
      kind: 'function',
      owner: 'AnimationState',
      name: 'SetLayer',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:SetLayer(layer) end',
      annotations: ['@param layer number -- unsigned char', '@return nil'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 83,
      kind: 'function',
      owner: 'AnimationState',
      name: 'SetBlendMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:SetBlendMode(mode) end',
      annotations: ['@param mode AnimationBlendMode', '@return nil'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 86,
      kind: 'function',
      owner: 'AnimationState',
      name: 'GetAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:GetAnimation() end',
      annotations: ['@return Animation'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 89,
      kind: 'function',
      owner: 'AnimationState',
      name: 'GetStartBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:GetStartBone() end',
      annotations: ['@return Bone'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 93,
      kind: 'function',
      owner: 'AnimationState',
      name: 'GetBoneWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:GetBoneWeight(name) end',
      annotations: ['@param name string', '@return number'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 97,
      kind: 'function',
      owner: 'AnimationState',
      name: 'GetBoneWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:GetBoneWeight(nameHash) end',
      annotations: ['@param nameHash StringHash|string', '@return number'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 101,
      kind: 'function',
      owner: 'AnimationState',
      name: 'GetBoneWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:GetBoneWeight(index) end',
      annotations: ['@param index integer', '@return number'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 105,
      kind: 'function',
      owner: 'AnimationState',
      name: 'GetTrackIndex',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:GetTrackIndex(name) end',
      annotations: ['@param name string', '@return integer'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 109,
      kind: 'function',
      owner: 'AnimationState',
      name: 'GetTrackIndex',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:GetTrackIndex(nameHash) end',
      annotations: ['@param nameHash StringHash|string', '@return integer'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 112,
      kind: 'function',
      owner: 'AnimationState',
      name: 'IsEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:IsEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 115,
      kind: 'function',
      owner: 'AnimationState',
      name: 'IsLooped',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:IsLooped() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 118,
      kind: 'function',
      owner: 'AnimationState',
      name: 'GetWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:GetWeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 121,
      kind: 'function',
      owner: 'AnimationState',
      name: 'GetTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:GetTime() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 124,
      kind: 'function',
      owner: 'AnimationState',
      name: 'GetLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:GetLength() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 127,
      kind: 'function',
      owner: 'AnimationState',
      name: 'GetLayer',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:GetLayer() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/AnimationState.d.lua',
      line: 130,
      kind: 'function',
      owner: 'AnimationState',
      name: 'GetBlendMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationState:GetBlendMode() end',
      annotations: ['@return AnimationBlendMode'],
    },
  ]
}
