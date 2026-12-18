import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Scene/Animatable
// ---@class Animatable : Serializable
// ---@field animationEnabled boolean
// ---@field objectAnimation ObjectAnimation
// ---@param enable boolean
// ---@return nil
// ---@param time number
// ---@return nil
// ---@param objectAnimation ObjectAnimation
// ---@return nil
// ---@param name string
// ---@param attributeAnimation ValueAnimation
// ---@param wrapMode? WrapMode
// ---@param speed? number
// ---@return nil
// ---@param name string
// ---@param wrapMode WrapMode
// ---@return nil
// ---@param name string
// ---@param speed number
// ---@return nil
// ---@param name string
// ---@param time number
// ---@return nil
// ---@return nil
// ---@param name string
// ---@return nil
// ---@return boolean
// ---@return ObjectAnimation
// ---@param name string
// ---@return ValueAnimation
// ---@param name string
// ---@return WrapMode
// ---@param name string
// ---@return number
// ---@param name string
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Animatable.d.lua',
      line: 6,
      kind: 'class',
      owner: '',
      name: 'Animatable',
      documentation: '',
      invocation: 'global',
      declaration: 'Animatable : Serializable',
      annotations: [],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Animatable',
      name: 'animationEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'animationEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Animatable',
      name: 'objectAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'objectAnimation ObjectAnimation',
      annotations: [],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'Animatable',
      documentation: '',
      invocation: 'global',
      declaration: 'Animatable = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 13,
      kind: 'function',
      owner: 'Animatable',
      name: 'SetAnimationEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animatable:SetAnimationEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 17,
      kind: 'function',
      owner: 'Animatable',
      name: 'SetAnimationTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animatable:SetAnimationTime(time) end',
      annotations: ['@param time number', '@return nil'],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 21,
      kind: 'function',
      owner: 'Animatable',
      name: 'SetObjectAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animatable:SetObjectAnimation(objectAnimation) end',
      annotations: ['@param objectAnimation ObjectAnimation', '@return nil'],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Animatable',
      name: 'SetAttributeAnimation',
      documentation: '',
      invocation: 'instance',
      declaration:
        'Animatable:SetAttributeAnimation(name, attributeAnimation, wrapMode, speed) end',
      annotations: [
        '@param name string',
        '@param attributeAnimation ValueAnimation',
        '@param wrapMode? WrapMode',
        '@param speed? number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 33,
      kind: 'function',
      owner: 'Animatable',
      name: 'SetAttributeAnimationWrapMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animatable:SetAttributeAnimationWrapMode(name, wrapMode) end',
      annotations: ['@param name string', '@param wrapMode WrapMode', '@return nil'],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 38,
      kind: 'function',
      owner: 'Animatable',
      name: 'SetAttributeAnimationSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animatable:SetAttributeAnimationSpeed(name, speed) end',
      annotations: ['@param name string', '@param speed number', '@return nil'],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 43,
      kind: 'function',
      owner: 'Animatable',
      name: 'SetAttributeAnimationTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animatable:SetAttributeAnimationTime(name, time) end',
      annotations: ['@param name string', '@param time number', '@return nil'],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 46,
      kind: 'function',
      owner: 'Animatable',
      name: 'RemoveObjectAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animatable:RemoveObjectAnimation() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 50,
      kind: 'function',
      owner: 'Animatable',
      name: 'RemoveAttributeAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animatable:RemoveAttributeAnimation(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 53,
      kind: 'function',
      owner: 'Animatable',
      name: 'GetAnimationEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animatable:GetAnimationEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 56,
      kind: 'function',
      owner: 'Animatable',
      name: 'GetObjectAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animatable:GetObjectAnimation() end',
      annotations: ['@return ObjectAnimation'],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 60,
      kind: 'function',
      owner: 'Animatable',
      name: 'GetAttributeAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animatable:GetAttributeAnimation(name) end',
      annotations: ['@param name string', '@return ValueAnimation'],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 64,
      kind: 'function',
      owner: 'Animatable',
      name: 'GetAttributeAnimationWrapMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animatable:GetAttributeAnimationWrapMode(name) end',
      annotations: ['@param name string', '@return WrapMode'],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 68,
      kind: 'function',
      owner: 'Animatable',
      name: 'GetAttributeAnimationSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animatable:GetAttributeAnimationSpeed(name) end',
      annotations: ['@param name string', '@return number'],
    },
    {
      source: '.emmylua/Animatable.d.lua',
      line: 72,
      kind: 'function',
      owner: 'Animatable',
      name: 'GetAttributeAnimationTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'Animatable:GetAttributeAnimationTime(name) end',
      annotations: ['@param name string', '@return number'],
    },
  ]
}
