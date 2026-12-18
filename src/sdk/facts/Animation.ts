import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Animation
// ---@class AnimationKeyFrame
// ---@field time number
// ---@field position Vector3
// ---@field rotation Quaternion
// ---@field scale Vector3
// ---@class AnimationTrack
// ---@field name string
// ---@field nameHash StringHash|string
// ---@field channelMask number -- unsigned char
// ---@field keyFrames AnimationKeyFrame[]
// ---@field numKeyFrames integer
// ---@param index integer
// ---@param keyFrame AnimationKeyFrame
// ---@return nil
// ---@param keyFrame AnimationKeyFrame
// ---@return nil
// ---@param index integer
// ---@param keyFrame AnimationKeyFrame
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@return nil
// ---@param index integer
// ---@return AnimationKeyFrame
// ---@return integer
// ---@class AnimationTriggerPoint
// ---@overload fun(): AnimationTriggerPoint
// ---@field time number
// ---@field data Variant
// ---@return AnimationTriggerPoint
// ---@class Animation : ResourceWithMetadata
// ---@overload fun(): Animation
// ---@field animationName string
// ---@field length number
// ---@field numTracks integer
// ---@field numTriggers integer
// ---@return Animation
// ---@param name string
// ---@return nil
// ---@param length number
// ---@return nil
// ---@param name string
// ---@return AnimationTrack
// ---@param name string
// ---@return boolean
// ---@return nil
// ---@param index integer
// ---@param trigger AnimationTriggerPoint
// ---@return nil
// ---@param trigger AnimationTriggerPoint
// ---@return nil
// ---@param time number
// ---@param timeIsNormalized boolean
// ---@param data VariantInput
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@return nil
// ---@param cloneName? string
// ---@return Animation
// ---@return string
// ---@return number
// ---@return integer
// ---@param name string
// ---@return AnimationTrack
// ---@param nameHash StringHash|string
// ---@return AnimationTrack
// ---@param index integer
// ---@return AnimationTrack
// ---@return integer
// ---@param index integer
// ---@return AnimationTriggerPoint
// -- Global variables
// ---@type number -- unsigned char
// ---@type number -- unsigned char
// ---@type number -- unsigned char
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Animation.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'AnimationKeyFrame',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationKeyFrame',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 6,
      kind: 'field',
      owner: 'AnimationKeyFrame',
      name: 'time',
      documentation: '',
      invocation: 'instance',
      declaration: 'time number',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 7,
      kind: 'field',
      owner: 'AnimationKeyFrame',
      name: 'position',
      documentation: '',
      invocation: 'instance',
      declaration: 'position Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 8,
      kind: 'field',
      owner: 'AnimationKeyFrame',
      name: 'rotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotation Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 9,
      kind: 'field',
      owner: 'AnimationKeyFrame',
      name: 'scale',
      documentation: '',
      invocation: 'instance',
      declaration: 'scale Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'AnimationKeyFrame',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationKeyFrame = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 13,
      kind: 'class',
      owner: '',
      name: 'AnimationTrack',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationTrack',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 14,
      kind: 'field',
      owner: 'AnimationTrack',
      name: 'name',
      documentation: '',
      invocation: 'instance',
      declaration: 'name string',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 15,
      kind: 'field',
      owner: 'AnimationTrack',
      name: 'nameHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'nameHash StringHash|string',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 16,
      kind: 'field',
      owner: 'AnimationTrack',
      name: 'channelMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'channelMask number -- unsigned char',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 17,
      kind: 'field',
      owner: 'AnimationTrack',
      name: 'keyFrames',
      documentation: '',
      invocation: 'instance',
      declaration: 'keyFrames AnimationKeyFrame[]',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 18,
      kind: 'field',
      owner: 'AnimationTrack',
      name: 'numKeyFrames',
      documentation: '',
      invocation: 'instance',
      declaration: 'numKeyFrames integer',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'AnimationTrack',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationTrack = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 24,
      kind: 'function',
      owner: 'AnimationTrack',
      name: 'SetKeyFrame',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationTrack:SetKeyFrame(index, keyFrame) end',
      annotations: ['@param index integer', '@param keyFrame AnimationKeyFrame', '@return nil'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 28,
      kind: 'function',
      owner: 'AnimationTrack',
      name: 'AddKeyFrame',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationTrack:AddKeyFrame(keyFrame) end',
      annotations: ['@param keyFrame AnimationKeyFrame', '@return nil'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 33,
      kind: 'function',
      owner: 'AnimationTrack',
      name: 'InsertKeyFrame',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationTrack:InsertKeyFrame(index, keyFrame) end',
      annotations: ['@param index integer', '@param keyFrame AnimationKeyFrame', '@return nil'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 37,
      kind: 'function',
      owner: 'AnimationTrack',
      name: 'RemoveKeyFrame',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationTrack:RemoveKeyFrame(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 40,
      kind: 'function',
      owner: 'AnimationTrack',
      name: 'RemoveAllKeyFrames',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationTrack:RemoveAllKeyFrames() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 44,
      kind: 'function',
      owner: 'AnimationTrack',
      name: 'GetKeyFrame',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationTrack:GetKeyFrame(index) end',
      annotations: ['@param index integer', '@return AnimationKeyFrame'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 47,
      kind: 'function',
      owner: 'AnimationTrack',
      name: 'GetNumKeyFrames',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationTrack:GetNumKeyFrames() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 50,
      kind: 'class',
      owner: '',
      name: 'AnimationTriggerPoint',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationTriggerPoint',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 52,
      kind: 'field',
      owner: 'AnimationTriggerPoint',
      name: 'time',
      documentation: '',
      invocation: 'instance',
      declaration: 'time number',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 53,
      kind: 'field',
      owner: 'AnimationTriggerPoint',
      name: 'data',
      documentation: '',
      invocation: 'instance',
      declaration: 'data Variant',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 54,
      kind: 'value',
      owner: '',
      name: 'AnimationTriggerPoint',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationTriggerPoint = {}',
      annotations: ['@overload fun(): AnimationTriggerPoint'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 57,
      kind: 'function',
      owner: 'AnimationTriggerPoint',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'AnimationTriggerPoint.new() end',
      annotations: ['@return AnimationTriggerPoint'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 60,
      kind: 'class',
      owner: '',
      name: 'Animation',
      documentation: '',
      invocation: 'global',
      declaration: 'Animation : ResourceWithMetadata',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 62,
      kind: 'field',
      owner: 'Animation',
      name: 'animationName',
      documentation: '',
      invocation: 'instance',
      declaration: 'animationName string',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 63,
      kind: 'field',
      owner: 'Animation',
      name: 'length',
      documentation: '',
      invocation: 'instance',
      declaration: 'length number',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 64,
      kind: 'field',
      owner: 'Animation',
      name: 'numTracks',
      documentation: '',
      invocation: 'instance',
      declaration: 'numTracks integer',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 65,
      kind: 'field',
      owner: 'Animation',
      name: 'numTriggers',
      documentation: '',
      invocation: 'instance',
      declaration: 'numTriggers integer',
      annotations: [],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 66,
      kind: 'value',
      owner: '',
      name: 'Animation',
      documentation: '',
      invocation: 'global',
      declaration: 'Animation = {}',
      annotations: ['@overload fun(): Animation'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 69,
      kind: 'function',
      owner: 'Animation',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Animation.new() end',
      annotations: ['@return Animation'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 73,
      kind: 'function',
      owner: 'Animation',
      name: 'SetAnimationName',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:SetAnimationName(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 77,
      kind: 'function',
      owner: 'Animation',
      name: 'SetLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:SetLength(length) end',
      annotations: ['@param length number', '@return nil'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 81,
      kind: 'function',
      owner: 'Animation',
      name: 'CreateTrack',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:CreateTrack(name) end',
      annotations: ['@param name string', '@return AnimationTrack'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 85,
      kind: 'function',
      owner: 'Animation',
      name: 'RemoveTrack',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:RemoveTrack(name) end',
      annotations: ['@param name string', '@return boolean'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 88,
      kind: 'function',
      owner: 'Animation',
      name: 'RemoveAllTracks',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:RemoveAllTracks() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 93,
      kind: 'function',
      owner: 'Animation',
      name: 'SetTrigger',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:SetTrigger(index, trigger) end',
      annotations: ['@param index integer', '@param trigger AnimationTriggerPoint', '@return nil'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 97,
      kind: 'function',
      owner: 'Animation',
      name: 'AddTrigger',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:AddTrigger(trigger) end',
      annotations: ['@param trigger AnimationTriggerPoint', '@return nil'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 103,
      kind: 'function',
      owner: 'Animation',
      name: 'AddTrigger',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:AddTrigger(time, timeIsNormalized, data) end',
      annotations: [
        '@param time number',
        '@param timeIsNormalized boolean',
        '@param data VariantInput',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 107,
      kind: 'function',
      owner: 'Animation',
      name: 'RemoveTrigger',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:RemoveTrigger(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 110,
      kind: 'function',
      owner: 'Animation',
      name: 'RemoveAllTriggers',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:RemoveAllTriggers() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 114,
      kind: 'function',
      owner: 'Animation',
      name: 'Clone',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:Clone(cloneName) end',
      annotations: ['@param cloneName? string', '@return Animation'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 117,
      kind: 'function',
      owner: 'Animation',
      name: 'GetAnimationName',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:GetAnimationName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 120,
      kind: 'function',
      owner: 'Animation',
      name: 'GetLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:GetLength() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 123,
      kind: 'function',
      owner: 'Animation',
      name: 'GetNumTracks',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:GetNumTracks() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 127,
      kind: 'function',
      owner: 'Animation',
      name: 'GetTrack',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:GetTrack(name) end',
      annotations: ['@param name string', '@return AnimationTrack'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 131,
      kind: 'function',
      owner: 'Animation',
      name: 'GetTrack',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:GetTrack(nameHash) end',
      annotations: ['@param nameHash StringHash|string', '@return AnimationTrack'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 135,
      kind: 'function',
      owner: 'Animation',
      name: 'GetTrack',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:GetTrack(index) end',
      annotations: ['@param index integer', '@return AnimationTrack'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 138,
      kind: 'function',
      owner: 'Animation',
      name: 'GetNumTriggers',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:GetNumTriggers() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 142,
      kind: 'function',
      owner: 'Animation',
      name: 'GetTrigger',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animation:GetTrigger(index) end',
      annotations: ['@param index integer', '@return AnimationTriggerPoint'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 147,
      kind: 'value',
      owner: '',
      name: 'CHANNEL_POSITION',
      documentation: '',
      invocation: 'global',
      declaration: 'CHANNEL_POSITION = nil',
      annotations: ['@type number -- unsigned char'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 149,
      kind: 'value',
      owner: '',
      name: 'CHANNEL_ROTATION',
      documentation: '',
      invocation: 'global',
      declaration: 'CHANNEL_ROTATION = nil',
      annotations: ['@type number -- unsigned char'],
    },
    {
      source: '.emmylua/Animation.d.lua',
      line: 151,
      kind: 'value',
      owner: '',
      name: 'CHANNEL_SCALE',
      documentation: '',
      invocation: 'global',
      declaration: 'CHANNEL_SCALE = nil',
      annotations: ['@type number -- unsigned char'],
    },
  ]
}
