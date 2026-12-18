import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/ProceduralSky
// ---@class ProceduralSky : Component
// ---@field skyTopColor Color
// ---@field skyHorizonColor Color
// ---@field skyCurve number
// ---@field skyEnergy number
// ---@field groundBottomColor Color
// ---@field groundHorizonColor Color
// ---@field groundCurve number
// ---@field groundEnergy number
// ---@field sunAngleMax number
// ---@field sunCurve number
// ---@field sunDiskSize number
// ---@field sunEnergy number
// ---@field exposure number
// ---@field sunLight Light
// ---@field skybox Skybox
// ---@field material Material
// ---@param color Color Zenith color (sRGB)
// ---@return nil
// ---@param color Color Sky color at the horizon (sRGB)
// ---@return nil
// ---@param curve number Horizon-to-top blend curve, > 0 (default 0.15)
// ---@return nil
// ---@param energy number Multiplier of the sky colors (default 1)
// ---@return nil
// ---@param color Color Color straight down (sRGB)
// ---@return nil
// ---@param color Color Ground color at the horizon (sRGB)
// ---@return nil
// ---@param curve number Horizon-to-bottom blend curve, > 0 (default 0.02)
// ---@return nil
// ---@param energy number Multiplier of the ground colors (default 1)
// ---@return nil
// ---@param degrees number Angular radius where the sun glow ends (default 30)
// ---@return nil
// ---@param curve number Sun glow falloff curve, > 0 (default 0.15)
// ---@return nil
// ---@param degrees number Apparent sun disc diameter (default 0.5)
// ---@return nil
// ---@param energy number Sun radiance relative to the light's color * brightness (default 1)
// ---@return nil
// ---@param exposure number Multiplier of the final sky color (default 1)
// ---@return nil
// --- Follow this directional light's direction, color and brightness as the sun; nil draws no sun.
// ---@param light Light|nil Directional light
// ---@return nil
// ---@return Color
// ---@return Color
// ---@return number
// ---@return number
// ---@return Color
// ---@return Color
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return Light
// --- Skybox this component renders through.
// ---@return Skybox
// --- Built-in sky material; tweak other uniforms here only if you know the shader.
// ---@return Material
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'ProceduralSky',
      documentation: '',
      invocation: 'global',
      declaration: 'ProceduralSky : Component',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 6,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'skyTopColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'skyTopColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 7,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'skyHorizonColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'skyHorizonColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 8,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'skyCurve',
      documentation: '',
      invocation: 'instance',
      declaration: 'skyCurve number',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 9,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'skyEnergy',
      documentation: '',
      invocation: 'instance',
      declaration: 'skyEnergy number',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 10,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'groundBottomColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'groundBottomColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 11,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'groundHorizonColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'groundHorizonColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 12,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'groundCurve',
      documentation: '',
      invocation: 'instance',
      declaration: 'groundCurve number',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 13,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'groundEnergy',
      documentation: '',
      invocation: 'instance',
      declaration: 'groundEnergy number',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 14,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'sunAngleMax',
      documentation: '',
      invocation: 'instance',
      declaration: 'sunAngleMax number',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 15,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'sunCurve',
      documentation: '',
      invocation: 'instance',
      declaration: 'sunCurve number',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 16,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'sunDiskSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'sunDiskSize number',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 17,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'sunEnergy',
      documentation: '',
      invocation: 'instance',
      declaration: 'sunEnergy number',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 18,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'exposure',
      documentation: '',
      invocation: 'instance',
      declaration: 'exposure number',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 19,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'sunLight',
      documentation: '',
      invocation: 'instance',
      declaration: 'sunLight Light',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 20,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'skybox',
      documentation: '',
      invocation: 'instance',
      declaration: 'skybox Skybox',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 21,
      kind: 'field',
      owner: 'ProceduralSky',
      name: 'material',
      documentation: '',
      invocation: 'instance',
      declaration: 'material Material',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 22,
      kind: 'value',
      owner: '',
      name: 'ProceduralSky',
      documentation: '',
      invocation: 'global',
      declaration: 'ProceduralSky = {}',
      annotations: [],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 26,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'SetSkyTopColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:SetSkyTopColor(color) end',
      annotations: ['@param color Color Zenith color (sRGB)', '@return nil'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 30,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'SetSkyHorizonColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:SetSkyHorizonColor(color) end',
      annotations: ['@param color Color Sky color at the horizon (sRGB)', '@return nil'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 34,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'SetSkyCurve',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:SetSkyCurve(curve) end',
      annotations: [
        '@param curve number Horizon-to-top blend curve, > 0 (default 0.15)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 38,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'SetSkyEnergy',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:SetSkyEnergy(energy) end',
      annotations: ['@param energy number Multiplier of the sky colors (default 1)', '@return nil'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 42,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'SetGroundBottomColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:SetGroundBottomColor(color) end',
      annotations: ['@param color Color Color straight down (sRGB)', '@return nil'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 46,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'SetGroundHorizonColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:SetGroundHorizonColor(color) end',
      annotations: ['@param color Color Ground color at the horizon (sRGB)', '@return nil'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 50,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'SetGroundCurve',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:SetGroundCurve(curve) end',
      annotations: [
        '@param curve number Horizon-to-bottom blend curve, > 0 (default 0.02)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 54,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'SetGroundEnergy',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:SetGroundEnergy(energy) end',
      annotations: [
        '@param energy number Multiplier of the ground colors (default 1)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 58,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'SetSunAngleMax',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:SetSunAngleMax(degrees) end',
      annotations: [
        '@param degrees number Angular radius where the sun glow ends (default 30)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 62,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'SetSunCurve',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:SetSunCurve(curve) end',
      annotations: [
        '@param curve number Sun glow falloff curve, > 0 (default 0.15)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 66,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'SetSunDiskSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:SetSunDiskSize(degrees) end',
      annotations: [
        '@param degrees number Apparent sun disc diameter (default 0.5)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 70,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'SetSunEnergy',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:SetSunEnergy(energy) end',
      annotations: [
        "@param energy number Sun radiance relative to the light's color * brightness (default 1)",
        '@return nil',
      ],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 74,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'SetExposure',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:SetExposure(exposure) end',
      annotations: [
        '@param exposure number Multiplier of the final sky color (default 1)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 79,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'SetSunLight',
      documentation:
        "Follow this directional light's direction, color and brightness as the sun; nil draws no sun.",
      invocation: 'instance',
      declaration: 'ProceduralSky:SetSunLight(light) end',
      annotations: ['@param light Light|nil Directional light', '@return nil'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 82,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetSkyTopColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetSkyTopColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 85,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetSkyHorizonColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetSkyHorizonColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 88,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetSkyCurve',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetSkyCurve() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 91,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetSkyEnergy',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetSkyEnergy() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 94,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetGroundBottomColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetGroundBottomColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 97,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetGroundHorizonColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetGroundHorizonColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 100,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetGroundCurve',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetGroundCurve() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 103,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetGroundEnergy',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetGroundEnergy() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 106,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetSunAngleMax',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetSunAngleMax() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 109,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetSunCurve',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetSunCurve() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 112,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetSunDiskSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetSunDiskSize() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 115,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetSunEnergy',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetSunEnergy() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 118,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetExposure',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetExposure() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 121,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetSunLight',
      documentation: '',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetSunLight() end',
      annotations: ['@return Light'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 125,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetSkybox',
      documentation: 'Skybox this component renders through.',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetSkybox() end',
      annotations: ['@return Skybox'],
    },
    {
      source: '.emmylua/ProceduralSky.d.lua',
      line: 129,
      kind: 'function',
      owner: 'ProceduralSky',
      name: 'GetMaterial',
      documentation:
        'Built-in sky material; tweak other uniforms here only if you know the shader.',
      invocation: 'instance',
      declaration: 'ProceduralSky:GetMaterial() end',
      annotations: ['@return Material'],
    },
  ]
}
