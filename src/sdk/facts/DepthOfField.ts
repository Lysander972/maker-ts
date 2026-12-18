import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/DepthOfField
// --- DOFQuality enum values
// ---@alias DOFQuality integer
// ---@type DOFQuality
// ---@type DOFQuality
// ---@type DOFQuality
// ---@class DepthOfField : Component
// ---@field enabled boolean
// ---@field focalDistance number
// ---@field focalRange number
// ---@field maxBlur number
// ---@field quality integer
// ---@field nearBlurScale number
// ---@field farBlurScale number
// ---@field bokehBrightness number
// ---@param enabled boolean
// ---@return nil
// ---@return boolean
// ---@param distance number
// ---@return nil
// ---@return number
// ---@param range number
// ---@return nil
// ---@return number
// ---@param worldPos Vector3
// ---@return nil
// ---@param node Node
// ---@return nil
// ---@param blur number
// ---@return nil
// ---@return number
// ---@param quality integer
// ---@return nil
// ---@return integer
// ---@param scale number
// ---@return nil
// ---@return number
// ---@param scale number
// ---@return nil
// ---@return number
// ---@param brightness number
// ---@return nil
// ---@return number
// ---@param targetDistance number
// ---@param duration number
// ---@return nil
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'DOFQuality',
      documentation: 'DOFQuality enum values',
      invocation: 'global',
      declaration: 'DOFQuality integer',
      annotations: [],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'DOF_QUALITY_LOW',
      documentation: '',
      invocation: 'global',
      declaration: 'DOF_QUALITY_LOW = 0',
      annotations: ['@type DOFQuality'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'DOF_QUALITY_MEDIUM',
      documentation: '',
      invocation: 'global',
      declaration: 'DOF_QUALITY_MEDIUM = 1',
      annotations: ['@type DOFQuality'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'DOF_QUALITY_HIGH',
      documentation: '',
      invocation: 'global',
      declaration: 'DOF_QUALITY_HIGH = 2',
      annotations: ['@type DOFQuality'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 15,
      kind: 'class',
      owner: '',
      name: 'DepthOfField',
      documentation: '',
      invocation: 'global',
      declaration: 'DepthOfField : Component',
      annotations: [],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 16,
      kind: 'field',
      owner: 'DepthOfField',
      name: 'enabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'enabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 17,
      kind: 'field',
      owner: 'DepthOfField',
      name: 'focalDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'focalDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 18,
      kind: 'field',
      owner: 'DepthOfField',
      name: 'focalRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'focalRange number',
      annotations: [],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 19,
      kind: 'field',
      owner: 'DepthOfField',
      name: 'maxBlur',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxBlur number',
      annotations: [],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 20,
      kind: 'field',
      owner: 'DepthOfField',
      name: 'quality',
      documentation: '',
      invocation: 'instance',
      declaration: 'quality integer',
      annotations: [],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 21,
      kind: 'field',
      owner: 'DepthOfField',
      name: 'nearBlurScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'nearBlurScale number',
      annotations: [],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 22,
      kind: 'field',
      owner: 'DepthOfField',
      name: 'farBlurScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'farBlurScale number',
      annotations: [],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 23,
      kind: 'field',
      owner: 'DepthOfField',
      name: 'bokehBrightness',
      documentation: '',
      invocation: 'instance',
      declaration: 'bokehBrightness number',
      annotations: [],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 24,
      kind: 'value',
      owner: '',
      name: 'DepthOfField',
      documentation: '',
      invocation: 'global',
      declaration: 'DepthOfField = {}',
      annotations: [],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 28,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'SetEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:SetEnabled(enabled) end',
      annotations: ['@param enabled boolean', '@return nil'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 31,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'IsEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:IsEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 35,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'SetFocalDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:SetFocalDistance(distance) end',
      annotations: ['@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 38,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'GetFocalDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:GetFocalDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 42,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'SetFocalRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:SetFocalRange(range) end',
      annotations: ['@param range number', '@return nil'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 45,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'GetFocalRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:GetFocalRange() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 49,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'FocusOnPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:FocusOnPosition(worldPos) end',
      annotations: ['@param worldPos Vector3', '@return nil'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 53,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'FocusOnNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:FocusOnNode(node) end',
      annotations: ['@param node Node', '@return nil'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 57,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'SetMaxBlur',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:SetMaxBlur(blur) end',
      annotations: ['@param blur number', '@return nil'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 60,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'GetMaxBlur',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:GetMaxBlur() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 64,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'SetQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:SetQuality(quality) end',
      annotations: ['@param quality integer', '@return nil'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 67,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'GetQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:GetQuality() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 71,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'SetNearBlurScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:SetNearBlurScale(scale) end',
      annotations: ['@param scale number', '@return nil'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 74,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'GetNearBlurScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:GetNearBlurScale() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 78,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'SetFarBlurScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:SetFarBlurScale(scale) end',
      annotations: ['@param scale number', '@return nil'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 81,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'GetFarBlurScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:GetFarBlurScale() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 85,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'SetBokehBrightness',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:SetBokehBrightness(brightness) end',
      annotations: ['@param brightness number', '@return nil'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 88,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'GetBokehBrightness',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:GetBokehBrightness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 93,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'TransitionFocalDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:TransitionFocalDistance(targetDistance, duration) end',
      annotations: ['@param targetDistance number', '@param duration number', '@return nil'],
    },
    {
      source: '.emmylua/DepthOfField.d.lua',
      line: 96,
      kind: 'function',
      owner: 'DepthOfField',
      name: 'ResetToDefaults',
      documentation: '',
      invocation: 'instance',
      declaration: 'DepthOfField:ResetToDefaults() end',
      annotations: ['@return nil'],
    },
  ]
}
