import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Engine/Common
// -- Global functions
// ---@return integer
// ---@param calcScale? boolean
// ---@return Rect
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Common.d.lua',
      line: 7,
      kind: 'function',
      owner: '',
      name: 'GetBinaryVersion',
      documentation: '',
      invocation: 'global',
      declaration: 'GetBinaryVersion() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Common.d.lua',
      line: 11,
      kind: 'function',
      owner: '',
      name: 'GetSafeAreaInsets',
      documentation: '',
      invocation: 'global',
      declaration: 'GetSafeAreaInsets(calcScale) end',
      annotations: ['@param calcScale? boolean', '@return Rect'],
    },
  ]
}
