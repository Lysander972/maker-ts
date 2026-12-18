import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from CascadeParticle/CascadeParticle
// --- CascadePoolMethod enum values
// ---@alias CascadePoolMethod integer
// ---@type CascadePoolMethod
// --- 不使用对象池（默认）。
// ---@type CascadePoolMethod
// --- 从对象池取用，播放完成后自动归还。
// ---@type CascadePoolMethod
// --- 从对象池取用，由调用方 ReleaseToPool 归还。
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/CascadeParticle.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'CascadePoolMethod',
      documentation: 'CascadePoolMethod enum values',
      invocation: 'global',
      declaration: 'CascadePoolMethod integer',
      annotations: [],
    },
    {
      source: '.emmylua/CascadeParticle.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'CASCADE_POOL_NONE',
      documentation: '不使用对象池（默认）。',
      invocation: 'global',
      declaration: 'CASCADE_POOL_NONE = 0',
      annotations: ['@type CascadePoolMethod'],
    },
    {
      source: '.emmylua/CascadeParticle.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'CASCADE_POOL_AUTO_RELEASE',
      documentation: '从对象池取用，播放完成后自动归还。',
      invocation: 'global',
      declaration: 'CASCADE_POOL_AUTO_RELEASE = 1',
      annotations: ['@type CascadePoolMethod'],
    },
    {
      source: '.emmylua/CascadeParticle.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'CASCADE_POOL_MANUAL_RELEASE',
      documentation: '从对象池取用，由调用方 ReleaseToPool 归还。',
      invocation: 'global',
      declaration: 'CASCADE_POOL_MANUAL_RELEASE = 2',
      annotations: ['@type CascadePoolMethod'],
    },
  ]
}
