import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/TmxFile2D
// ---@class TmxFile2D : Resource
// ---@field edgeOffset number
// ---@param offset number
// ---@return nil
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/TmxFile2D.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'TmxFile2D',
      documentation: '',
      invocation: 'global',
      declaration: 'TmxFile2D : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/TmxFile2D.d.lua',
      line: 6,
      kind: 'field',
      owner: 'TmxFile2D',
      name: 'edgeOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'edgeOffset number',
      annotations: [],
    },
    {
      source: '.emmylua/TmxFile2D.d.lua',
      line: 7,
      kind: 'value',
      owner: '',
      name: 'TmxFile2D',
      documentation: '',
      invocation: 'global',
      declaration: 'TmxFile2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/TmxFile2D.d.lua',
      line: 11,
      kind: 'function',
      owner: 'TmxFile2D',
      name: 'SetSpriteTextureEdgeOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'TmxFile2D:SetSpriteTextureEdgeOffset(offset) end',
      annotations: ['@param offset number', '@return nil'],
    },
    {
      source: '.emmylua/TmxFile2D.d.lua',
      line: 14,
      kind: 'function',
      owner: 'TmxFile2D',
      name: 'GetSpriteTextureEdgeOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'TmxFile2D:GetSpriteTextureEdgeOffset() end',
      annotations: ['@return number'],
    },
  ]
}
