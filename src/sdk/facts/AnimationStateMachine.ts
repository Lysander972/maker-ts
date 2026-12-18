import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Animation/AnimationStateMachine
// --- RootMotionChannel enum values
// ---@alias RootMotionChannel integer
// ---@type RootMotionChannel
// ---@type RootMotionChannel
// ---@type RootMotionChannel
// ---@type RootMotionChannel
// ---@type RootMotionChannel
// ---@type RootMotionChannel
// ---@class RootMotionDelta
// ---@field translation Vector3
// ---@field rotation Quaternion
// ---@field positionWeights Vector3
// ---@field rotationWeight number
// ---@field channels integer
// ---@field duration number
// ---@field sequence integer
// ---@return boolean
// ---@class AnimationStateMachine : Component
// ---@field name string
// ---@field numLayers integer
// ---@field parameterContext ParameterContext
// ---@field rootMotionDelta boolean
// ---@param json JSONValue
// ---@return boolean
// ---@param file JSONFile
// ---@return boolean
// ---@param name string
// ---@return nil
// ---@return string
// ---@param stateName string
// ---@return nil
// ---@param time number
// ---@return nil
// ---@return nil
// ---@return integer
// ---@param layerIndex integer
// ---@param weight number
// ---@return nil
// ---@param layerIndex integer
// ---@return number
// ---@param stateName string
// ---@param animationPath string
// ---@param loop? boolean
// ---@param speed? number
// ---@return nil
// ---@param fromState string
// ---@param toState string
// ---@param condition string
// ---@param priority? integer
// ---@param blendTime? number
// ---@return nil
// ---@param fromState string
// ---@param toState string
// ---@param condition string
// ---@return nil
// ---@param name string
// ---@param defaultValue? number
// ---@param min? number
// ---@param max? number
// ---@return nil
// ---@param name string
// ---@param defaultValue? integer
// ---@param min? number
// ---@param max? number
// ---@return nil
// ---@param name string
// ---@param defaultValue? boolean
// ---@return nil
// ---@param name string
// ---@return nil
// ---@return ParameterContext
// ---@param context ParameterContext
// ---@return nil
// ---@param name string
// ---@param value number
// ---@return nil
// ---@param name string
// ---@param value integer
// ---@return nil
// ---@param name string
// ---@param value boolean
// ---@return nil
// ---@param name string
// ---@return nil
// ---@param name string
// ---@return number
// ---@param name string
// ---@return integer
// ---@param name string
// ---@return boolean
// ---@param layerIndex? integer
// ---@return string
// ---@param layerIndex? integer
// ---@return string
// ---@param stateName string
// ---@param layerIndex? integer
// ---@return boolean
// ---@param layerIndex? integer
// ---@return number
// ---@param layerIndex? integer
// ---@return number
// ---@param layerIndex? integer
// ---@return boolean
// ---@param stateName string
// ---@param layerIndex? integer
// ---@return nil
// ---@param layerIndex? integer
// ---@return boolean
// ---@param timeStep number
// ---@return nil
// ---@return boolean
// ---@param duration number
// ---@return RootMotionDelta
// ---@param duration number
// ---@return RootMotionDelta
// ---@return nil
// ---@return nil
// ---@return nil
// ---@return nil
// ---@return nil
// ---@param condition string
// ---@return nil
// ---@return nil
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'RootMotionChannel',
      documentation: 'RootMotionChannel enum values',
      invocation: 'global',
      declaration: 'RootMotionChannel integer',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'ROOT_MOTION_POSITION_X',
      documentation: '',
      invocation: 'global',
      declaration: 'ROOT_MOTION_POSITION_X = 1',
      annotations: ['@type RootMotionChannel'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'ROOT_MOTION_POSITION_Y',
      documentation: '',
      invocation: 'global',
      declaration: 'ROOT_MOTION_POSITION_Y = 2',
      annotations: ['@type RootMotionChannel'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'ROOT_MOTION_POSITION_Z',
      documentation: '',
      invocation: 'global',
      declaration: 'ROOT_MOTION_POSITION_Z = 4',
      annotations: ['@type RootMotionChannel'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'ROOT_MOTION_ROTATION',
      documentation: '',
      invocation: 'global',
      declaration: 'ROOT_MOTION_ROTATION = 8',
      annotations: ['@type RootMotionChannel'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'ROOT_MOTION_DEFAULT_CHANNELS',
      documentation: '',
      invocation: 'global',
      declaration: 'ROOT_MOTION_DEFAULT_CHANNELS = 13',
      annotations: ['@type RootMotionChannel'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'ROOT_MOTION_ALL_CHANNELS',
      documentation: '',
      invocation: 'global',
      declaration: 'ROOT_MOTION_ALL_CHANNELS = 15',
      annotations: ['@type RootMotionChannel'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 21,
      kind: 'class',
      owner: '',
      name: 'RootMotionDelta',
      documentation: '',
      invocation: 'global',
      declaration: 'RootMotionDelta',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 22,
      kind: 'field',
      owner: 'RootMotionDelta',
      name: 'translation',
      documentation: '',
      invocation: 'instance',
      declaration: 'translation Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 23,
      kind: 'field',
      owner: 'RootMotionDelta',
      name: 'rotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotation Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 24,
      kind: 'field',
      owner: 'RootMotionDelta',
      name: 'positionWeights',
      documentation: '',
      invocation: 'instance',
      declaration: 'positionWeights Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 25,
      kind: 'field',
      owner: 'RootMotionDelta',
      name: 'rotationWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotationWeight number',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 26,
      kind: 'field',
      owner: 'RootMotionDelta',
      name: 'channels',
      documentation: '',
      invocation: 'instance',
      declaration: 'channels integer',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 27,
      kind: 'field',
      owner: 'RootMotionDelta',
      name: 'duration',
      documentation: '',
      invocation: 'instance',
      declaration: 'duration number',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 28,
      kind: 'field',
      owner: 'RootMotionDelta',
      name: 'sequence',
      documentation: '',
      invocation: 'instance',
      declaration: 'sequence integer',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 29,
      kind: 'value',
      owner: '',
      name: 'RootMotionDelta',
      documentation: '',
      invocation: 'global',
      declaration: 'RootMotionDelta = {}',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 32,
      kind: 'function',
      owner: 'RootMotionDelta',
      name: 'IsIdentity',
      documentation: '',
      invocation: 'instance',
      declaration: 'RootMotionDelta:IsIdentity() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 35,
      kind: 'class',
      owner: '',
      name: 'AnimationStateMachine',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationStateMachine : Component',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 36,
      kind: 'field',
      owner: 'AnimationStateMachine',
      name: 'name',
      documentation: '',
      invocation: 'instance',
      declaration: 'name string',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 37,
      kind: 'field',
      owner: 'AnimationStateMachine',
      name: 'numLayers',
      documentation: '',
      invocation: 'instance',
      declaration: 'numLayers integer',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 38,
      kind: 'field',
      owner: 'AnimationStateMachine',
      name: 'parameterContext',
      documentation: '',
      invocation: 'instance',
      declaration: 'parameterContext ParameterContext',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 39,
      kind: 'field',
      owner: 'AnimationStateMachine',
      name: 'rootMotionDelta',
      documentation: '',
      invocation: 'instance',
      declaration: 'rootMotionDelta boolean',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 40,
      kind: 'value',
      owner: '',
      name: 'AnimationStateMachine',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationStateMachine = {}',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 44,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'LoadFromJSON',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:LoadFromJSON(json) end',
      annotations: ['@param json JSONValue', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 48,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'LoadFromJSONFile',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:LoadFromJSONFile(file) end',
      annotations: ['@param file JSONFile', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 52,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'SetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:SetName(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 55,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'GetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:GetName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 59,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'SetDefaultState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:SetDefaultState(stateName) end',
      annotations: ['@param stateName string', '@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 63,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'SetDefaultBlendTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:SetDefaultBlendTime(time) end',
      annotations: ['@param time number', '@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 66,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'Start',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:Start() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 69,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'GetNumLayers',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:GetNumLayers() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 74,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'SetLayerWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:SetLayerWeight(layerIndex, weight) end',
      annotations: ['@param layerIndex integer', '@param weight number', '@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 78,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'GetLayerWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:GetLayerWeight(layerIndex) end',
      annotations: ['@param layerIndex integer', '@return number'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 85,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'AddStateFromPath',
      documentation: '',
      invocation: 'instance',
      declaration:
        'AnimationStateMachine:AddStateFromPath(stateName, animationPath, loop, speed) end',
      annotations: [
        '@param stateName string',
        '@param animationPath string',
        '@param loop? boolean',
        '@param speed? number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 93,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'AddTransition',
      documentation: '',
      invocation: 'instance',
      declaration:
        'AnimationStateMachine:AddTransition(fromState, toState, condition, priority, blendTime) end',
      annotations: [
        '@param fromState string',
        '@param toState string',
        '@param condition string',
        '@param priority? integer',
        '@param blendTime? number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 99,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'AddTransitionSimple',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:AddTransitionSimple(fromState, toState, condition) end',
      annotations: [
        '@param fromState string',
        '@param toState string',
        '@param condition string',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 106,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'DefineFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:DefineFloat(name, defaultValue, min, max) end',
      annotations: [
        '@param name string',
        '@param defaultValue? number',
        '@param min? number',
        '@param max? number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 113,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'DefineInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:DefineInt(name, defaultValue, min, max) end',
      annotations: [
        '@param name string',
        '@param defaultValue? integer',
        '@param min? number',
        '@param max? number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 118,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'DefineBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:DefineBool(name, defaultValue) end',
      annotations: ['@param name string', '@param defaultValue? boolean', '@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 122,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'DefineTrigger',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:DefineTrigger(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 125,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'GetParameterContext',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:GetParameterContext() end',
      annotations: ['@return ParameterContext'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 129,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'SetParameterContext',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:SetParameterContext(context) end',
      annotations: ['@param context ParameterContext', '@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 134,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'SetFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:SetFloat(name, value) end',
      annotations: ['@param name string', '@param value number', '@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 139,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'SetInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:SetInt(name, value) end',
      annotations: ['@param name string', '@param value integer', '@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 144,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'SetBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:SetBool(name, value) end',
      annotations: ['@param name string', '@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 148,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'SetTrigger',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:SetTrigger(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 152,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'GetFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:GetFloat(name) end',
      annotations: ['@param name string', '@return number'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 156,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'GetInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:GetInt(name) end',
      annotations: ['@param name string', '@return integer'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 160,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'GetBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:GetBool(name) end',
      annotations: ['@param name string', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 164,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'GetCurrentState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:GetCurrentState(layerIndex) end',
      annotations: ['@param layerIndex? integer', '@return string'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 168,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'GetPreviousState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:GetPreviousState(layerIndex) end',
      annotations: ['@param layerIndex? integer', '@return string'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 173,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'IsInState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:IsInState(stateName, layerIndex) end',
      annotations: ['@param stateName string', '@param layerIndex? integer', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 177,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'GetStateTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:GetStateTime(layerIndex) end',
      annotations: ['@param layerIndex? integer', '@return number'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 181,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'GetNormalizedTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:GetNormalizedTime(layerIndex) end',
      annotations: ['@param layerIndex? integer', '@return number'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 185,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'IsAnimationFinished',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:IsAnimationFinished(layerIndex) end',
      annotations: ['@param layerIndex? integer', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 190,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'ForceState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:ForceState(stateName, layerIndex) end',
      annotations: ['@param stateName string', '@param layerIndex? integer', '@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 194,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'IsTransitioning',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:IsTransitioning(layerIndex) end',
      annotations: ['@param layerIndex? integer', '@return boolean'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 198,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'Update',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:Update(timeStep) end',
      annotations: ['@param timeStep number', '@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 201,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'HasRootMotionDelta',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:HasRootMotionDelta() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 205,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'PeekRootMotionDelta',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:PeekRootMotionDelta(duration) end',
      annotations: ['@param duration number', '@return RootMotionDelta'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 209,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'ConsumeRootMotionDelta',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:ConsumeRootMotionDelta(duration) end',
      annotations: ['@param duration number', '@return RootMotionDelta'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 212,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'ClearRootMotionDeltas',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:ClearRootMotionDeltas() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 215,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'DebugPrintParameters',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:DebugPrintParameters() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 218,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'DebugPrintState',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:DebugPrintState() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 221,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'DebugPrintTransitions',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:DebugPrintTransitions() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 224,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'DebugPrintLayers',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:DebugPrintLayers() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 228,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'DebugEvaluateCondition',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:DebugEvaluateCondition(condition) end',
      annotations: ['@param condition string', '@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 231,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'DebugPrintSkeleton',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:DebugPrintSkeleton() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/AnimationStateMachine.d.lua',
      line: 234,
      kind: 'function',
      owner: 'AnimationStateMachine',
      name: 'DebugPrintBlendSpaceTracks',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationStateMachine:DebugPrintBlendSpaceTracks() end',
      annotations: ['@return nil'],
    },
  ]
}
