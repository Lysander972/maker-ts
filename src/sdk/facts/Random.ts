import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/Random
// -- Global functions
// ---@param seed integer
// ---@return nil
// ---@return integer
// ---@return integer
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Random.d.lua',
      line: 8,
      kind: 'function',
      owner: '',
      name: 'SetRandomSeed',
      documentation: '',
      invocation: 'global',
      declaration: 'SetRandomSeed(seed) end',
      annotations: ['@param seed integer', '@return nil'],
    },
    {
      source: '.emmylua/Random.d.lua',
      line: 11,
      kind: 'function',
      owner: '',
      name: 'GetRandomSeed',
      documentation: '',
      invocation: 'global',
      declaration: 'GetRandomSeed() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Random.d.lua',
      line: 14,
      kind: 'function',
      owner: '',
      name: 'Rand',
      documentation: '',
      invocation: 'global',
      declaration: 'Rand() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Random.d.lua',
      line: 17,
      kind: 'function',
      owner: '',
      name: 'RandStandardNormal',
      documentation: '',
      invocation: 'global',
      declaration: 'RandStandardNormal() end',
      annotations: ['@return number'],
    },
  ]
}
