import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Math/RandomGenerator
// ---@class RandomGenerator
// ---@overload fun(seed?: integer): RandomGenerator
// ---@overload fun(): RandomGenerator
// ---@overload fun(self: RandomGenerator, seed?: integer): RandomGenerator
// ---@overload fun(seed?: integer): RandomGenerator
// ---@return RandomGenerator
// --- Restart the sequence from an integer seed.
// ---@param seed integer
// ---@return nil
// --- Return the internal state as an integer. SetState() with it continues the sequence exactly (save, replay,
// --- network sync).
// ---@return integer
// --- Restore a state returned by GetState().
// ---@param state integer
// ---@return nil
// --- Return the next 32-bit value as an integer (0 to 4294967295).
// ---@return integer
// --- Return a number in [0, 1).
// ---@return number
// --- Return a number from min (inclusive) towards max (exclusive).
// ---@param min number
// ---@param max number
// ---@return number
// --- Return an integer in [min, max], both inclusive and within the 32-bit signed range, without bias.
// ---@param min integer
// ---@param max integer
// ---@return integer
// --- Return a normally distributed number with the given mean and standard deviation.
// ---@param mean? number
// ---@param stddev? number
// ---@return number
// --- Return the 32-bit FNV-1a hash of a string's bytes as an integer, for turning names into seeds.
// ---@param text string
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/RandomGenerator.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'RandomGenerator',
      documentation: '',
      invocation: 'global',
      declaration: 'RandomGenerator',
      annotations: [],
    },
    {
      source: '.emmylua/RandomGenerator.d.lua',
      line: 8,
      kind: 'value',
      owner: '',
      name: 'RandomGenerator',
      documentation: '',
      invocation: 'global',
      declaration: 'RandomGenerator = {}',
      annotations: [
        '@overload fun(seed?: integer): RandomGenerator',
        '@overload fun(): RandomGenerator',
      ],
    },
    {
      source: '.emmylua/RandomGenerator.d.lua',
      line: 13,
      kind: 'function',
      owner: 'RandomGenerator',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'RandomGenerator.new() end',
      annotations: [
        '@overload fun(self: RandomGenerator, seed?: integer): RandomGenerator',
        '@overload fun(seed?: integer): RandomGenerator',
        '@return RandomGenerator',
      ],
    },
    {
      source: '.emmylua/RandomGenerator.d.lua',
      line: 18,
      kind: 'function',
      owner: 'RandomGenerator',
      name: 'SetSeed',
      documentation: 'Restart the sequence from an integer seed.',
      invocation: 'instance',
      declaration: 'RandomGenerator:SetSeed(seed) end',
      annotations: ['@param seed integer', '@return nil'],
    },
    {
      source: '.emmylua/RandomGenerator.d.lua',
      line: 23,
      kind: 'function',
      owner: 'RandomGenerator',
      name: 'GetState',
      documentation:
        'Return the internal state as an integer. SetState() with it continues the sequence exactly (save, replay,\nnetwork sync).',
      invocation: 'instance',
      declaration: 'RandomGenerator:GetState() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/RandomGenerator.d.lua',
      line: 28,
      kind: 'function',
      owner: 'RandomGenerator',
      name: 'SetState',
      documentation: 'Restore a state returned by GetState().',
      invocation: 'instance',
      declaration: 'RandomGenerator:SetState(state) end',
      annotations: ['@param state integer', '@return nil'],
    },
    {
      source: '.emmylua/RandomGenerator.d.lua',
      line: 32,
      kind: 'function',
      owner: 'RandomGenerator',
      name: 'NextUInt',
      documentation: 'Return the next 32-bit value as an integer (0 to 4294967295).',
      invocation: 'instance',
      declaration: 'RandomGenerator:NextUInt() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/RandomGenerator.d.lua',
      line: 36,
      kind: 'function',
      owner: 'RandomGenerator',
      name: 'Next',
      documentation: 'Return a number in [0, 1).',
      invocation: 'instance',
      declaration: 'RandomGenerator:Next() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/RandomGenerator.d.lua',
      line: 42,
      kind: 'function',
      owner: 'RandomGenerator',
      name: 'Range',
      documentation: 'Return a number from min (inclusive) towards max (exclusive).',
      invocation: 'instance',
      declaration: 'RandomGenerator:Range(min, max) end',
      annotations: ['@param min number', '@param max number', '@return number'],
    },
    {
      source: '.emmylua/RandomGenerator.d.lua',
      line: 48,
      kind: 'function',
      owner: 'RandomGenerator',
      name: 'RangeInt',
      documentation:
        'Return an integer in [min, max], both inclusive and within the 32-bit signed range, without bias.',
      invocation: 'instance',
      declaration: 'RandomGenerator:RangeInt(min, max) end',
      annotations: ['@param min integer', '@param max integer', '@return integer'],
    },
    {
      source: '.emmylua/RandomGenerator.d.lua',
      line: 54,
      kind: 'function',
      owner: 'RandomGenerator',
      name: 'Normal',
      documentation:
        'Return a normally distributed number with the given mean and standard deviation.',
      invocation: 'instance',
      declaration: 'RandomGenerator:Normal(mean, stddev) end',
      annotations: ['@param mean? number', '@param stddev? number', '@return number'],
    },
    {
      source: '.emmylua/RandomGenerator.d.lua',
      line: 59,
      kind: 'function',
      owner: 'RandomGenerator',
      name: 'Hash',
      documentation:
        "Return the 32-bit FNV-1a hash of a string's bytes as an integer, for turning names into seeds.",
      invocation: 'instance',
      declaration: 'RandomGenerator:Hash(text) end',
      annotations: ['@param text string', '@return integer'],
    },
  ]
}
