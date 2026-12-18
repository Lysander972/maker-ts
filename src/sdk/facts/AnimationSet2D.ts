import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/AnimationSet2D
// ---@class AnimationSet2D : Resource
// ---@field numAnimations integer
// ---@return integer
// ---@param index integer
// ---@return string
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/AnimationSet2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'AnimationSet2D',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationSet2D : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationSet2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'AnimationSet2D',
      name: 'numAnimations',
      documentation: '',
      invocation: 'instance',
      declaration: 'numAnimations integer',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationSet2D.d.lua',
      line: 7,
      kind: 'value',
      owner: '',
      name: 'AnimationSet2D',
      documentation: '',
      invocation: 'global',
      declaration: 'AnimationSet2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/AnimationSet2D.d.lua',
      line: 10,
      kind: 'function',
      owner: 'AnimationSet2D',
      name: 'GetNumAnimations',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationSet2D:GetNumAnimations() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/AnimationSet2D.d.lua',
      line: 14,
      kind: 'function',
      owner: 'AnimationSet2D',
      name: 'GetAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'AnimationSet2D:GetAnimation(index) end',
      annotations: ['@param index integer', '@return string'],
    },
  ]
}
