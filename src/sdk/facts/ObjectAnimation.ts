import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Scene/ObjectAnimation
// --- WrapMode enum values
// ---@alias WrapMode integer
// ---@type WrapMode
// ---@type WrapMode
// ---@type WrapMode
// ---@class ObjectAnimation : Resource
// ---@overload fun(): ObjectAnimation
// ---@return ObjectAnimation
// ---@param name string
// ---@param attributeAnimation ValueAnimation
// ---@param wrapMode? WrapMode
// ---@param speed? number
// ---@return nil
// ---@param name string
// ---@return nil
// ---@param attributeAnimation ValueAnimation
// ---@return nil
// ---@param name string
// ---@return ValueAnimation
// ---@param name string
// ---@return WrapMode
// ---@param name string
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ObjectAnimation.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'WrapMode',
      documentation: 'WrapMode enum values',
      invocation: 'global',
      declaration: 'WrapMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/ObjectAnimation.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'WM_LOOP',
      documentation: '',
      invocation: 'global',
      declaration: 'WM_LOOP = 0',
      annotations: ['@type WrapMode'],
    },
    {
      source: '.emmylua/ObjectAnimation.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'WM_ONCE',
      documentation: '',
      invocation: 'global',
      declaration: 'WM_ONCE = WM_ONCE',
      annotations: ['@type WrapMode'],
    },
    {
      source: '.emmylua/ObjectAnimation.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'WM_CLAMP',
      documentation: '',
      invocation: 'global',
      declaration: 'WM_CLAMP = WM_CLAMP',
      annotations: ['@type WrapMode'],
    },
    {
      source: '.emmylua/ObjectAnimation.d.lua',
      line: 15,
      kind: 'class',
      owner: '',
      name: 'ObjectAnimation',
      documentation: '',
      invocation: 'global',
      declaration: 'ObjectAnimation : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/ObjectAnimation.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'ObjectAnimation',
      documentation: '',
      invocation: 'global',
      declaration: 'ObjectAnimation = {}',
      annotations: ['@overload fun(): ObjectAnimation'],
    },
    {
      source: '.emmylua/ObjectAnimation.d.lua',
      line: 20,
      kind: 'function',
      owner: 'ObjectAnimation',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'ObjectAnimation.new() end',
      annotations: ['@return ObjectAnimation'],
    },
    {
      source: '.emmylua/ObjectAnimation.d.lua',
      line: 27,
      kind: 'function',
      owner: 'ObjectAnimation',
      name: 'AddAttributeAnimation',
      documentation: '',
      invocation: 'instance',
      declaration:
        'ObjectAnimation:AddAttributeAnimation(name, attributeAnimation, wrapMode, speed) end',
      annotations: [
        '@param name string',
        '@param attributeAnimation ValueAnimation',
        '@param wrapMode? WrapMode',
        '@param speed? number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/ObjectAnimation.d.lua',
      line: 31,
      kind: 'function',
      owner: 'ObjectAnimation',
      name: 'RemoveAttributeAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'ObjectAnimation:RemoveAttributeAnimation(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/ObjectAnimation.d.lua',
      line: 35,
      kind: 'function',
      owner: 'ObjectAnimation',
      name: 'RemoveAttributeAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'ObjectAnimation:RemoveAttributeAnimation(attributeAnimation) end',
      annotations: ['@param attributeAnimation ValueAnimation', '@return nil'],
    },
    {
      source: '.emmylua/ObjectAnimation.d.lua',
      line: 39,
      kind: 'function',
      owner: 'ObjectAnimation',
      name: 'GetAttributeAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'ObjectAnimation:GetAttributeAnimation(name) end',
      annotations: ['@param name string', '@return ValueAnimation'],
    },
    {
      source: '.emmylua/ObjectAnimation.d.lua',
      line: 43,
      kind: 'function',
      owner: 'ObjectAnimation',
      name: 'GetAttributeAnimationWrapMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'ObjectAnimation:GetAttributeAnimationWrapMode(name) end',
      annotations: ['@param name string', '@return WrapMode'],
    },
    {
      source: '.emmylua/ObjectAnimation.d.lua',
      line: 47,
      kind: 'function',
      owner: 'ObjectAnimation',
      name: 'GetAttributeAnimationSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'ObjectAnimation:GetAttributeAnimationSpeed(name) end',
      annotations: ['@param name string', '@return number'],
    },
  ]
}
