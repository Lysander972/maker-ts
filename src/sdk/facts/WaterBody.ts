import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Scene/WaterBody
// --- WaterSurfaceStatus enum values
// ---@alias WaterSurfaceStatus integer
// ---@type WaterSurfaceStatus
// ---@type WaterSurfaceStatus
// ---@type WaterSurfaceStatus
// ---@type WaterSurfaceStatus
// ---@class WaterSurfaceSample
// ---@overload fun(): WaterSurfaceSample
// ---@field status WaterSurfaceStatus
// ---@field queryPosition Vector3
// ---@field time number
// ---@field bodyID integer
// ---@field position Vector3
// ---@field normal Vector3
// ---@field immersionDepth number
// ---@field velocity Vector3
// ---@field hasVelocity boolean
// ---@field density number
// ---@return WaterSurfaceSample
// ---@return boolean
// ---@class WaterSurface : Component
// ---@param worldPosition Vector3
// ---@param time number
// ---@return WaterSurfaceSample
// ---@class PlaneWaterSurface : WaterSurface
// ---@param height number
// ---@return nil
// ---@return number
// ---@class GerstnerWaterSurface : WaterSurface
// ---@param height number
// ---@return nil
// ---@param count integer
// ---@return nil
// ---@param seed integer
// ---@return nil
// ---@param randomness number
// ---@return nil
// ---@param wavelength number
// ---@return nil
// ---@param wavelength number
// ---@return nil
// ---@param falloff number
// ---@return nil
// ---@param amplitude number
// ---@return nil
// ---@param amplitude number
// ---@return nil
// ---@param falloff number
// ---@return nil
// ---@param degrees number
// ---@return nil
// ---@param degrees number
// ---@return nil
// ---@param steepness number
// ---@return nil
// ---@param steepness number
// ---@return nil
// ---@param falloff number
// ---@return nil
// ---@param depth number
// ---@return nil
// ---@return number
// ---@return integer
// ---@return integer
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@class FFTWaterSurface : WaterSurface
// ---@param height number
// ---@return nil
// ---@param length number
// ---@return nil
// ---@param speed number
// ---@return nil
// ---@param degrees number
// ---@return nil
// ---@param kilometers number
// ---@return nil
// ---@param ratio number
// ---@return nil
// ---@param scale number
// ---@return nil
// ---@param choppiness number
// ---@return nil
// ---@param seed integer
// ---@return nil
// ---@param seconds number
// ---@return nil
// ---@param depth number
// ---@return nil
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return integer
// ---@return number
// ---@return number
// ---@param band integer
// ---@return number
// ---@return number
// ---@param worldXZ Vector2
// ---@param time number
// ---@return Vector3
// ---@class WaterBody : Component
// ---@param minimum Vector3
// ---@param maximum Vector3
// ---@return nil
// ---@return BoundingBox
// ---@param slot integer
// ---@return nil
// ---@return integer
// ---@param priority integer
// ---@return nil
// ---@return integer
// ---@param density number
// ---@return nil
// ---@return number
// ---@param material Material
// ---@return nil
// ---@return Material
// ---@param enable boolean
// ---@return nil
// ---@return boolean
// ---@param absorption Vector3
// ---@return nil
// ---@return Vector3
// ---@param scattering Vector3
// ---@return nil
// ---@return Vector3
// ---@param g number
// ---@return nil
// ---@return number
// ---@param material Material
// ---@return nil
// ---@return Material
// ---@param extent number
// ---@return nil
// ---@return number
// ---@param worldPosition Vector3
// ---@return boolean
// ---@param worldPosition Vector3
// ---@param time number
// ---@return WaterSurfaceSample
// ---@param mask integer
// ---@return nil
// ---@return integer
// ---@param resolution integer
// ---@return nil
// ---@return integer
// ---@return nil
// ---@param worldXZ Rect
// ---@param width integer
// ---@param height integer
// ---@param heights number[]
// ---@return nil
// ---@return nil
// ---@return boolean
// ---@param worldPosition Vector3
// ---@param height number
// ---@return boolean
// ---@class WaterWorld : Component
// ---@return number
// ---@param worldPosition Vector3
// ---@param time number
// ---@return WaterSurfaceSample
// ---@param positions Vector3[]
// ---@param time number
// ---@return WaterSurfaceSample[]
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'WaterSurfaceStatus',
      documentation: 'WaterSurfaceStatus enum values',
      invocation: 'global',
      declaration: 'WaterSurfaceStatus integer',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'WATER_SURFACE_NO_DOMAIN',
      documentation: '',
      invocation: 'global',
      declaration: 'WATER_SURFACE_NO_DOMAIN = WATER_SURFACE_NO_DOMAIN',
      annotations: ['@type WaterSurfaceStatus'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'WATER_SURFACE_UNSUPPORTED',
      documentation: '',
      invocation: 'global',
      declaration: 'WATER_SURFACE_UNSUPPORTED = WATER_SURFACE_UNSUPPORTED',
      annotations: ['@type WaterSurfaceStatus'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'WATER_SURFACE_INVALID',
      documentation: '',
      invocation: 'global',
      declaration: 'WATER_SURFACE_INVALID = WATER_SURFACE_INVALID',
      annotations: ['@type WaterSurfaceStatus'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'WATER_SURFACE_VALID',
      documentation: '',
      invocation: 'global',
      declaration: 'WATER_SURFACE_VALID = WATER_SURFACE_VALID',
      annotations: ['@type WaterSurfaceStatus'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 17,
      kind: 'class',
      owner: '',
      name: 'WaterSurfaceSample',
      documentation: '',
      invocation: 'global',
      declaration: 'WaterSurfaceSample',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 19,
      kind: 'field',
      owner: 'WaterSurfaceSample',
      name: 'status',
      documentation: '',
      invocation: 'instance',
      declaration: 'status WaterSurfaceStatus',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 20,
      kind: 'field',
      owner: 'WaterSurfaceSample',
      name: 'queryPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'queryPosition Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 21,
      kind: 'field',
      owner: 'WaterSurfaceSample',
      name: 'time',
      documentation: '',
      invocation: 'instance',
      declaration: 'time number',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 22,
      kind: 'field',
      owner: 'WaterSurfaceSample',
      name: 'bodyID',
      documentation: '',
      invocation: 'instance',
      declaration: 'bodyID integer',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 23,
      kind: 'field',
      owner: 'WaterSurfaceSample',
      name: 'position',
      documentation: '',
      invocation: 'instance',
      declaration: 'position Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 24,
      kind: 'field',
      owner: 'WaterSurfaceSample',
      name: 'normal',
      documentation: '',
      invocation: 'instance',
      declaration: 'normal Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 25,
      kind: 'field',
      owner: 'WaterSurfaceSample',
      name: 'immersionDepth',
      documentation: '',
      invocation: 'instance',
      declaration: 'immersionDepth number',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 26,
      kind: 'field',
      owner: 'WaterSurfaceSample',
      name: 'velocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'velocity Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 27,
      kind: 'field',
      owner: 'WaterSurfaceSample',
      name: 'hasVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'hasVelocity boolean',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 28,
      kind: 'field',
      owner: 'WaterSurfaceSample',
      name: 'density',
      documentation: '',
      invocation: 'instance',
      declaration: 'density number',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 29,
      kind: 'value',
      owner: '',
      name: 'WaterSurfaceSample',
      documentation: '',
      invocation: 'global',
      declaration: 'WaterSurfaceSample = {}',
      annotations: ['@overload fun(): WaterSurfaceSample'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 32,
      kind: 'function',
      owner: 'WaterSurfaceSample',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'WaterSurfaceSample.new() end',
      annotations: ['@return WaterSurfaceSample'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 35,
      kind: 'function',
      owner: 'WaterSurfaceSample',
      name: 'IsValid',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterSurfaceSample:IsValid() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 38,
      kind: 'class',
      owner: '',
      name: 'WaterSurface',
      documentation: '',
      invocation: 'global',
      declaration: 'WaterSurface : Component',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 39,
      kind: 'value',
      owner: '',
      name: 'WaterSurface',
      documentation: '',
      invocation: 'global',
      declaration: 'WaterSurface = {}',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 44,
      kind: 'function',
      owner: 'WaterSurface',
      name: 'SampleSurface',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterSurface:SampleSurface(worldPosition, time) end',
      annotations: [
        '@param worldPosition Vector3',
        '@param time number',
        '@return WaterSurfaceSample',
      ],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 47,
      kind: 'class',
      owner: '',
      name: 'PlaneWaterSurface',
      documentation: '',
      invocation: 'global',
      declaration: 'PlaneWaterSurface : WaterSurface',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 48,
      kind: 'value',
      owner: '',
      name: 'PlaneWaterSurface',
      documentation: '',
      invocation: 'global',
      declaration: 'PlaneWaterSurface = {}',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 52,
      kind: 'function',
      owner: 'PlaneWaterSurface',
      name: 'SetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'PlaneWaterSurface:SetHeight(height) end',
      annotations: ['@param height number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 55,
      kind: 'function',
      owner: 'PlaneWaterSurface',
      name: 'GetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'PlaneWaterSurface:GetHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 58,
      kind: 'class',
      owner: '',
      name: 'GerstnerWaterSurface',
      documentation: '',
      invocation: 'global',
      declaration: 'GerstnerWaterSurface : WaterSurface',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 59,
      kind: 'value',
      owner: '',
      name: 'GerstnerWaterSurface',
      documentation: '',
      invocation: 'global',
      declaration: 'GerstnerWaterSurface = {}',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 63,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetHeight(height) end',
      annotations: ['@param height number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 67,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetWaveCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetWaveCount(count) end',
      annotations: ['@param count integer', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 71,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetSeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetSeed(seed) end',
      annotations: ['@param seed integer', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 75,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetRandomness',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetRandomness(randomness) end',
      annotations: ['@param randomness number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 79,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetMinWavelength',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetMinWavelength(wavelength) end',
      annotations: ['@param wavelength number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 83,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetMaxWavelength',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetMaxWavelength(wavelength) end',
      annotations: ['@param wavelength number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 87,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetWavelengthFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetWavelengthFalloff(falloff) end',
      annotations: ['@param falloff number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 91,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetMinAmplitude',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetMinAmplitude(amplitude) end',
      annotations: ['@param amplitude number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 95,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetMaxAmplitude',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetMaxAmplitude(amplitude) end',
      annotations: ['@param amplitude number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 99,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetAmplitudeFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetAmplitudeFalloff(falloff) end',
      annotations: ['@param falloff number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 103,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetWindAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetWindAngle(degrees) end',
      annotations: ['@param degrees number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 107,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetDirectionAngularSpread',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetDirectionAngularSpread(degrees) end',
      annotations: ['@param degrees number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 111,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetSmallWaveSteepness',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetSmallWaveSteepness(steepness) end',
      annotations: ['@param steepness number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 115,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetLargeWaveSteepness',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetLargeWaveSteepness(steepness) end',
      annotations: ['@param steepness number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 119,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetSteepnessFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetSteepnessFalloff(falloff) end',
      annotations: ['@param falloff number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 123,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'SetWaveAttenuationDepth',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:SetWaveAttenuationDepth(depth) end',
      annotations: ['@param depth number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 126,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 129,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetWaveCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetWaveCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 132,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetSeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetSeed() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 135,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetRandomness',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetRandomness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 138,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetMinWavelength',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetMinWavelength() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 141,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetMaxWavelength',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetMaxWavelength() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 144,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetWavelengthFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetWavelengthFalloff() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 147,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetMinAmplitude',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetMinAmplitude() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 150,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetMaxAmplitude',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetMaxAmplitude() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 153,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetAmplitudeFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetAmplitudeFalloff() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 156,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetWindAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetWindAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 159,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetDirectionAngularSpread',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetDirectionAngularSpread() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 162,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetSmallWaveSteepness',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetSmallWaveSteepness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 165,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetLargeWaveSteepness',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetLargeWaveSteepness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 168,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetSteepnessFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetSteepnessFalloff() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 171,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetWaveAttenuationDepth',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetWaveAttenuationDepth() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 174,
      kind: 'function',
      owner: 'GerstnerWaterSurface',
      name: 'GetMaxWaveHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'GerstnerWaterSurface:GetMaxWaveHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 177,
      kind: 'class',
      owner: '',
      name: 'FFTWaterSurface',
      documentation: '',
      invocation: 'global',
      declaration: 'FFTWaterSurface : WaterSurface',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 178,
      kind: 'value',
      owner: '',
      name: 'FFTWaterSurface',
      documentation: '',
      invocation: 'global',
      declaration: 'FFTWaterSurface = {}',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 182,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'SetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:SetHeight(height) end',
      annotations: ['@param height number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 186,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'SetPatchLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:SetPatchLength(length) end',
      annotations: ['@param length number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 190,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'SetWindSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:SetWindSpeed(speed) end',
      annotations: ['@param speed number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 194,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'SetWindAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:SetWindAngle(degrees) end',
      annotations: ['@param degrees number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 198,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'SetFetch',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:SetFetch(kilometers) end',
      annotations: ['@param kilometers number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 202,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'SetSwell',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:SetSwell(ratio) end',
      annotations: ['@param ratio number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 206,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'SetEnergyScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:SetEnergyScale(scale) end',
      annotations: ['@param scale number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 210,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'SetChoppiness',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:SetChoppiness(choppiness) end',
      annotations: ['@param choppiness number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 214,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'SetSeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:SetSeed(seed) end',
      annotations: ['@param seed integer', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 218,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'SetRepeatPeriod',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:SetRepeatPeriod(seconds) end',
      annotations: ['@param seconds number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 222,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'SetWaveAttenuationDepth',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:SetWaveAttenuationDepth(depth) end',
      annotations: ['@param depth number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 225,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'GetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:GetHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 228,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'GetPatchLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:GetPatchLength() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 231,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'GetWindSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:GetWindSpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 234,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'GetWindAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:GetWindAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 237,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'GetFetch',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:GetFetch() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 240,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'GetSwell',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:GetSwell() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 243,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'GetEnergyScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:GetEnergyScale() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 246,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'GetChoppiness',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:GetChoppiness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 249,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'GetSeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:GetSeed() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 252,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'GetRepeatPeriod',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:GetRepeatPeriod() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 255,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'GetWaveAttenuationDepth',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:GetWaveAttenuationDepth() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 259,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'GetBandLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:GetBandLength(band) end',
      annotations: ['@param band integer', '@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 262,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'GetDisplacementBound',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:GetDisplacementBound() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 267,
      kind: 'function',
      owner: 'FFTWaterSurface',
      name: 'GetDisplacement',
      documentation: '',
      invocation: 'instance',
      declaration: 'FFTWaterSurface:GetDisplacement(worldXZ, time) end',
      annotations: ['@param worldXZ Vector2', '@param time number', '@return Vector3'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 270,
      kind: 'class',
      owner: '',
      name: 'WaterBody',
      documentation: '',
      invocation: 'global',
      declaration: 'WaterBody : Component',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 271,
      kind: 'value',
      owner: '',
      name: 'WaterBody',
      documentation: '',
      invocation: 'global',
      declaration: 'WaterBody = {}',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 276,
      kind: 'function',
      owner: 'WaterBody',
      name: 'SetBounds',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:SetBounds(minimum, maximum) end',
      annotations: ['@param minimum Vector3', '@param maximum Vector3', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 279,
      kind: 'function',
      owner: 'WaterBody',
      name: 'GetBounds',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:GetBounds() end',
      annotations: ['@return BoundingBox'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 283,
      kind: 'function',
      owner: 'WaterBody',
      name: 'SetMaterialSlot',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:SetMaterialSlot(slot) end',
      annotations: ['@param slot integer', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 286,
      kind: 'function',
      owner: 'WaterBody',
      name: 'GetMaterialSlot',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:GetMaterialSlot() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 290,
      kind: 'function',
      owner: 'WaterBody',
      name: 'SetPriority',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:SetPriority(priority) end',
      annotations: ['@param priority integer', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 293,
      kind: 'function',
      owner: 'WaterBody',
      name: 'GetPriority',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:GetPriority() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 297,
      kind: 'function',
      owner: 'WaterBody',
      name: 'SetDensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:SetDensity(density) end',
      annotations: ['@param density number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 300,
      kind: 'function',
      owner: 'WaterBody',
      name: 'GetDensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:GetDensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 304,
      kind: 'function',
      owner: 'WaterBody',
      name: 'SetUnderwaterMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:SetUnderwaterMaterial(material) end',
      annotations: ['@param material Material', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 307,
      kind: 'function',
      owner: 'WaterBody',
      name: 'GetUnderwaterMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:GetUnderwaterMaterial() end',
      annotations: ['@return Material'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 311,
      kind: 'function',
      owner: 'WaterBody',
      name: 'SetMediumEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:SetMediumEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 314,
      kind: 'function',
      owner: 'WaterBody',
      name: 'IsMediumEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:IsMediumEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 318,
      kind: 'function',
      owner: 'WaterBody',
      name: 'SetMediumAbsorption',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:SetMediumAbsorption(absorption) end',
      annotations: ['@param absorption Vector3', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 321,
      kind: 'function',
      owner: 'WaterBody',
      name: 'GetMediumAbsorption',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:GetMediumAbsorption() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 325,
      kind: 'function',
      owner: 'WaterBody',
      name: 'SetMediumScattering',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:SetMediumScattering(scattering) end',
      annotations: ['@param scattering Vector3', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 328,
      kind: 'function',
      owner: 'WaterBody',
      name: 'GetMediumScattering',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:GetMediumScattering() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 332,
      kind: 'function',
      owner: 'WaterBody',
      name: 'SetMediumPhaseG',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:SetMediumPhaseG(g) end',
      annotations: ['@param g number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 335,
      kind: 'function',
      owner: 'WaterBody',
      name: 'GetMediumPhaseG',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:GetMediumPhaseG() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 339,
      kind: 'function',
      owner: 'WaterBody',
      name: 'SetCausticsMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:SetCausticsMaterial(material) end',
      annotations: ['@param material Material', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 342,
      kind: 'function',
      owner: 'WaterBody',
      name: 'GetCausticsMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:GetCausticsMaterial() end',
      annotations: ['@return Material'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 346,
      kind: 'function',
      owner: 'WaterBody',
      name: 'SetCausticsExtent',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:SetCausticsExtent(extent) end',
      annotations: ['@param extent number', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 349,
      kind: 'function',
      owner: 'WaterBody',
      name: 'GetCausticsExtent',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:GetCausticsExtent() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 353,
      kind: 'function',
      owner: 'WaterBody',
      name: 'Contains',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:Contains(worldPosition) end',
      annotations: ['@param worldPosition Vector3', '@return boolean'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 358,
      kind: 'function',
      owner: 'WaterBody',
      name: 'SampleSurface',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:SampleSurface(worldPosition, time) end',
      annotations: [
        '@param worldPosition Vector3',
        '@param time number',
        '@return WaterSurfaceSample',
      ],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 362,
      kind: 'function',
      owner: 'WaterBody',
      name: 'SetGroundViewMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:SetGroundViewMask(mask) end',
      annotations: ['@param mask integer', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 365,
      kind: 'function',
      owner: 'WaterBody',
      name: 'GetGroundViewMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:GetGroundViewMask() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 369,
      kind: 'function',
      owner: 'WaterBody',
      name: 'SetGroundResolution',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:SetGroundResolution(resolution) end',
      annotations: ['@param resolution integer', '@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 372,
      kind: 'function',
      owner: 'WaterBody',
      name: 'GetGroundResolution',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:GetGroundResolution() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 375,
      kind: 'function',
      owner: 'WaterBody',
      name: 'CaptureGround',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:CaptureGround() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 382,
      kind: 'function',
      owner: 'WaterBody',
      name: 'SetGroundHeights',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:SetGroundHeights(worldXZ, width, height, heights) end',
      annotations: [
        '@param worldXZ Rect',
        '@param width integer',
        '@param height integer',
        '@param heights number[]',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 385,
      kind: 'function',
      owner: 'WaterBody',
      name: 'ClearGround',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:ClearGround() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 388,
      kind: 'function',
      owner: 'WaterBody',
      name: 'HasGround',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:HasGround() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 393,
      kind: 'function',
      owner: 'WaterBody',
      name: 'GetGroundHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterBody:GetGroundHeight(worldPosition, height) end',
      annotations: ['@param worldPosition Vector3', '@param height number', '@return boolean'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 396,
      kind: 'class',
      owner: '',
      name: 'WaterWorld',
      documentation: '',
      invocation: 'global',
      declaration: 'WaterWorld : Component',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 397,
      kind: 'value',
      owner: '',
      name: 'WaterWorld',
      documentation: '',
      invocation: 'global',
      declaration: 'WaterWorld = {}',
      annotations: [],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 400,
      kind: 'function',
      owner: 'WaterWorld',
      name: 'GetTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterWorld:GetTime() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 405,
      kind: 'function',
      owner: 'WaterWorld',
      name: 'SampleSurface',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterWorld:SampleSurface(worldPosition, time) end',
      annotations: [
        '@param worldPosition Vector3',
        '@param time number',
        '@return WaterSurfaceSample',
      ],
    },
    {
      source: '.emmylua/WaterBody.d.lua',
      line: 410,
      kind: 'function',
      owner: 'WaterWorld',
      name: 'SampleSurfaces',
      documentation: '',
      invocation: 'instance',
      declaration: 'WaterWorld:SampleSurfaces(positions, time) end',
      annotations: [
        '@param positions Vector3[]',
        '@param time number',
        '@return WaterSurfaceSample[]',
      ],
    },
  ]
}
