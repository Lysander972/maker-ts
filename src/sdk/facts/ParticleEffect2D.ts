import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Urho2D/ParticleEffect2D
// --- EmitterType2D enum values
// ---@alias EmitterType2D integer
// ---@type EmitterType2D
// ---@type EmitterType2D
// ---@class ParticleEffect2D : Resource
// ---@param cloneName? string
// ---@return ParticleEffect2D
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ParticleEffect2D.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'EmitterType2D',
      documentation: 'EmitterType2D enum values',
      invocation: 'global',
      declaration: 'EmitterType2D integer',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect2D.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'EMITTER_TYPE_GRAVITY',
      documentation: '',
      invocation: 'global',
      declaration: 'EMITTER_TYPE_GRAVITY = 0',
      annotations: ['@type EmitterType2D'],
    },
    {
      source: '.emmylua/ParticleEffect2D.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'EMITTER_TYPE_RADIAL',
      documentation: '',
      invocation: 'global',
      declaration: 'EMITTER_TYPE_RADIAL = EMITTER_TYPE_RADIAL',
      annotations: ['@type EmitterType2D'],
    },
    {
      source: '.emmylua/ParticleEffect2D.d.lua',
      line: 13,
      kind: 'class',
      owner: '',
      name: 'ParticleEffect2D',
      documentation: '',
      invocation: 'global',
      declaration: 'ParticleEffect2D : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect2D.d.lua',
      line: 14,
      kind: 'value',
      owner: '',
      name: 'ParticleEffect2D',
      documentation: '',
      invocation: 'global',
      declaration: 'ParticleEffect2D = {}',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEffect2D.d.lua',
      line: 18,
      kind: 'function',
      owner: 'ParticleEffect2D',
      name: 'Clone',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEffect2D:Clone(cloneName) end',
      annotations: ['@param cloneName? string', '@return ParticleEffect2D'],
    },
  ]
}
