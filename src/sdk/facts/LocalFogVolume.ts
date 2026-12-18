import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/LocalFogVolume
// ---@class LocalFogVolume : Component
// ---@field albedo Color
// ---@field emissive Color
// ---@field radialExtinction number
// ---@field heightExtinction number
// ---@field heightFalloff number
// ---@field radialFalloff number
// ---@field phaseG number
// ---@field maxDrawDistance number
// ---@param albedo Color
// ---@return nil
// ---@return Color
// ---@param emissive Color
// ---@return nil
// ---@return Color
// ---@param extinction number
// ---@return nil
// ---@return number
// ---@param extinction number
// ---@return nil
// ---@return number
// ---@param falloff number
// ---@return nil
// ---@return number
// ---@param falloff number
// ---@return nil
// ---@return number
// ---@param phaseG number
// ---@return nil
// ---@return number
// ---@param distance number
// ---@return nil
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'LocalFogVolume',
      documentation: '',
      invocation: 'global',
      declaration: 'LocalFogVolume : Component',
      annotations: [],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 6,
      kind: 'field',
      owner: 'LocalFogVolume',
      name: 'albedo',
      documentation: '',
      invocation: 'instance',
      declaration: 'albedo Color',
      annotations: [],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 7,
      kind: 'field',
      owner: 'LocalFogVolume',
      name: 'emissive',
      documentation: '',
      invocation: 'instance',
      declaration: 'emissive Color',
      annotations: [],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 8,
      kind: 'field',
      owner: 'LocalFogVolume',
      name: 'radialExtinction',
      documentation: '',
      invocation: 'instance',
      declaration: 'radialExtinction number',
      annotations: [],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 9,
      kind: 'field',
      owner: 'LocalFogVolume',
      name: 'heightExtinction',
      documentation: '',
      invocation: 'instance',
      declaration: 'heightExtinction number',
      annotations: [],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 10,
      kind: 'field',
      owner: 'LocalFogVolume',
      name: 'heightFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'heightFalloff number',
      annotations: [],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 11,
      kind: 'field',
      owner: 'LocalFogVolume',
      name: 'radialFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'radialFalloff number',
      annotations: [],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 12,
      kind: 'field',
      owner: 'LocalFogVolume',
      name: 'phaseG',
      documentation: '',
      invocation: 'instance',
      declaration: 'phaseG number',
      annotations: [],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 13,
      kind: 'field',
      owner: 'LocalFogVolume',
      name: 'maxDrawDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxDrawDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 14,
      kind: 'value',
      owner: '',
      name: 'LocalFogVolume',
      documentation: '',
      invocation: 'global',
      declaration: 'LocalFogVolume = {}',
      annotations: [],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 18,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'SetAlbedo',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:SetAlbedo(albedo) end',
      annotations: ['@param albedo Color', '@return nil'],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 21,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'GetAlbedo',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:GetAlbedo() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 25,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'SetEmissive',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:SetEmissive(emissive) end',
      annotations: ['@param emissive Color', '@return nil'],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 28,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'GetEmissive',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:GetEmissive() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 32,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'SetRadialExtinction',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:SetRadialExtinction(extinction) end',
      annotations: ['@param extinction number', '@return nil'],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 35,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'GetRadialExtinction',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:GetRadialExtinction() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 39,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'SetHeightExtinction',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:SetHeightExtinction(extinction) end',
      annotations: ['@param extinction number', '@return nil'],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 42,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'GetHeightExtinction',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:GetHeightExtinction() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 46,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'SetHeightFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:SetHeightFalloff(falloff) end',
      annotations: ['@param falloff number', '@return nil'],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 49,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'GetHeightFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:GetHeightFalloff() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 53,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'SetRadialFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:SetRadialFalloff(falloff) end',
      annotations: ['@param falloff number', '@return nil'],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 56,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'GetRadialFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:GetRadialFalloff() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 60,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'SetPhaseG',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:SetPhaseG(phaseG) end',
      annotations: ['@param phaseG number', '@return nil'],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 63,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'GetPhaseG',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:GetPhaseG() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 67,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'SetMaxDrawDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:SetMaxDrawDistance(distance) end',
      annotations: ['@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/LocalFogVolume.d.lua',
      line: 70,
      kind: 'function',
      owner: 'LocalFogVolume',
      name: 'GetMaxDrawDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'LocalFogVolume:GetMaxDrawDistance() end',
      annotations: ['@return number'],
    },
  ]
}
