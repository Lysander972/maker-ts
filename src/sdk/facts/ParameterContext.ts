import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Animation/ParameterContext
// --- AnimParamType enum values
// ---@alias AnimParamType integer
// ---@type AnimParamType
// ---@type AnimParamType
// ---@type AnimParamType
// ---@type AnimParamType
// ---@class ParameterContext : Object
// ---@param name string
// ---@param type AnimParamType
// ---@param defaultValue? VariantInput
// ---@param minValue? number
// ---@param maxValue? number
// ---@return nil
// ---@param name string
// ---@return boolean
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
// ---@param name string
// ---@return boolean
// ---@param name string
// ---@param value VariantInput
// ---@return nil
// ---@param name string
// ---@return Variant
// ---@return nil
// ---@return nil
// ---@return nil
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'AnimParamType',
      documentation: 'AnimParamType enum values',
      invocation: 'global',
      declaration: 'AnimParamType integer',
      annotations: [],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'ANIM_PARAM_FLOAT',
      documentation: '',
      invocation: 'global',
      declaration: 'ANIM_PARAM_FLOAT = ANIM_PARAM_FLOAT',
      annotations: ['@type AnimParamType'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'ANIM_PARAM_INT',
      documentation: '',
      invocation: 'global',
      declaration: 'ANIM_PARAM_INT = ANIM_PARAM_INT',
      annotations: ['@type AnimParamType'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'ANIM_PARAM_BOOL',
      documentation: '',
      invocation: 'global',
      declaration: 'ANIM_PARAM_BOOL = ANIM_PARAM_BOOL',
      annotations: ['@type AnimParamType'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'ANIM_PARAM_TRIGGER',
      documentation: '',
      invocation: 'global',
      declaration: 'ANIM_PARAM_TRIGGER = ANIM_PARAM_TRIGGER',
      annotations: ['@type AnimParamType'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 17,
      kind: 'class',
      owner: '',
      name: 'ParameterContext',
      documentation: '',
      invocation: 'global',
      declaration: 'ParameterContext : Object',
      annotations: [],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 18,
      kind: 'value',
      owner: '',
      name: 'ParameterContext',
      documentation: '',
      invocation: 'global',
      declaration: 'ParameterContext = {}',
      annotations: [],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 26,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'DefineParameter',
      documentation: '',
      invocation: 'instance',
      declaration:
        'ParameterContext:DefineParameter(name, type, defaultValue, minValue, maxValue) end',
      annotations: [
        '@param name string',
        '@param type AnimParamType',
        '@param defaultValue? VariantInput',
        '@param minValue? number',
        '@param maxValue? number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 30,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'HasParameter',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParameterContext:HasParameter(name) end',
      annotations: ['@param name string', '@return boolean'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 35,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'SetFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParameterContext:SetFloat(name, value) end',
      annotations: ['@param name string', '@param value number', '@return nil'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 40,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'SetInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParameterContext:SetInt(name, value) end',
      annotations: ['@param name string', '@param value integer', '@return nil'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 45,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'SetBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParameterContext:SetBool(name, value) end',
      annotations: ['@param name string', '@param value boolean', '@return nil'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 49,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'SetTrigger',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParameterContext:SetTrigger(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 53,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'GetFloat',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParameterContext:GetFloat(name) end',
      annotations: ['@param name string', '@return number'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 57,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'GetInt',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParameterContext:GetInt(name) end',
      annotations: ['@param name string', '@return integer'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 61,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'GetBool',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParameterContext:GetBool(name) end',
      annotations: ['@param name string', '@return boolean'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 65,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'IsTriggerActivated',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParameterContext:IsTriggerActivated(name) end',
      annotations: ['@param name string', '@return boolean'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 70,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'SetValue',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParameterContext:SetValue(name, value) end',
      annotations: ['@param name string', '@param value VariantInput', '@return nil'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 74,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'GetValue',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParameterContext:GetValue(name) end',
      annotations: ['@param name string', '@return Variant'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 77,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'Clear',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParameterContext:Clear() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 80,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'ResetToDefaults',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParameterContext:ResetToDefaults() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 83,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'ResetTriggers',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParameterContext:ResetTriggers() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ParameterContext.d.lua',
      line: 86,
      kind: 'function',
      owner: 'ParameterContext',
      name: 'DebugPrint',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParameterContext:DebugPrint() end',
      annotations: ['@return nil'],
    },
  ]
}
