import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/FloatCurve
// --- FloatCurveInterpolation enum values
// ---@alias FloatCurveInterpolation integer
// ---@type FloatCurveInterpolation
// --- Serialized as "Constant".
// ---@type FloatCurveInterpolation
// --- Serialized as "Linear".
// ---@type FloatCurveInterpolation
// --- Serialized as "Cubic".
// --- FloatCurveTangentMode enum values
// ---@alias FloatCurveTangentMode integer
// ---@type FloatCurveTangentMode
// --- Serialized as "Auto".
// ---@type FloatCurveTangentMode
// --- Serialized as "User".
// ---@type FloatCurveTangentMode
// --- Serialized as "Break".
// --- FloatCurveTangentWeightMode enum values
// ---@alias FloatCurveTangentWeightMode integer
// ---@type FloatCurveTangentWeightMode
// --- Serialized as "None".
// ---@type FloatCurveTangentWeightMode
// --- Serialized as "Arrive".
// ---@type FloatCurveTangentWeightMode
// --- Serialized as "Leave".
// ---@type FloatCurveTangentWeightMode
// --- Serialized as "Both".
// --- FloatCurveExtrapolation enum values
// ---@alias FloatCurveExtrapolation integer
// ---@type FloatCurveExtrapolation
// --- Serialized as "Constant".
// ---@type FloatCurveExtrapolation
// --- Serialized as "Linear".
// ---@type FloatCurveExtrapolation
// --- Serialized as "Cycle".
// ---@type FloatCurveExtrapolation
// --- Serialized as "CycleWithOffset".
// ---@type FloatCurveExtrapolation
// --- Serialized as "Oscillate".
// ---@class FloatCurveKey
// ---@overload fun(time: number, value: number, interpMode?: FloatCurveInterpolation): FloatCurveKey
// ---@overload fun(): FloatCurveKey
// ---@field time number Serialized as "Time".
// ---@field value number Serialized as "Value".
// ---@field interpMode FloatCurveInterpolation Serialized as "Interp Mode".
// ---@field tangentMode FloatCurveTangentMode Serialized as "Tangent Mode".
// ---@field arriveTangent number Serialized as "Arrive Tangent".
// ---@field leaveTangent number Serialized as "Leave Tangent".
// ---@field tangentWeightMode FloatCurveTangentWeightMode Serialized as "Tangent Weight Mode".
// ---@field arriveTangentWeight number Serialized as "Arrive Tangent Weight".
// ---@field leaveTangentWeight number Serialized as "Leave Tangent Weight".
// ---@overload fun(self: FloatCurveKey, time: number, value: number, interpMode?: FloatCurveInterpolation): FloatCurveKey
// ---@overload fun(time: number, value: number, interpMode?: FloatCurveInterpolation): FloatCurveKey
// ---@return FloatCurveKey
// ---@class FloatCurve
// ---@overload fun(other: FloatCurve): FloatCurve
// ---@overload fun(): FloatCurve
// ---@field numKeys integer
// ---@field preInfinityExtrap FloatCurveExtrapolation
// ---@field postInfinityExtrap FloatCurveExtrapolation
// ---@field tension number
// ---@overload fun(self: FloatCurve, other: FloatCurve): FloatCurve
// ---@overload fun(other: FloatCurve): FloatCurve
// ---@return FloatCurve
// --- Empty curves and non-finite time return defaultValue.
// ---@param time number
// ---@param defaultValue? number
// ---@return number
// --- Add or replace by time; returns the sorted zero-based index. Out-of-range enums and negative weights are clamped; a non-finite time is rejected and returns M_MAX_UNSIGNED. Serialized as "Keys".
// ---@param key FloatCurveKey
// ---@return integer
// ---@param index integer
// ---@param key FloatCurveKey
// ---@return boolean
// ---@param index integer
// ---@return FloatCurveKey
// ---@param index integer
// ---@return boolean
// ---@return nil
// ---@return integer
// --- Serialized as "Pre Infinity Extrap".
// ---@param mode FloatCurveExtrapolation
// ---@return nil
// ---@return FloatCurveExtrapolation
// --- Serialized as "Post Infinity Extrap".
// ---@param mode FloatCurveExtrapolation
// ---@return nil
// ---@return FloatCurveExtrapolation
// --- Serialized as "Tension".
// ---@param tension number
// ---@return nil
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'FloatCurveInterpolation',
      documentation: 'FloatCurveInterpolation enum values',
      invocation: 'global',
      declaration: 'FloatCurveInterpolation integer',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'FLOAT_CURVE_CONSTANT',
      documentation: 'Serialized as "Constant".',
      invocation: 'global',
      declaration: 'FLOAT_CURVE_CONSTANT = FLOAT_CURVE_CONSTANT',
      annotations: ['@type FloatCurveInterpolation'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'FLOAT_CURVE_LINEAR',
      documentation: 'Serialized as "Linear".',
      invocation: 'global',
      declaration: 'FLOAT_CURVE_LINEAR = FLOAT_CURVE_LINEAR',
      annotations: ['@type FloatCurveInterpolation'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'FLOAT_CURVE_CUBIC',
      documentation: 'Serialized as "Cubic".',
      invocation: 'global',
      declaration: 'FLOAT_CURVE_CUBIC = FLOAT_CURVE_CUBIC',
      annotations: ['@type FloatCurveInterpolation'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 19,
      kind: 'alias',
      owner: '',
      name: 'FloatCurveTangentMode',
      documentation: 'FloatCurveTangentMode enum values',
      invocation: 'global',
      declaration: 'FloatCurveTangentMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 23,
      kind: 'value',
      owner: '',
      name: 'FLOAT_CURVE_TANGENT_AUTO',
      documentation: 'Serialized as "Auto".',
      invocation: 'global',
      declaration: 'FLOAT_CURVE_TANGENT_AUTO = FLOAT_CURVE_TANGENT_AUTO',
      annotations: ['@type FloatCurveTangentMode'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 26,
      kind: 'value',
      owner: '',
      name: 'FLOAT_CURVE_TANGENT_USER',
      documentation: 'Serialized as "User".',
      invocation: 'global',
      declaration: 'FLOAT_CURVE_TANGENT_USER = FLOAT_CURVE_TANGENT_USER',
      annotations: ['@type FloatCurveTangentMode'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 29,
      kind: 'value',
      owner: '',
      name: 'FLOAT_CURVE_TANGENT_BREAK',
      documentation: 'Serialized as "Break".',
      invocation: 'global',
      declaration: 'FLOAT_CURVE_TANGENT_BREAK = FLOAT_CURVE_TANGENT_BREAK',
      annotations: ['@type FloatCurveTangentMode'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 32,
      kind: 'alias',
      owner: '',
      name: 'FloatCurveTangentWeightMode',
      documentation: 'FloatCurveTangentWeightMode enum values',
      invocation: 'global',
      declaration: 'FloatCurveTangentWeightMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 36,
      kind: 'value',
      owner: '',
      name: 'FLOAT_CURVE_WEIGHT_NONE',
      documentation: 'Serialized as "None".',
      invocation: 'global',
      declaration: 'FLOAT_CURVE_WEIGHT_NONE = FLOAT_CURVE_WEIGHT_NONE',
      annotations: ['@type FloatCurveTangentWeightMode'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 39,
      kind: 'value',
      owner: '',
      name: 'FLOAT_CURVE_WEIGHT_ARRIVE',
      documentation: 'Serialized as "Arrive".',
      invocation: 'global',
      declaration: 'FLOAT_CURVE_WEIGHT_ARRIVE = FLOAT_CURVE_WEIGHT_ARRIVE',
      annotations: ['@type FloatCurveTangentWeightMode'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 42,
      kind: 'value',
      owner: '',
      name: 'FLOAT_CURVE_WEIGHT_LEAVE',
      documentation: 'Serialized as "Leave".',
      invocation: 'global',
      declaration: 'FLOAT_CURVE_WEIGHT_LEAVE = FLOAT_CURVE_WEIGHT_LEAVE',
      annotations: ['@type FloatCurveTangentWeightMode'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 45,
      kind: 'value',
      owner: '',
      name: 'FLOAT_CURVE_WEIGHT_BOTH',
      documentation: 'Serialized as "Both".',
      invocation: 'global',
      declaration: 'FLOAT_CURVE_WEIGHT_BOTH = FLOAT_CURVE_WEIGHT_BOTH',
      annotations: ['@type FloatCurveTangentWeightMode'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 48,
      kind: 'alias',
      owner: '',
      name: 'FloatCurveExtrapolation',
      documentation: 'FloatCurveExtrapolation enum values',
      invocation: 'global',
      declaration: 'FloatCurveExtrapolation integer',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 52,
      kind: 'value',
      owner: '',
      name: 'FLOAT_CURVE_EXTRAPOLATE_CONSTANT',
      documentation: 'Serialized as "Constant".',
      invocation: 'global',
      declaration: 'FLOAT_CURVE_EXTRAPOLATE_CONSTANT = FLOAT_CURVE_EXTRAPOLATE_CONSTANT',
      annotations: ['@type FloatCurveExtrapolation'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 55,
      kind: 'value',
      owner: '',
      name: 'FLOAT_CURVE_EXTRAPOLATE_LINEAR',
      documentation: 'Serialized as "Linear".',
      invocation: 'global',
      declaration: 'FLOAT_CURVE_EXTRAPOLATE_LINEAR = FLOAT_CURVE_EXTRAPOLATE_LINEAR',
      annotations: ['@type FloatCurveExtrapolation'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 58,
      kind: 'value',
      owner: '',
      name: 'FLOAT_CURVE_EXTRAPOLATE_CYCLE',
      documentation: 'Serialized as "Cycle".',
      invocation: 'global',
      declaration: 'FLOAT_CURVE_EXTRAPOLATE_CYCLE = FLOAT_CURVE_EXTRAPOLATE_CYCLE',
      annotations: ['@type FloatCurveExtrapolation'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 61,
      kind: 'value',
      owner: '',
      name: 'FLOAT_CURVE_EXTRAPOLATE_CYCLE_OFFSET',
      documentation: 'Serialized as "CycleWithOffset".',
      invocation: 'global',
      declaration: 'FLOAT_CURVE_EXTRAPOLATE_CYCLE_OFFSET = FLOAT_CURVE_EXTRAPOLATE_CYCLE_OFFSET',
      annotations: ['@type FloatCurveExtrapolation'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 64,
      kind: 'value',
      owner: '',
      name: 'FLOAT_CURVE_EXTRAPOLATE_OSCILLATE',
      documentation: 'Serialized as "Oscillate".',
      invocation: 'global',
      declaration: 'FLOAT_CURVE_EXTRAPOLATE_OSCILLATE = FLOAT_CURVE_EXTRAPOLATE_OSCILLATE',
      annotations: ['@type FloatCurveExtrapolation'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 66,
      kind: 'class',
      owner: '',
      name: 'FloatCurveKey',
      documentation: '',
      invocation: 'global',
      declaration: 'FloatCurveKey',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 69,
      kind: 'field',
      owner: 'FloatCurveKey',
      name: 'time',
      documentation: '',
      invocation: 'instance',
      declaration: 'time number Serialized as "Time".',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 70,
      kind: 'field',
      owner: 'FloatCurveKey',
      name: 'value',
      documentation: '',
      invocation: 'instance',
      declaration: 'value number Serialized as "Value".',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 71,
      kind: 'field',
      owner: 'FloatCurveKey',
      name: 'interpMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'interpMode FloatCurveInterpolation Serialized as "Interp Mode".',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 72,
      kind: 'field',
      owner: 'FloatCurveKey',
      name: 'tangentMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'tangentMode FloatCurveTangentMode Serialized as "Tangent Mode".',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 73,
      kind: 'field',
      owner: 'FloatCurveKey',
      name: 'arriveTangent',
      documentation: '',
      invocation: 'instance',
      declaration: 'arriveTangent number Serialized as "Arrive Tangent".',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 74,
      kind: 'field',
      owner: 'FloatCurveKey',
      name: 'leaveTangent',
      documentation: '',
      invocation: 'instance',
      declaration: 'leaveTangent number Serialized as "Leave Tangent".',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 75,
      kind: 'field',
      owner: 'FloatCurveKey',
      name: 'tangentWeightMode',
      documentation: '',
      invocation: 'instance',
      declaration:
        'tangentWeightMode FloatCurveTangentWeightMode Serialized as "Tangent Weight Mode".',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 76,
      kind: 'field',
      owner: 'FloatCurveKey',
      name: 'arriveTangentWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'arriveTangentWeight number Serialized as "Arrive Tangent Weight".',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 77,
      kind: 'field',
      owner: 'FloatCurveKey',
      name: 'leaveTangentWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'leaveTangentWeight number Serialized as "Leave Tangent Weight".',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 78,
      kind: 'value',
      owner: '',
      name: 'FloatCurveKey',
      documentation: '',
      invocation: 'global',
      declaration: 'FloatCurveKey = {}',
      annotations: [
        '@overload fun(time: number, value: number, interpMode?: FloatCurveInterpolation): FloatCurveKey',
        '@overload fun(): FloatCurveKey',
      ],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 83,
      kind: 'function',
      owner: 'FloatCurveKey',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'FloatCurveKey.new() end',
      annotations: [
        '@overload fun(self: FloatCurveKey, time: number, value: number, interpMode?: FloatCurveInterpolation): FloatCurveKey',
        '@overload fun(time: number, value: number, interpMode?: FloatCurveInterpolation): FloatCurveKey',
        '@return FloatCurveKey',
      ],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 86,
      kind: 'class',
      owner: '',
      name: 'FloatCurve',
      documentation: '',
      invocation: 'global',
      declaration: 'FloatCurve',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 89,
      kind: 'field',
      owner: 'FloatCurve',
      name: 'numKeys',
      documentation: '',
      invocation: 'instance',
      declaration: 'numKeys integer',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 90,
      kind: 'field',
      owner: 'FloatCurve',
      name: 'preInfinityExtrap',
      documentation: '',
      invocation: 'instance',
      declaration: 'preInfinityExtrap FloatCurveExtrapolation',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 91,
      kind: 'field',
      owner: 'FloatCurve',
      name: 'postInfinityExtrap',
      documentation: '',
      invocation: 'instance',
      declaration: 'postInfinityExtrap FloatCurveExtrapolation',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 92,
      kind: 'field',
      owner: 'FloatCurve',
      name: 'tension',
      documentation: '',
      invocation: 'instance',
      declaration: 'tension number',
      annotations: [],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 93,
      kind: 'value',
      owner: '',
      name: 'FloatCurve',
      documentation: '',
      invocation: 'global',
      declaration: 'FloatCurve = {}',
      annotations: ['@overload fun(other: FloatCurve): FloatCurve', '@overload fun(): FloatCurve'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 98,
      kind: 'function',
      owner: 'FloatCurve',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'FloatCurve.new() end',
      annotations: [
        '@overload fun(self: FloatCurve, other: FloatCurve): FloatCurve',
        '@overload fun(other: FloatCurve): FloatCurve',
        '@return FloatCurve',
      ],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 104,
      kind: 'function',
      owner: 'FloatCurve',
      name: 'Eval',
      documentation: 'Empty curves and non-finite time return defaultValue.',
      invocation: 'instance',
      declaration: 'FloatCurve:Eval(time, defaultValue) end',
      annotations: ['@param time number', '@param defaultValue? number', '@return number'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 109,
      kind: 'function',
      owner: 'FloatCurve',
      name: 'AddKey',
      documentation:
        'Add or replace by time; returns the sorted zero-based index. Out-of-range enums and negative weights are clamped; a non-finite time is rejected and returns M_MAX_UNSIGNED. Serialized as "Keys".',
      invocation: 'instance',
      declaration: 'FloatCurve:AddKey(key) end',
      annotations: ['@param key FloatCurveKey', '@return integer'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 114,
      kind: 'function',
      owner: 'FloatCurve',
      name: 'SetKey',
      documentation: '',
      invocation: 'instance',
      declaration: 'FloatCurve:SetKey(index, key) end',
      annotations: ['@param index integer', '@param key FloatCurveKey', '@return boolean'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 118,
      kind: 'function',
      owner: 'FloatCurve',
      name: 'GetKey',
      documentation: '',
      invocation: 'instance',
      declaration: 'FloatCurve:GetKey(index) end',
      annotations: ['@param index integer', '@return FloatCurveKey'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 122,
      kind: 'function',
      owner: 'FloatCurve',
      name: 'RemoveKey',
      documentation: '',
      invocation: 'instance',
      declaration: 'FloatCurve:RemoveKey(index) end',
      annotations: ['@param index integer', '@return boolean'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 125,
      kind: 'function',
      owner: 'FloatCurve',
      name: 'ClearKeys',
      documentation: '',
      invocation: 'instance',
      declaration: 'FloatCurve:ClearKeys() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 128,
      kind: 'function',
      owner: 'FloatCurve',
      name: 'GetNumKeys',
      documentation: '',
      invocation: 'instance',
      declaration: 'FloatCurve:GetNumKeys() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 133,
      kind: 'function',
      owner: 'FloatCurve',
      name: 'SetPreInfinityExtrap',
      documentation: 'Serialized as "Pre Infinity Extrap".',
      invocation: 'instance',
      declaration: 'FloatCurve:SetPreInfinityExtrap(mode) end',
      annotations: ['@param mode FloatCurveExtrapolation', '@return nil'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 136,
      kind: 'function',
      owner: 'FloatCurve',
      name: 'GetPreInfinityExtrap',
      documentation: '',
      invocation: 'instance',
      declaration: 'FloatCurve:GetPreInfinityExtrap() end',
      annotations: ['@return FloatCurveExtrapolation'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 141,
      kind: 'function',
      owner: 'FloatCurve',
      name: 'SetPostInfinityExtrap',
      documentation: 'Serialized as "Post Infinity Extrap".',
      invocation: 'instance',
      declaration: 'FloatCurve:SetPostInfinityExtrap(mode) end',
      annotations: ['@param mode FloatCurveExtrapolation', '@return nil'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 144,
      kind: 'function',
      owner: 'FloatCurve',
      name: 'GetPostInfinityExtrap',
      documentation: '',
      invocation: 'instance',
      declaration: 'FloatCurve:GetPostInfinityExtrap() end',
      annotations: ['@return FloatCurveExtrapolation'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 149,
      kind: 'function',
      owner: 'FloatCurve',
      name: 'SetTension',
      documentation: 'Serialized as "Tension".',
      invocation: 'instance',
      declaration: 'FloatCurve:SetTension(tension) end',
      annotations: ['@param tension number', '@return nil'],
    },
    {
      source: '.emmylua/FloatCurve.d.lua',
      line: 152,
      kind: 'function',
      owner: 'FloatCurve',
      name: 'GetTension',
      documentation: '',
      invocation: 'instance',
      declaration: 'FloatCurve:GetTension() end',
      annotations: ['@return number'],
    },
  ]
}
