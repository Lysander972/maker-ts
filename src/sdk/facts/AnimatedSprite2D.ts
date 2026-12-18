import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/AnimatedSprite2D
// --- LoopMode2D enum values
// ---@alias LoopMode2D integer
// ---@type LoopMode2D
// ---@type LoopMode2D
// ---@type LoopMode2D
// ---@class AnimatedSprite2D : StaticSprite2D
// ---@field speed number
// ---@field entity string
// ---@field animation string
// ---@field animationSet AnimationSet2D
// ---@field loopMode LoopMode2D
// ---@param animationSet AnimationSet2D
// ---@return nil
// ---@param entity string
// ---@return nil
// ---@param name string
// ---@param loopMode? LoopMode2D
// ---@return nil
// ---@param loopMode LoopMode2D
// ---@return nil
// ---@param speed number
// ---@return nil
// ---@return AnimationSet2D
// ---@return string
// ---@return string
// ---@return LoopMode2D
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'LoopMode2D',
      documentation: 'LoopMode2D enum values',
      invocation: 'global',
      declaration: 'LoopMode2D integer',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'LM_DEFAULT',
      documentation: '',
      invocation: 'global',
      declaration: 'LM_DEFAULT = 0',
      annotations: ['@type LoopMode2D'],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'LM_FORCE_LOOPED',
      documentation: '',
      invocation: 'global',
      declaration: 'LM_FORCE_LOOPED = LM_FORCE_LOOPED',
      annotations: ['@type LoopMode2D'],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'LM_FORCE_CLAMPED',
      documentation: '',
      invocation: 'global',
      declaration: 'LM_FORCE_CLAMPED = LM_FORCE_CLAMPED',
      annotations: ['@type LoopMode2D'],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 15,
      kind: 'class',
      owner: '',
      name: 'AnimatedSprite2D',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimatedSprite2D : StaticSprite2D',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 16,
      kind: 'field',
      owner: 'AnimatedSprite2D',
      name: 'speed',
      documentation: '',
      invocation: 'instance',
      declaration: 'speed number',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 17,
      kind: 'field',
      owner: 'AnimatedSprite2D',
      name: 'entity',
      documentation: '',
      invocation: 'instance',
      declaration: 'entity string',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 18,
      kind: 'field',
      owner: 'AnimatedSprite2D',
      name: 'animation',
      documentation: '',
      invocation: 'instance',
      declaration: 'animation string',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 19,
      kind: 'field',
      owner: 'AnimatedSprite2D',
      name: 'animationSet',
      documentation: '',
      invocation: 'instance',
      declaration: 'animationSet AnimationSet2D',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 20,
      kind: 'field',
      owner: 'AnimatedSprite2D',
      name: 'loopMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'loopMode LoopMode2D',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'AnimatedSprite2D',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimatedSprite2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 25,
      kind: 'function',
      owner: 'AnimatedSprite2D',
      name: 'SetAnimationSet',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedSprite2D:SetAnimationSet(animationSet) end',
      annotations: ['@param animationSet AnimationSet2D', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 29,
      kind: 'function',
      owner: 'AnimatedSprite2D',
      name: 'SetEntity',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedSprite2D:SetEntity(entity) end',
      annotations: ['@param entity string', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 34,
      kind: 'function',
      owner: 'AnimatedSprite2D',
      name: 'SetAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedSprite2D:SetAnimation(name, loopMode) end',
      annotations: ['@param name string', '@param loopMode? LoopMode2D', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 38,
      kind: 'function',
      owner: 'AnimatedSprite2D',
      name: 'SetLoopMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedSprite2D:SetLoopMode(loopMode) end',
      annotations: ['@param loopMode LoopMode2D', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 42,
      kind: 'function',
      owner: 'AnimatedSprite2D',
      name: 'SetSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedSprite2D:SetSpeed(speed) end',
      annotations: ['@param speed number', '@return nil'],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 45,
      kind: 'function',
      owner: 'AnimatedSprite2D',
      name: 'GetAnimationSet',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedSprite2D:GetAnimationSet() end',
      annotations: ['@return AnimationSet2D'],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 48,
      kind: 'function',
      owner: 'AnimatedSprite2D',
      name: 'GetEntity',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedSprite2D:GetEntity() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 51,
      kind: 'function',
      owner: 'AnimatedSprite2D',
      name: 'GetAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedSprite2D:GetAnimation() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 54,
      kind: 'function',
      owner: 'AnimatedSprite2D',
      name: 'GetLoopMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedSprite2D:GetLoopMode() end',
      annotations: ['@return LoopMode2D'],
    },
    {
      source: '.emmylua/AnimatedSprite2D.d.lua',
      line: 57,
      kind: 'function',
      owner: 'AnimatedSprite2D',
      name: 'GetSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimatedSprite2D:GetSpeed() end',
      annotations: ['@return number'],
    },
  ]
}
