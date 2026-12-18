import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/ParticleEmitter
// ---@class ParticleEmitter : BillboardSet
// ---@field effect ParticleEffect
// ---@field numParticles integer
// ---@field emitting boolean
// ---@field serializeParticles boolean
// ---@field autoRemoveMode AutoRemoveMode
// ---@param effect ParticleEffect
// ---@return nil
// ---@param num integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param mode AutoRemoveMode
// ---@return nil
// ---@return nil
// ---@return nil
// ---@return nil
// ---@return nil
// ---@return ParticleEffect
// ---@return integer
// ---@return boolean
// ---@return boolean
// ---@return AutoRemoveMode
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 6,
      kind: 'class',
      owner: '',
      name: 'ParticleEmitter',
      documentation: '',
      invocation: 'global',
      declaration: 'ParticleEmitter : BillboardSet',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 7,
      kind: 'field',
      owner: 'ParticleEmitter',
      name: 'effect',
      documentation: '',
      invocation: 'instance',
      declaration: 'effect ParticleEffect',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 8,
      kind: 'field',
      owner: 'ParticleEmitter',
      name: 'numParticles',
      documentation: '',
      invocation: 'instance',
      declaration: 'numParticles integer',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 9,
      kind: 'field',
      owner: 'ParticleEmitter',
      name: 'emitting',
      documentation: '',
      invocation: 'instance',
      declaration: 'emitting boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 10,
      kind: 'field',
      owner: 'ParticleEmitter',
      name: 'serializeParticles',
      documentation: '',
      invocation: 'instance',
      declaration: 'serializeParticles boolean',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 11,
      kind: 'field',
      owner: 'ParticleEmitter',
      name: 'autoRemoveMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoRemoveMode AutoRemoveMode',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 12,
      kind: 'value',
      owner: '',
      name: 'ParticleEmitter',
      documentation: '',
      invocation: 'global',
      declaration: 'ParticleEmitter = {}',
      annotations: [],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 16,
      kind: 'function',
      owner: 'ParticleEmitter',
      name: 'SetEffect',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEmitter:SetEffect(effect) end',
      annotations: ['@param effect ParticleEffect', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 20,
      kind: 'function',
      owner: 'ParticleEmitter',
      name: 'SetNumParticles',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEmitter:SetNumParticles(num) end',
      annotations: ['@param num integer', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 24,
      kind: 'function',
      owner: 'ParticleEmitter',
      name: 'SetEmitting',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEmitter:SetEmitting(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 28,
      kind: 'function',
      owner: 'ParticleEmitter',
      name: 'SetSerializeParticles',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEmitter:SetSerializeParticles(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 32,
      kind: 'function',
      owner: 'ParticleEmitter',
      name: 'SetAutoRemoveMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEmitter:SetAutoRemoveMode(mode) end',
      annotations: ['@param mode AutoRemoveMode', '@return nil'],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 35,
      kind: 'function',
      owner: 'ParticleEmitter',
      name: 'ResetEmissionTimer',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEmitter:ResetEmissionTimer() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 38,
      kind: 'function',
      owner: 'ParticleEmitter',
      name: 'RemoveAllParticles',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEmitter:RemoveAllParticles() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 41,
      kind: 'function',
      owner: 'ParticleEmitter',
      name: 'Reset',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEmitter:Reset() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 44,
      kind: 'function',
      owner: 'ParticleEmitter',
      name: 'ApplyEffect',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEmitter:ApplyEffect() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 47,
      kind: 'function',
      owner: 'ParticleEmitter',
      name: 'GetEffect',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEmitter:GetEffect() end',
      annotations: ['@return ParticleEffect'],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 50,
      kind: 'function',
      owner: 'ParticleEmitter',
      name: 'GetNumParticles',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEmitter:GetNumParticles() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 53,
      kind: 'function',
      owner: 'ParticleEmitter',
      name: 'IsEmitting',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEmitter:IsEmitting() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 56,
      kind: 'function',
      owner: 'ParticleEmitter',
      name: 'GetSerializeParticles',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEmitter:GetSerializeParticles() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/ParticleEmitter.d.lua',
      line: 59,
      kind: 'function',
      owner: 'ParticleEmitter',
      name: 'GetAutoRemoveMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'ParticleEmitter:GetAutoRemoveMode() end',
      annotations: ['@return AutoRemoveMode'],
    },
  ]
}
