import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/AnimationController
// ---@class AnimationControl
// ---@overload fun(): AnimationControl
// ---@field name string
// ---@field hash StringHash|string
// ---@field speed number
// ---@field targetWeight number
// ---@field fadeTime number
// ---@field autoFadeTime number
// ---@field removeOnCompletion boolean
// ---@return AnimationControl
// ---@class AnimationController : Component
// ---@param name string
// ---@param layer number -- unsigned char
// ---@param looped boolean
// ---@param fadeInTime? number
// ---@return boolean
// ---@param name string
// ---@param layer number -- unsigned char
// ---@param looped boolean
// ---@param fadeTime? number
// ---@return boolean
// ---@param name string
// ---@param fadeOutTime? number
// ---@return boolean
// ---@param layer number -- unsigned char
// ---@param fadeOutTime? number
// ---@return nil
// ---@param fadeTime? number
// ---@return nil
// ---@param name string
// ---@param targetWeight number
// ---@param fadeTime number
// ---@return boolean
// ---@param name string
// ---@param targetWeight number
// ---@param fadeTime number
// ---@return boolean
// ---@param name string
// ---@param layer number -- unsigned char
// ---@return boolean
// ---@param name string
// ---@param startBoneName string
// ---@return boolean
// ---@param name string
// ---@param time number
// ---@return boolean
// ---@param name string
// ---@param weight number
// ---@return boolean
// ---@param name string
// ---@param enable boolean
// ---@return boolean
// ---@param name string
// ---@param mode AnimationBlendMode
// ---@return boolean
// ---@param name string
// ---@param speed number
// ---@return boolean
// ---@param name string
// ---@param fadeOutTime number
// ---@return boolean
// ---@param name string
// ---@param removeOnCompletion boolean
// ---@return boolean
// ---@param name string
// ---@return boolean
// ---@param layer number -- unsigned char
// ---@return boolean
// ---@param name string
// ---@return boolean
// ---@param name string
// ---@return boolean
// ---@param name string
// ---@return boolean
// ---@param name string
// ---@return number
// ---@param name string
// ---@return Bone
// ---@param name string
// ---@return string
// ---@param name string
// ---@return number
// ---@param name string
// ---@return number
// ---@param name string
// ---@return boolean
// ---@param name string
// ---@return AnimationBlendMode
// ---@param name string
// ---@return number
// ---@param name string
// ---@return number
// ---@param name string
// ---@return number
// ---@param name string
// ---@return number
// ---@param name string
// ---@return number
// ---@param name string
// ---@return boolean
// ---@param name string
// ---@return AnimationState
// ---@param nameHash StringHash|string
// ---@return AnimationState
// ---@param index integer
// ---@return AnimationControl
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'AnimationControl',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationControl',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 7,
      kind: 'field',
      owner: 'AnimationControl',
      name: 'name',
      documentation: '',
      invocation: 'instance',
      declaration: 'name string',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 8,
      kind: 'field',
      owner: 'AnimationControl',
      name: 'hash',
      documentation: '',
      invocation: 'instance',
      declaration: 'hash StringHash|string',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 9,
      kind: 'field',
      owner: 'AnimationControl',
      name: 'speed',
      documentation: '',
      invocation: 'instance',
      declaration: 'speed number',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 10,
      kind: 'field',
      owner: 'AnimationControl',
      name: 'targetWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'targetWeight number',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 11,
      kind: 'field',
      owner: 'AnimationControl',
      name: 'fadeTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'fadeTime number',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 12,
      kind: 'field',
      owner: 'AnimationControl',
      name: 'autoFadeTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoFadeTime number',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 13,
      kind: 'field',
      owner: 'AnimationControl',
      name: 'removeOnCompletion',
      documentation: '',
      invocation: 'instance',
      declaration: 'removeOnCompletion boolean',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 14,
      kind: 'value',
      owner: '',
      name: 'AnimationControl',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationControl = {}',
      annotations: ['@overload fun(): AnimationControl'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 17,
      kind: 'function',
      owner: 'AnimationControl',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'AnimationControl.new() end',
      annotations: ['@return AnimationControl'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 20,
      kind: 'class',
      owner: '',
      name: 'AnimationController',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationController : Component',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'AnimationController',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationController = {}',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 28,
      kind: 'function',
      owner: 'AnimationController',
      name: 'Play',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:Play(name, layer, looped, fadeInTime) end',
      annotations: [
        '@param name string',
        '@param layer number -- unsigned char',
        '@param looped boolean',
        '@param fadeInTime? number',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 35,
      kind: 'function',
      owner: 'AnimationController',
      name: 'PlayExclusive',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:PlayExclusive(name, layer, looped, fadeTime) end',
      annotations: [
        '@param name string',
        '@param layer number -- unsigned char',
        '@param looped boolean',
        '@param fadeTime? number',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 40,
      kind: 'function',
      owner: 'AnimationController',
      name: 'Stop',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:Stop(name, fadeOutTime) end',
      annotations: ['@param name string', '@param fadeOutTime? number', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 45,
      kind: 'function',
      owner: 'AnimationController',
      name: 'StopLayer',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:StopLayer(layer, fadeOutTime) end',
      annotations: [
        '@param layer number -- unsigned char',
        '@param fadeOutTime? number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 49,
      kind: 'function',
      owner: 'AnimationController',
      name: 'StopAll',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:StopAll(fadeTime) end',
      annotations: ['@param fadeTime? number', '@return nil'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 55,
      kind: 'function',
      owner: 'AnimationController',
      name: 'Fade',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:Fade(name, targetWeight, fadeTime) end',
      annotations: [
        '@param name string',
        '@param targetWeight number',
        '@param fadeTime number',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 61,
      kind: 'function',
      owner: 'AnimationController',
      name: 'FadeOthers',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:FadeOthers(name, targetWeight, fadeTime) end',
      annotations: [
        '@param name string',
        '@param targetWeight number',
        '@param fadeTime number',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 66,
      kind: 'function',
      owner: 'AnimationController',
      name: 'SetLayer',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:SetLayer(name, layer) end',
      annotations: [
        '@param name string',
        '@param layer number -- unsigned char',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 71,
      kind: 'function',
      owner: 'AnimationController',
      name: 'SetStartBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:SetStartBone(name, startBoneName) end',
      annotations: ['@param name string', '@param startBoneName string', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 76,
      kind: 'function',
      owner: 'AnimationController',
      name: 'SetTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:SetTime(name, time) end',
      annotations: ['@param name string', '@param time number', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 81,
      kind: 'function',
      owner: 'AnimationController',
      name: 'SetWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:SetWeight(name, weight) end',
      annotations: ['@param name string', '@param weight number', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 86,
      kind: 'function',
      owner: 'AnimationController',
      name: 'SetLooped',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:SetLooped(name, enable) end',
      annotations: ['@param name string', '@param enable boolean', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 91,
      kind: 'function',
      owner: 'AnimationController',
      name: 'SetBlendMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:SetBlendMode(name, mode) end',
      annotations: ['@param name string', '@param mode AnimationBlendMode', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 96,
      kind: 'function',
      owner: 'AnimationController',
      name: 'SetSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:SetSpeed(name, speed) end',
      annotations: ['@param name string', '@param speed number', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 101,
      kind: 'function',
      owner: 'AnimationController',
      name: 'SetAutoFade',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:SetAutoFade(name, fadeOutTime) end',
      annotations: ['@param name string', '@param fadeOutTime number', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 106,
      kind: 'function',
      owner: 'AnimationController',
      name: 'SetRemoveOnCompletion',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:SetRemoveOnCompletion(name, removeOnCompletion) end',
      annotations: ['@param name string', '@param removeOnCompletion boolean', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 110,
      kind: 'function',
      owner: 'AnimationController',
      name: 'IsPlaying',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:IsPlaying(name) end',
      annotations: ['@param name string', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 114,
      kind: 'function',
      owner: 'AnimationController',
      name: 'IsPlaying',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:IsPlaying(layer) end',
      annotations: ['@param layer number -- unsigned char', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 118,
      kind: 'function',
      owner: 'AnimationController',
      name: 'IsFadingIn',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:IsFadingIn(name) end',
      annotations: ['@param name string', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 122,
      kind: 'function',
      owner: 'AnimationController',
      name: 'IsFadingOut',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:IsFadingOut(name) end',
      annotations: ['@param name string', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 126,
      kind: 'function',
      owner: 'AnimationController',
      name: 'IsAtEnd',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:IsAtEnd(name) end',
      annotations: ['@param name string', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 130,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetLayer',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetLayer(name) end',
      annotations: ['@param name string', '@return number'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 134,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetStartBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetStartBone(name) end',
      annotations: ['@param name string', '@return Bone'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 138,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetStartBoneName',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetStartBoneName(name) end',
      annotations: ['@param name string', '@return string'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 142,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetTime(name) end',
      annotations: ['@param name string', '@return number'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 146,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetWeight(name) end',
      annotations: ['@param name string', '@return number'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 150,
      kind: 'function',
      owner: 'AnimationController',
      name: 'IsLooped',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:IsLooped(name) end',
      annotations: ['@param name string', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 154,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetBlendMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetBlendMode(name) end',
      annotations: ['@param name string', '@return AnimationBlendMode'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 158,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetLength(name) end',
      annotations: ['@param name string', '@return number'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 162,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetSpeed(name) end',
      annotations: ['@param name string', '@return number'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 166,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetFadeTarget',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetFadeTarget(name) end',
      annotations: ['@param name string', '@return number'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 170,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetFadeTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetFadeTime(name) end',
      annotations: ['@param name string', '@return number'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 174,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetAutoFade',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetAutoFade(name) end',
      annotations: ['@param name string', '@return number'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 178,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetRemoveOnCompletion',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetRemoveOnCompletion(name) end',
      annotations: ['@param name string', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 182,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetAnimationState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetAnimationState(name) end',
      annotations: ['@param name string', '@return AnimationState'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 186,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetAnimationState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetAnimationState(nameHash) end',
      annotations: ['@param nameHash StringHash|string', '@return AnimationState'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 190,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetAnimation(index) end',
      annotations: ['@param index integer', '@return AnimationControl'],
    },
    {
      source: '.emmylua/AnimationController.d.lua',
      line: 193,
      kind: 'function',
      owner: 'AnimationController',
      name: 'GetNumAnimations',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationController:GetNumAnimations() end',
      annotations: ['@return integer'],
    },
  ]
}
