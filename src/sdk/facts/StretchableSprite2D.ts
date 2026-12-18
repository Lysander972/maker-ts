import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/StretchableSprite2D
// ---@class StretchableSprite2D : StaticSprite2D
// ---@field border IntRect
// ---@param border IntRect
// ---@return nil
// ---@return IntRect
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/StretchableSprite2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'StretchableSprite2D',
      documentation: '',
      invocation: 'global',
      declaration: 'StretchableSprite2D : StaticSprite2D',
      annotations: [],
    },
    {
      source: '.emmylua/StretchableSprite2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'StretchableSprite2D',
      name: 'border',
      documentation: '',
      invocation: 'instance',
      declaration: 'border IntRect',
      annotations: [],
    },
    {
      source: '.emmylua/StretchableSprite2D.d.lua',
      line: 7,
      kind: 'value',
      owner: '',
      name: 'StretchableSprite2D',
      documentation: '',
      invocation: 'global',
      declaration: 'StretchableSprite2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/StretchableSprite2D.d.lua',
      line: 11,
      kind: 'function',
      owner: 'StretchableSprite2D',
      name: 'SetBorder',
      documentation: '',
      invocation: 'instance',
      declaration: 'StretchableSprite2D:SetBorder(border) end',
      annotations: ['@param border IntRect', '@return nil'],
    },
    {
      source: '.emmylua/StretchableSprite2D.d.lua',
      line: 14,
      kind: 'function',
      owner: 'StretchableSprite2D',
      name: 'GetBorder',
      documentation: '',
      invocation: 'instance',
      declaration: 'StretchableSprite2D:GetBorder() end',
      annotations: ['@return IntRect'],
    },
  ]
}
