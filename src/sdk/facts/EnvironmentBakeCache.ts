import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/EnvironmentBakeCache
// ---@class EnvironmentBakeCache
// ---@field gpuBakeEnabled boolean
// --- Enable or disable GPU baking (on by default). When off, baking always runs on the CPU; when on but unsupported by the hardware, it falls back to the CPU.
// ---@param enabled boolean
// ---@return nil
// ---@return boolean
// --- Clear the cache; the next SetSourceTexture bakes again.
// ---@return nil
// --- Call after the source texture's content changed (e.g. a runtime sky cubemap was rewritten): drops old results and bakes again.
// --- Zones using the texture only pick up the new result after resetting sourceTexture (set it to nil, then back).
// ---@param sourceTexture Texture
// ---@return nil
// --- Request an IBL + SH bake of the source texture (panorama Texture2D or TextureCube); the result is stored in the cache.
// --- Returns whether the result is ready (cache hit).
// ---@param sourceTexture Texture
// ---@return boolean
// -- Global functions
// ---@return EnvironmentBakeCache
// -- Global variables
// ---@type EnvironmentBakeCache
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/EnvironmentBakeCache.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'EnvironmentBakeCache',
      documentation: '',
      invocation: 'global',
      declaration: 'EnvironmentBakeCache',
      annotations: [],
    },
    {
      source: '.emmylua/EnvironmentBakeCache.d.lua',
      line: 6,
      kind: 'field',
      owner: 'EnvironmentBakeCache',
      name: 'gpuBakeEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'gpuBakeEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/EnvironmentBakeCache.d.lua',
      line: 7,
      kind: 'value',
      owner: '',
      name: 'EnvironmentBakeCache',
      documentation: '',
      invocation: 'global',
      declaration: 'EnvironmentBakeCache = {}',
      annotations: [],
    },
    {
      source: '.emmylua/EnvironmentBakeCache.d.lua',
      line: 12,
      kind: 'function',
      owner: 'EnvironmentBakeCache',
      name: 'SetGPUBakeEnabled',
      documentation:
        'Enable or disable GPU baking (on by default). When off, baking always runs on the CPU; when on but unsupported by the hardware, it falls back to the CPU.',
      invocation: 'instance',
      declaration: 'EnvironmentBakeCache:SetGPUBakeEnabled(enabled) end',
      annotations: ['@param enabled boolean', '@return nil'],
    },
    {
      source: '.emmylua/EnvironmentBakeCache.d.lua',
      line: 15,
      kind: 'function',
      owner: 'EnvironmentBakeCache',
      name: 'GetGPUBakeEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'EnvironmentBakeCache:GetGPUBakeEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/EnvironmentBakeCache.d.lua',
      line: 19,
      kind: 'function',
      owner: 'EnvironmentBakeCache',
      name: 'ClearCache',
      documentation: 'Clear the cache; the next SetSourceTexture bakes again.',
      invocation: 'instance',
      declaration: 'EnvironmentBakeCache:ClearCache() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/EnvironmentBakeCache.d.lua',
      line: 25,
      kind: 'function',
      owner: 'EnvironmentBakeCache',
      name: 'InvalidateSource',
      documentation:
        "Call after the source texture's content changed (e.g. a runtime sky cubemap was rewritten): drops old results and bakes again.\nZones using the texture only pick up the new result after resetting sourceTexture (set it to nil, then back).",
      invocation: 'instance',
      declaration: 'EnvironmentBakeCache:InvalidateSource(sourceTexture) end',
      annotations: ['@param sourceTexture Texture', '@return nil'],
    },
    {
      source: '.emmylua/EnvironmentBakeCache.d.lua',
      line: 31,
      kind: 'function',
      owner: 'EnvironmentBakeCache',
      name: 'RequestBake',
      documentation:
        'Request an IBL + SH bake of the source texture (panorama Texture2D or TextureCube); the result is stored in the cache.\nReturns whether the result is ready (cache hit).',
      invocation: 'instance',
      declaration: 'EnvironmentBakeCache:RequestBake(sourceTexture) end',
      annotations: ['@param sourceTexture Texture', '@return boolean'],
    },
    {
      source: '.emmylua/EnvironmentBakeCache.d.lua',
      line: 36,
      kind: 'function',
      owner: '',
      name: 'GetEnvironmentBakeCache',
      documentation: '',
      invocation: 'global',
      declaration: 'GetEnvironmentBakeCache() end',
      annotations: ['@return EnvironmentBakeCache'],
    },
    {
      source: '.emmylua/EnvironmentBakeCache.d.lua',
      line: 40,
      kind: 'value',
      owner: '',
      name: 'environmentBakeCache',
      documentation: '',
      invocation: 'global',
      declaration: 'environmentBakeCache = nil',
      annotations: ['@type EnvironmentBakeCache'],
    },
  ]
}
