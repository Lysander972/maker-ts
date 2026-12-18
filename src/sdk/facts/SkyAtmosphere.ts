import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/SkyAtmosphere
// --- SkyAtmosphereTransformMode enum values
// ---@alias SkyAtmosphereTransformMode integer
// ---@type SkyAtmosphereTransformMode
// ---@type SkyAtmosphereTransformMode
// ---@type SkyAtmosphereTransformMode
// ---@class SkyAtmosphere : Component
// ---@field renderSky boolean
// ---@field bottomRadius number
// ---@field atmosphereHeight number
// ---@field groundAlbedo Color
// ---@field rayleighScattering Color
// ---@field rayleighScatteringScale number
// ---@field rayleighScaleHeight number
// ---@field mieScattering Color
// ---@field mieScatteringScale number
// ---@field mieAbsorption Color
// ---@field mieAbsorptionScale number
// ---@field mieScaleHeight number
// ---@field mieAnisotropy number
// ---@field absorption Color
// ---@field absorptionScale number
// ---@field absorptionTipAltitude number
// ---@field absorptionTipValue number
// ---@field absorptionWidth number
// ---@field multiScatteringFactor number
// ---@field skyLuminanceFactor Color
// ---@field aerialPerspectiveDistanceScale number
// ---@field aerialPerspectiveStartDepth number
// ---@field traceSampleCountScale number
// ---@field transmittanceMinLightElevation number
// ---@field transformMode SkyAtmosphereTransformMode
// ---@field sunLight Light
// ---@field secondLight Light
// ---@field planetCenter Vector3
// ---@field parameterRevision integer
// --- Enable physical background rendering independently of atmosphere lighting, AP and capture.
// ---@param enable boolean
// ---@return nil
// --- Return the physical background request.
// ---@return boolean
// --- Set the planet ground radius in meters, at least 100.
// ---@param value number
// ---@return nil
// --- Return the planet ground radius in meters, at least 100.
// ---@return number
// --- Set the atmosphere thickness in meters, at least 100.
// ---@param value number
// ---@return nil
// --- Return the atmosphere thickness in meters, at least 100.
// ---@return number
// --- Set the linear RGB ground albedo in [0, 1].
// ---@param value Color
// ---@return nil
// --- Return the linear RGB ground albedo in [0, 1].
// ---@return Color
// --- Set the nonnegative linear RGB Rayleigh coefficient shape.
// ---@param value Color
// ---@return nil
// --- Return the nonnegative linear RGB Rayleigh coefficient shape.
// ---@return Color
// --- Set the Rayleigh coefficient scale in inverse kilometers.
// ---@param value number
// ---@return nil
// --- Return the Rayleigh coefficient scale in inverse kilometers.
// ---@return number
// --- Set the Rayleigh exponential scale height in meters, at least 1.
// ---@param value number
// ---@return nil
// --- Return the Rayleigh exponential scale height in meters, at least 1.
// ---@return number
// --- Set the nonnegative linear RGB Mie scattering coefficient shape.
// ---@param value Color
// ---@return nil
// --- Return the nonnegative linear RGB Mie scattering coefficient shape.
// ---@return Color
// --- Set the Mie scattering scale in inverse kilometers.
// ---@param value number
// ---@return nil
// --- Return the Mie scattering scale in inverse kilometers.
// ---@return number
// --- Set the nonnegative linear RGB Mie absorption coefficient shape.
// ---@param value Color
// ---@return nil
// --- Return the nonnegative linear RGB Mie absorption coefficient shape.
// ---@return Color
// --- Set the Mie absorption scale in inverse kilometers.
// ---@param value number
// ---@return nil
// --- Return the Mie absorption scale in inverse kilometers.
// ---@return number
// --- Set the Mie exponential scale height in meters, at least 1.
// ---@param value number
// ---@return nil
// --- Return the Mie exponential scale height in meters, at least 1.
// ---@return number
// --- Set the Mie Henyey-Greenstein anisotropy in [-0.99, 0.99].
// ---@param value number
// ---@return nil
// --- Return the Mie Henyey-Greenstein anisotropy in [-0.99, 0.99].
// ---@return number
// --- Set the nonnegative linear RGB absorption coefficient shape.
// ---@param value Color
// ---@return nil
// --- Return the nonnegative linear RGB absorption coefficient shape.
// ---@return Color
// --- Set the absorption scale in inverse kilometers.
// ---@param value number
// ---@return nil
// --- Return the absorption scale in inverse kilometers.
// ---@return number
// --- Set the absorption tent peak altitude in meters.
// ---@param value number
// ---@return nil
// --- Return the absorption tent peak altitude in meters.
// ---@return number
// --- Set the absorption tent peak density; each layer is saturated to [0, 1].
// ---@param value number
// ---@return nil
// --- Return the absorption tent peak density; each layer is saturated to [0, 1].
// ---@return number
// --- Set the absorption tent half-width in meters; zero disables this layer.
// ---@param value number
// ---@return nil
// --- Return the absorption tent half-width in meters; zero disables this layer.
// ---@return number
// --- Set the atmosphere multiple-scattering multiplier in [0, 100].
// ---@param value number
// ---@return nil
// --- Return the atmosphere multiple-scattering multiplier in [0, 100].
// ---@return number
// --- Set the nonnegative linear RGB sky luminance multiplier.
// ---@param value Color
// ---@return nil
// --- Return the nonnegative linear RGB sky luminance multiplier.
// ---@return Color
// --- Set the nonnegative optical-depth distance multiplier for aerial perspective.
// ---@param value number
// ---@return nil
// --- Return the nonnegative optical-depth distance multiplier for aerial perspective.
// ---@return number
// --- Set the aerial-perspective start distance in meters.
// ---@param value number
// ---@return nil
// --- Return the aerial-perspective start distance in meters.
// ---@return number
// --- Set the view integration sample-count scale in [0.1, 8].
// ---@param value number
// ---@return nil
// --- Return the view integration sample-count scale in [0.1, 8].
// ---@return number
// --- Set the minimum elevation in degrees for the UE ground-light transmittance approximation.
// ---@param value number
// ---@return nil
// --- Return the minimum elevation in degrees for the UE ground-light transmittance approximation.
// ---@return number
// --- Set the planet placement policy.
// ---@param mode SkyAtmosphereTransformMode
// ---@return nil
// --- Return the planet placement policy.
// ---@return SkyAtmosphereTransformMode
// --- Return the resolved planet center in world meters.
// ---@return Vector3
// --- Bind the primary directional light; nil disables it.
// ---@param light Light
// ---@return nil
// --- Return the primary light.
// ---@return Light
// --- Bind an optional second directional light; nil disables it.
// ---@param light Light
// ---@return nil
// --- Return the second light.
// ---@return Light
// --- Return the nonzero parameter revision.
// ---@return integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'SkyAtmosphereTransformMode',
      documentation: 'SkyAtmosphereTransformMode enum values',
      invocation: 'global',
      declaration: 'SkyAtmosphereTransformMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'ATMOSPHERE_TOP_AT_WORLD_ORIGIN',
      documentation: '',
      invocation: 'global',
      declaration: 'ATMOSPHERE_TOP_AT_WORLD_ORIGIN = 0',
      annotations: ['@type SkyAtmosphereTransformMode'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'ATMOSPHERE_TOP_AT_COMPONENT',
      documentation: '',
      invocation: 'global',
      declaration: 'ATMOSPHERE_TOP_AT_COMPONENT = ATMOSPHERE_TOP_AT_COMPONENT',
      annotations: ['@type SkyAtmosphereTransformMode'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'ATMOSPHERE_CENTER_AT_COMPONENT',
      documentation: '',
      invocation: 'global',
      declaration: 'ATMOSPHERE_CENTER_AT_COMPONENT = ATMOSPHERE_CENTER_AT_COMPONENT',
      annotations: ['@type SkyAtmosphereTransformMode'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 15,
      kind: 'class',
      owner: '',
      name: 'SkyAtmosphere',
      documentation: '',
      invocation: 'global',
      declaration: 'SkyAtmosphere : Component',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 16,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'renderSky',
      documentation: '',
      invocation: 'instance',
      declaration: 'renderSky boolean',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 17,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'bottomRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'bottomRadius number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 18,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'atmosphereHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'atmosphereHeight number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 19,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'groundAlbedo',
      documentation: '',
      invocation: 'instance',
      declaration: 'groundAlbedo Color',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 20,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'rayleighScattering',
      documentation: '',
      invocation: 'instance',
      declaration: 'rayleighScattering Color',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 21,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'rayleighScatteringScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'rayleighScatteringScale number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 22,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'rayleighScaleHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'rayleighScaleHeight number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 23,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'mieScattering',
      documentation: '',
      invocation: 'instance',
      declaration: 'mieScattering Color',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 24,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'mieScatteringScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'mieScatteringScale number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 25,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'mieAbsorption',
      documentation: '',
      invocation: 'instance',
      declaration: 'mieAbsorption Color',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 26,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'mieAbsorptionScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'mieAbsorptionScale number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 27,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'mieScaleHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'mieScaleHeight number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 28,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'mieAnisotropy',
      documentation: '',
      invocation: 'instance',
      declaration: 'mieAnisotropy number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 29,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'absorption',
      documentation: '',
      invocation: 'instance',
      declaration: 'absorption Color',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 30,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'absorptionScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'absorptionScale number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 31,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'absorptionTipAltitude',
      documentation: '',
      invocation: 'instance',
      declaration: 'absorptionTipAltitude number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 32,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'absorptionTipValue',
      documentation: '',
      invocation: 'instance',
      declaration: 'absorptionTipValue number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 33,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'absorptionWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'absorptionWidth number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 34,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'multiScatteringFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'multiScatteringFactor number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 35,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'skyLuminanceFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'skyLuminanceFactor Color',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 36,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'aerialPerspectiveDistanceScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'aerialPerspectiveDistanceScale number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 37,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'aerialPerspectiveStartDepth',
      documentation: '',
      invocation: 'instance',
      declaration: 'aerialPerspectiveStartDepth number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 38,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'traceSampleCountScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'traceSampleCountScale number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 39,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'transmittanceMinLightElevation',
      documentation: '',
      invocation: 'instance',
      declaration: 'transmittanceMinLightElevation number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 40,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'transformMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'transformMode SkyAtmosphereTransformMode',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 41,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'sunLight',
      documentation: '',
      invocation: 'instance',
      declaration: 'sunLight Light',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 42,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'secondLight',
      documentation: '',
      invocation: 'instance',
      declaration: 'secondLight Light',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 43,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'planetCenter',
      documentation: '',
      invocation: 'instance',
      declaration: 'planetCenter Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 44,
      kind: 'field',
      owner: 'SkyAtmosphere',
      name: 'parameterRevision',
      documentation: '',
      invocation: 'instance',
      declaration: 'parameterRevision integer',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 45,
      kind: 'value',
      owner: '',
      name: 'SkyAtmosphere',
      documentation: '',
      invocation: 'global',
      declaration: 'SkyAtmosphere = {}',
      annotations: [],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 50,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetRenderSky',
      documentation:
        'Enable physical background rendering independently of atmosphere lighting, AP and capture.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetRenderSky(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 54,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetRenderSky',
      documentation: 'Return the physical background request.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetRenderSky() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 59,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetBottomRadius',
      documentation: 'Set the planet ground radius in meters, at least 100.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetBottomRadius(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 63,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetBottomRadius',
      documentation: 'Return the planet ground radius in meters, at least 100.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetBottomRadius() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 68,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetAtmosphereHeight',
      documentation: 'Set the atmosphere thickness in meters, at least 100.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetAtmosphereHeight(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 72,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetAtmosphereHeight',
      documentation: 'Return the atmosphere thickness in meters, at least 100.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetAtmosphereHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 77,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetGroundAlbedo',
      documentation: 'Set the linear RGB ground albedo in [0, 1].',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetGroundAlbedo(value) end',
      annotations: ['@param value Color', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 81,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetGroundAlbedo',
      documentation: 'Return the linear RGB ground albedo in [0, 1].',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetGroundAlbedo() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 86,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetRayleighScattering',
      documentation: 'Set the nonnegative linear RGB Rayleigh coefficient shape.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetRayleighScattering(value) end',
      annotations: ['@param value Color', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 90,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetRayleighScattering',
      documentation: 'Return the nonnegative linear RGB Rayleigh coefficient shape.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetRayleighScattering() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 95,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetRayleighScatteringScale',
      documentation: 'Set the Rayleigh coefficient scale in inverse kilometers.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetRayleighScatteringScale(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 99,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetRayleighScatteringScale',
      documentation: 'Return the Rayleigh coefficient scale in inverse kilometers.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetRayleighScatteringScale() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 104,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetRayleighScaleHeight',
      documentation: 'Set the Rayleigh exponential scale height in meters, at least 1.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetRayleighScaleHeight(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 108,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetRayleighScaleHeight',
      documentation: 'Return the Rayleigh exponential scale height in meters, at least 1.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetRayleighScaleHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 113,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetMieScattering',
      documentation: 'Set the nonnegative linear RGB Mie scattering coefficient shape.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetMieScattering(value) end',
      annotations: ['@param value Color', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 117,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetMieScattering',
      documentation: 'Return the nonnegative linear RGB Mie scattering coefficient shape.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetMieScattering() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 122,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetMieScatteringScale',
      documentation: 'Set the Mie scattering scale in inverse kilometers.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetMieScatteringScale(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 126,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetMieScatteringScale',
      documentation: 'Return the Mie scattering scale in inverse kilometers.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetMieScatteringScale() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 131,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetMieAbsorption',
      documentation: 'Set the nonnegative linear RGB Mie absorption coefficient shape.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetMieAbsorption(value) end',
      annotations: ['@param value Color', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 135,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetMieAbsorption',
      documentation: 'Return the nonnegative linear RGB Mie absorption coefficient shape.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetMieAbsorption() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 140,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetMieAbsorptionScale',
      documentation: 'Set the Mie absorption scale in inverse kilometers.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetMieAbsorptionScale(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 144,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetMieAbsorptionScale',
      documentation: 'Return the Mie absorption scale in inverse kilometers.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetMieAbsorptionScale() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 149,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetMieScaleHeight',
      documentation: 'Set the Mie exponential scale height in meters, at least 1.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetMieScaleHeight(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 153,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetMieScaleHeight',
      documentation: 'Return the Mie exponential scale height in meters, at least 1.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetMieScaleHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 158,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetMieAnisotropy',
      documentation: 'Set the Mie Henyey-Greenstein anisotropy in [-0.99, 0.99].',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetMieAnisotropy(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 162,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetMieAnisotropy',
      documentation: 'Return the Mie Henyey-Greenstein anisotropy in [-0.99, 0.99].',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetMieAnisotropy() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 167,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetAbsorption',
      documentation: 'Set the nonnegative linear RGB absorption coefficient shape.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetAbsorption(value) end',
      annotations: ['@param value Color', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 171,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetAbsorption',
      documentation: 'Return the nonnegative linear RGB absorption coefficient shape.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetAbsorption() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 176,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetAbsorptionScale',
      documentation: 'Set the absorption scale in inverse kilometers.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetAbsorptionScale(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 180,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetAbsorptionScale',
      documentation: 'Return the absorption scale in inverse kilometers.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetAbsorptionScale() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 185,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetAbsorptionTipAltitude',
      documentation: 'Set the absorption tent peak altitude in meters.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetAbsorptionTipAltitude(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 189,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetAbsorptionTipAltitude',
      documentation: 'Return the absorption tent peak altitude in meters.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetAbsorptionTipAltitude() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 194,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetAbsorptionTipValue',
      documentation: 'Set the absorption tent peak density; each layer is saturated to [0, 1].',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetAbsorptionTipValue(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 198,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetAbsorptionTipValue',
      documentation: 'Return the absorption tent peak density; each layer is saturated to [0, 1].',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetAbsorptionTipValue() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 203,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetAbsorptionWidth',
      documentation: 'Set the absorption tent half-width in meters; zero disables this layer.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetAbsorptionWidth(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 207,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetAbsorptionWidth',
      documentation: 'Return the absorption tent half-width in meters; zero disables this layer.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetAbsorptionWidth() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 212,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetMultiScatteringFactor',
      documentation: 'Set the atmosphere multiple-scattering multiplier in [0, 100].',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetMultiScatteringFactor(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 216,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetMultiScatteringFactor',
      documentation: 'Return the atmosphere multiple-scattering multiplier in [0, 100].',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetMultiScatteringFactor() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 221,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetSkyLuminanceFactor',
      documentation: 'Set the nonnegative linear RGB sky luminance multiplier.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetSkyLuminanceFactor(value) end',
      annotations: ['@param value Color', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 225,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetSkyLuminanceFactor',
      documentation: 'Return the nonnegative linear RGB sky luminance multiplier.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetSkyLuminanceFactor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 230,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetAerialPerspectiveDistanceScale',
      documentation:
        'Set the nonnegative optical-depth distance multiplier for aerial perspective.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetAerialPerspectiveDistanceScale(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 234,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetAerialPerspectiveDistanceScale',
      documentation:
        'Return the nonnegative optical-depth distance multiplier for aerial perspective.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetAerialPerspectiveDistanceScale() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 239,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetAerialPerspectiveStartDepth',
      documentation: 'Set the aerial-perspective start distance in meters.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetAerialPerspectiveStartDepth(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 243,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetAerialPerspectiveStartDepth',
      documentation: 'Return the aerial-perspective start distance in meters.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetAerialPerspectiveStartDepth() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 248,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetTraceSampleCountScale',
      documentation: 'Set the view integration sample-count scale in [0.1, 8].',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetTraceSampleCountScale(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 252,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetTraceSampleCountScale',
      documentation: 'Return the view integration sample-count scale in [0.1, 8].',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetTraceSampleCountScale() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 257,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetTransmittanceMinLightElevation',
      documentation:
        'Set the minimum elevation in degrees for the UE ground-light transmittance approximation.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetTransmittanceMinLightElevation(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 261,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetTransmittanceMinLightElevation',
      documentation:
        'Return the minimum elevation in degrees for the UE ground-light transmittance approximation.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetTransmittanceMinLightElevation() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 266,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetTransformMode',
      documentation: 'Set the planet placement policy.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetTransformMode(mode) end',
      annotations: ['@param mode SkyAtmosphereTransformMode', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 270,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetTransformMode',
      documentation: 'Return the planet placement policy.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetTransformMode() end',
      annotations: ['@return SkyAtmosphereTransformMode'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 274,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetPlanetCenter',
      documentation: 'Return the resolved planet center in world meters.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetPlanetCenter() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 279,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetSunLight',
      documentation: 'Bind the primary directional light; nil disables it.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetSunLight(light) end',
      annotations: ['@param light Light', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 283,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetSunLight',
      documentation: 'Return the primary light.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetSunLight() end',
      annotations: ['@return Light'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 288,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'SetSecondLight',
      documentation: 'Bind an optional second directional light; nil disables it.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:SetSecondLight(light) end',
      annotations: ['@param light Light', '@return nil'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 292,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetSecondLight',
      documentation: 'Return the second light.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetSecondLight() end',
      annotations: ['@return Light'],
    },
    {
      source: '.emmylua/SkyAtmosphere.d.lua',
      line: 296,
      kind: 'function',
      owner: 'SkyAtmosphere',
      name: 'GetParameterRevision',
      documentation: 'Return the nonzero parameter revision.',
      invocation: 'instance',
      declaration: 'SkyAtmosphere:GetParameterRevision() end',
      annotations: ['@return integer'],
    },
  ]
}
