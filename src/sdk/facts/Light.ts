import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Light
// --- LightType enum values
// ---@alias LightType integer
// ---@type LightType
// ---@type LightType
// ---@type LightType
// ---@type LightType
// ---@class BiasParameters
// ---@overload fun(constantBias: number, slopeScaledBias: number, normalOffset?: number): BiasParameters
// ---@overload fun(): BiasParameters
// ---@field constantBias number
// ---@field slopeScaledBias number
// ---@field normalOffset number
// ---@overload fun(self: BiasParameters, constantBias: number, slopeScaledBias: number, normalOffset?: number): BiasParameters
// ---@overload fun(constantBias: number, slopeScaledBias: number, normalOffset?: number): BiasParameters
// ---@return BiasParameters
// ---@class CascadeParameters
// ---@overload fun(split1: number, split2: number, split3: number, split4: number, fadeStart: number, biasAutoAdjust?: number): CascadeParameters
// ---@overload fun(): CascadeParameters
// ---@field fadeStart number
// ---@field biasAutoAdjust number
// ---@overload fun(self: CascadeParameters, split1: number, split2: number, split3: number, split4: number, fadeStart: number, biasAutoAdjust?: number): CascadeParameters
// ---@overload fun(split1: number, split2: number, split3: number, split4: number, fadeStart: number, biasAutoAdjust?: number): CascadeParameters
// ---@return CascadeParameters
// ---@class FocusParameters
// ---@overload fun(focus: boolean, nonUniform: boolean, autoSize: boolean, quantize: number, minView: number): FocusParameters
// ---@overload fun(): FocusParameters
// ---@field focus boolean
// ---@field nonUniform boolean
// ---@field autoSize boolean
// ---@field quantize number
// ---@field minView number
// ---@overload fun(self: FocusParameters, focus: boolean, nonUniform: boolean, autoSize: boolean, quantize: number, minView: number): FocusParameters
// ---@overload fun(focus: boolean, nonUniform: boolean, autoSize: boolean, quantize: number, minView: number): FocusParameters
// ---@return FocusParameters
// ---@class Light : Drawable
// ---@field lightType LightType
// ---@field perVertex boolean
// ---@field color Color
// ---@field temperature number
// ---@field useTemperature boolean
// ---@field perPixelAtmosphereTransmittance boolean
// ---@field atmosphereSunDiskColorScale Color
// ---@field radius number
// ---@field softRadius number
// ---@field length number
// ---@field sourceAngle number
// ---@field sourceWidth number
// ---@field sourceHeight number
// ---@field barnDoorAngle number
// ---@field barnDoorLength number
// ---@field usePhysicalValues boolean
// ---@field specularIntensity number
// ---@field brightness number
// ---@field range number
// ---@field fov number Legacy full spotlight cone angle in degrees, derived from outerConeAngle.
// ---@field aspectRatio number
// ---@field fadeDistance number
// ---@field shadowFadeDistance number
// ---@field shadowBias BiasParameters
// ---@field shadowCascade CascadeParameters
// ---@field temporalShadows boolean
// ---@field temporalShadowIntervals Vector4
// ---@field temporalShadowPadding number
// ---@field temporalShadowBlend number
// ---@field temporalShadowDynamicDirty boolean
// ---@field affectVolumetricFog boolean
// ---@field volumetricFogIntensity number
// ---@field volumetricFogShadows boolean
// ---@field shadowFocus FocusParameters
// ---@field shadowIntensity number
// ---@field shadowResolution number
// ---@field shadowNearFarRatio number
// ---@field shadowMaxExtrusion number
// ---@field rampTexture Texture
// ---@field shapeTexture Texture
// ---@field lightFunctionMaterial Material
// ---@field lightFunctionExtent number
// ---@field lightFunctionResolution integer
// ---@field lightFunctionColored boolean
// ---@field lightFunctionDisabledBrightness number
// ---@field frustum Frustum
// ---@field numShadowSplits integer
// ---@field negative boolean
// ---@field effectiveColor Color
// ---@field effectiveSpecularIntensity number
// ---@field punctualLight boolean
// ---@field innerConeAngle number
// ---@field outerConeAngle number
// ---@param type LightType
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param color Color
// ---@return nil
// ---@param temperature number
// ---@return nil
// ---@param enable boolean
// ---@return nil
// --- Enable per-pixel atmosphere sunlight for opaque deferred receivers; otherwise use ground transmittance.
// ---@param enable boolean
// ---@return nil
// --- Set the linear atmosphere disk radiance multiplier, independent of surface lighting.
// ---@param color Color
// ---@return nil
// ---@param redius number
// ---@return nil
// ---@param radius number
// ---@return nil
// ---@param length number
// ---@return nil
// --- Set the directional source angular diameter in degrees [0, 20].
// ---@param angle number
// ---@return nil
// ---@param width number
// ---@return nil
// ---@param height number
// ---@return nil
// ---@param angle number
// ---@return nil
// ---@param length number
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param intensity number
// ---@return nil
// ---@param brightness number
// ---@return nil
// ---@param range number
// ---@return nil
// --- Set legacy full spotlight field of view in degrees; the value is backed by the clustered-light outer cone.
// ---@param fov number
// ---@return nil
// ---@param aspectRatio number
// ---@return nil
// ---@param distance number
// ---@return nil
// ---@param distance number
// ---@return nil
// ---@param parameters BiasParameters
// ---@return nil
// ---@param parameters CascadeParameters
// ---@return nil
// --- Enable directional temporal shadows; unsupported views keep ordinary PCF shadows.
// ---@param enable boolean
// ---@return nil
// --- Return the current temporal shadows setting.
// ---@return boolean
// --- Set integer frame intervals in 1..64; the first cascade always updates each frame.
// ---@param intervals Vector4
// ---@return nil
// --- Return the current temporal shadow intervals setting.
// ---@return Vector4
// --- Set far-cascade radius padding in 0..0.5; the default is 0.05.
// ---@param padding number
// ---@return nil
// --- Return the current temporal shadow padding setting.
// ---@return number
// --- Set total relative cascade blend width in 0..0.2; zero disables blending.
// ---@param blend number
// ---@return nil
// --- Return the current temporal shadow blend setting.
// ---@return number
// --- Enable budget-limited caster-change priority; disabled by default.
// ---@param enable boolean
// ---@return nil
// --- Return the current temporal shadow dynamic dirty setting.
// ---@return boolean
// --- Set the extra receiver radius a static far-cascade source keeps for later FOV growth, as a fraction in 0..1; the default is 0, where every caster a cascade can draw is also inside its source window.
// ---@param margin number
// ---@return nil
// --- Return the current static source receiver margin.
// ---@return number
// --- Force cached shadow invalidation at the next prepared view.
// ---@return nil
// --- Set whether this light injects into volumetric fog (directional, point, spot and rect lights). Default true; has no effect unless the zone enables volumetric fog.
// ---@param enable boolean
// ---@return nil
// --- Return whether this light injects into volumetric fog.
// ---@return boolean
// --- Set the volumetric fog in-scattering multiplier; the default is 1.
// ---@param intensity number
// ---@return nil
// --- Return the volumetric fog in-scattering multiplier.
// ---@return number
// --- Set whether the light's shadow map occludes its volumetric fog contribution (light shafts); the default is true.
// ---@param enable boolean
// ---@return nil
// --- Return whether the light's shadow map occludes its volumetric fog contribution.
// ---@return boolean
// ---@param parameters FocusParameters
// ---@return nil
// ---@param intensity number
// ---@return nil
// ---@param resolution number
// ---@return nil
// ---@param nearFarRatio number
// ---@return nil
// ---@param extrusion number
// ---@return nil
// ---@param texture Texture
// ---@return nil
// ---@param texture Texture
// ---@return nil
// --- Set the light function material (shader_type light_function); directional lights only, nil disables it. Modulates deferred lighting and volumetric fog; forward-lit surfaces are unaffected.
// ---@param material Material
// ---@return nil
// --- Set the side length in meters of the square area the light function map covers, centered on the camera.
// ---@param extent number
// ---@return nil
// --- Set the light function map resolution in texels per side (64..4096).
// ---@param resolution integer
// ---@return nil
// --- Set whether the light function map keeps color (values above 1 allowed) instead of greyscale.
// ---@param colored boolean
// ---@return nil
// --- Set the multiplier applied outside the light function map (default 1: unchanged light).
// ---@param brightness number
// ---@return nil
// ---@return LightType
// ---@return boolean
// ---@return Color
// ---@return number
// ---@return boolean
// --- Return the per-pixel atmospheric sunlight option.
// ---@return boolean
// --- Return the atmosphere disk radiance multiplier.
// ---@return Color
// ---@return number
// ---@return number
// ---@return number
// --- Return the directional source angular diameter in degrees.
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return boolean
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
// ---@return BiasParameters
// ---@return CascadeParameters
// ---@return FocusParameters
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return Texture
// ---@return Texture
// ---@return Material
// ---@return number
// ---@return integer
// ---@return boolean
// ---@return number
// ---@return Frustum
// ---@return integer
// ---@return boolean
// ---@param flag boolean
// ---@return nil
// ---@param f boolean
// ---@return nil
// ---@return boolean
// ---@param angle number
// ---@return nil
// ---@param angle number
// ---@return nil
// ---@return number
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Light.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'LightType',
      documentation: 'LightType enum values',
      invocation: 'global',
      declaration: 'LightType integer',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'LIGHT_DIRECTIONAL',
      documentation: '',
      invocation: 'global',
      declaration: 'LIGHT_DIRECTIONAL = 0',
      annotations: ['@type LightType'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'LIGHT_SPOT',
      documentation: '',
      invocation: 'global',
      declaration: 'LIGHT_SPOT = LIGHT_SPOT',
      annotations: ['@type LightType'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'LIGHT_POINT',
      documentation: '',
      invocation: 'global',
      declaration: 'LIGHT_POINT = LIGHT_POINT',
      annotations: ['@type LightType'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'LIGHT_RECT',
      documentation: '',
      invocation: 'global',
      declaration: 'LIGHT_RECT = LIGHT_RECT',
      annotations: ['@type LightType'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 17,
      kind: 'class',
      owner: '',
      name: 'BiasParameters',
      documentation: '',
      invocation: 'global',
      declaration: 'BiasParameters',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 20,
      kind: 'field',
      owner: 'BiasParameters',
      name: 'constantBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'constantBias number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 21,
      kind: 'field',
      owner: 'BiasParameters',
      name: 'slopeScaledBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'slopeScaledBias number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 22,
      kind: 'field',
      owner: 'BiasParameters',
      name: 'normalOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'normalOffset number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 23,
      kind: 'value',
      owner: '',
      name: 'BiasParameters',
      documentation: '',
      invocation: 'global',
      declaration: 'BiasParameters = {}',
      annotations: [
        '@overload fun(constantBias: number, slopeScaledBias: number, normalOffset?: number): BiasParameters',
        '@overload fun(): BiasParameters',
      ],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 28,
      kind: 'function',
      owner: 'BiasParameters',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'BiasParameters.new() end',
      annotations: [
        '@overload fun(self: BiasParameters, constantBias: number, slopeScaledBias: number, normalOffset?: number): BiasParameters',
        '@overload fun(constantBias: number, slopeScaledBias: number, normalOffset?: number): BiasParameters',
        '@return BiasParameters',
      ],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 31,
      kind: 'class',
      owner: '',
      name: 'CascadeParameters',
      documentation: '',
      invocation: 'global',
      declaration: 'CascadeParameters',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 34,
      kind: 'field',
      owner: 'CascadeParameters',
      name: 'fadeStart',
      documentation: '',
      invocation: 'instance',
      declaration: 'fadeStart number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 35,
      kind: 'field',
      owner: 'CascadeParameters',
      name: 'biasAutoAdjust',
      documentation: '',
      invocation: 'instance',
      declaration: 'biasAutoAdjust number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 36,
      kind: 'value',
      owner: '',
      name: 'CascadeParameters',
      documentation: '',
      invocation: 'global',
      declaration: 'CascadeParameters = {}',
      annotations: [
        '@overload fun(split1: number, split2: number, split3: number, split4: number, fadeStart: number, biasAutoAdjust?: number): CascadeParameters',
        '@overload fun(): CascadeParameters',
      ],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 41,
      kind: 'function',
      owner: 'CascadeParameters',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'CascadeParameters.new() end',
      annotations: [
        '@overload fun(self: CascadeParameters, split1: number, split2: number, split3: number, split4: number, fadeStart: number, biasAutoAdjust?: number): CascadeParameters',
        '@overload fun(split1: number, split2: number, split3: number, split4: number, fadeStart: number, biasAutoAdjust?: number): CascadeParameters',
        '@return CascadeParameters',
      ],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 44,
      kind: 'class',
      owner: '',
      name: 'FocusParameters',
      documentation: '',
      invocation: 'global',
      declaration: 'FocusParameters',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 47,
      kind: 'field',
      owner: 'FocusParameters',
      name: 'focus',
      documentation: '',
      invocation: 'instance',
      declaration: 'focus boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 48,
      kind: 'field',
      owner: 'FocusParameters',
      name: 'nonUniform',
      documentation: '',
      invocation: 'instance',
      declaration: 'nonUniform boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 49,
      kind: 'field',
      owner: 'FocusParameters',
      name: 'autoSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'autoSize boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 50,
      kind: 'field',
      owner: 'FocusParameters',
      name: 'quantize',
      documentation: '',
      invocation: 'instance',
      declaration: 'quantize number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 51,
      kind: 'field',
      owner: 'FocusParameters',
      name: 'minView',
      documentation: '',
      invocation: 'instance',
      declaration: 'minView number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 52,
      kind: 'value',
      owner: '',
      name: 'FocusParameters',
      documentation: '',
      invocation: 'global',
      declaration: 'FocusParameters = {}',
      annotations: [
        '@overload fun(focus: boolean, nonUniform: boolean, autoSize: boolean, quantize: number, minView: number): FocusParameters',
        '@overload fun(): FocusParameters',
      ],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 57,
      kind: 'function',
      owner: 'FocusParameters',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'FocusParameters.new() end',
      annotations: [
        '@overload fun(self: FocusParameters, focus: boolean, nonUniform: boolean, autoSize: boolean, quantize: number, minView: number): FocusParameters',
        '@overload fun(focus: boolean, nonUniform: boolean, autoSize: boolean, quantize: number, minView: number): FocusParameters',
        '@return FocusParameters',
      ],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 60,
      kind: 'class',
      owner: '',
      name: 'Light',
      documentation: '',
      invocation: 'global',
      declaration: 'Light : Drawable',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 61,
      kind: 'field',
      owner: 'Light',
      name: 'lightType',
      documentation: '',
      invocation: 'instance',
      declaration: 'lightType LightType',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 62,
      kind: 'field',
      owner: 'Light',
      name: 'perVertex',
      documentation: '',
      invocation: 'instance',
      declaration: 'perVertex boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 63,
      kind: 'field',
      owner: 'Light',
      name: 'color',
      documentation: '',
      invocation: 'instance',
      declaration: 'color Color',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 64,
      kind: 'field',
      owner: 'Light',
      name: 'temperature',
      documentation: '',
      invocation: 'instance',
      declaration: 'temperature number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 65,
      kind: 'field',
      owner: 'Light',
      name: 'useTemperature',
      documentation: '',
      invocation: 'instance',
      declaration: 'useTemperature boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 66,
      kind: 'field',
      owner: 'Light',
      name: 'perPixelAtmosphereTransmittance',
      documentation: '',
      invocation: 'instance',
      declaration: 'perPixelAtmosphereTransmittance boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 67,
      kind: 'field',
      owner: 'Light',
      name: 'atmosphereSunDiskColorScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'atmosphereSunDiskColorScale Color',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 68,
      kind: 'field',
      owner: 'Light',
      name: 'radius',
      documentation: '',
      invocation: 'instance',
      declaration: 'radius number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 69,
      kind: 'field',
      owner: 'Light',
      name: 'softRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'softRadius number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 70,
      kind: 'field',
      owner: 'Light',
      name: 'length',
      documentation: '',
      invocation: 'instance',
      declaration: 'length number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 71,
      kind: 'field',
      owner: 'Light',
      name: 'sourceAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'sourceAngle number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 72,
      kind: 'field',
      owner: 'Light',
      name: 'sourceWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'sourceWidth number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 73,
      kind: 'field',
      owner: 'Light',
      name: 'sourceHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'sourceHeight number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 74,
      kind: 'field',
      owner: 'Light',
      name: 'barnDoorAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'barnDoorAngle number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 75,
      kind: 'field',
      owner: 'Light',
      name: 'barnDoorLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'barnDoorLength number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 76,
      kind: 'field',
      owner: 'Light',
      name: 'usePhysicalValues',
      documentation: '',
      invocation: 'instance',
      declaration: 'usePhysicalValues boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 77,
      kind: 'field',
      owner: 'Light',
      name: 'specularIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'specularIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 78,
      kind: 'field',
      owner: 'Light',
      name: 'brightness',
      documentation: '',
      invocation: 'instance',
      declaration: 'brightness number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 79,
      kind: 'field',
      owner: 'Light',
      name: 'range',
      documentation: '',
      invocation: 'instance',
      declaration: 'range number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 80,
      kind: 'field',
      owner: 'Light',
      name: 'fov',
      documentation: '',
      invocation: 'instance',
      declaration:
        'fov number Legacy full spotlight cone angle in degrees, derived from outerConeAngle.',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 81,
      kind: 'field',
      owner: 'Light',
      name: 'aspectRatio',
      documentation: '',
      invocation: 'instance',
      declaration: 'aspectRatio number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 82,
      kind: 'field',
      owner: 'Light',
      name: 'fadeDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'fadeDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 83,
      kind: 'field',
      owner: 'Light',
      name: 'shadowFadeDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowFadeDistance number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 84,
      kind: 'field',
      owner: 'Light',
      name: 'shadowBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowBias BiasParameters',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 85,
      kind: 'field',
      owner: 'Light',
      name: 'shadowCascade',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowCascade CascadeParameters',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 86,
      kind: 'field',
      owner: 'Light',
      name: 'temporalShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'temporalShadows boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 87,
      kind: 'field',
      owner: 'Light',
      name: 'temporalShadowIntervals',
      documentation: '',
      invocation: 'instance',
      declaration: 'temporalShadowIntervals Vector4',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 88,
      kind: 'field',
      owner: 'Light',
      name: 'temporalShadowPadding',
      documentation: '',
      invocation: 'instance',
      declaration: 'temporalShadowPadding number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 89,
      kind: 'field',
      owner: 'Light',
      name: 'temporalShadowBlend',
      documentation: '',
      invocation: 'instance',
      declaration: 'temporalShadowBlend number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 90,
      kind: 'field',
      owner: 'Light',
      name: 'temporalShadowDynamicDirty',
      documentation: '',
      invocation: 'instance',
      declaration: 'temporalShadowDynamicDirty boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 91,
      kind: 'field',
      owner: 'Light',
      name: 'affectVolumetricFog',
      documentation: '',
      invocation: 'instance',
      declaration: 'affectVolumetricFog boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 92,
      kind: 'field',
      owner: 'Light',
      name: 'volumetricFogIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 93,
      kind: 'field',
      owner: 'Light',
      name: 'volumetricFogShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumetricFogShadows boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 94,
      kind: 'field',
      owner: 'Light',
      name: 'shadowFocus',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowFocus FocusParameters',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 95,
      kind: 'field',
      owner: 'Light',
      name: 'shadowIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 96,
      kind: 'field',
      owner: 'Light',
      name: 'shadowResolution',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowResolution number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 97,
      kind: 'field',
      owner: 'Light',
      name: 'shadowNearFarRatio',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowNearFarRatio number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 98,
      kind: 'field',
      owner: 'Light',
      name: 'shadowMaxExtrusion',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowMaxExtrusion number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 99,
      kind: 'field',
      owner: 'Light',
      name: 'rampTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'rampTexture Texture',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 100,
      kind: 'field',
      owner: 'Light',
      name: 'shapeTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'shapeTexture Texture',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 101,
      kind: 'field',
      owner: 'Light',
      name: 'lightFunctionMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'lightFunctionMaterial Material',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 102,
      kind: 'field',
      owner: 'Light',
      name: 'lightFunctionExtent',
      documentation: '',
      invocation: 'instance',
      declaration: 'lightFunctionExtent number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 103,
      kind: 'field',
      owner: 'Light',
      name: 'lightFunctionResolution',
      documentation: '',
      invocation: 'instance',
      declaration: 'lightFunctionResolution integer',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 104,
      kind: 'field',
      owner: 'Light',
      name: 'lightFunctionColored',
      documentation: '',
      invocation: 'instance',
      declaration: 'lightFunctionColored boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 105,
      kind: 'field',
      owner: 'Light',
      name: 'lightFunctionDisabledBrightness',
      documentation: '',
      invocation: 'instance',
      declaration: 'lightFunctionDisabledBrightness number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 106,
      kind: 'field',
      owner: 'Light',
      name: 'frustum',
      documentation: '',
      invocation: 'instance',
      declaration: 'frustum Frustum',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 107,
      kind: 'field',
      owner: 'Light',
      name: 'numShadowSplits',
      documentation: '',
      invocation: 'instance',
      declaration: 'numShadowSplits integer',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 108,
      kind: 'field',
      owner: 'Light',
      name: 'negative',
      documentation: '',
      invocation: 'instance',
      declaration: 'negative boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 109,
      kind: 'field',
      owner: 'Light',
      name: 'effectiveColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'effectiveColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 110,
      kind: 'field',
      owner: 'Light',
      name: 'effectiveSpecularIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'effectiveSpecularIntensity number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 111,
      kind: 'field',
      owner: 'Light',
      name: 'punctualLight',
      documentation: '',
      invocation: 'instance',
      declaration: 'punctualLight boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 112,
      kind: 'field',
      owner: 'Light',
      name: 'innerConeAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'innerConeAngle number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 113,
      kind: 'field',
      owner: 'Light',
      name: 'outerConeAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'outerConeAngle number',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 114,
      kind: 'value',
      owner: '',
      name: 'Light',
      documentation: '',
      invocation: 'global',
      declaration: 'Light = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 118,
      kind: 'function',
      owner: 'Light',
      name: 'SetLightType',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetLightType(type) end',
      annotations: ['@param type LightType', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 122,
      kind: 'function',
      owner: 'Light',
      name: 'SetPerVertex',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetPerVertex(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 126,
      kind: 'function',
      owner: 'Light',
      name: 'SetColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetColor(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 130,
      kind: 'function',
      owner: 'Light',
      name: 'SetTemperature',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetTemperature(temperature) end',
      annotations: ['@param temperature number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 134,
      kind: 'function',
      owner: 'Light',
      name: 'SetUseTemperature',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetUseTemperature(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 139,
      kind: 'function',
      owner: 'Light',
      name: 'SetPerPixelAtmosphereTransmittance',
      documentation:
        'Enable per-pixel atmosphere sunlight for opaque deferred receivers; otherwise use ground transmittance.',
      invocation: 'instance',
      declaration: 'Light:SetPerPixelAtmosphereTransmittance(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 144,
      kind: 'function',
      owner: 'Light',
      name: 'SetAtmosphereSunDiskColorScale',
      documentation:
        'Set the linear atmosphere disk radiance multiplier, independent of surface lighting.',
      invocation: 'instance',
      declaration: 'Light:SetAtmosphereSunDiskColorScale(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 148,
      kind: 'function',
      owner: 'Light',
      name: 'SetRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetRadius(redius) end',
      annotations: ['@param redius number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 152,
      kind: 'function',
      owner: 'Light',
      name: 'SetSoftRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetSoftRadius(radius) end',
      annotations: ['@param radius number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 156,
      kind: 'function',
      owner: 'Light',
      name: 'SetLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetLength(length) end',
      annotations: ['@param length number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 161,
      kind: 'function',
      owner: 'Light',
      name: 'SetSourceAngle',
      documentation: 'Set the directional source angular diameter in degrees [0, 20].',
      invocation: 'instance',
      declaration: 'Light:SetSourceAngle(angle) end',
      annotations: ['@param angle number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 165,
      kind: 'function',
      owner: 'Light',
      name: 'SetSourceWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetSourceWidth(width) end',
      annotations: ['@param width number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 169,
      kind: 'function',
      owner: 'Light',
      name: 'SetSourceHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetSourceHeight(height) end',
      annotations: ['@param height number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 173,
      kind: 'function',
      owner: 'Light',
      name: 'SetBarnDoorAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetBarnDoorAngle(angle) end',
      annotations: ['@param angle number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 177,
      kind: 'function',
      owner: 'Light',
      name: 'SetBarnDoorLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetBarnDoorLength(length) end',
      annotations: ['@param length number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 181,
      kind: 'function',
      owner: 'Light',
      name: 'SetUsePhysicalValues',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetUsePhysicalValues(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 185,
      kind: 'function',
      owner: 'Light',
      name: 'SetSpecularIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetSpecularIntensity(intensity) end',
      annotations: ['@param intensity number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 189,
      kind: 'function',
      owner: 'Light',
      name: 'SetBrightness',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetBrightness(brightness) end',
      annotations: ['@param brightness number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 193,
      kind: 'function',
      owner: 'Light',
      name: 'SetRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetRange(range) end',
      annotations: ['@param range number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 198,
      kind: 'function',
      owner: 'Light',
      name: 'SetFov',
      documentation:
        'Set legacy full spotlight field of view in degrees; the value is backed by the clustered-light outer cone.',
      invocation: 'instance',
      declaration: 'Light:SetFov(fov) end',
      annotations: ['@param fov number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 202,
      kind: 'function',
      owner: 'Light',
      name: 'SetAspectRatio',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetAspectRatio(aspectRatio) end',
      annotations: ['@param aspectRatio number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 206,
      kind: 'function',
      owner: 'Light',
      name: 'SetFadeDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetFadeDistance(distance) end',
      annotations: ['@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 210,
      kind: 'function',
      owner: 'Light',
      name: 'SetShadowFadeDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetShadowFadeDistance(distance) end',
      annotations: ['@param distance number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 214,
      kind: 'function',
      owner: 'Light',
      name: 'SetShadowBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetShadowBias(parameters) end',
      annotations: ['@param parameters BiasParameters', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 218,
      kind: 'function',
      owner: 'Light',
      name: 'SetShadowCascade',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetShadowCascade(parameters) end',
      annotations: ['@param parameters CascadeParameters', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 223,
      kind: 'function',
      owner: 'Light',
      name: 'SetTemporalShadows',
      documentation:
        'Enable directional temporal shadows; unsupported views keep ordinary PCF shadows.',
      invocation: 'instance',
      declaration: 'Light:SetTemporalShadows(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 227,
      kind: 'function',
      owner: 'Light',
      name: 'GetTemporalShadows',
      documentation: 'Return the current temporal shadows setting.',
      invocation: 'instance',
      declaration: 'Light:GetTemporalShadows() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 232,
      kind: 'function',
      owner: 'Light',
      name: 'SetTemporalShadowIntervals',
      documentation:
        'Set integer frame intervals in 1..64; the first cascade always updates each frame.',
      invocation: 'instance',
      declaration: 'Light:SetTemporalShadowIntervals(intervals) end',
      annotations: ['@param intervals Vector4', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 236,
      kind: 'function',
      owner: 'Light',
      name: 'GetTemporalShadowIntervals',
      documentation: 'Return the current temporal shadow intervals setting.',
      invocation: 'instance',
      declaration: 'Light:GetTemporalShadowIntervals() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 241,
      kind: 'function',
      owner: 'Light',
      name: 'SetTemporalShadowPadding',
      documentation: 'Set far-cascade radius padding in 0..0.5; the default is 0.05.',
      invocation: 'instance',
      declaration: 'Light:SetTemporalShadowPadding(padding) end',
      annotations: ['@param padding number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 245,
      kind: 'function',
      owner: 'Light',
      name: 'GetTemporalShadowPadding',
      documentation: 'Return the current temporal shadow padding setting.',
      invocation: 'instance',
      declaration: 'Light:GetTemporalShadowPadding() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 250,
      kind: 'function',
      owner: 'Light',
      name: 'SetTemporalShadowBlend',
      documentation: 'Set total relative cascade blend width in 0..0.2; zero disables blending.',
      invocation: 'instance',
      declaration: 'Light:SetTemporalShadowBlend(blend) end',
      annotations: ['@param blend number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 254,
      kind: 'function',
      owner: 'Light',
      name: 'GetTemporalShadowBlend',
      documentation: 'Return the current temporal shadow blend setting.',
      invocation: 'instance',
      declaration: 'Light:GetTemporalShadowBlend() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 259,
      kind: 'function',
      owner: 'Light',
      name: 'SetTemporalShadowDynamicDirty',
      documentation: 'Enable budget-limited caster-change priority; disabled by default.',
      invocation: 'instance',
      declaration: 'Light:SetTemporalShadowDynamicDirty(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 263,
      kind: 'function',
      owner: 'Light',
      name: 'GetTemporalShadowDynamicDirty',
      documentation: 'Return the current temporal shadow dynamic dirty setting.',
      invocation: 'instance',
      declaration: 'Light:GetTemporalShadowDynamicDirty() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 268,
      kind: 'function',
      owner: 'Light',
      name: 'SetTemporalShadowStaticMargin',
      documentation:
        'Set the extra receiver radius a static far-cascade source keeps for later FOV growth, as a fraction in 0..1; the default is 0, where every caster a cascade can draw is also inside its source window.',
      invocation: 'instance',
      declaration: 'Light:SetTemporalShadowStaticMargin(margin) end',
      annotations: ['@param margin number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 272,
      kind: 'function',
      owner: 'Light',
      name: 'GetTemporalShadowStaticMargin',
      documentation: 'Return the current static source receiver margin.',
      invocation: 'instance',
      declaration: 'Light:GetTemporalShadowStaticMargin() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 276,
      kind: 'function',
      owner: 'Light',
      name: 'InvalidateTemporalShadows',
      documentation: 'Force cached shadow invalidation at the next prepared view.',
      invocation: 'instance',
      declaration: 'Light:InvalidateTemporalShadows() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 281,
      kind: 'function',
      owner: 'Light',
      name: 'SetAffectVolumetricFog',
      documentation:
        'Set whether this light injects into volumetric fog (directional, point, spot and rect lights). Default true; has no effect unless the zone enables volumetric fog.',
      invocation: 'instance',
      declaration: 'Light:SetAffectVolumetricFog(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 285,
      kind: 'function',
      owner: 'Light',
      name: 'GetAffectVolumetricFog',
      documentation: 'Return whether this light injects into volumetric fog.',
      invocation: 'instance',
      declaration: 'Light:GetAffectVolumetricFog() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 290,
      kind: 'function',
      owner: 'Light',
      name: 'SetVolumetricFogIntensity',
      documentation: 'Set the volumetric fog in-scattering multiplier; the default is 1.',
      invocation: 'instance',
      declaration: 'Light:SetVolumetricFogIntensity(intensity) end',
      annotations: ['@param intensity number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 294,
      kind: 'function',
      owner: 'Light',
      name: 'GetVolumetricFogIntensity',
      documentation: 'Return the volumetric fog in-scattering multiplier.',
      invocation: 'instance',
      declaration: 'Light:GetVolumetricFogIntensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 299,
      kind: 'function',
      owner: 'Light',
      name: 'SetVolumetricFogShadows',
      documentation:
        "Set whether the light's shadow map occludes its volumetric fog contribution (light shafts); the default is true.",
      invocation: 'instance',
      declaration: 'Light:SetVolumetricFogShadows(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 303,
      kind: 'function',
      owner: 'Light',
      name: 'GetVolumetricFogShadows',
      documentation:
        "Return whether the light's shadow map occludes its volumetric fog contribution.",
      invocation: 'instance',
      declaration: 'Light:GetVolumetricFogShadows() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 307,
      kind: 'function',
      owner: 'Light',
      name: 'SetShadowFocus',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetShadowFocus(parameters) end',
      annotations: ['@param parameters FocusParameters', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 311,
      kind: 'function',
      owner: 'Light',
      name: 'SetShadowIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetShadowIntensity(intensity) end',
      annotations: ['@param intensity number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 315,
      kind: 'function',
      owner: 'Light',
      name: 'SetShadowResolution',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetShadowResolution(resolution) end',
      annotations: ['@param resolution number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 319,
      kind: 'function',
      owner: 'Light',
      name: 'SetShadowNearFarRatio',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetShadowNearFarRatio(nearFarRatio) end',
      annotations: ['@param nearFarRatio number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 323,
      kind: 'function',
      owner: 'Light',
      name: 'SetShadowMaxExtrusion',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetShadowMaxExtrusion(extrusion) end',
      annotations: ['@param extrusion number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 327,
      kind: 'function',
      owner: 'Light',
      name: 'SetRampTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetRampTexture(texture) end',
      annotations: ['@param texture Texture', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 331,
      kind: 'function',
      owner: 'Light',
      name: 'SetShapeTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetShapeTexture(texture) end',
      annotations: ['@param texture Texture', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 336,
      kind: 'function',
      owner: 'Light',
      name: 'SetLightFunctionMaterial',
      documentation:
        'Set the light function material (shader_type light_function); directional lights only, nil disables it. Modulates deferred lighting and volumetric fog; forward-lit surfaces are unaffected.',
      invocation: 'instance',
      declaration: 'Light:SetLightFunctionMaterial(material) end',
      annotations: ['@param material Material', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 341,
      kind: 'function',
      owner: 'Light',
      name: 'SetLightFunctionExtent',
      documentation:
        'Set the side length in meters of the square area the light function map covers, centered on the camera.',
      invocation: 'instance',
      declaration: 'Light:SetLightFunctionExtent(extent) end',
      annotations: ['@param extent number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 346,
      kind: 'function',
      owner: 'Light',
      name: 'SetLightFunctionResolution',
      documentation: 'Set the light function map resolution in texels per side (64..4096).',
      invocation: 'instance',
      declaration: 'Light:SetLightFunctionResolution(resolution) end',
      annotations: ['@param resolution integer', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 351,
      kind: 'function',
      owner: 'Light',
      name: 'SetLightFunctionColored',
      documentation:
        'Set whether the light function map keeps color (values above 1 allowed) instead of greyscale.',
      invocation: 'instance',
      declaration: 'Light:SetLightFunctionColored(colored) end',
      annotations: ['@param colored boolean', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 356,
      kind: 'function',
      owner: 'Light',
      name: 'SetLightFunctionDisabledBrightness',
      documentation:
        'Set the multiplier applied outside the light function map (default 1: unchanged light).',
      invocation: 'instance',
      declaration: 'Light:SetLightFunctionDisabledBrightness(brightness) end',
      annotations: ['@param brightness number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 359,
      kind: 'function',
      owner: 'Light',
      name: 'GetLightType',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetLightType() end',
      annotations: ['@return LightType'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 362,
      kind: 'function',
      owner: 'Light',
      name: 'GetPerVertex',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetPerVertex() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 365,
      kind: 'function',
      owner: 'Light',
      name: 'GetColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 368,
      kind: 'function',
      owner: 'Light',
      name: 'GetTemperature',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetTemperature() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 371,
      kind: 'function',
      owner: 'Light',
      name: 'GetUseTemperature',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetUseTemperature() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 375,
      kind: 'function',
      owner: 'Light',
      name: 'GetPerPixelAtmosphereTransmittance',
      documentation: 'Return the per-pixel atmospheric sunlight option.',
      invocation: 'instance',
      declaration: 'Light:GetPerPixelAtmosphereTransmittance() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 379,
      kind: 'function',
      owner: 'Light',
      name: 'GetAtmosphereSunDiskColorScale',
      documentation: 'Return the atmosphere disk radiance multiplier.',
      invocation: 'instance',
      declaration: 'Light:GetAtmosphereSunDiskColorScale() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 382,
      kind: 'function',
      owner: 'Light',
      name: 'GetRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetRadius() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 385,
      kind: 'function',
      owner: 'Light',
      name: 'GetSoftRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetSoftRadius() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 388,
      kind: 'function',
      owner: 'Light',
      name: 'GetLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetLength() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 392,
      kind: 'function',
      owner: 'Light',
      name: 'GetSourceAngle',
      documentation: 'Return the directional source angular diameter in degrees.',
      invocation: 'instance',
      declaration: 'Light:GetSourceAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 395,
      kind: 'function',
      owner: 'Light',
      name: 'GetSourceWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetSourceWidth() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 398,
      kind: 'function',
      owner: 'Light',
      name: 'GetSourceHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetSourceHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 401,
      kind: 'function',
      owner: 'Light',
      name: 'GetBarnDoorAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetBarnDoorAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 404,
      kind: 'function',
      owner: 'Light',
      name: 'GetBarnDoorLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetBarnDoorLength() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 407,
      kind: 'function',
      owner: 'Light',
      name: 'GetUsePhysicalValues',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetUsePhysicalValues() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 410,
      kind: 'function',
      owner: 'Light',
      name: 'GetSpecularIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetSpecularIntensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 413,
      kind: 'function',
      owner: 'Light',
      name: 'GetBrightness',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetBrightness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 416,
      kind: 'function',
      owner: 'Light',
      name: 'GetEffectiveColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetEffectiveColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 419,
      kind: 'function',
      owner: 'Light',
      name: 'GetColorFromTemperature',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetColorFromTemperature() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 422,
      kind: 'function',
      owner: 'Light',
      name: 'GetEffectiveSpecularIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetEffectiveSpecularIntensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 425,
      kind: 'function',
      owner: 'Light',
      name: 'GetRange',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetRange() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 428,
      kind: 'function',
      owner: 'Light',
      name: 'GetFov',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetFov() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 431,
      kind: 'function',
      owner: 'Light',
      name: 'GetAspectRatio',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetAspectRatio() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 434,
      kind: 'function',
      owner: 'Light',
      name: 'GetFadeDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetFadeDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 437,
      kind: 'function',
      owner: 'Light',
      name: 'GetShadowFadeDistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetShadowFadeDistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 440,
      kind: 'function',
      owner: 'Light',
      name: 'GetShadowBias',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetShadowBias() end',
      annotations: ['@return BiasParameters'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 443,
      kind: 'function',
      owner: 'Light',
      name: 'GetShadowCascade',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetShadowCascade() end',
      annotations: ['@return CascadeParameters'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 446,
      kind: 'function',
      owner: 'Light',
      name: 'GetShadowFocus',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetShadowFocus() end',
      annotations: ['@return FocusParameters'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 449,
      kind: 'function',
      owner: 'Light',
      name: 'GetShadowIntensity',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetShadowIntensity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 452,
      kind: 'function',
      owner: 'Light',
      name: 'GetShadowResolution',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetShadowResolution() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 455,
      kind: 'function',
      owner: 'Light',
      name: 'GetShadowNearFarRatio',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetShadowNearFarRatio() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 458,
      kind: 'function',
      owner: 'Light',
      name: 'GetShadowMaxExtrusion',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetShadowMaxExtrusion() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 461,
      kind: 'function',
      owner: 'Light',
      name: 'GetRampTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetRampTexture() end',
      annotations: ['@return Texture'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 464,
      kind: 'function',
      owner: 'Light',
      name: 'GetShapeTexture',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetShapeTexture() end',
      annotations: ['@return Texture'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 467,
      kind: 'function',
      owner: 'Light',
      name: 'GetLightFunctionMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetLightFunctionMaterial() end',
      annotations: ['@return Material'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 470,
      kind: 'function',
      owner: 'Light',
      name: 'GetLightFunctionExtent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetLightFunctionExtent() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 473,
      kind: 'function',
      owner: 'Light',
      name: 'GetLightFunctionResolution',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetLightFunctionResolution() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 476,
      kind: 'function',
      owner: 'Light',
      name: 'GetLightFunctionColored',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetLightFunctionColored() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 479,
      kind: 'function',
      owner: 'Light',
      name: 'GetLightFunctionDisabledBrightness',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetLightFunctionDisabledBrightness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 482,
      kind: 'function',
      owner: 'Light',
      name: 'GetFrustum',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetFrustum() end',
      annotations: ['@return Frustum'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 485,
      kind: 'function',
      owner: 'Light',
      name: 'GetNumShadowSplits',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetNumShadowSplits() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 488,
      kind: 'function',
      owner: 'Light',
      name: 'IsNegative',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:IsNegative() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 492,
      kind: 'function',
      owner: 'Light',
      name: 'SetStatic',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetStatic(flag) end',
      annotations: ['@param flag boolean', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 496,
      kind: 'function',
      owner: 'Light',
      name: 'SetPunctualLight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetPunctualLight(f) end',
      annotations: ['@param f boolean', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 499,
      kind: 'function',
      owner: 'Light',
      name: 'GetPunctualLight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetPunctualLight() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 503,
      kind: 'function',
      owner: 'Light',
      name: 'SetInnerConeAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetInnerConeAngle(angle) end',
      annotations: ['@param angle number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 507,
      kind: 'function',
      owner: 'Light',
      name: 'SetOuterConeAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:SetOuterConeAngle(angle) end',
      annotations: ['@param angle number', '@return nil'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 510,
      kind: 'function',
      owner: 'Light',
      name: 'GetInnerConeAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetInnerConeAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Light.d.lua',
      line: 513,
      kind: 'function',
      owner: 'Light',
      name: 'GetOuterConeAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'Light:GetOuterConeAngle() end',
      annotations: ['@return number'],
    },
  ]
}
