import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Scene/ValueAnimation
// --- InterpMethod enum values
// ---@alias InterpMethod integer
// ---@type InterpMethod
// ---@type InterpMethod
// ---@type InterpMethod
// ---@class ValueAnimation : Resource
// ---@overload fun(): ValueAnimation
// ---@field interpolationMethod InterpMethod
// ---@field splineTension number
// ---@field valueType VariantType
// ---@return ValueAnimation
// ---@param method InterpMethod
// ---@return nil
// ---@param tension number
// ---@return nil
// ---@param valueType VariantType
// ---@return nil
// ---@param time number
// ---@param value VariantInput
// ---@return boolean
// ---@param time number
// ---@param eventType StringHash|string
// ---@param eventData? VariantMap
// ---@return nil
// ---@return InterpMethod
// ---@return number
// ---@return VariantType
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'InterpMethod',
      documentation: 'InterpMethod enum values',
      invocation: 'global',
      declaration: 'InterpMethod integer',
      annotations: [],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'IM_NONE',
      documentation: '',
      invocation: 'global',
      declaration: 'IM_NONE = 0',
      annotations: ['@type InterpMethod'],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'IM_LINEAR',
      documentation: '',
      invocation: 'global',
      declaration: 'IM_LINEAR = IM_LINEAR',
      annotations: ['@type InterpMethod'],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'IM_SPLINE',
      documentation: '',
      invocation: 'global',
      declaration: 'IM_SPLINE = IM_SPLINE',
      annotations: ['@type InterpMethod'],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 15,
      kind: 'class',
      owner: '',
      name: 'ValueAnimation',
      documentation: '',
      invocation: 'global',
      declaration: 'ValueAnimation : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 17,
      kind: 'field',
      owner: 'ValueAnimation',
      name: 'interpolationMethod',
      documentation: '',
      invocation: 'instance',
      declaration: 'interpolationMethod InterpMethod',
      annotations: [],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 18,
      kind: 'field',
      owner: 'ValueAnimation',
      name: 'splineTension',
      documentation: '',
      invocation: 'instance',
      declaration: 'splineTension number',
      annotations: [],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 19,
      kind: 'field',
      owner: 'ValueAnimation',
      name: 'valueType',
      documentation: '',
      invocation: 'instance',
      declaration: 'valueType VariantType',
      annotations: [],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 20,
      kind: 'value',
      owner: '',
      name: 'ValueAnimation',
      documentation: '',
      invocation: 'global',
      declaration: 'ValueAnimation = {}',
      annotations: ['@overload fun(): ValueAnimation'],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 23,
      kind: 'function',
      owner: 'ValueAnimation',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'ValueAnimation.new() end',
      annotations: ['@return ValueAnimation'],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 27,
      kind: 'function',
      owner: 'ValueAnimation',
      name: 'SetInterpolationMethod',
      documentation: '',
      invocation: 'instance',
      declaration: 'ValueAnimation:SetInterpolationMethod(method) end',
      annotations: ['@param method InterpMethod', '@return nil'],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 31,
      kind: 'function',
      owner: 'ValueAnimation',
      name: 'SetSplineTension',
      documentation: '',
      invocation: 'instance',
      declaration: 'ValueAnimation:SetSplineTension(tension) end',
      annotations: ['@param tension number', '@return nil'],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 35,
      kind: 'function',
      owner: 'ValueAnimation',
      name: 'SetValueType',
      documentation: '',
      invocation: 'instance',
      declaration: 'ValueAnimation:SetValueType(valueType) end',
      annotations: ['@param valueType VariantType', '@return nil'],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 40,
      kind: 'function',
      owner: 'ValueAnimation',
      name: 'SetKeyFrame',
      documentation: '',
      invocation: 'instance',
      declaration: 'ValueAnimation:SetKeyFrame(time, value) end',
      annotations: ['@param time number', '@param value VariantInput', '@return boolean'],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 46,
      kind: 'function',
      owner: 'ValueAnimation',
      name: 'SetEventFrame',
      documentation: '',
      invocation: 'instance',
      declaration: 'ValueAnimation:SetEventFrame(time, eventType, eventData) end',
      annotations: [
        '@param time number',
        '@param eventType StringHash|string',
        '@param eventData? VariantMap',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 49,
      kind: 'function',
      owner: 'ValueAnimation',
      name: 'GetInterpolationMethod',
      documentation: '',
      invocation: 'instance',
      declaration: 'ValueAnimation:GetInterpolationMethod() end',
      annotations: ['@return InterpMethod'],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 52,
      kind: 'function',
      owner: 'ValueAnimation',
      name: 'GetSplineTension',
      documentation: '',
      invocation: 'instance',
      declaration: 'ValueAnimation:GetSplineTension() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ValueAnimation.d.lua',
      line: 55,
      kind: 'function',
      owner: 'ValueAnimation',
      name: 'GetValueType',
      documentation: '',
      invocation: 'instance',
      declaration: 'ValueAnimation:GetValueType() end',
      annotations: ['@return VariantType'],
    },
  ]
}
